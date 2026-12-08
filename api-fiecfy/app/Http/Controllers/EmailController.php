<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use App\Mail\WelcomeUserMail;

class EmailController extends Controller
{
    public function index(Request $request)
{
    try {
        Mail::to("davi41934@fiec.edu.br")->send(new WelcomeUserMail());
        return "E-mail enviado com sucesso!";
    } catch (\Exception $e) {
        dd([
            'erro' => $e->getMessage(),
            'arquivo' => $e->getFile(),
            'linha' => $e->getLine(),
        ]);
    }
}
}