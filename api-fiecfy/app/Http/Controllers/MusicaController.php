<?php

namespace App\Http\Controllers;

use App\Http\Requests\SongRequest;
use App\Models\Song;
use Illuminate\Http\Request;
use App\Http\Resources\SongResource;

class MusicaController extends Controller
{
    public function index(Request $request){
        $songs = Song::with('album.artista')
        ->when($request->search, fn ($q, $s) => $q->where('title', 'like', "%{$s}%"))->paginate(15);

        return SongResource::collection($songs);
    }
    
    public function show(Song $musica){
        return new SongResource($musica->load('album.artista'));
    }

    public function store(SongRequest $request){
        $song = Song::create($request->validated());
        return (new SongResource($song->load('album.artista')))->response()->setStatusCode(201);
    }

    public function destroy(Song $musica){
        $musica->delete();
        return response()->json(['message' => 'Música removida']);
    }

    public function update(SongRequest $request, Song $musica){
        $musica->update($request->validated());
        return new SongResource($musica->load('album.artista'));
    }
}