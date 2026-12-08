<?php

namespace App\Http\Controllers;

use App\Http\Requests\ArtistasRequest;
use App\Models\Artistas;
use Illuminate\Http\Request;

class ArtistasController extends Controller
{

    public function store(ArtistasRequest $request){
        return response()->json(Artistas::create($request->validated()), 201);
    }
 
    public function index(Request $request){
        $artistas = Artistas::with('albums')->when($request->search, fn ($q, $s) => $q->where('name', 'like', "%{$s}%"))->paginate(15);
        return response()->json($artistas);
    }

    public function show(Artistas $artista){
        return response()->json($artista->load('albums'));
    }

    public function update(ArtistasRequest $request, Artistas $artista)
    {
        $artista->update($request->validated());
        return response()->json($artista);
    }

    public function destroy(Artistas $artista){
        $artista->delete();
        return response()->json(['message' => 'Artista removido']);
    }
}