<?php

namespace App\Http\Controllers;

use App\Models\Playlist;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use App\Http\Requests\PlaylistRequest;

class PlaylistController extends Controller
{
    public function index(Request $request)
    {
        $playlistt = Playlist::with("user")->when($request->search, fn($q, $s) => $q->where('name', 'like', "%{$s}%"))->paginate(15)->get();
        return response()->json($playlistt, 200);
    }

    public function store(PlaylistRequest $request){
        $playlistPost = Playlist::create();
        $nome = $request->input('nome_playlist');
        $dados = $request->all();
        return response()->json(['recebido' => $dados], 201);
    }

    public function destroy($id)
    {
        $playlist = Playlist::findOrFail($id)->delete();
        return response()->json(['ID' => $id . " Removido"], 200);
    }

    public function update(Request $request, $id)
    {
        $playlist = Playlist::update($request->validated());
        return response()->json($playlist);
    }

    public function addSong(Request $request, $id)
    {
        $playlist = Playlist::findOrFail($id);
        $playlist->songs()->syncWithoutDetaching($request->song_id);
        return response()->json($playlist->load('songs'));
    }
}
