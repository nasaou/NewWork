<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Application;
use App\Models\Job;
use App\Models\User;

class ApplicationFactory extends Factory
{
    protected $model = Application::class;

    public function definition(): array
    {
        return [
            'job_id' => Job::factory(),
            'candidate_id' => User::factory()->state(['role' => 'candidate']),
            'status' => fake()->randomElement(['applied', 'shortlisted', 'rejected', 'hired']),
            'profile_snapshot' => [], // Can be filled in Seeder or omitted
        ];
    }
}
