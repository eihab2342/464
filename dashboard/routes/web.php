<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\StudioController;
use Illuminate\Support\Facades\Route;

Route::redirect('/', '/admin');
Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthController::class, 'login'])->name('login');
    Route::post('/login', [AuthController::class, 'authenticate'])->middleware('throttle:5,1');
});
Route::middleware('auth')->prefix('admin')->name('cms.')->group(function () {
    Route::get('/', [StudioController::class, 'index'])->name('home');
    Route::get('/preview', [StudioController::class, 'preview'])->name('preview');
    Route::post('/studio/save', [StudioController::class, 'save'])->name('save');
    Route::post('/restore/{revision}', [StudioController::class, 'restore'])->whereNumber('revision')->name('restore');
    Route::get('/media', [StudioController::class, 'media'])->name('media');
    Route::post('/media', [StudioController::class, 'upload'])->name('upload');
    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
});
