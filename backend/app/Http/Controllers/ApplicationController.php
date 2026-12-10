<?php

namespace App\Http\Controllers;

use App\Models\Job;
use Illuminate\Http\Request;

class ApplicationController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        if ($user->role !== 'candidate') {
            abort(403, 'Only candidates can view their applications.');
        }

        $applications = $user->applications()->with('job')->orderBy('created_at', 'desc')->get();

        return response()->json($applications);
    }

    public function store(Request $request)
    {
        $user = $request->user();

        if ($user->role !== 'candidate') {
            abort(403, 'Only candidates can apply.');
        }

        $validated = $request->validate([
            'job_id' => 'required|exists:jobs,id',
        ]);

        // Check if already applied
        $existing = $user->applications()->where('job_id', $validated['job_id'])->first();
        if ($existing) {
            return response()->json(['message' => 'Already applied'], 409);
        }

        // Snapshot the profile so the recruiter sees what was true at the
        // time of applying. Without a profile there is nothing to snapshot.
        $profile = $user->candidateProfile;

        if (! $profile) {
            return response()->json([
                'message' => 'Complete your profile before applying.',
                'error_code' => 'PROFILE_INCOMPLETE',
            ], 403);
        }

        $application = $user->applications()->create([
            'job_id' => $validated['job_id'],
            'status' => 'applied',
            'profile_snapshot' => $profile->toArray(),
        ]);

        return response()->json($application, 201);
    }

    public function update(Request $request, $id)
    {
        $user = $request->user();
        $application = \App\Models\Application::findOrFail($id);
        $job = $application->job;

        if ($user->role !== 'recruiter' || $job->recruiter_id !== $user->id) {
            abort(403, 'Unauthorized');
        }

        $validated = $request->validate([
            'status' => 'required|in:applied,interviewing,hired,rejected,shortlisted,contacted',
        ]);

        $application->update(['status' => $validated['status']]);

        if ($validated['status'] === 'hired') {
            $job->update(['status' => 'closed']);
        }

        // Also update JobMatch if it exists to keep systems in sync
        \App\Models\JobMatch::updateOrCreate(
            [
                'job_id' => $job->id,
                'candidate_id' => $application->candidate_id,
            ],
            [
                'status' => $validated['status'],
            ]
        );

        return response()->json($application);
    }

    public function showByJobAndCandidate(Request $request, $jobId, $candidateId)
    {
        $user = $request->user();
        $job = Job::findOrFail($jobId);

        if ($user->role !== 'recruiter' || $job->recruiter_id !== $user->id) {
            abort(403, 'Unauthorized');
        }

        $application = \App\Models\Application::where('job_id', $jobId)
            ->where('candidate_id', $candidateId)
            ->firstOrFail();

        return response()->json($application);
    }
}
