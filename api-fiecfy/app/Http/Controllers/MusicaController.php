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
        $dbconnect = Song::create($request->all());
        return response()->json($dbconnect, 201);
    }

    public function destroy($id){
        $deletar = Song::findOrFail($id)->delete();
        return response()->json([$deletar], 200);
    }

    public function update(Request $request, int $id)
    {
        $song = Song::findOrFail($id);
        $song->update($request->validated());
        return response()->json($song, 200);
    }
}