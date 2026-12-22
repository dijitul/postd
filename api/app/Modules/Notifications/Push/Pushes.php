<?php

namespace App\Modules\Notifications\Push;

use App\Models\Business;
use App\Models\Post;
use App\Models\SocialConnection;
use App\Models\User;
use Illuminate\Support\Str;

/**
 * Every push postd sends, worded in one place. Each one is queued and never
 * throws, so it is safe to call from the middle of a publish or a webhook.
 *
 * These go out whatever the email settings say: each device's level decides.
 */
final class Pushes
{
    public static function postPublished(Post $post): void
    {
        $platform = self::platformName($post->platform);
        SendWebPushJob::notify(
            $post->business?->user_id,
            PushLevels::ALL,
            "Posted to {$platform}",
            self::preview($post->getEffectiveContent()),
            '/posts',
            "post-{$post->id}",
        );
    }

    public static function postFailed(Post $post): void
    {
        $platform = self::platformName($post->platform);
        SendWebPushJob::notify(
            $post->business?->user_id,
            PushLevels::PROBLEMS,
            "A post to {$platform} didn't go out",
            'Open postd to retry it, or reconnect the account if it asks you to.',
            '/posts',
            "post-{$post->id}",
        );
    }

    /** After a generation run: posts to approve, or posts already scheduled. */
    public static function postsGenerated(Business $business, array $posts): void
    {
        $waiting = collect($posts)->filter(fn ($p) => $p instanceof Post && $p->status === Post::STATUS_PENDING)->count();
        $total = collect($posts)->filter(fn ($p) => $p instanceof Post)->count();
        if ($total === 0) {
            return;
        }

        if ($waiting > 0) {
            SendWebPushJob::notify(
                $business->user_id,
                PushLevels::APPROVALS,
                $waiting === 1 ? '1 new post to approve' : "{$waiting} new posts to approve",
                "Fresh posts for {$business->name} are ready for a quick look.",
                '/posts',
                "approvals-{$business->id}",
            );

            return;
        }

        SendWebPushJob::notify(
            $business->user_id,
            PushLevels::ALL,
            $total === 1 ? '1 new post scheduled' : "{$total} new posts scheduled",
            "Autopilot has lined up new posts for {$business->name}.",
            '/posts',
            "generated-{$business->id}",
        );
    }

    public static function reconnectNeeded(SocialConnection $connection): void
    {
        $platform = self::platformName($connection->platform);
        SendWebPushJob::notify(
            $connection->business?->user_id,
            PushLevels::PROBLEMS,
            "Reconnect {$platform}",
            "Your {$platform} connection is about to expire. Reconnect it so posts keep going out.",
            '/platforms',
            "reconnect-{$connection->id}",
        );
    }

    public static function paymentFailed(User $user): void
    {
        SendWebPushJob::notify(
            $user->id,
            PushLevels::PROBLEMS,
            'Your payment didn\'t go through',
            'Update your card on the Billing page so your posts keep going out.',
            '/billing',
            'payment-failed',
        );
    }

    private static function platformName(string $platform): string
    {
        return match ($platform) {
            'google_business_profile' => 'Google Business Profile',
            'twitter' => 'X',
            'linkedin' => 'LinkedIn',
            default => ucfirst($platform),
        };
    }

    private static function preview(string $content): string
    {
        return Str::limit(preg_replace('/\s+/', ' ', trim($content)), 110);
    }
}
