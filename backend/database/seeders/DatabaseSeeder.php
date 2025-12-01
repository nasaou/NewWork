<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Job;
use App\Models\Application;
use App\Models\CandidateProfile;
use App\Models\Conversation;
use App\Models\Message;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Create specific Recruiter account
        $recruiter = User::firstOrCreate(
            ['email' => 'recruiter@newwork.com'],
            [
                'name' => 'John Recruiter',
                'password' => Hash::make('password'),
                'role' => 'recruiter',
            ]
        );

        // 2. Create specific Candidate account
        $candidate = User::firstOrCreate(
            ['email' => 'candidate@newwork.com'],
            [
                'name' => 'Jane Candidate',
                'password' => Hash::make('password'),
                'role' => 'candidate',
            ]
        );

        // Create profile for the main candidate
        CandidateProfile::firstOrCreate(
            ['user_id' => $candidate->id],
            [
                'summary' => 'Experienced software developer with a passion for building scalable applications.',
                'skills' => ['React', 'Laravel', 'PHP', 'JavaScript', 'TypeScript'],
                'experience' => [
                    [
                        'id' => '1',
                        'role' => 'Senior Developer',
                        'company' => 'Tech Corp',
                        'duration' => '3 years',
                        'description' => 'Led a team of developers...'
                    ]
                ],
                'education' => [
                    [
                        'id' => '1',
                        'degree' => 'BSc Computer Science',
                        'institution' => 'University of Tech',
                        'year' => '2018'
                    ]
                ],
                'languages' => ['English'],
                'preferences' => ['locations' => ['Remote', 'New York']]
            ]
        );

        // 3. Create a bunch of random Recruiters (10)
        $recruiters = User::factory(10)->state(['role' => 'recruiter'])->create();

        // 4. Create a bunch of random Candidates (20) with profiles
        $candidates = User::factory(20)->state(['role' => 'candidate'])->create()->each(function ($u) {
            CandidateProfile::factory()->create(['user_id' => $u->id]);
        });

        // 5. Create Jobs for the main recruiter
        $mainRecruiterJobs = Job::factory(5)->create(['recruiter_id' => $recruiter->id]);

        // 6. Create Jobs for random recruiters
        foreach ($recruiters as $r) {
            Job::factory(rand(1, 3))->create(['recruiter_id' => $r->id]);
        }

        // 7. Create Applications
        // Main candidate applies to some jobs
        $allJobs = Job::all();
        foreach ($allJobs->random(5) as $job) {
            Application::firstOrCreate([
                'job_id' => $job->id,
                'candidate_id' => $candidate->id,
            ], [
                'status' => 'applied',
                'profile_snapshot' => []
            ]);
        }

        // Random candidates apply to main recruiter's jobs
        foreach ($candidates as $c) {
            foreach ($mainRecruiterJobs->random(rand(0, 2)) as $job) {
                Application::create([
                    'job_id' => $job->id,
                    'candidate_id' => $c->id,
                    'status' => fake()->randomElement(['applied', 'shortlisted', 'rejected']),
                    'profile_snapshot' => []
                ]);
            }
        }

        // 8. Create a Conversation between main Recruiter and main Candidate
        // Find a job where main candidate applied to main recruiter (if any)
        // Or just force create one
        $commonJob = Job::factory()->create([
            'recruiter_id' => $recruiter->id,
            'title' => 'Full Stack Developer (Discussion)',
        ]);
        
        Application::create([
             'job_id' => $commonJob->id,
             'candidate_id' => $candidate->id,
             'status' => 'shortlisted'
        ]);

        $conversation = Conversation::create([
            'job_id' => $commonJob->id,
            'candidate_id' => $candidate->id,
            'recruiter_id' => $recruiter->id,
        ]);

        Message::create([
            'conversation_id' => $conversation->id,
            'sender_id' => $recruiter->id,
            'content' => 'Hi Jane, I saw your profile and I am impressed. When can we chat?',
            'type' => 'text',
        ]);

        Message::create([
            'conversation_id' => $conversation->id,
            'sender_id' => $candidate->id,
            'content' => 'Hi John, thanks for reaching out! I am available tomorrow.',
            'type' => 'text',
        ]);
    }
}
