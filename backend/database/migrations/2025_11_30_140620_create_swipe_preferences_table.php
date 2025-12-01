<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('swipe_preferences', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->json('preferred_locations')->nullable();
            $table->json('preferred_types')->nullable();
            $table->integer('preferred_salary_min')->nullable();
            $table->integer('preferred_salary_max')->nullable();
            $table->boolean('remote_preference')->default(false);
            $table->json('keywords')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('swipe_preferences');
    }
};
