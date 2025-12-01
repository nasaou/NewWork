<?php

namespace App\Services;

use App\Models\Job;
use App\Models\User;
use App\Models\JobMatch;

class MatchingService
{
    public function calculateAndSave(Job $job, User $candidate): JobMatch
    {
        $score = $this->calculateMatch($job, $candidate);

        return JobMatch::updateOrCreate(
            [
                'job_id' => $job->id,
                'candidate_id' => $candidate->id,
            ],
            [
                'score' => $score,
                'origin' => 'auto',
            ]
        );
    }

    public function calculateMatch(Job $job, User $candidate): float
    {
        return $this->calculateMatchDetails($job, $candidate)['score'];
    }

    public function calculateMatchDetails(Job $job, User $candidate): array
    {
        $score = 0;
        $breakdown = [
            'skills' => ['score' => 0, 'matches' => [], 'missing' => []],
            'experience' => ['score' => 0, 'details' => ''],
            'location' => ['score' => 0, 'details' => ''],
            'education' => ['score' => 0, 'details' => ''],
        ];

        $profile = $candidate->candidateProfile;

        if (!$profile) {
            return ['score' => 0, 'breakdown' => $breakdown];
        }

        // 1. Skills Match (50%)
        $jobSkills = $this->normalizeSkills($job->skills);
        $candidateSkills = $this->normalizeSkills($profile->skills);

        if (!empty($jobSkills)) {
            $matchingSkills = array_intersect($jobSkills, $candidateSkills);
            $missingSkills = array_diff($jobSkills, $candidateSkills);

            $skillMatchRatio = count($matchingSkills) / count($jobSkills);
            $skillScore = min(1, $skillMatchRatio) * 50;

            $score += $skillScore;
            $breakdown['skills'] = [
                'score' => round($skillScore, 1),
                'matches' => array_values($matchingSkills),
                'missing' => array_values($missingSkills),
                'total_job_skills' => count($jobSkills)
            ];
        } else {
            // Fallback: Check if candidate skills appear in description
            // This is harder to return detailed matches for, but we'll try
            $descMatchScore = $this->keywordMatch($job->description, $candidateSkills);
            $skillScore = $descMatchScore * 50;
            $score += $skillScore;
            $breakdown['skills'] = [
                'score' => round($skillScore, 1),
                'matches' => [], // We don't know exactly which ones matched in description easily without refactoring keywordMatch
                'missing' => [],
                'note' => 'Matched based on profile skills found in job description'
            ];
        }

        // 2. Experience/Role Match (30%)
        // Check if Job Title words appear in Candidate Summary or Experience
        $textToSearch = strtolower($profile->summary . ' ' . json_encode($profile->experience));
        $jobTitle = strtolower($job->title);
        $experienceScore = 0;
        $experienceDetails = "";

        if (strpos($textToSearch, $jobTitle) !== false) {
            $experienceScore = 30;
            $experienceDetails = "Exact job title match found in profile.";
        } else {
            // Partial match
            $words = array_filter(explode(' ', $jobTitle), function ($w) {
                return strlen($w) > 3;
            });
            $matchCount = 0;
            $totalWords = count($words);

            if ($totalWords > 0) {
                $matchedWords = [];
                foreach ($words as $word) {
                    if (strpos($textToSearch, $word) !== false) {
                        $matchCount++;
                        $matchedWords[] = $word;
                    }
                }
                $experienceScore = ($matchCount / $totalWords) * 30;
                $experienceDetails = "Partial match on title keywords: " . implode(', ', $matchedWords);
            } else {
                $experienceDetails = "No relevant title keywords found.";
            }
        }
        $score += $experienceScore;
        $breakdown['experience'] = [
            'score' => round($experienceScore, 1),
            'details' => $experienceDetails
        ];

        // 3. Location/Education (20%)
        $locationScore = 0;
        $locationDetails = [];

        // Location (10%)
        if (stripos($job->location, 'Remote') !== false) {
            $locationScore += 10;
            $locationDetails[] = "Job is Remote.";
        } elseif (stripos($textToSearch, strtolower($job->location)) !== false) {
            $locationScore += 10;
            $locationDetails[] = "Location match found.";
        } else {
            // Check preferences if available
            $preferences = $candidate->swipePreference;
            if ($preferences && $preferences->preferred_locations) {
                foreach ($preferences->preferred_locations as $prefLoc) {
                    if (stripos($job->location, $prefLoc) !== false) {
                        $locationScore += 10;
                        $locationDetails[] = "Preferred location match.";
                        break;
                    }
                }
            }
        }

        // Education (10%)
        if (!empty($profile->education)) {
            $locationScore += 10;
            $locationDetails[] = "Education history present.";
        }

        $score += $locationScore;
        $breakdown['location'] = [ // Combined Location & Education in breakdown key for simplicity or split? 
            // Let's split them in the structure for clarity if we want, but the logic grouped them.
            // I'll keep them under 'qualifications' or similar, or just 'location_education'
            'score' => round($locationScore, 1),
            'details' => implode(' ', $locationDetails)
        ];

        return [
            'score' => min(100, round($score)),
            'breakdown' => $breakdown
        ];
    }

    private function normalizeSkills($skills): array
    {
        if (empty($skills))
            return [];

        if (is_string($skills)) {
            $skills = json_decode($skills, true);
        }

        if (!is_array($skills)) {
            return [];
        }

        return array_map(function ($s) {
            return strtolower(trim($s));
        }, $skills);
    }

    private function keywordMatch($text, $keywords): float
    {
        if (empty($keywords))
            return 0;

        $text = strtolower($text);
        $matches = 0;
        foreach ($keywords as $keyword) {
            if (strpos($text, $keyword) !== false) {
                $matches++;
            }
        }

        if ($matches == 0)
            return 0;

        return min(1, $matches / max(1, count($keywords) * 0.5));
    }
}
