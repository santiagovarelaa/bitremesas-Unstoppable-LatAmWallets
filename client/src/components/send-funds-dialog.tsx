import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import {
  ArrowUpCircle,
  Bitcoin,
  DollarSign,
  Loader2,
  CheckCircle,
  ExternalLink,
} from "lucide-react";

interface SendFundsDialogProps {
  mnemonic: string[] | null;
  btcBalance: string;
  usdtBalance: string;
  onSuccess: () => void;
  children: React.ReactNode;
}

type Asset = "btc" | "usdt";
type Step = "select" | "details" | "confirm" | "success";

interface FeeQuote {
  feeSats?: string;
  totalSats?: string;
  feeWei?: string;
  feeUsdt?: string;
}

export function SendFundsDialog({
  mnemonic,
  btcBalance,
  usdtBalance,
  onSuccess,
  children,
}: SendFundsDialogProps) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("select");
  const [asset, setAsset] = useState<Asset>("btc");
  const [address, setAddress] = useState("");
  const [amount, setAmount] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isQuoting, setIsQuoting] = useState(false);
  const [txHash, setTxHash] = useState("");
  const [feeQuote, setFeeQuote] = useState<FeeQuote | null>(null);
  const { toast } = useToast();

  const resetDialog = () => {
    setStep("select");
    setAsset("btc");
    setAddress("");
    setAmount("");
    setTxHash("");
    setFeeQuote(null);
  };

  const handleClose = () => {
    setOpen(false);
    resetDialog();
  };

  const validateAddress = (addr: string, type: Asset): boolean => {
    if (type === "btc") {
      return addr.startsWith("bc1") || addr.startsWith("1") || addr.startsWith("3");
    }
    return addr.startsWith("0x") && addr.length === 42;
  };

  const fetchQuote = async () => {
    if (!mnemonic || !address || !amount) return;

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) return;

    setIsQuoting(true);
    try {
      if (asset === "btc") {
        const amountSats = Math.floor(numAmount * 100000000);
        const response = await apiRequest("POST", "/api/btc/quote-send", {
          mnemonic,
          toAddress: address,
          amountSats,
        });
        const quote = await response.json();
        if (!quote.error) {
          setFeeQuote(quote);
        }
      } else {
        const response = await apiRequest("POST", "/api/usdt/quote-send", {
          mnemonic,
          toAddress: address,
          amount,
        });
        const quote = await response.json();
        if (!quote.error) {
          setFeeQuote(quote);
        }
      }
    } catch (err) {
      console.error("Quote error:", err);
    } finally {
      setIsQuoting(false);
    }
  };

  const checkBalance = (): boolean => {
    const numAmount = parseFloat(amount);
    if (asset === "btc") {
      const available = parseFloat(btcBalance);
      return numAmount <= available;
    } else {
      const available = parseFloat(usdtBalance);
      return numAmount <= available;
    }
  };

  const handleContinue = async () => {
    if (!validateAddress(address, asset)) {
      toast({
        title: "Direccion invalida",
        description: asset === "btc"
          ? "Ingresa una direccion Bitcoin valida (bc1..., 1..., o 3...)"
          : "Ingresa una direccion Polygon valida (0x...)",
        variant: "destructive",
      });
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      toast({
        title: "Cantidad invalida",
        description: "Ingresa una cantidad mayor a cero",
        variant: "destructive",
      });
      return;
    }

    if (!checkBalance()) {
      toast({
        title: "Saldo insuficiente",
        description: `No tienes suficiente ${asset === "btc" ? "BTC" : "USDT"}`,
        variant: "destructive",
      });
      return;
    }

    await fetchQuote();
    setStep("confirm");
  };

  const handleSend = async () => {
    if (!mnemonic) return;

    const numAmount = parseFloat(amount);
    setIsLoading(true);
    try {
      if (asset === "btc") {
        const amountSats = Math.floor(numAmount * 100000000);
        const response = await apiRequest("POST", "/api/btc/send", {
          mnemonic,
          toAddress: address,
          amountSats,
        });
        const result = await response.json();
        if (result.error) {
          throw new Error(result.error);
        }
        setTxHash(result.txHash);
      } else {
        const response = await apiRequest("POST", "/api/usdt/send", {
          mnemonic,
          toAddress: address,
          amount: amount,
        });
        const result = await response.json();
        if (result.error) {
          throw new Error(result.error);
        }
        setTxHash(result.txHash);
      }
      setStep("success");
      onSuccess();
    } catch (error: any) {
      toast({
        title: "Error al enviar",
        description: error.message || "No se pudo completar la transaccion",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getExplorerUrl = () => {
    if (asset === "btc") {
      return `https://mempool.space/tx/${txHash}`;
    }
    return `https://polygonscan.com/tx/${txHash}`;
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => {
      setOpen(isOpen);
      if (!isOpen) resetDialog();
    }}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ArrowUpCircle className="w-5 h-5" />
            Enviar Fondos
          </DialogTitle>
          <DialogDescription>
            {step === "select" && "Selecciona que quieres enviar"}
            {step === "details" && `Ingresa los detalles del envio de ${asset === "btc" ? "Bitcoin" : "USDT"}`}
            {step === "confirm" && "Confirma la transaccion"}
            {step === "success" && "Transaccion enviada"}
          </DialogDescription>
        </DialogHeader>

        {!mnemonic && (
          <div className="p-4 text-center text-muted-foreground">
            Carga tu billetera primero para enviar fondos
          </div>
        )}

        {mnemonic && step === "select" && (
          <div className="flex flex-col gap-3">
            <Button
              variant="outline"
              className="h-16 justify-start gap-4"
              onClick={() => { setAsset("btc"); setStep("details"); }}
              data-testid="select-btc"
            >
              <div className="w-10 h-10 rounded-full bg-bitcoin text-bitcoin-foreground flex items-center justify-center">
                <Bitcoin className="w-5 h-5" />
              </div>
              <div className="flex flex-col items-start">
                <span className="font-semibold">Bitcoin</span>
                <span className="text-sm text-muted-foreground">
                  Disponible: {btcBalance} BTC
                </span>
              </div>
            </Button>

            <Button
              variant="outline"
              className="h-16 justify-start gap-4"
              onClick={() => { setAsset("usdt"); setStep("details"); }}
              data-testid="select-usdt"
            >
              <div className="w-10 h-10 rounded-full bg-usdt text-usdt-foreground flex items-center justify-center">
                <DollarSign className="w-5 h-5" />
              </div>
              <div className="flex flex-col items-start">
                <span className="font-semibold">USDT (Polygon)</span>
                <span className="text-sm text-muted-foreground">
                  Disponible: {usdtBalance} USDT
                </span>
              </div>
            </Button>
          </div>
        )}

        {mnemonic && step === "details" && (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="address">
                Direccion {asset === "btc" ? "Bitcoin" : "Polygon"}
              </Label>
              <Input
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value.trim())}
                placeholder={asset === "btc" ? "bc1q..." : "0x..."}
                className="font-mono text-sm"
                data-testid="input-address"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="amount">
                Cantidad ({asset === "btc" ? "BTC" : "USDT"})
              </Label>
              <Input
                id="amount"
                type="number"
                step={asset === "btc" ? "0.00000001" : "0.01"}
                min="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                data-testid="input-amount"
              />
              <button
                type="button"
                className="text-xs text-primary hover:underline self-end"
                onClick={() => setAmount(asset === "btc" ? btcBalance : usdtBalance)}
              >
                Enviar todo
              </button>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setStep("select")}
              >
                Atras
              </Button>
              <Button
                className="flex-1"
                onClick={handleContinue}
                disabled={!address || !amount || isQuoting}
                data-testid="button-continue"
              >
                {isQuoting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Calculando...
                  </>
                ) : (
                  "Continuar"
                )}
              </Button>
            </div>
          </div>
        )}

        {mnemonic && step === "confirm" && (
          <div className="flex flex-col gap-4">
            <div className="p-4 rounded-lg bg-muted space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Enviando</span>
                <span className="font-semibold">
                  {amount} {asset === "btc" ? "BTC" : "USDT"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">A</span>
                <span className="font-mono text-xs truncate max-w-[180px]">
                  {address}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Red</span>
                <span>{asset === "btc" ? "Bitcoin" : "Polygon"}</span>
              </div>
              {feeQuote && (
                <div className="flex justify-between border-t border-border pt-2 mt-2">
                  <span className="text-muted-foreground">Comision de red</span>
                  <span className="text-sm">
                    {asset === "btc"
                      ? `${(parseInt(feeQuote.feeSats || "0") / 100000000).toFixed(8)} BTC`
                      : `~${feeQuote.feeUsdt || "0"} MATIC`}
                  </span>
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setStep("details")}
                disabled={isLoading}
              >
                Atras
              </Button>
              <Button
                className="flex-1 gap-2"
                onClick={handleSend}
                disabled={isLoading}
                data-testid="button-confirm-send"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  "Confirmar Envio"
                )}
              </Button>
            </div>
          </div>
        )}

        {mnemonic && step === "success" && (
          <div className="flex flex-col gap-4 items-center text-center">
            <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Transaccion Enviada</h3>
              <p className="text-sm text-muted-foreground">
                Tu {asset === "btc" ? "Bitcoin" : "USDT"} ha sido enviado
              </p>
            </div>
            <div className="w-full p-3 rounded-lg bg-muted">
              <p className="text-xs text-muted-foreground mb-1">Hash de transaccion</p>
              <code className="text-xs font-mono break-all">{txHash}</code>
            </div>
            <div className="flex gap-3 w-full">
              <Button
                variant="outline"
                className="flex-1 gap-2"
                onClick={() => window.open(getExplorerUrl(), "_blank")}
              >
                <ExternalLink className="w-4 h-4" />
                Ver en explorador
              </Button>
              <Button className="flex-1" onClick={handleClose}>
                Cerrar
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
