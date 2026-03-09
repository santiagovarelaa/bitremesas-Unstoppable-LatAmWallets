import { useState, useCallback } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { WalletState, WalletBalance, PriceData } from "@shared/schema";

const STORAGE_KEY = "bitremesas_wallet";

const defaultWallets: WalletBalance[] = [
  {
    type: "btc_savings",
    name: "Bitcoin Ahorros",
    description: "On-chain BTC",
    balance: "0.00000000",
    balanceMxn: "$0.00",
    address: "",
    network: "bitcoin",
    icon: "bitcoin",
  },
  {
    type: "usdt_savings",
    name: "Dolares Estables",
    description: "USDT en Liquid",
    balance: "0.00",
    balanceMxn: "$0.00",
    address: "",
    network: "spark",
    icon: "usdt",
  },
  {
    type: "btc_spending",
    name: "Bitcoin Gastos",
    description: "Lightning BTC",
    balance: "0.00000000",
    balanceMxn: "$0.00",
    address: "",
    network: "lightning",
    icon: "lightning",
  },
  {
    type: "lightning_usdt",
    name: "USDT Gastos",
    description: "Lightning USDT",
    balance: "0.00",
    balanceMxn: "$0.00",
    address: "",
    network: "lightning",
    icon: "usdt",
  },
];

function getStoredState(): WalletState | null {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

function storeState(state: WalletState): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function useWallet() {
  const [state, setState] = useState<WalletState>(() => {
    const stored = getStoredState();
    return stored || {
      isInitialized: false,
      hasBackedUp: false,
      mnemonic: undefined,
      wallets: defaultWallets,
      transactions: [],
      prices: null,
    };
  });

  const pricesQuery = useQuery<PriceData>({
    queryKey: ["/api/prices"],
    refetchInterval: 60000,
    staleTime: 30000,
  });

  const generateMnemonic = useCallback(async (): Promise<string[]> => {
    const response = await apiRequest("POST", "/api/wallet/generate");
    const data = await response.json();
    return data.mnemonic;
  }, []);

  const initializeWallet = useCallback(async (mnemonic: string[]) => {
    const newState: WalletState = {
      ...state,
      isInitialized: true,
      hasBackedUp: false,
      mnemonic,
      wallets: defaultWallets,
      transactions: [],
    };
    setState(newState);
    storeState(newState);
  }, [state]);

  const confirmBackup = useCallback(() => {
    const newState: WalletState = {
      ...state,
      hasBackedUp: true,
      mnemonic: undefined,
    };
    setState(newState);
    storeState(newState);
  }, [state]);

  const updateBalances = useCallback((wallets: WalletBalance[]) => {
    const newState: WalletState = {
      ...state,
      wallets,
    };
    setState(newState);
    storeState(newState);
  }, [state]);

  const resetWallet = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      isInitialized: false,
      hasBackedUp: false,
      mnemonic: undefined,
      wallets: defaultWallets,
      transactions: [],
      prices: null,
    });
  }, []);

  const savingsWallets = state.wallets.filter(
    (w) => w.type === "btc_savings" || w.type === "usdt_savings"
  );

  const spendingWallets = state.wallets.filter(
    (w) => w.type === "btc_spending" || w.type === "lightning_usdt"
  );

  const totalBalanceMxn = useCallback(() => {
    if (!pricesQuery.data) return "$0.00";
    const { btcMxn, usdtMxn } = pricesQuery.data;
    let total = 0;
    state.wallets.forEach((wallet) => {
      const balance = parseFloat(wallet.balance) || 0;
      if (wallet.icon === "bitcoin" || wallet.icon === "lightning") {
        total += balance * btcMxn;
      } else {
        total += balance * usdtMxn;
      }
    });
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(total);
  }, [state.wallets, pricesQuery.data]);

  return {
    state,
    prices: pricesQuery.data,
    pricesLoading: pricesQuery.isLoading,
    savingsWallets,
    spendingWallets,
    totalBalanceMxn,
    generateMnemonic,
    initializeWallet,
    confirmBackup,
    updateBalances,
    resetWallet,
  };
}
