<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\RankingResource;
use App\Services\RankingService;
use Illuminate\Http\JsonResponse;

class RankingController extends Controller
{
    public function __construct(private readonly RankingService $rankingService) {}

    public function index(): JsonResponse
    {
        return response()->json([
            'data' => RankingResource::collection($this->rankingService->global()),
        ]);
    }
}
