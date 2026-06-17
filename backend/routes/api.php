<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BetController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\CommentController;
use App\Http\Controllers\Api\MarketController;
use App\Http\Controllers\Api\RankingController;
use Illuminate\Support\Facades\Route;

Route::get('/categories', [CategoryController::class, 'index']);
Route::get('/markets', [MarketController::class, 'index']);
Route::get('/markets/{market}', [MarketController::class, 'show']);
Route::get('/markets/{market}/comments', [CommentController::class, 'index']);
Route::get('/rankings', [RankingController::class, 'index']);

Route::middleware('throttle:auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);

    Route::post('/markets', [MarketController::class, 'store']);
    Route::post('/markets/{market}/bets', [BetController::class, 'store']);
    Route::post('/markets/{market}/comments', [CommentController::class, 'store']);
});
