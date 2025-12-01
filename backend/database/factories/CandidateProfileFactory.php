<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\CandidateProfile;
use App\Models\User;

class CandidateProfileFactory extends Factory
{
    protected $model = CandidateProfile::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory()->state(['role' => 'candidate']),
            'summary' => fake()->paragraph(),
            'skills' => fake()->randomElements(['React', 'Vue', 'Angular', 'Node.js', 'PHP', 'Laravel', 'Python', 'Java'], 5),
            'experience' => [
                [
                    'id' => fake()->uuid(),
                    'role' => fake()->jobTitle(),
                    'company' => fake()->company(),
                    'duration' => fake()->numberBetween(1, 5) . ' years',
                    'description' => fake()->sentence(),
                ],
                [
                    'id' => fake()->uuid(),
                    'role' => fake()->jobTitle(),
                    'company' => fake()->company(),
                    'duration' => fake()->numberBetween(1, 3) . ' years',
                    'description' => fake()->sentence(),
                ]
            ],
            'education' => [
                [
                    'id' => fake()->uuid(),
                    'degree' => 'BSc Computer Science',
                    'institution' => fake()->company(),
                    'year' => fake()->year(),
                ]
            ],
            'certificates' => [],
            'languages' => ['English', 'Spanish'],
            'other_sections' => [],
            'preferences' => [
                'locations' => [fake()->city()],
                'job_types' => ['full-time', 'remote'],
            ],
        ];
    }
}
