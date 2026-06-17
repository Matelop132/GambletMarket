<?php

namespace Database\Seeders;

use App\Enums\MarketCategory;
use App\Enums\MarketStatus;
use App\Models\Market;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $systemUser = User::factory()->create([
            'name' => 'Predictly',
            'email' => 'system@predictly.fr',
            'points' => 0,
        ]);

        $demoUser = User::factory()->create([
            'name' => 'Demo',
            'email' => 'demo@predictly.fr',
            'points' => 1000,
        ]);

        $markets = [
            [
                'title' => 'La France remportera-t-elle le titre à la Coupe du Monde 2026 ?',
                'category' => MarketCategory::Sport,
                'end_date' => '2026-07-19',
                'yes_pool' => 5945,
                'no_pool' => 2255,
            ],
            [
                'title' => 'Le Bitcoin dépassera-t-il les 150 000$ avant fin 2026 ?',
                'category' => MarketCategory::Finance,
                'end_date' => '2026-12-31',
                'yes_pool' => 8500,
                'no_pool' => 13600,
            ],
            [
                'title' => 'L\'IA remplacera-t-elle 50% des emplois de bureau d\'ici 2030 ?',
                'category' => MarketCategory::Sciences,
                'end_date' => '2030-12-31',
                'yes_pool' => 4690,
                'no_pool' => 11110,
            ],
            [
                'title' => 'Élection présidentielle France 2027 : victoire du RN ?',
                'category' => MarketCategory::Politique,
                'end_date' => '2027-05-01',
                'yes_pool' => 23600,
                'no_pool' => 21700,
            ],
            [
                'title' => 'Apple lancera-t-elle un iPhone pliable en 2026 ?',
                'category' => MarketCategory::Trade,
                'end_date' => '2026-12-31',
                'yes_pool' => 2189,
                'no_pool' => 7411,
            ],
            [
                'title' => 'Un film français gagnera-t-il l\'Oscar du meilleur film en 2027 ?',
                'category' => MarketCategory::Culture,
                'end_date' => '2027-03-01',
                'yes_pool' => 630,
                'no_pool' => 3570,
            ],
        ];

        foreach ($markets as $market) {
            Market::create([
                ...$market,
                'user_id' => $systemUser->id,
                'status' => MarketStatus::Open,
                'description' => null,
            ]);
        }
    }
}
