<?php

namespace App\Enums;

enum MarketStatus: string
{
    case Open = 'open';
    case Closed = 'closed';
    case Resolved = 'resolved';
    case Frozen = 'frozen';

    public function label(): string
    {
        return match ($this) {
            self::Open => 'Ouvert',
            self::Closed => 'Fermé',
            self::Resolved => 'Résolu',
            self::Frozen => 'Gelé',
        };
    }
}
