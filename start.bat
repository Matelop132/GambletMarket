@echo off
setlocal EnableExtensions

echo ============================================
echo   Predictly - Demarrage local
echo ============================================
echo.

where php >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERREUR] PHP introuvable. Installez PHP 8.2+ ^(XAMPP ou php.net^).
    goto :fail
)

where composer >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERREUR] Composer introuvable. Installez-le depuis getcomposer.org
    goto :fail
)

where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERREUR] Node.js / npm introuvable. Installez Node.js LTS.
    goto :fail
)

set "ROOT=%~dp0"
cd /d "%ROOT%backend"

echo [1/5] Backend - preparation...
if not exist .env copy .env.example .env >nul
if not exist database\database.sqlite type nul > database\database.sqlite

if not exist vendor (
    echo Installation des dependances PHP ^(1ere fois, peut prendre 1-2 min^)...
    call composer install --no-interaction
    if %errorlevel% neq 0 goto :fail
    goto :backend_ready
)
echo Dependances PHP deja installees.

:backend_ready
php artisan key:generate --force >nul 2>nul
php artisan migrate --force
if %errorlevel% neq 0 goto :fail

echo [2/5] Verification port 8000 ^(API^)...
netstat -ano | findstr ":8000" | findstr "LISTENING" >nul
if %errorlevel% equ 0 (
    echo Le port 8000 est deja utilise. Fermez l'autre processus.
    goto :fail
)

echo [3/5] Demarrage API Laravel...
start "Predictly API" cmd /k "cd /d %ROOT%backend && echo API Predictly - ne fermez pas cette fenetre && php artisan serve --host=127.0.0.1 --port=8000"

cd /d "%ROOT%frontend"

echo [4/5] Frontend - preparation...
if not exist node_modules (
    echo Installation des dependances Node ^(1ere fois^)...
    call npm install
    if %errorlevel% neq 0 goto :fail
    goto :frontend_ready
)
echo Dependances Node deja installees.

:frontend_ready
echo [5/5] Verification port 5173 ^(site^)...
netstat -ano | findstr ":5173" | findstr "LISTENING" >nul
if %errorlevel% equ 0 (
    echo Le port 5173 est deja utilise. Fermez l'autre processus Vite.
    goto :fail
)

start "Predictly Frontend" cmd /k "cd /d %ROOT%frontend && echo Frontend Predictly - ne fermez pas cette fenetre && npm run dev"

echo.
echo ============================================
echo   Predictly demarre !
echo.
echo   2 fenetres doivent rester ouvertes :
echo   - Predictly API
echo   - Predictly Frontend
echo.
echo   Ouvrez : http://localhost:5173
echo ============================================
echo.
pause
goto :end

:fail
echo.
echo Le demarrage a echoue. Lisez le message ci-dessus.
pause
exit /b 1

:end
endlocal
