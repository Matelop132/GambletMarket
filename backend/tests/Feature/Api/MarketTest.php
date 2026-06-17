<?php

namespace Tests\Feature\Api;

use App\Enums\MarketCategory;
use App\Models\Market;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class MarketTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_can_list_open_markets(): void
    {
        Market::create([
            'user_id' => User::factory()->create()->id,
            'title' => 'Test market open?',
            'category' => MarketCategory::Sport,
            'end_date' => now()->addMonth(),
            'yes_pool' => 100,
            'no_pool' => 100,
        ]);

        $response = $this->getJson('/api/markets');

        $response->assertOk()
            ->assertJsonStructure(['data', 'links', 'meta']);
    }

    public function test_authenticated_user_can_create_market(): void
    {
        $user = User::factory()->create();
        $token = $user->createToken('auth')->plainTextToken;

        $response = $this->withToken($token)->postJson('/api/markets', [
            'title' => 'La France gagnera-t-elle la prochaine élection ?',
            'category' => 'Politique',
            'description' => 'Marché test',
            'end_date' => now()->addWeeks(2)->toDateString(),
        ]);

        $response->assertCreated()
            ->assertJsonPath('data.category', 'Politique');

        $this->assertDatabaseHas('markets', [
            'title' => 'La France gagnera-t-elle la prochaine élection ?',
            'user_id' => $user->id,
        ]);
    }
}
