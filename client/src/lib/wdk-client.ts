import type { WalletBalance, WalletType } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

export interface WdkWalletConfig {
  btcElectrumServer: string;
  polygonRpcUrl: string;
  sparkNetwork: "mainnet" | "testnet";
}

export interface BtcBalanceData {
  balanceSats: string;
  balanceBtc: string;
  address: string;
}

export interface BtcAddressData {
  address: string;
  derivationPath: string;
  type: "segwit";
}

export interface BtcFeeEstimate {
  feeSats: string;
  feeRateSatVb: string;
  estimatedSize: number;
  priority: "normal" | "fast" | "slow";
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

export function formatSatsToBtc(sats: string): string {
  const satsNum = parseInt(sats) || 0;
  return (satsNum / 100000000).toFixed(8);
}

export function formatSatsToMxn(sats: string, btcMxn: number): string {
  const btc = parseInt(sats) / 100000000;
  const mxnValue = btc * btcMxn;
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
  }).format(mxnValue);
}

export function getWalletConfig(type: WalletType) {
  return WALLET_CONFIGS[type];
}

export async function fetchBtcBalance(mnemonic: string[]): Promise<BtcBalanceData> {
  const response = await apiRequest("POST", "/api/btc/balance", { mnemonic });
  return response.json();
}

export async function fetchBtcAddress(mnemonic: string[]): Promise<BtcAddressData> {
  const response = await apiRequest("POST", "/api/btc/address", { mnemonic });
  return response.json();
}

export async function estimateBtcFee(
  mnemonic: string[],
  toAddress: string,
  amountSats: number
): Promise<BtcFeeEstimate> {
  const response = await apiRequest("POST", "/api/btc/estimate-fee", {
    mnemonic,
    toAddress,
    amountSats,
  });
  return response.json();
}

export async function fetchAllFeeRates(mnemonic: string[]): Promise<{
  slow: BtcFeeEstimate;
  normal: BtcFeeEstimate;
  fast: BtcFeeEstimate;
}> {
  const response = await apiRequest("POST", "/api/btc/fee-rates", { mnemonic });
  return response.json();
}

export interface UsdtBalanceData {
  balanceUsdt: string;
  balanceRaw: string;
  address: string;
  network: string;
}

export interface UsdtAddressData {
  address: string;
  network: string;
}

export async function fetchUsdtBalance(mnemonic: string[]): Promise<UsdtBalanceData> {
  const response = await apiRequest("POST", "/api/usdt/balance", { mnemonic });
  return response.json();
}

export async function fetchUsdtAddress(mnemonic: string[]): Promise<UsdtAddressData> {
  const response = await apiRequest("POST", "/api/usdt/address", { mnemonic });
  return response.json();
}
