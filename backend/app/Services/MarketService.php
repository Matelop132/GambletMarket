<?php

namespace App\Services;

use App\Enums\MarketStatus;
use App\Models\Market;
use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class MarketService
{
    public function list(array $filters): LengthAwarePaginator
    {
        return Market::query()
            ->with(['creator:id,name'])
            ->withCount(['bets', 'comments'])
            ->open()
            ->inCategory($filters['category'] ?? null)
            ->latest()
            ->paginate(config('predictly.markets_per_page'));
    }

    public function find(int $id): Market
    {
        return Market::query()
            ->with(['creator:id,name'])
            ->withCount(['bets', 'comments'])
            ->findOrFail($id);
    }

    public function create(User $user, array $data): Market
    {
        return Market::create([
            'user_id' => $user->id,
            'title' => $data['title'],
            'category' => $data['category'],
            'description' => $data['description'] ?? null,
            'end_date' => $data['end_date'],
            'status' => MarketStatus::Open,
            'yes_pool' => 0,
            'no_pool' => 0,
        ]);
    }
}
