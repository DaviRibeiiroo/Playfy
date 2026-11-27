<?php

namespace App\Http\Controllers;

use App\Models\Playlist;
use Illuminate\Http\Request;

class PlaylistController extends Controller
{
    public function index(){
        $playlistt = Playlist::paginate(15)->get();
        return response()->json($playlistt, 200);
    }

    public function store(Request $request){
        $playlistPost = Playlist::create();
        $nome = $request->input('nome_playlist');
        $dados = $request->all();
        return response()->json(['recebido' => $dados], 201);
    }

    public function destroy($id){
        $playlist = Playlist::findOrFail($id)->delete();
        return response()->json(['ID' => $id . " Removido"], 200);
    }

    public function update(){

    }

    public function addSong(Request $request, $id){
        $playlist = Playlist::findOrFail($id);
        $playlist->songs()->attach($request->song_id);
    }
    
}
