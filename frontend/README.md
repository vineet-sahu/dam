# DAM Frontend

React-based frontend application for the Digital Asset Management platform.

## 🛠️ Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **React Router DOM** - Routing
- **React Query (TanStack Query)** - Data fetching and caching
- **Axios** - HTTP client
- **Lucide React** - Icons

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5174` (or the next available port).

### Build

```bash
npm run build
```

Output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── pages/           # Page components
│   │   ├── Home.tsx     # Landing page
│   │   ├── Gallery.tsx  # Asset gallery
│   │   ├── Upload.tsx    # Upload page
│   │   ├── AssetViewPage.tsx  # Asset details
│   │   ├── SharedAssetPage.tsx  # Public share view
│   │   ├── MySharesPage.tsx  # User's share links
│   │   └── AdminDashboard.tsx  # Admin panel
│   ├── components/      # Reusable components
│   │   ├── common/      # Common UI components
│   │   └── upload/      # Upload-specific components
│   ├── services/        # API clients
│   │   ├── api.ts       # Axios instance with interceptors
│   │   ├── auth-service.ts
│   │   ├── asset-service.ts
│   │   ├── share-service.ts
│   │   └── admin-service.ts
│   ├── hooks/           # Custom React hooks
│   │   ├── useAuth.ts
│   │   ├── useAsset.ts
│   │   └── useAdminData.ts
│   ├── context/         # React context providers
│   │   └── AuthContext.tsx
│   ├── routes/          # Route configuration
│   │   ├── index.tsx    # Main routes
│   │   ├── protected-routes.tsx
│   │   └── admin-routes.tsx
│   └── types/           # TypeScript type definitions
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the frontend directory:

```env
VITE_DAM_API_BASE_URL=http://localhost:3004/api
```

### API Base URL

The frontend communicates with the backend API. Default is `http://localhost:3004/api`.

## 🎨 Features

### Pages

- **Home** - Landing page with features overview
- **Gallery** - Browse and search assets with filters
- **Upload** - Drag-and-drop file upload
- **Asset View** - View asset details, preview, and download
- **Shared Asset** - Public view for shared links (with password support)
- **My Shares** - Manage your share links
- **Admin Dashboard** - Admin-only analytics and management

### Authentication

- JWT-based authentication
- Cookie-based session management
- Protected routes
- Role-based access control

### Asset Management

- Upload multiple files
- Real-time upload progress
- Asset preview (images, videos)
- Download with proper filenames
- Thumbnail generation

### Sharing

- Create shareable links
- Password protection
- Expiry dates
- Download limits
- View count tracking

## 🧪 Testing

Currently, frontend tests are not set up. To add testing:

1. Install testing framework (e.g., Vitest, React Testing Library)
2. Create test files alongside components
3. Add test scripts to `package.json`

## 📦 Build Output

The production build creates:
- Static assets in `dist/`
- Optimized JavaScript bundles
- CSS files
- Asset files (images, fonts, etc.)

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Kill process on port 5174
lsof -ti:5174 | xargs kill -9
```

### API Connection Issues

- Verify backend is running on `http://localhost:3004`
- Check `VITE_DAM_API_BASE_URL` in `.env`
- Check browser console for CORS errors

### Build Errors

```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run prettier:check` - Check code formatting
- `npm run prettier:write` - Format code
