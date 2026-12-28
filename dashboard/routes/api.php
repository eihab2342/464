<?php

use App\Http\Controllers\StudioController;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Route;

Route::get('/site', [StudioController::class, 'site']);

/* Create (or set the password of) a CMS admin on a server with no shell access.
   Guarded by a secret token whose hash is in config/app.php, so the token is
   never in the repo. Call: /api/setup?token=...&email=...&password=... */
Route::match(['get', 'post'], '/setup', function (Request $request) {
    abort_unless(hash_equals(config('app.setup_hash'), hash('sha256', (string) $request->input('token'))), 404);
    $data = $request->validate(['email' => 'required|email', 'password' => 'required|string|min:8']);
    $user = User::updateOrCreate(
        ['email' => $data['email']],
        ['name' => 'CMS Administrator', 'password' => Hash::make($data['password'])],
    );

    return ['ok' => true, 'email' => $user->email];
});
