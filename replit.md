# Bitremesas

## Overview

Bitremesas is a cryptocurrency remittance wallet application designed for Latin American users. It enables sending and receiving Bitcoin and USDT through multiple networks including Bitcoin on-chain, Lightning Network, and Polygon. The app follows a mobile-first design philosophy with Spanish language interface, targeting users who need fast, low-cost cross-border money transfers.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state, React hooks for local state
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom theme configuration supporting light/dark modes
- **Build Tool**: Vite with hot module replacement

The frontend follows a mobile-first approach with max-width constraints (max-w-md) for optimal mobile display. Components are organized into:
- `/components/ui/` - Reusable shadcn/ui base components
- `/components/wallet/` - Domain-specific wallet components (ActionButtons, BalanceDisplay, WalletCard, etc.)
- `/pages/` - Route-level page components (landing, dashboard, onboarding)

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ESM modules
- **API Style**: RESTful JSON APIs under `/api/` prefix
- **Development Server**: Vite middleware for HMR during development
- **Production Build**: esbuild bundles server code, Vite builds client assets

The server provides minimal API endpoints currently:
- `/api/prices` - Returns mock BTC/MXN and USDT/MXN exchange rates
- `/api/wallet/generate` - Generates mock mnemonic seed phrases

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `/shared/schema.ts` - Contains user, wallet, and transaction type definitions
- **Current State**: In-memory storage class (`MemStorage`) for development; database schema prepared for PostgreSQL migration
- **Session Storage**: connect-pg-simple available for PostgreSQL session storage

### Shared Code
The `/shared/` directory contains code shared between frontend and backend:
- Type definitions for User, WalletBalance, Transaction, PriceData
- Drizzle schema definitions with Zod validation via drizzle-zod
- Wallet types: btc_savings, usdt_savings, btc_spending, lightning_usdt

### Design System
Custom orange/red theme inspired by fintech apps like Aqua Wallet:
- Primary color: Orange (HSL 24 95% 53%)
- Inter font family for UI elements
- CSS custom properties for theming with light/dark mode support
- Spacing system using Tailwind's 2, 4, 6, 8 unit scale

## External Dependencies

### Database
- **PostgreSQL**: Primary database (requires DATABASE_URL environment variable)
- **Drizzle Kit**: Database migration tooling (`npm run db:push`)

### UI Framework
- **Radix UI**: Complete primitive component library (dialog, dropdown, tabs, etc.)
- **shadcn/ui**: Pre-built component patterns using Radix primitives
- **Lucide React**: Icon library

### Build & Development
- **Vite**: Frontend build tool with React plugin
- **esbuild**: Server-side bundling for production
- **tsx**: TypeScript execution for development

### Fonts
- Google Fonts: Inter, DM Sans, Geist Mono, Fira Code, Architects Daughter

### State & Data Fetching
- **TanStack React Query**: Server state management and caching
- **react-hook-form**: Form handling with Zod resolver integration