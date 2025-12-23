# Environment Configuration Guide

## Quick Start

1. Copy the environment variables below to a `.env` file in the project root
2. Run `docker-compose up -d` to start all services

---

## Root `.env` File

Create a `.env` file in the project root with the following content:

```env
# ===========================================
# DAM - Digital Asset Management Platform
# ===========================================

NODE_ENV=development

# PostgreSQL
POSTGRES_USER=postgres
POSTGRES_PASSWORD=password
POSTGRES_DB=dam

# MinIO
MINIO_ROOT_USER=minioadmin
MINIO_ROOT_PASSWORD=minioadmin123

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d

# File Upload
MAX_FILE_SIZE=524288000

# Frontend
VITE_DAM_API_BASE_URL=http://localhost:3004/api

# Worker
WORKER_CONCURRENCY=5
```

---

## Backend `.env` File (for local development)

Create `backend/.env`:

```env
NODE_ENV=development
PORT=3000

# Database
DB_HOST=localhost
DB_PORT=5433
DB_NAME=dam
DB_USER=postgres
DB_PASSWORD=password

# Redis
REDIS_HOST=localhost
REDIS_PORT=6380

# MinIO
MINIO_ENDPOINT=localhost
MINIO_PORT=9100
MINIO_USE_SSL=false
MINIO_ACCESS_KEY=minioadmin
MINIO_SECRET_KEY=minioadmin123
MINIO_BUCKET_ORIGINALS=originals
MINIO_BUCKET_THUMBNAILS=thumbnails
MINIO_BUCKET_TRANSCODED=transcoded
MINIO_PUBLIC_URL=http://localhost:9100
MINIO_REGION=us-east-1

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d

# File Upload
MAX_FILE_SIZE=524288000
COOKIE_SECRET=your-cookie-secret

# Frontend URL
FRONTEND_URL=http://localhost:5174
```

---

## Frontend `.env` File

Create `frontend/.env`:

```env
VITE_DAM_API_BASE_URL=http://localhost:3004/api
```

---

## Workers `.env` File

Create `workers/.env`:

```env
NODE_ENV=development
LOG_LEVEL=info

# Database
DB_HOST=localhost
DB_PORT=5433
DB_NAME=dam
DB_USER=postgres
DB_PASSWORD=password

# Redis
REDIS_HOST=localhost
REDIS_PORT=6380

# MinIO
MINIO_ENDPOINT=localhost
MINIO_PORT=9100
MINIO_USE_SSL=false
MINIO_ACCESS_KEY=minioadmin
MINIO_SECRET_KEY=minioadmin123
MINIO_BUCKET_ORIGINALS=originals
MINIO_BUCKET_THUMBNAILS=thumbnails
MINIO_BUCKET_TRANSCODED=transcoded
MINIO_PUBLIC_URL=http://localhost:9100
MINIO_REGION=us-east-1
```

---

## Docker Ports

| Service    | Internal | External (Host) |
|------------|----------|-----------------|
| PostgreSQL | 5432     | 5433            |
| Redis      | 6379     | 6380            |
| MinIO API  | 9000     | 9100            |
| MinIO Console | 9001  | 9101            |
| Backend API| 3000     | 3004            |
| Frontend   | 80       | 5174            |

---

## Running the Application

### Using Docker Compose (Recommended)

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Rebuild after changes
docker-compose up -d --build
```

### Local Development

1. Start infrastructure services:
```bash
docker-compose up -d postgres redis minio
```

2. Run backend:
```bash
cd backend
npm install
npm run dev
```

3. Run frontend:
```bash
cd frontend
npm install
npm run dev
```

4. Run workers:
```bash
cd workers
npm install
npm run dev
```

