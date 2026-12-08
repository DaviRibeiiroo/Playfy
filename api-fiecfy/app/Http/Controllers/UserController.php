<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\Http\Requests\UserRequest;
use App\Http\Resources\UserResource;
use App\Mail\WelcomeUserMail;
use Illuminate\Support\Facades\Mail;

class UserController extends Controller
{
    public function register(UserRequest $request)
    {
        $user = User::create($request->validated());
        try {
            Mail::to($user)->send(new WelcomeUserMail($user));
        } catch (\Throwable $e) {
            report($e);
        }
        $token = $user->createToken('api-token')->plainTextToken;
        return response()->json(['user' => new UserResource($user), 'token' => $token], 201);
    }

    public function login(Request $request){
    $dados = $request->validate([
        'email' => 'required|email',
        'password' => 'required|string',
    ]);

    $user = User::where('email', $dados['email'])->first();

    if (! $user || ! Hash::check($dados['password'], $user->password)) {
        return response()->json(['message' => 'Email ou senha errados'], 401);
    }

    $token = $user->createToken('api-token')->plainTextToken;

    return response()->json(['user' => new UserResource($user), 'token' => $token]);
    }

    public function logout(Request $request){  
    $request->user()->currentAccessToken()->delete();
    return response()->json(['message' => 'Logout realizado']);
    }

}