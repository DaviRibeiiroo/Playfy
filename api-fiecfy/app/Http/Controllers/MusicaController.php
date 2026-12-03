<?php

namespace App\Http\Controllers;

use App\Models\Song;
use Illuminate\Http\Request;

class MusicaController extends Controller
{
    public function index(){
        $song = Song::paginate()->get();
        return response()->json($song, 200);
    }
    
    public function store(Request $request){
        $dbconnect = Song::create($request->all());
        return response()->json($dbconnect, 201);
    }

    public function destroy($id){
        $deletar = Song::findOrFail($id)->delete();
        return response()->json([$deletar], 200);
    }

    
}