<?php

namespace App\Modules\Notifications\Controllers;

use App\Http\Controllers\Controller;
use App\Models\PushSubscription;
use App\Modules\Notifications\Push\PushLevels;
use App\Modules\Notifications\Push\WebPush;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

/**
 * This device's push notifications. Everything is keyed on the subscription
 * endpoint, which only the browser that made it knows, and always held to the
 * signed-in user.
 */
class PushController extends Controller
{
    /** The public key, and this device's level when it is subscribed. */
    public function show(Request $request): JsonResponse
    {
        $level = null;
        if ($endpoint = $request->query('endpoint')) {
            $level = PushSubscription::where('user_id', $request->user()->id)
                ->where('endpoint', $endpoint)
                ->value('level');
        }

        return response()->json([
            'configured' => WebPush::configured(),
            'public_key' => WebPush::publicKey(),
            'level' => $level,
        ]);
    }

    /**
     * Switch on for this device, or refresh its keys. A level is only applied
     * when given, so the app can quietly re-register a rotated subscription on
     * every load without resetting the choice.
     */
    public function store(Request $request): JsonResponse
    {
        if (! WebPush::configured()) {
            return response()->json(['message' => "Notifications aren't set up yet."], 503);
        }

        $data = $request->validate([
            'subscription.endpoint' => ['required', 'url', 'max:2000', 'starts_with:https://'],
            'subscription.keys.p256dh' => ['required', 'string', 'max:200'],
            'subscription.keys.auth' => ['required', 'string', 'max:100'],
            'level' => ['nullable', Rule::in(PushLevels::LEVELS)],
        ]);

        $sub = PushSubscription::firstOrNew(['endpoint' => $data['subscription']['endpoint']]);
        // A shared tablet signed in as someone else moves to whoever switched
        // it on last, and takes their default level rather than the last one's.
        if ($sub->exists && $sub->user_id !== $request->user()->id) {
            $sub->level = PushLevels::APPROVALS;
        }
        $sub->fill([
            'user_id' => $request->user()->id,
            'p256dh' => $data['subscription']['keys']['p256dh'],
            'auth' => $data['subscription']['keys']['auth'],
            'user_agent' => substr((string) $request->userAgent(), 0, 300),
        ]);
        if (! empty($data['level'])) {
            $sub->level = $data['level'];
        }
        $sub->level ??= PushLevels::APPROVALS;
        $sub->save();

        return response()->json(['level' => $sub->level]);
    }

    public function update(Request $request): JsonResponse
    {
        $data = $request->validate([
            'endpoint' => ['required', 'string'],
            'level' => ['required', Rule::in(PushLevels::LEVELS)],
        ]);

        $updated = PushSubscription::where('user_id', $request->user()->id)
            ->where('endpoint', $data['endpoint'])
            ->update(['level' => $data['level']]);

        if (! $updated) {
            return response()->json(['message' => "Notifications aren't on for this device."], 404);
        }

        return response()->json(['level' => $data['level']]);
    }

    public function destroy(Request $request): JsonResponse
    {
        $data = $request->validate(['endpoint' => ['required', 'string']]);

        PushSubscription::where('user_id', $request->user()->id)
            ->where('endpoint', $data['endpoint'])
            ->delete();

        return response()->json(['ok' => true]);
    }

    /** Send a test to this device straight away, so people know it works. */
    public function test(Request $request, WebPush $push): JsonResponse
    {
        $data = $request->validate(['endpoint' => ['required', 'string']]);

        $sub = PushSubscription::where('user_id', $request->user()->id)
            ->where('endpoint', $data['endpoint'])
            ->first();
        if (! $sub) {
            return response()->json(['message' => "Notifications aren't on for this device."], 404);
        }

        $sent = $push->send($sub, [
            'title' => 'Notifications are working',
            'body' => 'This is how postd will let you know when something needs you.',
            'url' => '/dashboard',
            'tag' => 'test',
        ], ttl: 600);

        if (! $sent) {
            return response()->json([
                'message' => "Your browser didn't accept the notification. Try switching notifications off and on again.",
            ], 502);
        }

        return response()->json(['ok' => true]);
    }
}
