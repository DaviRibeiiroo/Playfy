<?php

namespace App\Http\Controllers;

use App\Http\Requests\ArtistasRequest;
use App\Models\Artistas;
use Illuminate\Http\Request;

class ArtistasController extends Controller
{

    public function store(ArtistasRequest $request)
    {
        $novoArtista = Artistas::create($request->validated());
        return response()->json($novoArtista, 201);
    }
 
    public function index()
    {
        $artista = Artistas::with("albums")->paginate(15)->get();
        return response()->json($artista, 200);
    }

    public function show($id)
    {
        $artista = Artistas::with('albums')->findOrFail($id);
        return response()->json($artista, 201);
    }

    public function update(Request $request, int $id)
    {
        $artista = Artistas::findORFail($id);
        $artista->update($request->validated());
        return response()->json($artista, 200);
    }

    public function destroy(int $id)
    {
        $artista = Artistas::findOrFail($id);
        $artista->delete();
        return response()->json(["mensagem" => "apagado com sucesso"], 200);
    }
}