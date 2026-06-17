<?php

namespace App\Services;

use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthService
{
    public function register(array $data): array
    {
        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => $data['password'],
            'points' => config('predictly.signup_bonus'),
        ]);

        return $this->issueTokenResponse($user);
    }

    public function login(array $credentials): array
    {
        $user = User::where('email', $credentials['email'])->first();

        if (! $user || ! Hash::check($credentials['password'], $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Identifiants incorrects.'],
            ]);
        }

        return $this->issueTokenResponse($user);
    }

    public function logout(User $user): void
    {
        $user->currentAccessToken()?->delete();
    }

    private function issueTokenResponse(User $user): array
    {
        $user->tokens()->where('name', 'auth')->delete();

        $token = $user->createToken('auth')->plainTextToken;

        return [
            'user' => UserResource::make($user)->resolve(),
            'token' => $token,
        ];
    }
}
