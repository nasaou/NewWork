<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Models\Job;
use App\Models\Application;

class StatsController extends Controller
{
    public function overview(Request $request)
    {
        $user = $request->user();

        if ($user->role === 'recruiter') {
            return $this->getRecruiterStats($user);
        } else {
            return $this->getCandidateStats($user);
        }
    }

    private function getRecruiterStats($user)
    {
        // 1. Applications over time (Last 30 days)
        $applicationsOverTime = Application::select(
            DB::raw('DATE(created_at) as date'),
            DB::raw('count(*) as count')
        )
        ->whereHas('job', function ($query) use ($user) {
            $query->where('recruiter_id', $user->id);
        })
        ->where('created_at', '>=', now()->subDays(30))
        ->groupBy('date')
        ->orderBy('date')
        ->get();

        // 2. Candidate Status Distribution
        $statusDistribution = Application::select('status', DB::raw('count(*) as count'))
            ->whereHas('job', function ($query) use ($user) {
                $query->where('recruiter_id', $user->id);
            })
            ->groupBy('status')
            ->get();

        // 3. Top Jobs by Applications
        $topJobs = Job::where('recruiter_id', $user->id)
            ->withCount('applications')
            ->orderBy('applications_count', 'desc')
            ->take(5)
            ->get()
            ->map(function ($job) {
                return [
                    'name' => $job->title,
                    'value' => $job->applications_count
                ];
            });

        return response()->json([
            'timeline' => $applicationsOverTime,
            'distribution' => $statusDistribution,
            'top_jobs' => $topJobs
        ]);
    }

    private function getCandidateStats($user)
    {
        // 1. Applications over time
        $applicationsOverTime = Application::select(
            DB::raw('DATE(created_at) as date'),
            DB::raw('count(*) as count')
        )
        ->where('candidate_id', $user->id)
        ->where('created_at', '>=', now()->subDays(30))
        ->groupBy('date')
        ->orderBy('date')
        ->get();

        // 2. Application Outcome
        $statusDistribution = Application::select('status', DB::raw('count(*) as count'))
            ->where('candidate_id', $user->id)
            ->groupBy('status')
            ->get();

        return response()->json([
            'timeline' => $applicationsOverTime,
            'distribution' => $statusDistribution
        ]);
    }
}
