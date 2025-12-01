<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Job;
use App\Models\User;

class JobFactory extends Factory
{
    protected $model = Job::class;

    public function definition(): array
    {
        $titles = [
            'Senior Frontend Developer',
            'Full Stack Engineer',
            'Backend Developer (PHP)',
            'React Native Developer',
            'DevOps Engineer',
            'Product Manager',
            'UI/UX Designer',
            'Data Scientist',
            'Machine Learning Engineer',
            'QA Engineer'
        ];

        $skills = ['React', 'Vue', 'PHP', 'Laravel', 'Node.js', 'Python', 'AWS', 'Docker', 'TypeScript', 'SQL'];

        return [
            'recruiter_id' => User::factory()->state(['role' => 'recruiter']),
            'title' => fake()->randomElement($titles),
            'company' => fake()->company(),
            'location' => fake()->city() . ', ' . fake()->country(),
            'employment_type' => fake()->randomElement(['full-time', 'part-time', 'contract', 'remote']),
            'description' => fake()->paragraphs(3, true),
            'salary_min' => fake()->numberBetween(50000, 90000),
            'salary_max' => fake()->numberBetween(100000, 180000),
            'status' => 'active',
            'skills' => fake()->randomElements($skills, fake()->numberBetween(3, 6)),
        ];
    }
}
