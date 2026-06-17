<?php

namespace App\Http\Requests\Market;

use App\Enums\MarketCategory;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class IndexMarketRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'category' => ['nullable', 'string', Rule::in(array_merge(['Tout'], MarketCategory::values()))],
            'page' => ['nullable', 'integer', 'min:1'],
        ];
    }
}
