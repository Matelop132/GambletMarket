<?php

namespace App\Enums;

enum MarketCategory: string
{
    case Sport = 'Sport';
    case Trade = 'Trade';
    case Finance = 'Finance';
    case Politique = 'Politique';
    case Sciences = 'Sciences';
    case Culture = 'Culture';

    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
