<?php

namespace App\Services;

use App\Models\Comment;
use App\Models\Market;
use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class CommentService
{
    public function listForMarket(Market $market): LengthAwarePaginator
    {
        return $market->comments()
            ->with('user:id,name')
            ->latest()
            ->paginate(20);
    }

    public function create(User $user, Market $market, string $body): Comment
    {
        return Comment::create([
            'user_id' => $user->id,
            'market_id' => $market->id,
            'body' => $body,
        ])->load('user:id,name');
    }
}
