import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { WalletIcon } from "./WalletIcon";
import { Wifi, Link } from "lucide-react";
import type { WalletBalance } from "@shared/schema";

interface WalletCardProps {
  wallet: WalletBalance;
  onPress?: () => void;
}

export function WalletCard({ wallet, onPress }: WalletCardProps) {
  const formatBalance = (balance: string, icon: string) => {
    if (icon === "bitcoin" || icon === "lightning") {
      const num = parseFloat(balance) || 0;
      return num.toFixed(8);
    }
    const num = parseFloat(balance) || 0;
    return num.toFixed(2);
  };

  const getCurrencyLabel = (icon: string) => {
    if (icon === "bitcoin" || icon === "lightning") return "BTC";
    return "USDT";
  };

  const NetworkBadge = () => {
    if (wallet.network === "lightning") {
      return (
        <Badge
          variant="secondary"
          className="text-xs gap-1 bg-lightning/10 text-lightning-foreground dark:text-lightning border-lightning/20"
        >
          <Wifi className="w-3 h-3" />
          Lightning
        </Badge>
      );
    }
    if (wallet.network === "spark" || wallet.network === "liquid") {
      return (
        <Badge variant="secondary" className="text-xs gap-1 bg-usdt/10 text-usdt border-usdt/20">
          <Link className="w-3 h-3" />
          Spark/Liquid
        </Badge>
      );
    }
    return (
      <Badge variant="secondary" className="text-xs gap-1 bg-bitcoin/10 text-bitcoin border-bitcoin/20">
        <Link className="w-3 h-3" />
        On-chain
      </Badge>
    );
  };

  return (
    <Card
      className="hover-elevate cursor-pointer p-4 transition-all duration-200"
      onClick={onPress}
      data-testid={`wallet-card-${wallet.type}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <WalletIcon type={wallet.icon} size="md" />
          <div className="flex flex-col gap-0.5">
            <span className="font-semibold text-card-foreground" data-testid={`wallet-name-${wallet.type}`}>
              {wallet.name}
            </span>
            <NetworkBadge />
          </div>
        </div>
        <div className="text-right flex flex-col gap-0.5">
          <div className="flex items-baseline gap-1.5 justify-end">
            <span
              className="font-bold text-lg tabular-nums text-card-foreground"
              data-testid={`wallet-balance-${wallet.type}`}
            >
              {formatBalance(wallet.balance, wallet.icon)}
            </span>
            <span className="text-sm text-muted-foreground font-medium">
              {getCurrencyLabel(wallet.icon)}
            </span>
          </div>
          <span
            className="text-sm text-muted-foreground tabular-nums"
            data-testid={`wallet-mxn-${wallet.type}`}
          >
            {wallet.balanceMxn} MXN
          </span>
        </div>
      </div>
    </Card>
  );
}
