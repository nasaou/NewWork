<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ProfileController extends Controller
{
    public function show(Request $request)
    {
        $user = $request->user();

        if ($user->role !== 'candidate') {
            abort(403, 'Only candidates have profiles.');
        }

        $profile = $user->candidateProfile;
        $profile->preferences = $user->swipePreference;

        return $profile;
    }

    public function update(Request $request)
    {
        $user = $request->user();

        if ($user->role !== 'candidate') {
            abort(403, 'Only candidates have profiles.');
        }

        $validated = $request->validate([
            'summary' => 'nullable|string',
            'skills' => 'nullable|array',
            'experience' => 'nullable|array',
            'education' => 'nullable|array',
            'preferences' => 'nullable|array',
            'preferences.preferred_salary_min' => 'nullable|integer',
            'preferences.preferred_salary_max' => 'nullable|integer',
            'preferences.preferred_locations' => 'nullable|array',
            'preferences.remote_preference' => 'nullable|boolean',
        ]);

        $profile = $user->candidateProfile;
        $profile->update($request->only(['summary', 'skills', 'experience', 'education']));

        if ($request->has('preferences')) {
            $user->swipePreference()->updateOrCreate(
                ['user_id' => $user->id],
                $request->input('preferences')
            );
        }

        $profile->preferences = $user->swipePreference;

        return $profile;
    }
}
