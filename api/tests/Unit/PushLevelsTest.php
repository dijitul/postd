<?php

namespace Tests\Unit;

use App\Modules\Notifications\Push\PushLevels;
use PHPUnit\Framework\TestCase;

class PushLevelsTest extends TestCase
{
    public function test_problems_reach_every_level(): void
    {
        foreach (PushLevels::LEVELS as $level) {
            $this->assertTrue(PushLevels::wants($level, PushLevels::PROBLEMS), $level);
        }
    }

    public function test_approvals_skip_problems_only_devices(): void
    {
        $this->assertTrue(PushLevels::wants(PushLevels::ALL, PushLevels::APPROVALS));
        $this->assertTrue(PushLevels::wants(PushLevels::APPROVALS, PushLevels::APPROVALS));
        $this->assertFalse(PushLevels::wants(PushLevels::PROBLEMS, PushLevels::APPROVALS));
    }

    public function test_routine_pushes_only_reach_everything_devices(): void
    {
        $this->assertTrue(PushLevels::wants(PushLevels::ALL, PushLevels::ALL));
        $this->assertFalse(PushLevels::wants(PushLevels::APPROVALS, PushLevels::ALL));
        $this->assertFalse(PushLevels::wants(PushLevels::PROBLEMS, PushLevels::ALL));
    }

    public function test_unknown_values_get_nothing(): void
    {
        $this->assertFalse(PushLevels::wants('loud', PushLevels::PROBLEMS));
        $this->assertFalse(PushLevels::wants(PushLevels::ALL, 'mystery'));
    }
}
