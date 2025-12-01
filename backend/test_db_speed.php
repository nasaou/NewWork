<?php

// Boot Laravel
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';

// Make Kernel to handle request/boot
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$start = microtime(true);

echo "Testing Database Performance...\n";
echo "-------------------------------\n";

// 1. Connection Time
try {
    \Illuminate\Support\Facades\DB::connection()->getPdo();
    $connectTime = microtime(true) - $start;
    echo "Database Connection: " . round($connectTime * 1000, 2) . " ms\n";
} catch (\Exception $e) {
    echo "Connection Failed: " . $e->getMessage() . "\n";
    exit(1);
}

// 2. Simple Query Time
$queryStart = microtime(true);
\Illuminate\Support\Facades\DB::select('select 1');
$queryTime = microtime(true) - $queryStart;
echo "Simple Select (select 1): " . round($queryTime * 1000, 2) . " ms\n";

// 3. User Query Time (simulating Auth check)
$userStart = microtime(true);
\App\Models\User::first();
$userTime = microtime(true) - $userStart;
echo "User Fetch (Eloquent): " . round($userTime * 1000, 2) . " ms\n";

$total = microtime(true) - $start;
echo "-------------------------------\n";
echo "Total Script Time: " . round($total * 1000, 2) . " ms\n";
