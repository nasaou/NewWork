<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Job;
use App\Models\Application;
use App\Models\CandidateProfile;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function stats(Request $request)
    {
        $user = Auth::user();

        if ($user->role === 'recruiter') {
            return $this->getRecruiterStats($user);
        } else {
            return $this->getCandidateStats($user);
        }
    }

    private function getRecruiterStats($user)
    {
        // 1. Active Jobs
        $activeJobsCount = Job::where('recruiter_id', $user->id)
            ->where('status', 'active')
            ->count();

        // 2. Total Applicants across all user's jobs
        // We need to join jobs to find applications for this recruiter's jobs
        $totalApplicantsCount = Application::whereHas('job', function ($query) use ($user) {
            $query->where('recruiter_id', $user->id);
        })->count();

        // 3. Recent Activity (Latest 5 applications)
        $recentApplications = Application::with(['candidate', 'job'])
            ->whereHas('job', function ($query) use ($user) {
                $query->where('recruiter_id', $user->id);
            })
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($app) {
                return [
                    'id' => $app->id,
                    'type' => 'application',
                    'title' => 'New Application',
                    'description' => "{$app->candidate->name} applied for {$app->job->title}",
                    'time' => $app->created_at->diffForHumans(),
                    'user_avatar' => substr($app->candidate->name, 0, 1)
                ];
            });

        // 4. Shortlisted Candidates
        $shortlistedCount = \App\Models\JobMatch::whereIn('job_id', $user->recruiterJobs()->pluck('id'))
            ->where('status', 'shortlisted')
            ->count();

        // 5. Application Status Breakdown
        $applicationStatsRaw = Application::whereHas('job', function ($query) use ($user) {
            $query->where('recruiter_id', $user->id);
        })
            ->select('status', DB::raw('count(*) as count'))
            ->groupBy('status')
            ->pluck('count', 'status')
            ->toArray();

        $statuses = ['applied', 'interviewing', 'hired', 'rejected'];
        $applicationStats = [];
        foreach ($statuses as $status) {
            $applicationStats[$status] = $applicationStatsRaw[$status] ?? 0;
        }

        // 6. Top Jobs
        $topJobs = Job::where('recruiter_id', $user->id)
            ->withCount('applications')
            ->orderBy('applications_count', 'desc')
            ->take(3)
            ->get()
            ->map(function ($job) {
                return [
                    'id' => $job->id,
                    'title' => $job->title,
                    'company' => $job->company,
                    'applicants' => $job->applications_count,
                    'status' => $job->status
                ];
            });

        return response()->json([
            'stats' => [
                [
                    'label' => 'Active Jobs',
                    'value' => $activeJobsCount,
                    'trend' => '+12%', // You can calculate this by comparing with last month
                    'icon' => 'Briefcase',
                    'color' => 'brand'
                ],
                [
                    'label' => 'Total Applicants',
                    'value' => $totalApplicantsCount,
                    'trend' => '+5%',
                    'icon' => 'Users',
                    'color' => 'purple'
                ],
                [
                    'label' => 'Shortlisted',
                    'value' => $shortlistedCount,
                    'trend' => 'Active',
                    'icon' => 'CheckCircle',
                    'color' => 'orange'
                ]
            ],
            'activity' => $recentApplications,
            'application_stats' => $applicationStats,
            'top_jobs' => $topJobs
        ]);
    }

    private function getCandidateStats($user)
    {
        // 1. Jobs Applied
        $jobsAppliedCount = Application::where('candidate_id', $user->id)->count();

        // 2. Profile Status
        $profile = CandidateProfile::where('user_id', $user->id)->first();
        $profileCompleteness = 0;
        if ($profile) {
            if ($profile->resume_path ?? false)
                $profileCompleteness += 25;
            if (!empty($profile->skills))
                $profileCompleteness += 25;
            if (!empty($profile->experience))
                $profileCompleteness += 25;
            if (!empty($profile->education))
                $profileCompleteness += 25;
        }

        // 3. Recent Activity (Applications status updates)
        $recentActivity = Application::with('job')
            ->where('candidate_id', $user->id)
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($app) {
                return [
                    'id' => $app->id,
                    'type' => 'status_change',
                    'title' => 'Application Update',
                    'description' => "Applied to {$app->job->title} at {$app->job->company}",
                    'time' => $app->created_at->diffForHumans(),
                    'user_avatar' => substr($app->job->company, 0, 1)
                ];
            });

        return response()->json([
            'stats' => [
                [
                    'label' => 'Jobs Applied',
                    'value' => $jobsAppliedCount,
                    'trend' => '+2',
                    'icon' => 'Briefcase',
                    'color' => 'brand'
                ],
                [
                    'label' => 'Interviews',
                    'value' => '0', // Placeholder until Interview model exists
                    'trend' => '0',
                    'icon' => 'Users',
                    'color' => 'purple'
                ],
                [
                    'label' => 'Profile Status',
                    'value' => $profileCompleteness . '%',
                    'trend' => 'Complete',
                    'icon' => 'TrendingUp',
                    'color' => 'orange'
                ]
            ],
            'activity' => $recentActivity
        ]);
    }
}
