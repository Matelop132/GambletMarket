<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BetResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'side' => $this->side->value,
            'side_label' => $this->side->label(),
            'amount' => $this->amount,
            'market_id' => $this->market_id,
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}
