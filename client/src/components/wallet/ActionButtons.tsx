import { Button } from "@/components/ui/button";
import { ArrowUpCircle, ArrowDownCircle, QrCode, Repeat } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActionButtonsProps {
  onSend?: () => void;
  onReceive?: () => void;
  onSwap?: () => void;
  className?: string;
  showSwap?: boolean;
}

export function ActionButtons({
  onSend,
  onReceive,
  onSwap,
  className,
  showSwap = false,
}: ActionButtonsProps) {
  return (
    <div className={cn("grid gap-3", showSwap ? "grid-cols-3" : "grid-cols-2", className)}>
      <Button
        variant="default"
        className="h-12 gap-2"
        onClick={onSend}
        data-testid="button-send"
      >
        <ArrowUpCircle className="w-5 h-5" />
        <span className="font-medium">Enviar</span>
      </Button>
      <Button
        variant="outline"
        className="h-12 gap-2"
        onClick={onReceive}
        data-testid="button-receive"
      >
        <ArrowDownCircle className="w-5 h-5" />
        <span className="font-medium">Recibir</span>
      </Button>
      {showSwap && (
        <Button
          variant="secondary"
          className="h-12 gap-2"
          onClick={onSwap}
          data-testid="button-swap"
        >
          <Repeat className="w-5 h-5" />
          <span className="font-medium">Cambiar</span>
        </Button>
      )}
    </div>
  );
}
