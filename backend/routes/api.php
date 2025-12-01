<?php

use App\Http\Controllers\ApplicationController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ChatController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\JobController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\SwipeController;
use App\Http\Controllers\StatsController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);
    });
});

Route::middleware('auth:sanctum')->group(function () {
    // Dashboard
    Route::get('/dashboard/stats', [DashboardController::class, 'stats']);
    Route::get('/stats/overview', [StatsController::class, 'overview']);

    // Jobs
    Route::get('/my-jobs', [JobController::class, 'myJobs']);
    Route::get('/jobs', [JobController::class, 'index']);
    Route::get('/jobs/{id}', [JobController::class, 'show']);
    Route::post('/jobs', [JobController::class, 'store']);
    Route::put('/jobs/{id}', [JobController::class, 'update']);
    Route::delete('/jobs/{id}', [JobController::class, 'destroy']);
    Route::get('/jobs/{id}/applications', [JobController::class, 'applications']);
    Route::get('/jobs/{id}/likes', [JobController::class, 'likes']);
    Route::get('/jobs/{id}/matches', [JobController::class, 'matchCandidates']);
    Route::put('/jobs/{id}/matches/{candidateId}', [JobController::class, 'updateMatchStatus']);
    Route::get('/recruiter/shortlisted', [JobController::class, 'shortlistedCandidates']);

    // Profile
    Route::get('/me/profile', [ProfileController::class, 'show']);
    Route::put('/me/profile', [ProfileController::class, 'update']);

    // Applications
    Route::get('/applications', [ApplicationController::class, 'index']);
    Route::post('/applications', [ApplicationController::class, 'store']);
    Route::put('/applications/{id}', [ApplicationController::class, 'update']);
    Route::get('/jobs/{jobId}/candidates/{candidateId}/application', [ApplicationController::class, 'showByJobAndCandidate']);

    // Swipes & Recommendations
    Route::post('/swipes', [SwipeController::class, 'store']);
    Route::get('/me/swipes', [SwipeController::class, 'index']);
    Route::get('/recommendations/jobs', [SwipeController::class, 'recommendations']);

    // Chat
    Route::get('/conversations', [ChatController::class, 'index']);
    Route::post('/conversations/initiate', [ChatController::class, 'initiate']);
    Route::get('/conversations/{conversation}', [ChatController::class, 'show']);
    Route::post('/conversations/{conversation}/messages', [ChatController::class, 'store']);
});
