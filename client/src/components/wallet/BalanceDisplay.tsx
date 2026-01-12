import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface BalanceDisplayProps {
  balance: string;
  label?: string;
  isLoading?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeStyles = {
  sm: {
    balance: "text-xl font-bold",
    label: "text-xs",
  },
  md: {
    balance: "text-3xl font-bold",
    label: "text-sm",
  },
  lg: {
    balance: "text-4xl font-bold tracking-tight",
    label: "text-base",
  },
};

export function BalanceDisplay({
  balance,
  label = "Saldo Total",
  isLoading = false,
  size = "lg",
  className,
}: BalanceDisplayProps) {
  const styles = sizeStyles[size];

  if (isLoading) {
    return (
      <div className={cn("flex flex-col items-center gap-2", className)}>
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-10 w-36" />
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col items-center gap-1", className)} data-testid="balance-display">
      <span className={cn("text-muted-foreground", styles.label)}>{label}</span>
      <span className={cn("tabular-nums text-foreground", styles.balance)} data-testid="total-balance">
        {balance}
      </span>
    </div>
  );
}
