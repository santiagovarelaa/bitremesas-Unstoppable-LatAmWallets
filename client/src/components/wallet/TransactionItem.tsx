import { ArrowUpRight, ArrowDownLeft, Clock, CheckCircle, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Transaction } from "@shared/schema";

interface TransactionItemProps {
  transaction: Transaction;
  onClick?: () => void;
}

export function TransactionItem({ transaction, onClick }: TransactionItemProps) {
  const isReceive = transaction.type === "receive";

  const formatAmount = (amount: string, currency: string) => {
    const num = parseFloat(amount) || 0;
    if (currency === "BTC") {
      return `${isReceive ? "+" : "-"}${num.toFixed(8)} BTC`;
    }
    return `${isReceive ? "+" : "-"}${num.toFixed(2)} USDT`;
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return new Intl.DateTimeFormat("es-MX", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  const StatusBadge = () => {
    switch (transaction.status) {
      case "pending":
        return (
          <Badge variant="secondary" className="gap-1 text-amber-600 bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400">
            <Clock className="w-3 h-3" />
            Pendiente
          </Badge>
        );
      case "confirmed":
        return (
          <Badge variant="secondary" className="gap-1 text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400">
            <CheckCircle className="w-3 h-3" />
            Confirmado
          </Badge>
        );
      case "failed":
        return (
          <Badge variant="secondary" className="gap-1 text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400">
            <XCircle className="w-3 h-3" />
            Fallido
          </Badge>
        );
    }
  };

  return (
    <div
      className="flex items-center gap-3 p-3 hover-elevate cursor-pointer rounded-lg transition-all"
      onClick={onClick}
      data-testid={`transaction-${transaction.id}`}
    >
      <div
        className={cn(
          "flex items-center justify-center w-10 h-10 rounded-full",
          isReceive
            ? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
            : "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
        )}
      >
        {isReceive ? (
          <ArrowDownLeft className="w-5 h-5" />
        ) : (
          <ArrowUpRight className="w-5 h-5" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-medium text-foreground">
            {isReceive ? "Recibido" : "Enviado"}
          </span>
          <StatusBadge />
        </div>
        <span className="text-xs text-muted-foreground">
          {formatDate(transaction.timestamp)}
        </span>
      </div>
      <div className="text-right">
        <span
          className={cn(
            "font-semibold tabular-nums",
            isReceive ? "text-green-600 dark:text-green-400" : "text-foreground"
          )}
        >
          {formatAmount(transaction.amount, transaction.currency)}
        </span>
        <div className="text-xs text-muted-foreground tabular-nums">
          {transaction.amountMxn} MXN
        </div>
      </div>
    </div>
  );
}
