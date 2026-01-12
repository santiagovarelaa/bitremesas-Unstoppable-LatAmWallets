import type { WalletBalance, WalletType } from "@shared/schema";

export interface WdkWalletConfig {
  btcElectrumServer: string;
  polygonRpcUrl: string;
  sparkNetwork: "mainnet" | "testnet";
}

export interface WdkAccount {
  type: WalletType;
  address: string;
  balance: string;
  network: string;
}

const WALLET_CONFIGS: Record<WalletType, { name: string; description: string; network: "bitcoin" | "polygon" | "lightning"; icon: "bitcoin" | "lightning" | "usdt" }> = {
  btc_savings: {
    name: "Bitcoin Ahorros",
    description: "On-chain BTC",
    network: "bitcoin",
    icon: "bitcoin",
  },
  usdt_savings: {
    name: "USDT Ahorros",
    description: "Polygon USDT",
    network: "polygon",
    icon: "usdt",
  },
  btc_spending: {
    name: "Bitcoin Gastos",
    description: "Lightning BTC",
    network: "lightning",
    icon: "lightning",
  },
  lightning_usdt: {
    name: "USDT Gastos",
    description: "Lightning USDT",
    network: "lightning",
    icon: "usdt",
  },
};

export function createDefaultWallets(): WalletBalance[] {
  return Object.entries(WALLET_CONFIGS).map(([type, config]) => ({
    type: type as WalletType,
    name: config.name,
    description: config.description,
    balance: "0.00000000",
    balanceMxn: "$0.00",
    address: "",
    network: config.network,
    icon: config.icon,
  }));
}

export function formatBalanceToMxn(
  balance: string,
  currency: "BTC" | "USDT",
  prices: { btcMxn: number; usdtMxn: number }
): string {
  const amount = parseFloat(balance) || 0;
  const rate = currency === "BTC" ? prices.btcMxn : prices.usdtMxn;
  const mxnValue = amount * rate;

  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
  }).format(mxnValue);
}

export function getWalletConfig(type: WalletType) {
  return WALLET_CONFIGS[type];
}
