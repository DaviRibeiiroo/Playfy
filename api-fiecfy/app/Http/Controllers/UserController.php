<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class UserController extends Controller
{
    public function login(Request $request){
        $dados = $request->validated([
            "email"=>"required|email",
            "senha"=>"required|min:8"
        ]);
        if (!Auth::attempt($dados)){
            return response()->json(['error'=> "email ou senha Errados!"], 400);
        }
        $user = User::whereEmail($request['email'])->firstOrFail();

        if(!$user){
            return response()->json([
                "error" => "Falha no Login, tente novamente"
            ], 500);
        }

        $token = $user->createToken('auth-token')->plainTextToken;

        return response()->json([
            'tkn' => $token,
            'data' => $user
        ]);
    }

}
