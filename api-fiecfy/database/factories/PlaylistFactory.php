<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\User;

class PlaylistFactory extends Factory
{
    public function definition(): array{
    return [
        'user_id' => User::factory(),
        'name' => fake()->words(3, true),
        'public' => fake()->boolean(),
        ];
    }
}
