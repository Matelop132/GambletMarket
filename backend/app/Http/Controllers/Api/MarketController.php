<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Market\IndexMarketRequest;
use App\Http\Requests\Market\StoreMarketRequest;
use App\Http\Resources\MarketResource;
use App\Models\Market;
use App\Services\MarketService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class MarketController extends Controller
{
    public function __construct(private readonly MarketService $marketService) {}

    public function index(IndexMarketRequest $request): AnonymousResourceCollection
    {
        $markets = $this->marketService->list($request->validated());

        return MarketResource::collection($markets);
    }

    public function show(Market $market): MarketResource
    {
        return MarketResource::make($this->marketService->find($market->id));
    }

    public function store(StoreMarketRequest $request): JsonResponse
    {
        $market = $this->marketService->create(
            $request->user(),
            $request->validated()
        );

        $market->load(['creator:id,name'])->loadCount(['bets', 'comments']);

        return MarketResource::make($market)->response()->setStatusCode(201);
    }
}
