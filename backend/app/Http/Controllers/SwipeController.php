<?php

namespace App\Http\Controllers;

use App\Models\Job;
use App\Models\JobSwipe;
use Illuminate\Http\Request;

class SwipeController extends Controller
{
    public function store(Request $request)
    {
        $user = $request->user();

        if ($user->role !== 'candidate') {
            abort(403, 'Only candidates can swipe.');
        }

        $validated = $request->validate([
            'job_id' => 'required|exists:jobs,id',
            'direction' => 'required|in:like,pass',
        ]);

        // Enforce profile completion before allowing 'like' (apply)
        if ($validated['direction'] === 'like') {
            $profile = $user->candidateProfile;
            if (!$profile || !$profile->isComplete()) {
                return response()->json([
                    'message' => 'You must complete your profile (Summary, Skills, Experience, Education) before applying.',
                    'error_code' => 'PROFILE_INCOMPLETE'
                ], 403);
            }
        }

        $swipe = JobSwipe::updateOrCreate(
            [
                'candidate_id' => $user->id,
                'job_id' => $validated['job_id'],
            ],
            [
                'direction' => $validated['direction'],
                'weight' => 1, // Can be dynamic later
            ]
        );

        // If like, automatically apply
        if ($validated['direction'] === 'like') {
            // Check if already applied
            $existingApp = $user->applications()->where('job_id', $validated['job_id'])->first();

            if (!$existingApp) {
                $profile = $user->candidateProfile; // Already fetched above
                $user->applications()->create([
                    'job_id' => $validated['job_id'],
                    'status' => 'applied',
                    'profile_snapshot' => $profile->toArray(),
                ]);
            }
        }

        return response()->json($swipe);
    }

    public function index(Request $request)
    {
        $user = $request->user();

        if ($user->role !== 'candidate') {
            abort(403, 'Only candidates can view swipes.');
        }

        return $user->swipes()->with('job')->get();
    }

    public function recommendations(Request $request)
    {
        $user = $request->user();

        if ($user->role !== 'candidate') {
            abort(403, 'Only candidates can view recommendations.');
        }

        // Get IDs of jobs already swiped
        $swipedJobIds = $user->swipes()->pluck('job_id');

        // Simple recommendation: return jobs not yet swiped
        // Improve logic later with preferences
        $jobs = Job::whereNotIn('id', $swipedJobIds)
            ->where('status', 'open')
            ->inRandomOrder()
            ->limit(20)
            ->get();

        return $jobs;
    }
}
