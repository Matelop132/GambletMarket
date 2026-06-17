<?php

namespace App\Services;

use App\Enums\BetSide;
use App\Models\Bet;
use App\Models\Market;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class BetService
{
    public function place(User $user, Market $market, BetSide $side, int $amount): Bet
    {
        $this->validateBet($user, $market, $amount);

        return DB::transaction(function () use ($user, $market, $side, $amount) {
            $lockedUser = User::query()->lockForUpdate()->findOrFail($user->id);
            $lockedMarket = Market::query()->lockForUpdate()->findOrFail($market->id);

            $this->validateBet($lockedUser, $lockedMarket, $amount);

            $lockedUser->decrement('points', $amount);

            if ($side === BetSide::Yes) {
                $lockedMarket->increment('yes_pool', $amount);
            } else {
                $lockedMarket->increment('no_pool', $amount);
            }

            return Bet::create([
                'user_id' => $lockedUser->id,
                'market_id' => $lockedMarket->id,
                'side' => $side,
                'amount' => $amount,
            ]);
        });
    }

    private function validateBet(User $user, Market $market, int $amount): void
    {
        if (! $market->isTradeable()) {
            throw ValidationException::withMessages([
                'market' => ['Ce marché n\'accepte plus de paris.'],
            ]);
        }

        $minBet = config('predictly.min_bet');
        $maxBet = config('predictly.max_bet');

        if ($amount < $minBet || $amount > $maxBet) {
            throw ValidationException::withMessages([
                'amount' => ["La mise doit être comprise entre {$minBet} et {$maxBet} points."],
            ]);
        }

        if (! $user->hasEnoughPoints($amount)) {
            throw ValidationException::withMessages([
                'amount' => ['Points insuffisants pour placer ce pari.'],
            ]);
        }
    }
}
