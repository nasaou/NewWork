<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Job extends Model
{
    use HasFactory;

    protected $fillable = [
        'recruiter_id',
        'title',
        'company',
        'location',
        'employment_type',
        'description',
        'salary_min',
        'salary_max',
        'status',
        'skills',
    ];

    protected $casts = [
        'skills' => 'array',
    ];

    public function recruiter()
    {
        return $this->belongsTo(User::class, 'recruiter_id');
    }

    public function applications()
    {
        return $this->hasMany(Application::class);
    }

    public function swipes()
    {
        return $this->hasMany(JobSwipe::class);
    }

    public function matches()
    {
        return $this->hasMany(JobMatch::class);
    }
}
