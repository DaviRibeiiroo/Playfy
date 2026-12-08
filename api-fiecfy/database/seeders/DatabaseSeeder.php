<?php

namespace Database\Seeders;

use App\Models\Albuns;
use App\Models\Artistas;
use App\Models\Playlist;
use App\Models\Song;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void{
        $user = User::factory()->create([
            'name' => 'Usuário Teste',
            'email' => 'teste@playfy.com',
            'password' => '12345678',
        ]);

        $artistas = Artistas::factory(5)->create();
        $albuns = Albuns::factory(15)->recycle($artistas)->create();
        $songs = Song::factory(60)->recycle($albuns)->create();

        Playlist::factory(3)->create(['user_id' => $user->id])
            ->each(fn ($p) => $p->songs()->attach($songs->random(8)->pluck('id')));
    }
}