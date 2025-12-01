<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SwipePreference extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'preferred_locations',
        'preferred_types',
        'preferred_salary_min',
        'preferred_salary_max',
        'remote_preference',
        'keywords',
    ];

    protected $casts = [
        'preferred_locations' => 'array',
        'preferred_types' => 'array',
        'keywords' => 'array',
        'remote_preference' => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
