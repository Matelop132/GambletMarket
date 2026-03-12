# ============================================
#  Innov — Commandes Docker
# ============================================

.PHONY: help install up down restart logs backend-shell frontend-shell db-shell migrate seed fresh

help: ## Afficher l'aide
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

# --- Installation ---

install: ## Première installation complète du projet
	@echo "=== Création du projet Laravel ==="
	docker compose build
	docker compose run --rm --no-deps backend sh -c "composer create-project laravel/laravel tmp && cp -a tmp/. . && rm -rf tmp"
	@echo "=== Création du projet React (Vite) ==="
	docker compose run --rm --no-deps frontend sh -c "npx create-vite@latest . -- --template react-ts && npm install"
	@echo "=== Démarrage des conteneurs ==="
	docker compose up -d
	@echo "=== Migration de la base de données ==="
	docker compose exec backend php artisan migrate
	@echo ""
	@echo "✅ Projet installé !"
	@echo "   Backend  → http://localhost:8080"
	@echo "   Frontend → http://localhost:3000"

# --- Conteneurs ---

up: ## Démarrer les conteneurs
	docker compose up -d

down: ## Arrêter les conteneurs
	docker compose down

restart: ## Redémarrer les conteneurs
	docker compose restart

build: ## Rebuild les images Docker
	docker compose build --no-cache

logs: ## Voir les logs (tous les services)
	docker compose logs -f

# --- Shells ---

backend-shell: ## Ouvrir un shell dans le backend
	docker compose exec backend sh

frontend-shell: ## Ouvrir un shell dans le frontend
	docker compose exec frontend sh

db-shell: ## Ouvrir un shell MySQL
	docker compose exec db mysql -u innov_user -psecret innov

# --- Laravel ---

migrate: ## Lancer les migrations
	docker compose exec backend php artisan migrate

seed: ## Lancer les seeders
	docker compose exec backend php artisan db:seed

fresh: ## Reset la BD + migrations + seeders
	docker compose exec backend php artisan migrate:fresh --seed

artisan: ## Lancer une commande artisan (ex: make artisan cmd="make:model Post -m")
	docker compose exec backend php artisan $(cmd)

composer: ## Lancer une commande composer (ex: make composer cmd="require laravel/sanctum")
	docker compose exec backend composer $(cmd)

# --- Frontend ---

npm: ## Lancer une commande npm (ex: make npm cmd="install axios")
	docker compose exec frontend npm $(cmd)
