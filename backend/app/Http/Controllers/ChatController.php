<?php

namespace App\Http\Controllers;

use App\Models\Conversation;
use App\Models\Message;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ChatController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        
        $conversations = Conversation::query()
            ->where('recruiter_id', $user->id)
            ->orWhere('candidate_id', $user->id)
            ->with(['job:id,title,company', 'recruiter:id,name', 'candidate:id,name'])
            ->orderByDesc('last_message_at')
            ->get()
            ->map(function ($conversation) use ($user) {
                $isRecruiter = $conversation->recruiter_id === $user->id;
                return [
                    'id' => $conversation->id,
                    'job' => $conversation->job,
                    'other_user' => $isRecruiter ? $conversation->candidate : $conversation->recruiter,
                    'last_message_at' => $conversation->last_message_at,
                    'unread_count' => $conversation->messages()
                        ->where('sender_id', '!=', $user->id)
                        ->whereNull('read_at')
                        ->count(),
                ];
            });

        return response()->json($conversations);
    }

    public function show(Request $request, Conversation $conversation)
    {
        $user = $request->user();
        
        if ($conversation->recruiter_id !== $user->id && $conversation->candidate_id !== $user->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        // Mark messages as read
        $conversation->messages()
            ->where('sender_id', '!=', $user->id)
            ->whereNull('read_at')
            ->update(['read_at' => now()]);

        $messages = $conversation->messages()
            ->with('sender:id,name')
            ->orderBy('created_at', 'asc')
            ->get();

        return response()->json($messages);
    }

    public function store(Request $request, Conversation $conversation)
    {
        $user = $request->user();

        if ($conversation->recruiter_id !== $user->id && $conversation->candidate_id !== $user->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'content' => 'nullable|string',
            'type' => 'required|in:text,file,system',
            'metadata' => 'nullable|array',
        ]);

        $message = $conversation->messages()->create([
            'sender_id' => $user->id,
            'content' => $validated['content'],
            'type' => $validated['type'],
            'metadata' => $validated['metadata'] ?? null,
        ]);

        $conversation->update(['last_message_at' => now()]);

        return response()->json($message->load('sender:id,name'));
    }

    public function initiate(Request $request)
    {
        $user = $request->user();
        
        // Only recruiters can initiate? Or systems?
        // The prompt says "recruiters initiate contact".
        
        $validated = $request->validate([
            'job_id' => 'required|exists:jobs,id',
            'candidate_id' => 'required|exists:users,id',
        ]);

        // Check if conversation exists
        $conversation = Conversation::where('job_id', $validated['job_id'])
            ->where('recruiter_id', $user->id)
            ->where('candidate_id', $validated['candidate_id'])
            ->first();

        if (!$conversation) {
            $conversation = Conversation::create([
                'job_id' => $validated['job_id'],
                'recruiter_id' => $user->id,
                'candidate_id' => $validated['candidate_id'],
                'last_message_at' => now(),
            ]);
        }

        return response()->json($conversation);
    }
}
