# Task Manager

A task management application built with Laravel, Inertia.js, React, TailWind.

### 2. Install dependencies and set up the app

The fastest way to get everything ready:


This command will:

- Install PHP dependencies
- Copy `.env.example` to `.env` if needed
- Generate the application key
- Run database migrations
- Install npm packages

[//]: # (- Build frontend assets)

If you prefer to run the steps manually:

```bash
composer install
cp .env.example .env
docker compose up -d
#php artisan key:generate
docker compose exec app php artisan migrate
#npm install
#npm run build
```