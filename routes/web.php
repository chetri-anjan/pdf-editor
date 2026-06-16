<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('home');
});

Route::get('/pdf-viewer', function () {
    return view('pdf-viewer');
});