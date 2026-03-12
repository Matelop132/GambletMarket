# Innov

Projet full-stack **Laravel** (API) + **React** (Frontend) + **MySQL**, orchestré avec **Docker**.

## Architecture

```
Innov/
├── backend/              # Laravel (API PHP)
├── frontend/             # React + Vite + TypeScript
├── docker/
│   ├── nginx/            # Config Nginx (reverse proxy)
│   ├── php/              # Dockerfile PHP-FPM
│   └── frontend/         # Dockerfile Node
├── docker-compose.yml
├── .env                  # Variables d'environnement Docker
├── Makefile              # Commandes raccourcies (Linux/Mac)
├── init.bat              # Script d'installation (Windows)
└── README.md
```

## Prérequis

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installé et lancé
- Git (optionnel mais recommandé)

## Installation (première fois)

### Windows (PowerShell ou CMD)

```bash
.\init.bat
```

### Linux / Mac (ou avec Make installé)

```bash
make install
```

### Installation manuelle (étape par étape)

```bash
# 1. Builder les images Docker
docker compose build

# 2. Créer le projet Laravel
docker compose run --rm --no-deps backend composer create-project laravel/laravel .

# 3. Créer le projet React
docker compose run --rm --no-deps frontend sh -c "npx create-vite@latest . -- --template react-ts && npm install"

# 4. Démarrer tous les conteneurs
docker compose up -d

# 5. Lancer les migrations
docker compose exec backend php artisan migrate
```

## Accès

| Service  | URL                        |
|----------|----------------------------|
| Frontend | http://localhost:3000       |
| Backend  | http://localhost:8080       |
| API      | http://localhost:8080/api   |
| MySQL    | localhost:3307              |

## Configuration Laravel

Après l'installation, le `.env` de Laravel est déjà configuré par Docker. Si besoin de le modifier manuellement, éditez `backend/.env` :

```env
DB_CONNECTION=mysql
DB_HOST=db
DB_PORT=3306
DB_DATABASE=innov
DB_USERNAME=innov_user
DB_PASSWORD=secret
```

## Commandes utiles

### Conteneurs

```bash
docker compose up -d          # Démarrer
docker compose down            # Arrêter
docker compose restart         # Redémarrer
docker compose logs -f         # Voir les logs
```

### Laravel (Artisan)

```bash
docker compose exec backend php artisan migrate          # Migrations
docker compose exec backend php artisan migrate:fresh --seed  # Reset BD
docker compose exec backend php artisan make:model Post -m    # Créer model
docker compose exec backend php artisan make:controller PostController --api  # Créer controller API
docker compose exec backend composer require laravel/sanctum  # Ajouter un package
```

### React (npm)

```bash
docker compose exec frontend npm install axios    # Ajouter un package
docker compose exec frontend npm run build        # Build production
```

### Avec Make (Linux/Mac)

```bash
make up               # Démarrer
make down             # Arrêter
make migrate          # Migrations
make fresh            # Reset BD
make artisan cmd="make:model Post -m"
make composer cmd="require laravel/sanctum"
make npm cmd="install axios"
make backend-shell    # Shell dans le backend
make frontend-shell   # Shell dans le frontend
make db-shell         # Shell MySQL
```

## Connexion Frontend ↔ Backend

Le frontend utilise la variable d'environnement `VITE_API_URL` (définie automatiquement dans le `docker-compose.yml`) pour appeler l'API Laravel. Exemple d'utilisation dans React :

```typescript
const API_URL = import.meta.env.VITE_API_URL;

const response = await fetch(`${API_URL}/posts`);
const data = await response.json();
```
