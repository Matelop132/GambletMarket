<?php

namespace App\Http\Requests\Bet;

use App\Enums\BetSide;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class PlaceBetRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'side' => ['required', Rule::enum(BetSide::class)],
            'amount' => [
                'required',
                'integer',
                'min:'.config('predictly.min_bet'),
                'max:'.config('predictly.max_bet'),
            ],
        ];
    }
}
