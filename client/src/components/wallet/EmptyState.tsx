import { Inbox, Wallet, ArrowDownCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  type: "transactions" | "wallets";
  onAction?: () => void;
  className?: string;
}

export function EmptyState({ type, onAction, className }: EmptyStateProps) {
  if (type === "transactions") {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center gap-4 py-12 px-6 text-center",
          className
        )}
        data-testid="empty-transactions"
      >
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-muted">
          <Inbox className="w-8 h-8 text-muted-foreground" />
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="font-semibold text-foreground">Sin transacciones</h3>
          <p className="text-sm text-muted-foreground max-w-[250px]">
            Tus transacciones apareceran aqui una vez que envies o recibas fondos.
          </p>
        </div>
        {onAction && (
          <Button onClick={onAction} className="gap-2 mt-2" data-testid="button-first-receive">
            <ArrowDownCircle className="w-4 h-4" />
            Recibir fondos
          </Button>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4 py-12 px-6 text-center",
        className
      )}
      data-testid="empty-wallets"
    >
      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-muted">
        <Wallet className="w-8 h-8 text-muted-foreground" />
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="font-semibold text-foreground">Configura tu billetera</h3>
        <p className="text-sm text-muted-foreground max-w-[250px]">
          Crea una nueva billetera para comenzar a enviar y recibir Bitcoin y USDT.
        </p>
      </div>
    </div>
  );
}
