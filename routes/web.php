<?php

use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Route;
use AndyJamesWhite\LaravelTailwindThemes\Http\Middleware\ResolveThemeContext;

Route::get('/', function () {
    return view('welcome');
});


// Route::get('/theme/{name}', function ($name) {
//     $manifest = json_decode(File::get(public_path('build/themes/manifest.json')), true);
//     abort_unless(isset($manifest['themes'][$name]), 404);
//     $css = $manifest['themes'][$name]['css'];
//     return view('theme', compact('css','name'));
// });

// Simple views to inspect theme output
Route::get('/theme/default', fn() => view('theme'))->name('theme.default');
Route::get('/theme/admin', fn() => view('theme'))->name('theme.admin');

Route::get('/_ltt_probe', function (\Illuminate\Http\Request $r) {
    return [
        'context' => $r->attributes->get(ResolveThemeContext::CTX),
        'theme'   => $r->attributes->get(ResolveThemeContext::ATTR),
    ];
});
