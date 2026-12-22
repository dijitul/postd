<?php

namespace App\Modules\Notifications\Push;

/**
 * Which pushes reach which devices.
 *
 * Every push has a tier. A device set to a level gets that tier and anything
 * above it: "approvals" also gets problems, "all" gets everything.
 *
 *   problems   a post failed, a platform needs reconnecting, a payment failed
 *   approvals  new posts waiting for approval, plus problems
 *   all        posts going out and new posts scheduled, plus the above
 */
final class PushLevels
{
    public const ALL = 'all';
    public const APPROVALS = 'approvals';
    public const PROBLEMS = 'problems';

    public const LEVELS = [self::ALL, self::APPROVALS, self::PROBLEMS];

    private const RANK = [self::ALL => 0, self::APPROVALS => 1, self::PROBLEMS => 2];

    public static function wants(string $level, string $tier): bool
    {
        if (! isset(self::RANK[$level], self::RANK[$tier])) {
            return false;
        }

        return self::RANK[$tier] >= self::RANK[$level];
    }
}
