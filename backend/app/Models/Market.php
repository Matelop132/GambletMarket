<?php

namespace App\Models;

use App\Enums\BetSide;
use App\Enums\MarketCategory;
use App\Enums\MarketStatus;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Market extends Model
{
    protected $fillable = [
        'user_id',
        'title',
        'category',
        'description',
        'end_date',
        'status',
        'yes_pool',
        'no_pool',
        'resolved_outcome',
        'resolved_at',
    ];

    protected function casts(): array
    {
        return [
            'end_date' => 'date',
            'status' => MarketStatus::class,
            'category' => MarketCategory::class,
            'resolved_at' => 'datetime',
        ];
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function bets(): HasMany
    {
        return $this->hasMany(Bet::class);
    }

    public function comments(): HasMany
    {
        return $this->hasMany(Comment::class);
    }

    public function scopeOpen(Builder $query): Builder
    {
        return $query->where('status', MarketStatus::Open);
    }

    public function scopeInCategory(Builder $query, ?string $category): Builder
    {
        if ($category && $category !== 'Tout') {
            $query->where('category', $category);
        }

        return $query;
    }

    public function isTradeable(): bool
    {
        return $this->status === MarketStatus::Open
            && $this->end_date->isFuture();
    }

    protected function yesPercentage(): Attribute
    {
        return Attribute::get(function (): float {
            $total = $this->yes_pool + $this->no_pool;

            if ($total === 0) {
                return (float) config('predictly.default_yes_percentage', 50);
            }

            return round(($this->yes_pool / $total) * 100, 1);
        });
    }

    protected function volume(): Attribute
    {
        return Attribute::get(fn (): int => $this->yes_pool + $this->no_pool);
    }

    protected function betsCount(): Attribute
    {
        return Attribute::get(fn (): int => $this->bets_count ?? $this->bets()->count());
    }

    protected function commentsCount(): Attribute
    {
        return Attribute::get(fn (): int => $this->comments_count ?? $this->comments()->count());
    }
}
