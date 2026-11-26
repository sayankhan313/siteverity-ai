<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\DB;

Route::get('/health', function () {
    try {
        DB::select('SELECT 1');

        return response()->json([
            'application' => 'SiteVerity',
            'status' => 'online',
            'database' => 'connected',
        ]);
    } catch (\Throwable $e) {
        report($e);

        return response()->json([
            'application' => 'SiteVerity',
            'status' => 'degraded',
            'database' => 'disconnected',
        ], 503);
    }
});
