<?php

namespace App\Http\Controllers\Api;

use App\Enums\BetSide;
use App\Http\Controllers\Controller;
use App\Http\Requests\Bet\PlaceBetRequest;
use App\Http\Resources\BetResource;
use App\Http\Resources\MarketResource;
use App\Http\Resources\UserResource;
use App\Models\Market;
use App\Services\BetService;
use App\Services\MarketService;
use Illuminate\Http\JsonResponse;

class BetController extends Controller
{
    public function __construct(
        private readonly BetService $betService,
        private readonly MarketService $marketService,
    ) {}

    public function store(PlaceBetRequest $request, Market $market): JsonResponse
    {
        $bet = $this->betService->place(
            $request->user(),
            $market,
            BetSide::from($request->validated('side')),
            $request->integer('amount'),
        );

        $request->user()->refresh();
        $market = $this->marketService->find($market->id);

        return response()->json([
            'data' => [
                'bet' => BetResource::make($bet)->resolve(),
                'market' => MarketResource::make($market)->resolve(),
                'user' => UserResource::make($request->user())->resolve(),
            ],
        ], 201);
    }
}
