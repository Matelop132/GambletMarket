<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class MarketResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $yes = $this->yes_percentage;
        $no = round(100 - $yes, 1);

        return [
            'id' => $this->id,
            'title' => $this->title,
            'category' => $this->category->value,
            'description' => $this->description,
            'end_date' => $this->end_date->format('Y-m-d'),
            'status' => $this->status->value,
            'status_label' => $this->status->label(),
            'volume' => $this->formatVolume($this->volume),
            'volume_raw' => $this->volume,
            'bets_count' => $this->bets_count ?? 0,
            'comments_count' => $this->comments_count ?? 0,
            'creator' => $this->whenLoaded('creator', fn () => [
                'id' => $this->creator?->id,
                'name' => $this->creator?->name,
            ]),
            'options' => [
                ['label' => 'Oui', 'percentage' => $yes],
                ['label' => 'Non', 'percentage' => $no],
            ],
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }

    private function formatVolume(int $volume): string
    {
        if ($volume >= 1000) {
            return round($volume / 1000, 1).'K';
        }

        return (string) $volume;
    }
}
