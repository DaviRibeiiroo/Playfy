<?php

use App\Http\Controllers\AlbunsController;
use App\Http\Controllers\ArtistasController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\MusicaController;
use App\Http\Controllers\PlaylistController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\EmailController;

// Públicas

Route::post('/register', [UserController::class, 'register']);
Route::post('/login', [UserController::class, 'login']);

Route::apiResource('artistas', ArtistasController::class)
    ->only(['index'])->parameters(['artistas' => 'artista']);
Route::apiResource('albuns', AlbunsController::class)
    ->only(['index'])->parameters(['albuns' => 'album']);
Route::apiResource('musicas', MusicaController::class)
    ->only(['index', 'show'])->parameters(['musicas' => 'musica']);

Route::get("send-mail", [EmailController::class, 'index']);

// Protegidas
 
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [UserController::class, 'logout']);

    Route::apiResource('artistas', ArtistasController::class)
        ->except(['index'])->parameters(['artistas' => 'artista']);
    Route::apiResource('albuns', AlbunsController::class)
        ->except(['index'])->parameters(['albuns' => 'album']);
    Route::apiResource('musicas', MusicaController::class)
        ->except(['index'])->parameters(['musicas' => 'musica']);

    Route::apiResource('playlists', PlaylistController::class);
    Route::post('playlists/{playlist}/songs', [PlaylistController::class, 'addSong']);
});