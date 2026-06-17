<?php

namespace App\Http\Requests\Market;

use App\Enums\MarketCategory;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreMarketRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'min:10', 'max:500'],
            'category' => ['required', Rule::enum(MarketCategory::class)],
            'description' => ['nullable', 'string', 'max:2000'],
            'end_date' => ['required', 'date', 'after:today'],
        ];
    }
}
