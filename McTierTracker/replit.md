# StarTiers - Minecraft PvP Leaderboard Application

## Overview

StarTiers is a full-stack web application that displays Minecraft PvP player leaderboards across multiple game modes and regions. The application features a modern, responsive UI for viewing player rankings, stats, and tiers, with an admin panel for managing player data. Built with React, Express, and PostgreSQL, it uses Replit's authentication system for admin access.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with a dark theme design system
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for client-side routing
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON responses
- **Middleware**: Custom logging, error handling, and authentication middleware
- **File Structure**: Separation between client, server, and shared code

### Data Storage
- **Primary Database**: PostgreSQL using Neon serverless
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Session Storage**: PostgreSQL-backed sessions using connect-pg-simple

### Authentication & Authorization
- **Authentication Provider**: Replit's OpenID Connect (OIDC)
- **Session Management**: Express sessions with PostgreSQL storage
- **Authorization**: Role-based access with admin-only routes
- **Security**: HTTP-only cookies, CSRF protection, secure session configuration

### Key Features
- **Player Management**: CRUD operations for player data with username uniqueness
- **Game Mode Navigation**: Multi-mode leaderboards (Overall, LTMs, Vanilla, UHC, etc.)
- **Tier System**: JSON-based tier storage for flexible player categorization
- **Regional Support**: Player organization by geographical regions
- **Admin Panel**: Protected interface for adding/managing players
- **Responsive Design**: Mobile-first approach with adaptive layouts

### Data Models
- **Users**: Replit authentication integration with profile data
- **Players**: Core leaderboard entities with username, points, region, title, and tiers
- **Sessions**: Secure session management for authenticated users

### Development & Deployment
- **Development**: Hot reload with Vite dev server and tsx for TypeScript execution
- **Build Process**: Vite for frontend bundling, esbuild for backend compilation
- **Environment**: Replit-optimized with cartographer integration for development

## External Dependencies

- **Database**: Neon PostgreSQL serverless database via `@neondatabase/serverless`
- **Authentication**: Replit OIDC integration via `openid-client` and `passport`
- **UI Framework**: Radix UI component primitives for accessible components
- **State Management**: TanStack Query for server state synchronization
- **Validation**: Zod for runtime type checking and schema validation
- **Session Storage**: PostgreSQL session store via `connect-pg-simple`
- **Development Tools**: Replit-specific plugins for enhanced development experience