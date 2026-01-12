import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import {
  Landmark,
  Zap,
  Bitcoin,
  DollarSign,
  ArrowUpCircle,
  ArrowDownCircle,
  Settings,
  Moon,
  Sun,
  Wifi,
  Link,
  Inbox,
} from "lucide-react";
import { createDefaultWallets, formatBalanceToMxn } from "@/lib/wdk-client";
import type { WalletBalance, PriceData } from "@shared/schema";
import bitremesasLogo from "@assets/PHOTO-2023-10-24-17-37-27_(1)_1768253238405.jpg";

type Tab = "ahorros" | "gastos";

const STORAGE_KEY = "bitremesas_wallet";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>("ahorros");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [wallets] = useState<WalletBalance[]>(createDefaultWallets);
  const [, navigate] = useLocation();
  const { toast } = useToast();

  useEffect(() => {
    const stored = localStorage.getItem("bitremesas-theme") as "light" | "dark";
    if (stored) {
      setTheme(stored);
      document.documentElement.classList.toggle("dark", stored === "dark");
    }
    const walletData = localStorage.getItem(STORAGE_KEY);
    if (!walletData) {
      navigate("/");
      return;
    }
    const parsed = JSON.parse(walletData);
    if (!parsed.isInitialized || !parsed.hasBackedUp) {
      navigate("/");
    }
  }, [navigate]);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("bitremesas-theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  const pricesQuery = useQuery<PriceData>({
    queryKey: ["/api/prices"],
    refetchInterval: 60000,
    staleTime: 30000,
  });

  const savingsWallets = wallets.filter(
    (w) => w.type === "btc_savings" || w.type === "usdt_savings"
  );
  const spendingWallets = wallets.filter(
    (w) => w.type === "btc_spending" || w.type === "lightning_usdt"
  );

  const currentWallets = activeTab === "ahorros" ? savingsWallets : spendingWallets;

  const calculateTotalMxn = () => {
    if (!pricesQuery.data) return "$0.00";
    let total = 0;
    wallets.forEach((wallet) => {
      const balance = parseFloat(wallet.balance) || 0;
      if (wallet.icon === "bitcoin" || wallet.icon === "lightning") {
        total += balance * pricesQuery.data.btcMxn;
      } else {
        total += balance * pricesQuery.data.usdtMxn;
      }
    });
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(total);
  };

  const handleSend = () => {
    toast({
      title: "Enviar fondos",
      description: "Esta funcion estara disponible pronto",
    });
  };

  const handleReceive = () => {
    toast({
      title: "Recibir fondos",
      description: "Esta funcion estara disponible pronto",
    });
  };

  const WalletIcon = ({ type, size = 10 }: { type: string; size?: number }) => {
    const className = `w-${size} h-${size} rounded-full flex items-center justify-center`;
    const iconSize = size === 10 ? 5 : 4;

    if (type === "bitcoin") {
      return (
        <div className={`${className} bg-bitcoin text-bitcoin-foreground`}>
          <Bitcoin className={`w-${iconSize} h-${iconSize}`} />
        </div>
      );
    }
    if (type === "lightning") {
      return (
        <div className={`${className} bg-lightning text-lightning-foreground`}>
          <Zap className={`w-${iconSize} h-${iconSize}`} fill="currentColor" />
        </div>
      );
    }
    return (
      <div className={`${className} bg-usdt text-usdt-foreground`}>
        <DollarSign className={`w-${iconSize} h-${iconSize}`} />
      </div>
    );
  };

  const NetworkBadge = ({ network }: { network: string }) => {
    if (network === "lightning") {
      return (
        <Badge variant="secondary" className="text-xs gap-1">
          <Wifi className="w-3 h-3" />
          Lightning
        </Badge>
      );
    }
    if (network === "polygon") {
      return (
        <Badge variant="secondary" className="text-xs gap-1">
          <Link className="w-3 h-3" />
          Polygon
        </Badge>
      );
    }
    return (
      <Badge variant="secondary" className="text-xs gap-1">
        <Link className="w-3 h-3" />
        On-chain
      </Badge>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-background pb-20">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm px-4 py-3">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={bitremesasLogo}
              alt="Bitremesas"
              className="w-10 h-10 rounded-lg object-cover"
              data-testid="header-logo"
            />
            <span className="font-bold text-xl text-foreground">Bitremesas</span>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              data-testid="button-theme"
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => toast({ title: "Configuracion disponible pronto" })}
              data-testid="button-settings"
            >
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="px-4 py-6">
          <div className="max-w-md mx-auto flex flex-col gap-6">
            <div className="flex flex-col items-center gap-1" data-testid="balance-display">
              <span className="text-sm text-muted-foreground">Saldo Total (MXN)</span>
              {pricesQuery.isLoading ? (
                <Skeleton className="h-10 w-36" />
              ) : (
                <span
                  className="text-4xl font-bold tabular-nums text-foreground"
                  data-testid="total-balance"
                >
                  {calculateTotalMxn()}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button className="gap-2" onClick={handleSend} data-testid="button-send">
                <ArrowUpCircle className="w-5 h-5" />
                Enviar
              </Button>
              <Button
                variant="outline"
                className="gap-2"
                onClick={handleReceive}
                data-testid="button-receive"
              >
                <ArrowDownCircle className="w-5 h-5" />
                Recibir
              </Button>
            </div>
          </div>
        </section>

        <section className="flex-1 px-4">
          <div className="max-w-md mx-auto flex flex-col gap-4">
            <div>
              <h2
                className="text-2xl font-bold text-foreground"
                data-testid="section-title"
              >
                {activeTab === "ahorros" ? "Ahorros" : "Gastos"}
              </h2>
              <p className="text-sm text-muted-foreground">
                {activeTab === "ahorros"
                  ? "Tus fondos de largo plazo"
                  : "Listos para gastar al instante"}
              </p>
            </div>

            <div className="flex flex-col gap-3" data-testid="wallets-list">
              {pricesQuery.isLoading ? (
                <>
                  <Skeleton className="h-20 w-full rounded-lg" />
                  <Skeleton className="h-20 w-full rounded-lg" />
                </>
              ) : (
                currentWallets.map((wallet) => (
                  <Card
                    key={wallet.type}
                    className="p-4 hover-elevate cursor-pointer"
                    data-testid={`wallet-card-${wallet.type}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <WalletIcon type={wallet.icon} />
                        <div className="flex flex-col gap-0.5">
                          <span className="font-semibold text-card-foreground">
                            {wallet.name}
                          </span>
                          <NetworkBadge network={wallet.network} />
                        </div>
                      </div>
                      <div className="text-right flex flex-col gap-0.5">
                        <div className="flex items-baseline gap-1.5 justify-end">
                          <span className="font-bold text-lg tabular-nums text-card-foreground">
                            {wallet.icon === "bitcoin" || wallet.icon === "lightning"
                              ? parseFloat(wallet.balance).toFixed(8)
                              : parseFloat(wallet.balance).toFixed(2)}
                          </span>
                          <span className="text-sm text-muted-foreground font-medium">
                            {wallet.icon === "bitcoin" || wallet.icon === "lightning"
                              ? "BTC"
                              : "USDT"}
                          </span>
                        </div>
                        <span className="text-sm text-muted-foreground tabular-nums">
                          {pricesQuery.data
                            ? formatBalanceToMxn(
                                wallet.balance,
                                wallet.icon === "bitcoin" || wallet.icon === "lightning"
                                  ? "BTC"
                                  : "USDT",
                                pricesQuery.data
                              )
                            : "$0.00"}{" "}
                          MXN
                        </span>
                      </div>
                    </div>
                  </Card>
                ))
              )}
            </div>

            <div className="mt-4">
              <h3 className="text-lg font-semibold text-foreground mb-3">
                Transacciones recientes
              </h3>
              <div className="flex flex-col items-center justify-center gap-4 py-12 px-6 text-center">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-muted">
                  <Inbox className="w-8 h-8 text-muted-foreground" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold text-foreground">Sin transacciones</h3>
                  <p className="text-sm text-muted-foreground max-w-[250px]">
                    Tus transacciones apareceran aqui una vez que envies o recibas
                    fondos.
                  </p>
                </div>
                <Button onClick={handleReceive} className="gap-2" data-testid="button-first-receive">
                  <ArrowDownCircle className="w-4 h-4" />
                  Recibir fondos
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/95 backdrop-blur-sm">
        <div className="max-w-md mx-auto flex h-16 items-center justify-around px-4">
          <button
            onClick={() => setActiveTab("ahorros")}
            className={`flex flex-1 flex-col items-center justify-center gap-1 py-2 transition-colors relative ${
              activeTab === "ahorros"
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
            data-testid="nav-ahorros"
          >
            <Landmark
              className={`w-6 h-6 ${activeTab === "ahorros" ? "scale-110" : ""}`}
            />
            <span
              className={`text-xs ${
                activeTab === "ahorros" ? "font-semibold" : "font-medium"
              }`}
            >
              Ahorros
            </span>
            {activeTab === "ahorros" && (
              <div className="absolute bottom-1 h-0.5 w-12 rounded-full bg-primary" />
            )}
          </button>

          <button
            onClick={() => setActiveTab("gastos")}
            className={`flex flex-1 flex-col items-center justify-center gap-1 py-2 transition-colors relative ${
              activeTab === "gastos"
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
            data-testid="nav-gastos"
          >
            <Zap className={`w-6 h-6 ${activeTab === "gastos" ? "scale-110" : ""}`} />
            <span
              className={`text-xs ${
                activeTab === "gastos" ? "font-semibold" : "font-medium"
              }`}
            >
              Gastos
            </span>
            {activeTab === "gastos" && (
              <div className="absolute bottom-1 h-0.5 w-12 rounded-full bg-primary" />
            )}
          </button>
        </div>
      </nav>
    </div>
  );
}
