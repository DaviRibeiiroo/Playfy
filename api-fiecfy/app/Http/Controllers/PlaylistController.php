<?php

namespace App\Http\Controllers;

use App\Http\Requests\PlaylistRequest;
use App\Models\Playlist;
use Illuminate\Http\Request;

class PlaylistController extends Controller
{
    public function index(Request $request){
        $playlists = $request->user()->playlists()->withCount('songs')->when($request->search, fn ($q, $s) => $q->where('name', 'like', "%{$s}%"))->paginate(15);
        return response()->json($playlists);
    }

    public function store(PlaylistRequest $request){
        $playlist = $request->user()->playlists()->create($request->validated());
        return response()->json($playlist, 201);
    }

    public function show(Request $request, Playlist $playlist){
        $this->doDono($request, $playlist);
        return response()->json($playlist->load('songs.album'));
    }

    public function update(PlaylistRequest $request, Playlist $playlist){
        $this->doDono($request, $playlist);
        $playlist->update($request->validated());
        return response()->json($playlist);
    }

    public function destroy(Request $request, Playlist $playlist){
        $this->doDono($request, $playlist);
        $playlist->delete();
        return response()->json(['message' => 'Playlist removida']);
    }

    public function addSong(Request $request, Playlist $playlist){
        $this->doDono($request, $playlist);
        $request->validate(['song_id' => 'required|integer|exists:songs,id']);
        $playlist->songs()->syncWithoutDetaching([$request->song_id]);
        return response()->json($playlist->load('songs'));
    }

    private function doDono(Request $request, Playlist $playlist): void{
        abort_if($playlist->user_id !== $request->user()->id, 403, 'Esta playlist não é sua.');
    }
}