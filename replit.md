# Bitremesas

## Overview

Bitremesas is a cryptocurrency remittance wallet application designed for Latin American users. It enables sending and receiving Bitcoin and USDT through a unified WDK (Wallet Development Kit) stack including Bitcoin on-chain, Lightning Network (Spark), and Liquid Network. The app follows a mobile-first design philosophy with Spanish language interface, targeting users who need fast, low-cost cross-border money transfers.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### WDK-Centric Stack
All wallet operations go through Tether's Wallet Development Kit:
- **User -> WDK -> Bitcoin/Liquid/Lightning**
- No EVM/Polygon dependencies
- No external RPC providers (Alchemy, Infura) required

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state, React hooks for local state
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom theme configuration supporting light/dark modes
- **Build Tool**: Vite with hot module replacement

The frontend follows a mobile-first approach with max-width constraints (max-w-md) for optimal mobile display. Components are organized into:
- `/components/ui/` - Reusable shadcn/ui base components
- `/components/` - Domain-specific components (wallet-import-dialog, send-funds-dialog, tech-stack-grid, remittance-comparison)
- `/pages/` - Route-level page components (landing, dashboard, onboarding)
- `/lib/` - Utility functions including wdk-client.ts for wallet helpers

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ESM modules
- **API Style**: RESTful JSON APIs under `/api/` prefix
- **WDK Integration**: Tether Wallet Development Kit for all wallet operations

API Endpoints:
- `GET /api/prices` - Real-time BTC/MXN and USDT/MXN from CoinGecko (cached 60s)
- `POST /api/wallet/generate` - Generates 12-word BIP-39 mnemonic using WDK
- `POST /api/wallet/validate` - Validates mnemonic format
- `GET /api/wallet/config` - Returns wallet configuration status
- `POST /api/wallet/status` - Unified status for all wallets (BTC + Spark addresses and balances)
- `POST /api/btc/balance` - Fetch BTC balance in satoshis (requires mnemonic)
- `POST /api/btc/address` - Generate SegWit (bc1q) receive address
- `POST /api/btc/estimate-fee` - Quote transaction fee without sending
- `POST /api/btc/fee-rates` - Get slow/normal/fast fee rates
- `POST /api/btc/quote-send` - Quote BTC send transaction
- `POST /api/btc/send` - Send BTC transaction
- `POST /api/usdt/balance` - Fetch USDT balance via Spark (requires mnemonic)
- `POST /api/usdt/address` - Generate Spark address for receiving USDT
- `POST /api/usdt/quote-send` - Quote USDT send (zero fees on Spark)
- `POST /api/usdt/send` - Send USDT via Spark token transfer
- `POST /api/usdt/create-invoice` - Create Spark USDT invoice for receiving payments
- `GET /api/usdt/config` - Returns Spark/USDT configuration status

### WDK Packages Installed
- `@tetherto/wdk` - Core wallet development kit
- `@tetherto/wdk-wallet-btc` - Bitcoin on-chain wallet module
- `@tetherto/wdk-wallet-spark` - Spark/Lightning/Liquid wallet module (handles BTC Lightning + USDT tokens)

### 4-Wallet Architecture
All wallets derive from a single BIP-39 12-word mnemonic via different derivation paths:

1. **Bitcoin Ahorros** (BTC Savings) - On-chain BTC via `wdk-wallet-btc`, path m/84'/0'/0'
2. **Dolares Estables** (USDT Savings) - USDT on Spark/Liquid via `wdk-wallet-spark`, path m/44'/998'
3. **Bitcoin Gastos** (BTC Spending) - Lightning BTC via `wdk-wallet-spark`
4. **USDT Gastos** (USDT Spending) - Lightning USDT via `wdk-wallet-spark`

### Bitcoin Network Configuration
- **Electrum Provider**: electrum.blockstream.info:50001
- **Network**: mainnet (bitcoin)
- **Stateless Approach**: Private keys only used locally to sign transactions

### Spark/Liquid Network Configuration
- **Network**: MAINNET
- **Derivation Path**: m/44'/998'/0'/0/0 (Liquid Bitcoin BIP-44)
- **USDT**: Handled as Spark token via getTokenBalance/transferTokens
- **Fees**: Zero fees for Spark transfers
- **No external RPC required** - uses Spark SDK directly

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `/shared/schema.ts`
- **Current State**: In-memory storage class (`MemStorage`) for development

### Shared Code
The `/shared/` directory contains code shared between frontend and backend:
- Type definitions for User, WalletBalance, Transaction, PriceData
- Drizzle schema definitions with Zod validation via drizzle-zod
- Wallet types: btc_savings, usdt_savings, btc_spending, lightning_usdt
- Network types: bitcoin, liquid, lightning, spark

### Design System
Custom orange/red theme inspired by fintech apps:
- Primary color: Orange (HSL 24 95% 53%)
- Bitcoin color: Orange for BTC wallets
- USDT color: Teal for stablecoin wallets
- Lightning color: Yellow for instant payments
- Brand: lowercase "bitremesas" with orange-red gradient text
- Slogans: "Remesas Imparables", "Mueve tu dinero en Latinoamerica sin limites"
- Inter font family for UI elements
- CSS custom properties for theming with light/dark mode support

## Security Notes

### Self-Custody Model
- Mnemonic phrases are only stored in React component state (memory)
- Users can manually "Unload Wallet" to clear mnemonic from memory
- Private keys are derived locally and never sent to any server
- Signed transactions are broadcast to the network, not raw keys

### For Production
- Add PIN/password encryption for mnemonic storage
- Implement automatic session timeout
- Add biometric authentication support
- Consider encrypted localStorage with user-derived key

## Required Environment Variables

### Optional
- `ELECTRUM_SERVER` - Bitcoin Electrum server (defaults to electrum.blockstream.info)
- `ELECTRUM_PORT` - Electrum port (defaults to 50001)
- `SPARK_USDT_TOKEN_ID` - USDT token identifier on Spark network

## Current Status

The app has complete Bitcoin on-chain and Spark/Liquid USDT functionality:
1. Landing page with full manifesto redesign: Hero manifiesto, Tech Stack Grid (6 cards), Use Cases (Humans & AI Agents), Visual Roadmap (Stage 1 Live / Stage 2 En Desarrollo), 4 Wallets section, and Cyber-LatAm dark theme
2. Onboarding flow with real WDK seed generation
3. Dashboard with 4 wallet types and MXN prices
4. Bitcoin balance fetching from mainnet via Electrum
5. SegWit (bc1q) address generation for BTC
6. Fee estimation and send functionality for BTC
7. USDT balance and address via Spark network
8. USDT send/quote via Spark token transfers
9. Dark/Light theme support
10. Secure wallet import/unload
11. API-Ready badge for LatAm AI Agents

### Architecture Diagram
```
User -> WDK -> Bitcoin (On-chain savings)
            -> Spark/Liquid (USDT stable dollars)
            -> Lightning (Instant BTC/USDT spending)
```

### Next Steps
1. Complete Lightning Network integration for BTC Spending wallet
2. Add transaction history from blockchain
3. Add Receive flow with QR code generation
4. Prepare asset_id mapping for LatAm stablecoins (ARS, MXN, COP) on Liquid
5. Hadron integration placeholder for tokenized assets
