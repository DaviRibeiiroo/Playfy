<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function (){
    return ['sistema' => 'Playfy API', 'status' => 'online'];
    });