<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Database\Eloquent\Collection;

class RankingService
{
    public function global(): Collection
    {
        return User::query()
            ->select(['id', 'name', 'points'])
            ->orderByDesc('points')
            ->limit(config('predictly.rankings_limit'))
            ->get();
    }
}
