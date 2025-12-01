<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CandidateProfile extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'summary',
        'skills',
        'experience',
        'education',
        'certificates',
        'languages',
        'other_sections',
        'preferences',
    ];

    protected $casts = [
        'skills' => 'array',
        'experience' => 'array',
        'education' => 'array',
        'certificates' => 'array',
        'languages' => 'array',
        'other_sections' => 'array',
        'preferences' => 'array',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function isComplete(): bool
    {
        // Basic required sections: summary, skills, experience, education
        // Check if they are present and not empty
        if (empty($this->summary))
            return false;
        if (empty($this->skills))
            return false;

        // For array fields, check if they have at least one item
        if (empty($this->experience) || count($this->experience) === 0)
            return false;
        if (empty($this->education) || count($this->education) === 0)
            return false;

        return true;
    }
}
