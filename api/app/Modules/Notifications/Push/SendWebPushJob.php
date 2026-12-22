<?php

namespace App\Modules\Notifications\Push;

use App\Models\PushSubscription;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;

/**
 * Push one notification to every device of one user whose level wants it.
 *
 * Tries once: a retry would re-send to the devices that already got it, and a
 * missed push is never worse than a duplicate. Failures are logged by WebPush.
 */
class SendWebPushJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable;

    public int $tries = 1;

    public function __construct(
        public readonly string $userId,
        public readonly string $tier,
        public readonly string $title,
        public readonly string $body,
        public readonly string $url = '/dashboard',
        public readonly ?string $tag = null,
    ) {
        $this->onQueue('default');
    }

    /**
     * Queue a push for a user, if push is set up. Safe to call from anywhere:
     * it never throws, so a push can't break the thing that triggered it.
     */
    public static function notify(?string $userId, string $tier, string $title, string $body, string $url = '/dashboard', ?string $tag = null): void
    {
        if (! $userId || ! WebPush::configured()) {
            return;
        }
        try {
            self::dispatch($userId, $tier, $title, $body, $url, $tag);
        } catch (\Throwable $e) {
            report($e);
        }
    }

    public function handle(WebPush $push): void
    {
        $subs = PushSubscription::where('user_id', $this->userId)->get()
            ->filter(fn ($s) => PushLevels::wants($s->level, $this->tier));

        $message = [
            'title' => $this->title,
            'body' => $this->body,
            'url' => $this->url,
            'tag' => $this->tag,
            'tier' => $this->tier,
        ];

        foreach ($subs as $sub) {
            $push->send(
                $sub,
                $message,
                ttl: $this->tier === PushLevels::PROBLEMS ? 24 * 3600 : 6 * 3600,
                urgency: $this->tier === PushLevels::PROBLEMS ? 'high' : 'normal',
            );
        }
    }
}
