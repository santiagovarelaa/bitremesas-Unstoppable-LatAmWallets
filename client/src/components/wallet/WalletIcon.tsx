import { Bitcoin, Zap, DollarSign, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

interface WalletIconProps {
  type: "bitcoin" | "lightning" | "usdt";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses = {
  sm: "w-6 h-6",
  md: "w-10 h-10",
  lg: "w-14 h-14",
};

const iconSizes = {
  sm: 14,
  md: 20,
  lg: 28,
};

export function WalletIcon({ type, size = "md", className }: WalletIconProps) {
  const baseClasses = cn(
    "flex items-center justify-center rounded-full",
    sizeClasses[size],
    className
  );

  switch (type) {
    case "bitcoin":
      return (
        <div
          className={cn(baseClasses, "bg-bitcoin text-bitcoin-foreground")}
          data-testid="icon-bitcoin"
        >
          <Bitcoin size={iconSizes[size]} strokeWidth={2} />
        </div>
      );
    case "lightning":
      return (
        <div
          className={cn(baseClasses, "bg-lightning text-lightning-foreground")}
          data-testid="icon-lightning"
        >
          <Zap size={iconSizes[size]} strokeWidth={2.5} fill="currentColor" />
        </div>
      );
    case "usdt":
      return (
        <div
          className={cn(baseClasses, "bg-usdt text-usdt-foreground")}
          data-testid="icon-usdt"
        >
          <DollarSign size={iconSizes[size]} strokeWidth={2.5} />
        </div>
      );
    default:
      return (
        <div className={cn(baseClasses, "bg-muted text-muted-foreground")}>
          <Circle size={iconSizes[size]} />
        </div>
      );
  }
}
