# Digital Asset Management (DAM) Platform

A scalable platform for managing digital assets with background processing, object storage, and distributed architecture.

## 🏗️ Architecture

- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: Node.js + Express + TypeScript
- **Queue System**: BullMQ + Redis
- **Object Storage**: MinIO (S3-compatible)
- **Database**: PostgreSQL
- **Container Orchestration**: Docker Compose

## ✨ Features

- **Asset Management**: Upload, organize, and manage digital assets (images, videos, documents)
- **Background Processing**: Automatic thumbnail generation and video transcoding
- **Secure Sharing**: Create shareable links with password protection, expiry, and download limits
- **View Tracking**: Track share link views and download counts
- **Access Control**: Role-based access control (Admin, Editor, Viewer)
- **Admin Dashboard**: Analytics, user management, and asset overview
- **Search & Filter**: Advanced search with tags, metadata, and filters

## 📋 Prerequisites

- Docker Desktop installed and running
- Node.js 18+ (for local development)
- Git

## 🚀 Quick Start

### Using Docker Compose (Recommended)

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

### Access Points

- **Frontend**: http://localhost:5174
- **Backend API**: http://localhost:3004/api
- **MinIO Console**: http://localhost:9101 (minioadmin/minioadmin123)
- **PostgreSQL**: localhost:5433
- **Redis**: localhost:6380

## 🧪 Testing

### Backend Integration Tests

```bash
# Ensure Docker services are running
docker-compose up -d

# Run integration tests
cd backend
npm install
npm run test:integration
```

Tests cover:
- User signup/signin
- Asset upload
- Share link creation and access
- Password-protected shares
- View count tracking
- Owner-only asset deletion

## 🛠️ Development

### Backend Development

```bash
cd backend
npm install
npm run dev  # Auto-reloads on file changes
```

### Frontend Development

```bash
cd frontend
npm install
npm run dev  # Starts Vite dev server
```

### Workers

```bash
cd workers
npm install
npm run dev  # Starts worker processes
```

## 📁 Project Structure

```
dam/
├── backend/          # Express API server
│   ├── src/
│   │   ├── controllers/  # Business logic
│   │   ├── routes/       # API routes
│   │   ├── models/       # Sequelize models
│   │   ├── services/     # External services (MinIO, etc.)
│   │   └── middleware/   # Auth, upload, etc.
│   └── test/          # Integration tests
├── frontend/         # React application
│   └── src/
│       ├── pages/    # Page components
│       ├── components/ # Reusable components
│       ├── services/ # API clients
│       └── hooks/    # Custom React hooks
├── workers/          # Background job processors
└── docker-compose.yml
```

## 🔧 Configuration

See [ENV_SETUP.md](./ENV_SETUP.md) for detailed environment variable configuration.

## 🐛 Troubleshooting

### MinIO buckets not created
```bash
docker-compose up minio_setup
```

### Port already in use
```bash
# Check what's using the port
lsof -i :5174  # Frontend
lsof -i :3004  # Backend API
lsof -i :9100  # MinIO

# Change port in .env file or docker-compose.yml
```

### Reset everything
```bash
docker-compose down -v  # Removes volumes too
docker-compose up -d
```

### Database seeding
```bash
cd backend
npm run seed:dev  # Seeds roles and test users
```

## 📝 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/signin` - User login
- `GET /api/auth/me` - Get current user

### Assets
- `POST /api/assets` - Upload asset
- `GET /api/assets` - List assets (with pagination, search, filters)
- `GET /api/assets/:id` - Get asset details
- `DELETE /api/assets/:id` - Delete asset (owner only)
- `GET /api/assets/:id/download` - Download asset

### Sharing
- `POST /api/assets/:id/share` - Create share link
- `GET /api/my-shares` - Get user's share links
- `GET /api/share/:token` - Access shared asset
- `GET /api/share/:token/download` - Download shared asset
- `DELETE /api/share/:id` - Delete share link

### Admin
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/users` - List users
- `GET /api/admin/assets` - List all assets
- `GET /api/admin/roles` - List roles

## 🔐 Default Test Users

After seeding:
- **Admin**: admin@dam.local / password
- **User**: user@dam.local / password

## 📄 License

MIT
