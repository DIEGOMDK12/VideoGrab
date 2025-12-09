# VideoGrab - Video Downloader Platform

## Overview

VideoGrab is a professional video downloader web application that allows users to download videos from YouTube, Instagram, and TikTok. The platform features a clean, modern SaaS-style interface inspired by Linear, Vercel, and Stripe. Users paste a video URL, the system fetches video metadata via a third-party API, and provides download options in MP4 format with various quality levels.

The application is built as a full-stack TypeScript project with a React frontend and Express backend, designed to combat the typical "sketchy downloader site" perception through professional design and transparency.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS variables for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Build Tool**: Vite with HMR support
- **Theme Support**: Light/dark mode with localStorage persistence

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (compiled with tsx for development, esbuild for production)
- **API Pattern**: RESTful endpoints under `/api` prefix
- **Session Storage**: In-memory storage (MemStorage class) for development

### Key Design Patterns
- **Monorepo Structure**: Client code in `/client`, server in `/server`, shared types in `/shared`
- **Path Aliases**: `@/` for client source, `@shared/` for shared code
- **Component Examples**: Each custom component has an example file for isolated testing
- **Schema-First**: Zod schemas in shared folder define API contracts and validation

### Data Flow
1. User pastes video URL in the DownloadCard component
2. Platform detection identifies YouTube/Instagram/TikTok
3. POST request to `/api/video` with URL
4. Backend calls RapidAPI Social Media Video Downloader
5. Video metadata (title, thumbnail, download URL) returned to frontend
6. User downloads video via provided URL

### Database Schema
- PostgreSQL with Drizzle ORM
- Currently minimal schema (users table with id, username, password)
- Migrations managed via `drizzle-kit push`

## External Dependencies

### Third-Party APIs
- **RapidAPI Social Media Video Downloader**: Primary API for fetching video metadata and download URLs from YouTube, Instagram, and TikTok. Requires `RAPIDAPI_KEY` environment variable. Falls back to demo mode with placeholder data if not configured.

### Database
- **PostgreSQL**: Required for production. Connection via `DATABASE_URL` environment variable.
- **Drizzle ORM**: Type-safe database queries with Zod schema integration

### Key NPM Packages
- `@tanstack/react-query`: Server state management
- `drizzle-orm` / `drizzle-zod`: Database ORM and schema validation
- `express`: HTTP server framework
- `zod`: Runtime validation
- `react-icons`: Platform icons (YouTube, Instagram, TikTok)
- `wouter`: Client-side routing
- `vaul`: Drawer component for mobile
- `embla-carousel-react`: Carousel functionality
- `date-fns`: Date formatting utilities

### Development Tools
- Replit-specific Vite plugins for development banners and error overlays
- TypeScript with strict mode enabled
- PostCSS with Tailwind and Autoprefixer