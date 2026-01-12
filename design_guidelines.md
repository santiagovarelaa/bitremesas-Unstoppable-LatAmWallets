# Bitremesas Design Guidelines

## Design Approach
**Reference-Based Approach** - Drawing from Aqua Wallet's trust-focused design, combined with established fintech patterns from Coinbase and Trust Wallet. This ensures familiarity for crypto users while maintaining security-first visual language.

**Core Principles:**
- Trust through clarity: Every transaction and balance must be immediately understandable
- Progressive disclosure: Complex features hidden until needed
- Scannable hierarchy: Critical information (balances, transaction status) stands out
- Defensive design: Confirmation states for all destructive actions

---

## Typography

**Font Families:**
- Primary: Inter (via Google Fonts) - for UI elements, balances, numbers
- Secondary: System UI fonts - for body text and descriptions

**Hierarchy:**
- H1: 32px/bold - Screen titles ("Ahorros", "Gastos")
- H2: 24px/semibold - Section headers
- H3: 18px/semibold - Card titles, wallet names
- Balance Display: 36px/bold - Primary currency amounts
- Conversion Text: 14px/regular - Secondary currency (MXN equivalent)
- Body: 16px/regular - Descriptions, labels
- Caption: 13px/regular - Timestamps, secondary info
- Button Text: 16px/medium - All CTAs

---

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, and 8 consistently
- Tight spacing: p-2, gap-2 (within cards, between icons and text)
- Standard spacing: p-4, gap-4 (card padding, form fields)
- Section spacing: p-6, gap-6 (between major sections)
- Large spacing: p-8, mt-8 (screen padding, major separators)

**Container Strategy:**
- Full app: max-w-md mx-auto (mobile-first, centered on larger screens)
- Cards: Full width with p-4 internal padding
- Safe area: px-4 for screen edges

---

## Component Library

### Navigation
**Bottom Tab Bar:**
- Fixed position with two tabs: "Ahorros" | "Gastos"
- Active state: Bold text with underline indicator
- Icon + label for each tab
- Height: h-16 with safe area padding

### Wallet Cards
**Balance Display Card:**
- Rounded corners (rounded-xl)
- Prominent balance in large text
- Currency label (BTC/USDT) below balance
- MXN conversion in smaller, muted text
- Spacing: p-6 internal
- Include small network indicator badge (Lightning icon for Lightning wallets, chain icon for on-chain)

**Transaction List Items:**
- Compact list design (h-16 per item)
- Left: Direction icon (send/receive)
- Center: Amount + timestamp
- Right: Status badge
- Divider between items

### Buttons & Actions
**Primary Actions:**
- Full-width rounded buttons (rounded-lg)
- Height: h-12
- Icons paired with text for clarity ("Send" + arrow, "Receive" + QR icon)

**Secondary Actions:**
- Outline style buttons
- Same dimensions as primary

**Button Groups:**
- For Send/Receive pairs: grid grid-cols-2 gap-4

### Forms & Inputs
**Amount Input:**
- Large text input (text-3xl) for entering amounts
- Currency selector as prefix/suffix
- Real-time MXN conversion displayed below
- Max amount button positioned inline

**Address Input:**
- QR code scanner button integrated
- Paste functionality
- Address validation feedback

### Status & Feedback
**Transaction Status:**
- Badge design with dot indicator
- States: Pending (amber), Confirmed (green), Failed (red)
- Position: top-right of transaction items

**Loading States:**
- Skeleton screens for balance cards
- Spinner for transaction submissions
- Progress indicators for blockchain confirmations

### Modals & Overlays
**Confirmation Dialogs:**
- Centered modal (max-w-sm)
- Transaction summary with all details
- Amount, recipient, fee breakdown
- Dual action: Cancel + Confirm buttons

**QR Code Display:**
- Full-screen overlay for receive addresses
- QR centered with address text below
- Share and copy buttons

### Seed Phrase Screen
**Master Seed Generation:**
- 12-word grid layout (grid-cols-3 on mobile)
- Numbered word cards
- Warning banner about backup importance
- Sequential reveal with checkboxes
- "I've written this down" confirmation before proceeding

---

## Images

**Logo Placement:**
- Top-left of app header (w-32 h-auto)
- Loading/splash screen: centered, larger (w-48)

**Illustrations:**
- Empty state for transaction history: centered illustration showing "No transactions yet"
- Error states: friendly illustrations for network issues, invalid addresses
- Onboarding: 2-3 simple illustrations explaining wallet types

**Icons:**
Use Heroicons (solid + outline variants) via CDN:
- Navigation: Savings (BanknotesIcon), Spending (BoltIcon)
- Actions: Send (ArrowUpCircleIcon), Receive (ArrowDownCircleIcon), QR (QrCodeIcon)
- Wallets: Bitcoin (BitcoinIcon if available, else custom), Lightning (BoltIcon)
- Status: Check (CheckCircleIcon), Warning (ExclamationTriangleIcon)

**No Hero Image:** This is a utility app focused on wallet functionality, not marketing content.

---

## Screen-Specific Layouts

**Dashboard ("Ahorros" / "Gastos"):**
- Header with logo + settings icon
- Total balance card at top (combined view)
- Individual wallet cards in vertical stack (gap-4)
- Each card shows: wallet type, balance, quick actions
- Transaction history list below

**Send/Receive Flows:**
- Full-screen modal approach
- Step-by-step progression with back button
- Clear step indicators (1/3, 2/3, 3/3)
- Review screen before final submission

**Settings:**
- Grouped list design
- Sections: Security, Display (currency preference), Network settings
- Each item: icon + label + chevron-right

---

## Accessibility
- Minimum touch target: 44px for all interactive elements
- Form labels always visible (no placeholder-only inputs)
- Error messages positioned below inputs
- Color contrast ratios meet WCAG AA standards
- Focus indicators on all interactive elements