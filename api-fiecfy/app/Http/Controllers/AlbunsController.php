<?php

namespace App\Http\Controllers;

use App\Http\Requests\AlbunsRequest;
use App\Http\Resources\AlbumResource;
use App\Models\Albuns;
use Illuminate\Http\Request;

class AlbunsController extends Controller
{
    public function index(Request $request)
    {
        $albuns = Albuns::with('artista')->when($request->search, fn ($q, $s) => $q->where('title', 'like', "%{$s}%"))->paginate(15);
        return AlbumResource::collection($albuns);
    }

    public function show(Albuns $album)
    {
        return new AlbumResource($album->load('artista', 'songs'));
    }

    public function store(AlbunsRequest $request){

        $dados = $request->safe()->except('cover');
        if ($request->hasFile('cover')) {
            $dados['cover_image'] = $request->file('cover')->store('capas', 'public');
            }
        $album = Albuns::create($dados);
        return (new AlbumResource($album->load('artista')))->response()->setStatusCode(201);
    }

    public function update(AlbunsRequest $request, Albuns $album){
        $dados = $request->safe()->except('cover');
        if ($request->hasFile('cover')) {
            $dados['cover_image'] = $request->file('cover')->store('capas', 'public');
            }
        $album->update($dados);
        return new AlbumResource($album->load('artista'));
    }

    public function destroy(Albuns $album){
        $album->delete();
        return response()->json(['message' => 'Álbum removido']);
    }
}