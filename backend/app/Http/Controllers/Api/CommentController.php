<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Comment\StoreCommentRequest;
use App\Http\Resources\CommentResource;
use App\Models\Market;
use App\Services\CommentService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class CommentController extends Controller
{
    public function __construct(private readonly CommentService $commentService) {}

    public function index(Market $market): AnonymousResourceCollection
    {
        $comments = $this->commentService->listForMarket($market);

        return CommentResource::collection($comments);
    }

    public function store(StoreCommentRequest $request, Market $market): JsonResponse
    {
        $comment = $this->commentService->create(
            $request->user(),
            $market,
            $request->validated('body'),
        );

        return response()->json([
            'data' => CommentResource::make($comment),
        ], 201);
    }
}
