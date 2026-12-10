<?php

namespace App\Http\Controllers;

use App\Models\Job;
use App\Models\User;
use App\Services\MatchingService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

use App\Models\JobMatch;

class JobController extends Controller
{
    public function index(Request $request)
    {
        $query = Job::query()->where('status', 'open');

        // LOWER() + LIKE keeps the search case-insensitive on PostgreSQL,
        // MySQL and SQLite alike. PostgreSQL's ILIKE does not exist in the
        // other two, and LIKE is case-sensitive there.
        if ($request->filled('q')) {
            $term = '%' . strtolower($request->q) . '%';
            $query->where(function ($q) use ($term) {
                $q->whereRaw('LOWER(title) LIKE ?', [$term])
                    ->orWhereRaw('LOWER(description) LIKE ?', [$term])
                    ->orWhereRaw('LOWER(company) LIKE ?', [$term]);
            });
        }

        if ($request->filled('location')) {
            $query->whereRaw('LOWER(location) LIKE ?', ['%' . strtolower($request->location) . '%']);
        }

        if ($request->filled('type')) {
            $query->where('employment_type', $request->type);
        }

        return $query->latest()->paginate(10);
    }

    public function myJobs(Request $request)
    {
        if ($request->user()->role !== 'recruiter') {
            abort(403, 'Only recruiters can view their jobs.');
        }

        return $request->user()->recruiterJobs()->withCount('applications')->latest()->get();
    }

    public function store(Request $request)
    {
        if ($request->user()->role !== 'recruiter') {
            abort(403, 'Only recruiters can post jobs.');
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'company' => 'required|string|max:255',
            'location' => 'required|string|max:255',
            'employment_type' => 'required|string',
            'description' => 'required|string',
            'salary_min' => 'nullable|integer',
            'salary_max' => 'nullable|integer',
            'skills' => 'nullable|array',
        ]);

        $job = $request->user()->recruiterJobs()->create($validated);

        return response()->json($job, 201);
    }

    public function show($id)
    {
        return Job::findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $job = Job::findOrFail($id);

        if ($request->user()->id !== $job->recruiter_id) {
            abort(403, 'Unauthorized');
        }

        $validated = $request->validate([
            'title' => 'string|max:255',
            'company' => 'string|max:255',
            'location' => 'string|max:255',
            'employment_type' => 'string',
            'description' => 'string',
            'salary_min' => 'nullable|integer',
            'salary_max' => 'nullable|integer',
            'status' => 'in:open,closed',
            'skills' => 'nullable|array',
        ]);

        $job->update($validated);

        return response()->json($job);
    }

    public function destroy(Request $request, $id)
    {
        $job = Job::findOrFail($id);

        if ($request->user()->id !== $job->recruiter_id) {
            abort(403, 'Unauthorized');
        }

        $job->delete();

        return response()->noContent();
    }

    public function applications(Request $request, $id)
    {
        $job = Job::findOrFail($id);

        if ($request->user()->id !== $job->recruiter_id) {
            abort(403, 'Unauthorized');
        }

        return $job->applications()->with('candidate.candidateProfile')->get();
    }

    public function likes(Request $request, $id)
    {
        $job = Job::findOrFail($id);

        if ($request->user()->id !== $job->recruiter_id) {
            abort(403, 'Unauthorized');
        }

        // Get candidates who liked the job
        return $job->swipes()
            ->where('direction', 'like')
            ->with('candidate.candidateProfile')
            ->get();
    }

    public function matchCandidates(Request $request, $id, MatchingService $matchingService)
    {
        $job = Job::findOrFail($id);

        if ($request->user()->id !== $job->recruiter_id) {
            abort(403, 'Unauthorized');
        }

        // Get all candidates (users with role 'candidate' and a profile)
        $candidates = User::where('role', 'candidate')
            ->whereHas('candidateProfile')
            ->with(['candidateProfile', 'swipePreference'])
            ->get();

        $matches = $candidates->map(function ($candidate) use ($job, $matchingService) {
            $matchDetails = $matchingService->calculateMatchDetails($job, $candidate);

            // Check for existing match record
            $existingMatch = JobMatch::where('job_id', $job->id)
                ->where('candidate_id', $candidate->id)
                ->first();

            return [
                'candidate' => $candidate,
                'score' => $matchDetails['score'],
                'breakdown' => $matchDetails['breakdown'],
                'status' => $existingMatch ? $existingMatch->status : 'new',
            ];
        })->sortByDesc('score')->values();

        return response()->json($matches);
    }

    public function updateMatchStatus(Request $request, $id, $candidateId)
    {
        $job = Job::findOrFail($id);

        if ($request->user()->id !== $job->recruiter_id) {
            abort(403, 'Unauthorized');
        }

        $validated = $request->validate([
            'status' => 'required|in:new,shortlisted,rejected,contacted,hired',
        ]);

        $match = JobMatch::updateOrCreate(
            [
                'job_id' => $job->id,
                'candidate_id' => $candidateId,
            ],
            [
                'status' => $validated['status'],
            ]
        );

        return response()->json($match);
    }

    public function shortlistedCandidates(Request $request)
    {
        $user = $request->user();

        if ($user->role !== 'recruiter') {
            abort(403, 'Only recruiters can view shortlisted candidates.');
        }

        // One bucket: candidates the recruiter explicitly shortlisted.
        $jobIds = $user->recruiterJobs()->pluck('id');

        $matches = JobMatch::whereIn('job_id', $jobIds)
            ->where('status', 'shortlisted')
            ->with(['candidate.candidateProfile', 'job'])
            ->latest()
            ->get();

        return response()->json($matches);
    }
}
