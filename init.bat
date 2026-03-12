@echo off
echo ============================================
echo   Innov - Installation du projet
echo ============================================
echo.

echo [1/5] Build des images Docker...
docker compose build
if %errorlevel% neq 0 goto :error

echo.
echo [2/5] Creation du projet Laravel...
docker compose run --rm --no-deps backend composer create-project laravel/laravel tmp && docker compose run --rm --no-deps backend sh -c "cp -a tmp/. . && rm -rf tmp"
if %errorlevel% neq 0 goto :error

echo.
echo [3/5] Creation du projet React (Vite + TypeScript)...
docker compose run --rm --no-deps frontend sh -c "npx create-vite@latest . -- --template react-ts && npm install"
if %errorlevel% neq 0 goto :error

echo.
echo [4/5] Demarrage des conteneurs...
docker compose up -d
if %errorlevel% neq 0 goto :error

echo.
echo [5/5] Attente de la BD et migration...
timeout /t 10 /nobreak >nul
docker compose exec backend php artisan migrate
if %errorlevel% neq 0 goto :error

echo.
echo ============================================
echo   Projet installe avec succes !
echo.
echo   Backend  : http://localhost:8080
echo   Frontend : http://localhost:3000
echo   MySQL    : localhost:3307
echo ============================================
goto :end

:error
echo.
echo ERREUR : L'installation a echoue.
pause
exit /b 1

:end
pause
