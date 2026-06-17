<?php

namespace App\Enums;

enum BetSide: string
{
    case Yes = 'yes';
    case No = 'no';

    public function label(): string
    {
        return match ($this) {
            self::Yes => 'Oui',
            self::No => 'Non',
        };
    }
}
