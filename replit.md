# Bitremesas

## Overview

Bitremesas is a cryptocurrency remittance wallet application designed for Latin American users. It enables sending and receiving Bitcoin and USDT through multiple networks including Bitcoin on-chain, Lightning Network, and Polygon. The app follows a mobile-first design philosophy with Spanish language interface, targeting users who need fast, low-cost cross-border money transfers.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes (January 2026)

- Added complete onboarding flow with WDK-powered seed phrase generation
- Implemented 12-word BIP-39 mnemonic display with backup confirmation
- Integrated real CoinGecko API for live BTC/MXN and USDT/MXN prices (60-second cache)
- Created Dashboard with Ahorros/Gastos bottom navigation tabs
- All 4 wallet types now display: BTC Savings, USDT Savings, BTC Spending, USDT Spending
- Dark/Light theme toggle throughout the app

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
- `/pages/` - Route-level page components (landing, dashboard, onboarding)
- `/lib/` - Utility functions including wdk-client.ts for wallet helpers

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ESM modules
- **API Style**: RESTful JSON APIs under `/api/` prefix
- **WDK Integration**: Tether Wallet Development Kit for seed phrase generation

API Endpoints:
- `GET /api/prices` - Real-time BTC/MXN and USDT/MXN from CoinGecko (cached 60s)
- `POST /api/wallet/generate` - Generates 12-word BIP-39 mnemonic using WDK
- `POST /api/wallet/validate` - Validates mnemonic format
- `GET /api/wallet/config` - Returns wallet configuration status

### WDK Packages Installed
- `@tetherto/wdk` - Core wallet development kit
- `@tetherto/wdk-wallet-btc` - Bitcoin on-chain wallet module
- `@tetherto/wdk-wallet-evm` - Polygon/EVM wallet module
- `@tetherto/wdk-wallet-spark` - Lightning Network module (for both BTC and USDT)

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `/shared/schema.ts` - Contains user, wallet, and transaction type definitions
- **Current State**: In-memory storage class (`MemStorage`) for development

### Shared Code
The `/shared/` directory contains code shared between frontend and backend:
- Type definitions for User, WalletBalance, Transaction, PriceData
- Drizzle schema definitions with Zod validation via drizzle-zod
- Wallet types: btc_savings, usdt_savings, btc_spending, lightning_usdt

### Design System
Custom orange/red theme inspired by fintech apps like Aqua Wallet:
- Primary color: Orange (HSL 24 95% 53%)
- Bitcoin color: Orange for BTC wallets
- USDT color: Teal for stablecoin wallets
- Lightning color: Yellow for instant payments
- Inter font family for UI elements
- CSS custom properties for theming with light/dark mode support

## Required Environment Variables

### For Full Blockchain Connectivity
- `ALCHEMY_API_KEY` - Required for Polygon USDT transactions (get from alchemy.com)
- `ELECTRUM_SERVER` - Optional, defaults to electrum.blockstream.info:50001

## Current Status

The app has a complete UI foundation:
1. Landing page with feature showcase
2. Onboarding flow with real WDK seed generation
3. Dashboard with 4 wallet types and MXN prices
4. Dark/Light theme support

### Next Steps for Full Implementation
1. Configure ALCHEMY_API_KEY for Polygon connectivity
2. Implement full WDK wallet module registration
3. Add Send/Receive functionality with QR codes
4. Implement transaction history
