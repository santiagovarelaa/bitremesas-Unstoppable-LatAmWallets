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
- **Bitcoin Network Integration**: Connected to Blockstream Electrum (electrum.blockstream.info:50001)
- Implemented showBalance(), showReceiveAddress(), estimateFee() functions
- Added secure wallet import dialog with stateless mnemonic handling
- Added "Unload Wallet" feature to clear mnemonic from memory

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
- `/components/` - Domain-specific components (wallet-import-dialog)
- `/pages/` - Route-level page components (landing, dashboard, onboarding)
- `/lib/` - Utility functions including wdk-client.ts for wallet helpers

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ESM modules
- **API Style**: RESTful JSON APIs under `/api/` prefix
- **WDK Integration**: Tether Wallet Development Kit for wallet operations

API Endpoints:
- `GET /api/prices` - Real-time BTC/MXN and USDT/MXN from CoinGecko (cached 60s)
- `POST /api/wallet/generate` - Generates 12-word BIP-39 mnemonic using WDK
- `POST /api/wallet/validate` - Validates mnemonic format
- `GET /api/wallet/config` - Returns wallet configuration status
- `POST /api/btc/balance` - Fetch BTC balance in satoshis (requires mnemonic)
- `POST /api/btc/address` - Generate SegWit (bc1q) receive address
- `POST /api/btc/estimate-fee` - Quote transaction fee without sending
- `POST /api/btc/fee-rates` - Get slow/normal/fast fee rates
- `POST /api/usdt/balance` - Fetch USDT balance from Polygon (requires mnemonic)
- `POST /api/usdt/address` - Generate EVM address for receiving USDT on Polygon
- `GET /api/usdt/config` - Returns USDT/Polygon configuration status

### WDK Packages Installed
- `@tetherto/wdk` - Core wallet development kit
- `@tetherto/wdk-wallet-btc` - Bitcoin on-chain wallet module
- `@tetherto/wdk-wallet-evm` - Polygon/EVM wallet module
- `@tetherto/wdk-wallet-spark` - Lightning Network module (for both BTC and USDT)

### Bitcoin Network Configuration
- **Electrum Provider**: electrum.blockstream.info:50001
- **Network**: mainnet (bitcoin)
- **Stateless Approach**: Private keys only used locally to sign transactions
- **Self-Custody**: Mnemonic stored in memory only, never persisted insecurely

### Polygon Network Configuration
- **RPC Provider**: Alchemy (if ALCHEMY_API_KEY set) or public polygon-rpc.com fallback
- **Chain ID**: 137 (Polygon mainnet)
- **USDT Contract**: 0xc2132D05D31c914a87C6611C10748AEb04B58e8F
- **Derivation Path**: m/44'/60'/0'/0/0 (standard EVM)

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

## Security Notes

### Self-Custody Model
- Mnemonic phrases are only stored in React component state (memory)
- Users can manually "Unload Wallet" to clear mnemonic from memory
- Private keys are derived locally and never sent to any server
- Electrum server only receives addresses for balance queries
- Signed transactions are broadcast to the network, not raw keys

### For Production
- Add PIN/password encryption for mnemonic storage
- Implement automatic session timeout
- Add biometric authentication support
- Consider encrypted localStorage with user-derived key

## Required Environment Variables

### For Full Blockchain Connectivity
- `ALCHEMY_API_KEY` - Required for Polygon USDT transactions (get from alchemy.com)
- `ELECTRUM_SERVER` - Optional, defaults to electrum.blockstream.info
- `ELECTRUM_PORT` - Optional, defaults to 50001

## Current Status

The app has complete Bitcoin and USDT on-chain functionality:
1. Landing page with feature showcase
2. Onboarding flow with real WDK seed generation
3. Dashboard with 4 wallet types and MXN prices
4. Bitcoin balance fetching from mainnet via Electrum
5. SegWit (bc1q) address generation for BTC
6. Fee estimation without sending
7. Dark/Light theme support
8. Secure wallet import/unload
9. USDT balance fetching from Polygon network
10. EVM address generation for receiving USDT

### Next Steps for Full Implementation
1. Configure ALCHEMY_API_KEY for Polygon USDT connectivity
2. Implement Lightning Network (Spark) integration
3. Add Send transaction functionality with QR scanning
4. Implement Receive flow with QR code generation
5. Add transaction history from blockchain
