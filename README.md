# Запуск проекта через Docker Compose

## Требования

Для запуска проекта нужны:

- Docker Desktop или Docker Engine;
- Docker Compose v2;
- запущенный Docker daemon. В Docker Desktop должен быть доступен Linux engine;
- свободные порты `8080` и `3000`.

## Состав проекта

Проект состоит из двух сервисов:

- `backend` - NestJS API, доступен на порту `3000`;
- `frontend` - Vue/Vite приложение, собирается в статические файлы и отдается через nginx на порту `8080`.

Nginx проксирует запросы `/api` из frontend-контейнера в backend-контейнер.

## Запуск

Из корневой директории проекта выполните:

```powershell
docker compose up --build
```

После сборки и запуска приложение будет доступно по адресу:

```text
http://localhost:8080
```

Backend API также проброшен наружу:

```text
http://localhost:3000
```

## Остановка

```powershell
docker compose down
```
