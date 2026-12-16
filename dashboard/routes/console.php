<?php

use App\Models\User;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Hash;

use function Laravel\Prompts\password;
use function Laravel\Prompts\text;

Artisan::command('cms:admin {email?}', function () {
    $email = $this->argument('email') ?: text('Admin email', required: true, validate: ['email']);
    $secret = password('Password (12+ characters)', required: true, validate: ['min:12']);
    if (User::where('email', $email)->exists()) {
        $this->error('Account already exists.');

        return;
    }
    User::create(['name' => 'CMS Administrator', 'email' => $email, 'password' => Hash::make($secret)]);
    $this->info('Administrator created.');
})->purpose('Create a CMS administrator with an interactive private password');
