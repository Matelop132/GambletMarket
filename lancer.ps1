# Predictly - Script de lancement PowerShell
$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  Predictly - Demarrage local" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

function Test-Command($name) {
    if (-not (Get-Command $name -ErrorAction SilentlyContinue)) {
        throw "$name n'est pas installe ou pas dans le PATH."
    }
}

try {
    Test-Command php
    Test-Command composer
    Test-Command npm

    $backend = Join-Path $Root "backend"
    $frontend = Join-Path $Root "frontend"

    Push-Location $backend

    if (-not (Test-Path ".env")) { Copy-Item ".env.example" ".env" }
    if (-not (Test-Path "database\database.sqlite")) { New-Item -ItemType File -Path "database\database.sqlite" -Force | Out-Null }

    if (-not (Test-Path "vendor")) {
        Write-Host "[1/4] Installation dependances PHP..." -ForegroundColor Yellow
        composer install --no-interaction
    }

    php artisan key:generate --force | Out-Null
    php artisan migrate --force

    Pop-Location

    $apiPortUsed = Get-NetTCPConnection -LocalPort 8000 -State Listen -ErrorAction SilentlyContinue
    if ($apiPortUsed) { throw "Le port 8000 est deja utilise. Fermez l'autre serveur." }

    $frontPortUsed = Get-NetTCPConnection -LocalPort 5173 -State Listen -ErrorAction SilentlyContinue
    if ($frontPortUsed) { throw "Le port 5173 est deja utilise. Fermez l'autre serveur Vite." }

    Write-Host "[2/4] Demarrage API (nouvelle fenetre)..." -ForegroundColor Green
    Start-Process cmd -ArgumentList "/k", "cd /d `"$backend`" && php artisan serve --host=127.0.0.1 --port=8000"

    Push-Location $frontend
    if (-not (Test-Path "node_modules")) {
        Write-Host "[3/4] Installation dependances Node..." -ForegroundColor Yellow
        npm install
    }
    Pop-Location

    Write-Host "[4/4] Demarrage frontend (nouvelle fenetre)..." -ForegroundColor Green
    Start-Process cmd -ArgumentList "/k", "cd /d `"$frontend`" && npm run dev"

    Write-Host ""
    Write-Host "Predictly est pret ! Ouvrez :" -ForegroundColor Green
    Write-Host "http://localhost:5173" -ForegroundColor White
    Write-Host ""
    Write-Host "Gardez les 2 fenetres CMD ouvertes." -ForegroundColor Yellow

} catch {
    Write-Host ""
    Write-Host "[ERREUR] $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
