<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MusicaController;
use App\Http\Controllers\PlaylistController;
use App\Http\Controllers\AlbunsController;
use App\Http\Controllers\ArtistasController;
use App\Http\Controllers\UserController;


Route::apiResource('artistas', ArtistasController::class)
    ->parameters(['artistas' => 'artista']);

Route::apiResource('albuns', AlbunsController::class)
    ->parameters(['albuns' => 'album']);

Route::apiResource('musicas', MusicaController::class)
    ->parameters(['musicas' => 'musica']);

Route::apiResource('playlists', PlaylistController::class);

Route::post('playlists/{playlist}/songs', [PlaylistController::class, 'addSong']);

Route::post('/login', [UserController ::class, 'Logar']);

Route::middleware("auth:sanctum")->prefix("Artistas")->group(function () {
    Route::post('');
});