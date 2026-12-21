<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Disconnecting now erases a connection's tokens (SocialConnection::disconnect()),
     * so access_token must accept null. Connections disconnected before this change
     * still hold their tokens: erase those too, as the privacy policy promises.
     */
    public function up(): void
    {
        DB::statement('ALTER TABLE social_connections ALTER COLUMN access_token DROP NOT NULL');

        DB::table('social_connections')
            ->whereNotNull('deleted_at')
            ->update([
                'access_token' => null,
                'refresh_token' => null,
                'raw_token_data' => null,
                'expires_at' => null,
                'is_active' => false,
            ]);
    }

    public function down(): void
    {
        // Erased tokens cannot be brought back. Fill the gaps with an empty string
        // only so the NOT NULL constraint can be restored; those rows are all
        // soft deleted and a reconnect overwrites the value.
        DB::table('social_connections')->whereNull('access_token')->update(['access_token' => '']);
        DB::statement('ALTER TABLE social_connections ALTER COLUMN access_token SET NOT NULL');
    }
};
