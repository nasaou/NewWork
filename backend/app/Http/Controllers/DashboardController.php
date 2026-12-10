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
        $since = now()->subDays(30);

        // 1. Open jobs, and how many of them were posted in the last 30 days.
        $activeJobsCount = Job::where('recruiter_id', $user->id)
            ->where('status', 'open')
            ->count();

        $newJobsLast30 = Job::where('recruiter_id', $user->id)
            ->where('created_at', '>=', $since)
            ->count();

        // 2. Total Applicants across all user's jobs
        // We need to join jobs to find applications for this recruiter's jobs
        $totalApplicantsCount = Application::whereHas('job', function ($query) use ($user) {
            $query->where('recruiter_id', $user->id);
        })->count();

        $applicantsLast30 = Application::whereHas('job', function ($query) use ($user) {
            $query->where('recruiter_id', $user->id);
        })->where('created_at', '>=', $since)->count();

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
        $recruiterJobIds = $user->recruiterJobs()->pluck('id');

        $shortlistedCount = \App\Models\JobMatch::whereIn('job_id', $recruiterJobIds)
            ->where('status', 'shortlisted')
            ->count();

        $shortlistedLast30 = \App\Models\JobMatch::whereIn('job_id', $recruiterJobIds)
            ->where('status', 'shortlisted')
            ->where('updated_at', '>=', $since)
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
                    'label' => 'Open Jobs',
                    'value' => $activeJobsCount,
                    'trend' => "+{$newJobsLast30} in 30 days",
                    'icon' => 'Briefcase',
                    'color' => 'brand'
                ],
                [
                    'label' => 'Total Applicants',
                    'value' => $totalApplicantsCount,
                    'trend' => "+{$applicantsLast30} in 30 days",
                    'icon' => 'Users',
                    'color' => 'purple'
                ],
                [
                    'label' => 'Shortlisted',
                    'value' => $shortlistedCount,
                    'trend' => "+{$shortlistedLast30} in 30 days",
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
        $since = now()->subDays(30);

        // 1. Jobs Applied
        $jobsAppliedCount = Application::where('candidate_id', $user->id)->count();

        $jobsAppliedLast30 = Application::where('candidate_id', $user->id)
            ->where('created_at', '>=', $since)
            ->count();

        // 2. Interviews: applications the recruiter moved to "interviewing".
        $interviewsCount = Application::where('candidate_id', $user->id)
            ->where('status', 'interviewing')
            ->count();

        // 3. Profile completeness, on the same four sections the apply gate
        // checks in CandidateProfile::isComplete().
        $profile = CandidateProfile::where('user_id', $user->id)->first();
        $profileCompleteness = 0;
        if ($profile) {
            if (!empty($profile->summary))
                $profileCompleteness += 25;
            if (!empty($profile->skills))
                $profileCompleteness += 25;
            if (!empty($profile->experience))
                $profileCompleteness += 25;
            if (!empty($profile->education))
                $profileCompleteness += 25;
        }

        // 4. Recent Activity (Applications status updates)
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
                    'trend' => "+{$jobsAppliedLast30} in 30 days",
                    'icon' => 'Briefcase',
                    'color' => 'brand'
                ],
                [
                    'label' => 'Interviews',
                    'value' => $interviewsCount,
                    'trend' => 'Moved by the recruiter',
                    'icon' => 'Users',
                    'color' => 'purple'
                ],
                [
                    'label' => 'Profile Status',
                    'value' => $profileCompleteness . '%',
                    'trend' => $profileCompleteness === 100 ? 'Complete' : 'Incomplete',
                    'icon' => 'TrendingUp',
                    'color' => 'orange'
                ]
            ],
            'activity' => $recentActivity
        ]);
    }
}
