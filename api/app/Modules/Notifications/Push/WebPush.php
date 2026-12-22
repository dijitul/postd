<?php

namespace App\Modules\Notifications\Push;

use App\Models\PushSubscription;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use RuntimeException;

/**
 * Sends Web Push messages with nothing but PHP's OpenSSL extension.
 *
 * Payloads are encrypted for the browser (RFC 8291, aes128gcm) and the request
 * is signed with our VAPID key (RFC 8292). Done by hand rather than with a
 * package so the server needs no new extensions (gmp) and no composer change.
 *
 * Keys come from WEB_PUSH_PUBLIC_KEY / WEB_PUSH_PRIVATE_KEY: base64url, the
 * raw 65-byte public point and the raw 32-byte private scalar, the format
 * `npx web-push generate-vapid-keys` prints. Never change them once devices
 * have subscribed: new keys silently invalidate every subscription.
 */
class WebPush
{
    // DER prefixes for P-256 keys, so raw keys can be handed to OpenSSL as PEM.
    private const SPKI_PREFIX = '3059301306072a8648ce3d020106082a8648ce3d030107034200';
    private const SEC1_PREFIX = '30770201010420';
    private const SEC1_MIDDLE = 'a00a06082a8648ce3d030107a144034200';

    public static function configured(): bool
    {
        return (bool) config('services.webpush.public_key') && (bool) config('services.webpush.private_key');
    }

    public static function publicKey(): ?string
    {
        return config('services.webpush.public_key') ?: null;
    }

    /**
     * Send to one subscription. Returns true when the push service accepted it.
     * A subscription the browser has dropped (404/410) is deleted.
     */
    public function send(PushSubscription $sub, array $message, int $ttl = 6 * 3600, string $urgency = 'normal'): bool
    {
        if (! self::configured()) {
            return false;
        }

        $body = $this->encrypt(
            json_encode($message, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE),
            self::b64urlDecode($sub->p256dh),
            self::b64urlDecode($sub->auth),
        );

        $parts = parse_url($sub->endpoint);
        $audience = $parts['scheme'].'://'.$parts['host'].(isset($parts['port']) ? ':'.$parts['port'] : '');

        try {
            $response = Http::timeout(10)
                ->withHeaders([
                    'Authorization' => 'vapid t='.$this->vapidJwt($audience).', k='.config('services.webpush.public_key'),
                    'Content-Encoding' => 'aes128gcm',
                    'TTL' => (string) $ttl,
                    'Urgency' => $urgency,
                ])
                ->withBody($body, 'application/octet-stream')
                ->post($sub->endpoint);
        } catch (\Throwable $e) {
            Log::warning('WebPush: request failed', ['subscription' => $sub->id, 'error' => $e->getMessage()]);

            return false;
        }

        if (in_array($response->status(), [404, 410], true)) {
            $sub->delete();

            return false;
        }

        if (! $response->successful()) {
            Log::warning('WebPush: rejected', [
                'subscription' => $sub->id,
                'status' => $response->status(),
                'body' => substr($response->body(), 0, 300),
            ]);

            return false;
        }

        $sub->forceFill(['last_sent_at' => now()])->save();

        return true;
    }

    /**
     * RFC 8291 message encryption. Public so the test suite can check it
     * against a reference implementation.
     */
    public function encrypt(string $payload, string $uaPublic, string $authSecret, ?string $salt = null): string
    {
        if (strlen($uaPublic) !== 65 || strlen($authSecret) !== 16) {
            throw new RuntimeException('Invalid push subscription keys');
        }

        $local = openssl_pkey_new(['curve_name' => 'prime256v1', 'private_key_type' => OPENSSL_KEYTYPE_EC]);
        $details = openssl_pkey_get_details($local);
        $asPublic = "\x04".str_pad($details['ec']['x'], 32, "\0", STR_PAD_LEFT).str_pad($details['ec']['y'], 32, "\0", STR_PAD_LEFT);

        $peer = openssl_pkey_get_public(self::pem('PUBLIC KEY', hex2bin(self::SPKI_PREFIX).$uaPublic));
        $shared = openssl_pkey_derive($peer, $local, 32);
        if ($shared === false) {
            throw new RuntimeException('ECDH failed');
        }

        $salt ??= random_bytes(16);

        $prkKey = hash_hmac('sha256', $shared, $authSecret, true);
        $ikm = hash_hmac('sha256', "WebPush: info\0".$uaPublic.$asPublic."\x01", $prkKey, true);
        $prk = hash_hmac('sha256', $ikm, $salt, true);
        $cek = substr(hash_hmac('sha256', "Content-Encoding: aes128gcm\0\x01", $prk, true), 0, 16);
        $nonce = substr(hash_hmac('sha256', "Content-Encoding: nonce\0\x01", $prk, true), 0, 12);

        // One record, so the delimiter is 0x02 and there is no padding.
        $tag = '';
        $cipher = openssl_encrypt($payload."\x02", 'aes-128-gcm', $cek, OPENSSL_RAW_DATA, $nonce, $tag, '', 16);
        if ($cipher === false) {
            throw new RuntimeException('Encryption failed');
        }

        return $salt.pack('N', 4096).chr(65).$asPublic.$cipher.$tag;
    }

    /** RFC 8292: an ES256 JWT for this push service, signed with our VAPID key. */
    public function vapidJwt(string $audience): string
    {
        $header = self::b64urlEncode(json_encode(['typ' => 'JWT', 'alg' => 'ES256']));
        $claims = self::b64urlEncode(json_encode([
            'aud' => $audience,
            'exp' => time() + 12 * 3600,
            'sub' => config('services.webpush.subject'),
        ], JSON_UNESCAPED_SLASHES));

        $private = openssl_pkey_get_private(self::pem(
            'EC PRIVATE KEY',
            hex2bin(self::SEC1_PREFIX)
                .self::b64urlDecode(config('services.webpush.private_key'))
                .hex2bin(self::SEC1_MIDDLE)
                .self::b64urlDecode(config('services.webpush.public_key')),
        ));
        if ($private === false) {
            throw new RuntimeException('Invalid VAPID private key');
        }

        openssl_sign("$header.$claims", $der, $private, OPENSSL_ALGO_SHA256);

        return "$header.$claims.".self::b64urlEncode(self::derToRaw($der));
    }

    /** OpenSSL signs ECDSA as DER; JWS wants the two 32-byte integers back to back. */
    private static function derToRaw(string $der): string
    {
        $offset = 2;
        if (ord($der[1]) & 0x80) {
            $offset += ord($der[1]) & 0x7F;
        }
        $out = '';
        for ($i = 0; $i < 2; $i++) {
            $len = ord($der[$offset + 1]);
            $int = substr($der, $offset + 2, $len);
            $out .= str_pad(ltrim($int, "\0"), 32, "\0", STR_PAD_LEFT);
            $offset += 2 + $len;
        }

        return $out;
    }

    private static function pem(string $label, string $der): string
    {
        return "-----BEGIN $label-----\n".chunk_split(base64_encode($der), 64, "\n")."-----END $label-----\n";
    }

    public static function b64urlEncode(string $data): string
    {
        return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
    }

    public static function b64urlDecode(string $data): string
    {
        return base64_decode(strtr($data, '-_', '+/').str_repeat('=', (4 - strlen($data) % 4) % 4));
    }
}
