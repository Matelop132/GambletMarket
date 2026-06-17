<?php

namespace Tests\Feature\Api;

use App\Enums\MarketCategory;
use App\Models\Market;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BetTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_place_bet_and_points_are_deducted(): void
    {
        $user = User::factory()->create(['points' => 500]);
        $market = Market::create([
            'user_id' => $user->id,
            'title' => 'Un pari sera-t-il placé avec succès ?',
            'category' => MarketCategory::Sport,
            'end_date' => now()->addMonth(),
            'yes_pool' => 0,
            'no_pool' => 0,
        ]);

        $token = $user->createToken('auth')->plainTextToken;

        $response = $this->withToken($token)->postJson("/api/markets/{$market->id}/bets", [
            'side' => 'yes',
            'amount' => 100,
        ]);

        $response->assertCreated()
            ->assertJsonPath('data.user.points', 400)
            ->assertJsonPath('data.bet.amount', 100);

        $this->assertDatabaseHas('bets', [
            'user_id' => $user->id,
            'market_id' => $market->id,
            'amount' => 100,
        ]);

        $market->refresh();
        $this->assertSame(100, $market->yes_pool);
    }
}
