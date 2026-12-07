<?php

namespace App\Http\Controllers;

use App\Http\Requests\SongRequest;
use App\Models\Song;
use Illuminate\Http\Request;

class MusicaController extends Controller
{
    public function index(){
        $song = Song::with("playlists")->paginate(15)->get();
        return response()->json($song, 200);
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
        $song = Song::findORFail($id);
        $song->update($request->validated());
        return response()->json($song, 200);
    }
}