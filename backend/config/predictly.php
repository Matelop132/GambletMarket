<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Points virtuels
    |--------------------------------------------------------------------------
    */
    'signup_bonus' => (int) env('PREDICTLY_SIGNUP_BONUS', 1000),

    'min_bet' => (int) env('PREDICTLY_MIN_BET', 10),

    'max_bet' => (int) env('PREDICTLY_MAX_BET', 500),

    /*
    |--------------------------------------------------------------------------
    | Marchés
    |--------------------------------------------------------------------------
    */
    'default_yes_percentage' => 50.0,

    'markets_per_page' => (int) env('PREDICTLY_MARKETS_PER_PAGE', 12),

    'rankings_limit' => (int) env('PREDICTLY_RANKINGS_LIMIT', 20),

    /*
    |--------------------------------------------------------------------------
    | Catégories autorisées
    |--------------------------------------------------------------------------
    */
    'categories' => [
        'Sport',
        'Trade',
        'Finance',
        'Politique',
        'Sciences',
        'Culture',
    ],

];
