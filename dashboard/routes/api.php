<?php

use App\Http\Controllers\StudioController;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Route;

Route::get('/site', [StudioController::class, 'site']);

/* One-time bootstrap of the first admin, for a server with no shell access.
   Inert the moment any admin exists, so it is safe on a public repo.
   Call once: /api/setup?password=... (email defaults to admin@646.qa). */
Route::match(['get', 'post'], '/setup', function (Request $request) {
    abort_if(User::exists(), 403, 'Already set up.');
    $data = $request->validate(['email' => 'nullable|email', 'password' => 'required|string|min:8']);
    User::create([
        'name' => 'CMS Administrator',
        'email' => $data['email'] ?? 'admin@646.qa',
        'password' => Hash::make($data['password']),
    ]);

    return ['ok' => true, 'email' => $data['email'] ?? 'admin@646.qa'];
});
