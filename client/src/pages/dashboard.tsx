import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Header } from "@/components/wallet/Header";
import { BalanceDisplay } from "@/components/wallet/BalanceDisplay";
import { WalletCard } from "@/components/wallet/WalletCard";
import { ActionButtons } from "@/components/wallet/ActionButtons";
import { BottomNavigation } from "@/components/wallet/BottomNavigation";
import { TransactionItem } from "@/components/wallet/TransactionItem";
import { EmptyState } from "@/components/wallet/EmptyState";
import { Skeleton } from "@/components/ui/skeleton";
import { useWallet } from "@/hooks/use-wallet";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";

type Tab = "ahorros" | "gastos";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>("ahorros");
  const [, navigate] = useLocation();
  const { 
    state, 
    savingsWallets, 
    spendingWallets, 
    totalBalanceMxn, 
    pricesLoading 
  } = useWallet();
  const { toast } = useToast();

  useEffect(() => {
    if (!state.isInitialized) {
      navigate("/");
    }
  }, [state.isInitialized, navigate]);

  const currentWallets = activeTab === "ahorros" ? savingsWallets : spendingWallets;
  const currentTransactions = state.transactions.filter((tx) => {
    if (activeTab === "ahorros") {
      return tx.walletType === "btc_savings" || tx.walletType === "usdt_savings";
    }
    return tx.walletType === "btc_spending" || tx.walletType === "lightning_usdt";
  });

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

  const handleSettings = () => {
    toast({
      title: "Configuracion",
      description: "Esta funcion estara disponible pronto",
    });
  };

  const tabTitle = activeTab === "ahorros" ? "Ahorros" : "Gastos";
  const tabDescription = activeTab === "ahorros" 
    ? "Tus fondos de largo plazo" 
    : "Listos para gastar al instante";

  return (
    <div className="min-h-screen flex flex-col bg-background pb-20">
      <Header title="Bitremesas" onSettingsClick={handleSettings} />
      
      <main className="flex-1 flex flex-col">
        <section className="px-4 py-6">
          <div className="max-w-md mx-auto flex flex-col gap-6">
            <BalanceDisplay
              balance={totalBalanceMxn()}
              label="Saldo Total (MXN)"
              isLoading={pricesLoading}
            />
            
            <ActionButtons
              onSend={handleSend}
              onReceive={handleReceive}
            />
          </div>
        </section>

        <section className="flex-1 px-4">
          <div className="max-w-md mx-auto flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="text-2xl font-bold text-foreground" data-testid="section-title">
                {tabTitle}
              </h2>
              <p className="text-sm text-muted-foreground">{tabDescription}</p>
            </div>

            <div className="flex flex-col gap-3" data-testid="wallets-list">
              {pricesLoading ? (
                <>
                  <Skeleton className="h-20 w-full rounded-lg" />
                  <Skeleton className="h-20 w-full rounded-lg" />
                </>
              ) : (
                currentWallets.map((wallet) => (
                  <WalletCard
                    key={wallet.type}
                    wallet={wallet}
                    onPress={() => {
                      toast({
                        title: wallet.name,
                        description: `Detalles de ${wallet.description}`,
                      });
                    }}
                  />
                ))
              )}
            </div>

            <div className="flex flex-col gap-2 mt-4">
              <h3 className="text-lg font-semibold text-foreground">
                Transacciones recientes
              </h3>
              {currentTransactions.length === 0 ? (
                <EmptyState type="transactions" onAction={handleReceive} />
              ) : (
                <Card className="divide-y divide-border">
                  {currentTransactions.map((tx) => (
                    <TransactionItem key={tx.id} transaction={tx} />
                  ))}
                </Card>
              )}
            </div>
          </div>
        </section>
      </main>

      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
