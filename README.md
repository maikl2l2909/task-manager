# Task Manager

A task management application built with Laravel, Docker Compose, Inertia.js, React, TailWind.

Install dependencies and set up the app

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
docker compose exec app php artisan key:generate
docker compose exec app php artisan migrate --seed
Open [http://localhost:8000](http://localhost:8000) in your browser. The app redirects to `/tasks`.
```
