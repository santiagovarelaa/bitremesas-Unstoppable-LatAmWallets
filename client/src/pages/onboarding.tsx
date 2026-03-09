import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import {
  Shield,
  ChevronRight,
  ChevronLeft,
  AlertTriangle,
  Copy,
  Check,
  Eye,
  EyeOff,
  Loader2,
  Zap,
  Bitcoin,
  DollarSign,
  Moon,
  Sun,
} from "lucide-react";
import bitremesasLogo from "@assets/PHOTO-2023-10-24-17-37-27_(1)_1768259247490.jpg";

type Step = "welcome" | "features" | "generate" | "backup" | "confirm";

const STORAGE_KEY = "bitremesas_wallet";

export default function Onboarding() {
  const [step, setStep] = useState<Step>("welcome");
  const [mnemonic, setMnemonic] = useState<string[]>([]);
  const [isRevealed, setIsRevealed] = useState(false);
  const [hasCopied, setHasCopied] = useState(false);
  const [hasConfirmed, setHasConfirmed] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [, navigate] = useLocation();
  const { toast } = useToast();

  useEffect(() => {
    const stored = localStorage.getItem("bitremesas-theme") as "light" | "dark";
    if (stored) {
      setTheme(stored);
      document.documentElement.classList.toggle("dark", stored === "dark");
    }
    const walletData = localStorage.getItem(STORAGE_KEY);
    if (walletData) {
      const parsed = JSON.parse(walletData);
      if (parsed.isInitialized && parsed.hasBackedUp) {
        navigate("/dashboard");
      }
    }
  }, [navigate]);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("bitremesas-theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  const generateMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/wallet/generate");
      return response.json();
    },
    onSuccess: (data) => {
      setMnemonic(data.mnemonic);
      setStep("backup");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "No se pudo generar la frase semilla. Intenta de nuevo.",
        variant: "destructive",
      });
    },
  });

  const handleCopyMnemonic = async () => {
    try {
      await navigator.clipboard.writeText(mnemonic.join(" "));
      setHasCopied(true);
      toast({
        title: "Copiado",
        description: "Frase semilla copiada al portapapeles",
      });
      setTimeout(() => setHasCopied(false), 3000);
    } catch {
      toast({
        title: "Error",
        description: "No se pudo copiar. Intenta manualmente.",
        variant: "destructive",
      });
    }
  };

  const handleConfirmBackup = () => {
    const walletState = {
      isInitialized: true,
      hasBackedUp: true,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(walletState));
    navigate("/dashboard");
  };

  const ThemeButton = () => (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="absolute top-4 right-4"
      data-testid="button-theme"
    >
      {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </Button>
  );

  if (step === "welcome") {
    return (
      <div className="min-h-screen flex flex-col bg-background relative">
        <ThemeButton />
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
          <div className="flex flex-col items-center gap-8 max-w-md w-full text-center">
            <img
              src={bitremesasLogo}
              alt="Bitremesas"
              className="w-28 h-28 rounded-2xl shadow-lg object-cover"
              data-testid="onboarding-logo"
            />
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-bold text-foreground">Bitremesas</h1>
              <p className="text-muted-foreground">
                Remesas imparables con Bitcoin y USDT
              </p>
            </div>
            <Badge variant="secondary" className="gap-2">
              <Shield className="w-3.5 h-3.5" />
              Auto-custodia total
            </Badge>
          </div>
        </div>
        <div className="px-6 pb-8 max-w-md mx-auto w-full">
          <Button
            className="w-full gap-2"
            size="lg"
            onClick={() => setStep("features")}
            data-testid="button-start"
          >
            Comenzar
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    );
  }

  if (step === "features") {
    return (
      <div className="min-h-screen flex flex-col bg-background relative">
        <ThemeButton />
        <div className="flex-1 px-6 py-12 overflow-y-auto">
          <div className="flex flex-col gap-8 max-w-md mx-auto">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-foreground mb-2">
                4 Billeteras en Una
              </h1>
              <p className="text-muted-foreground">
                Una frase semilla, cuatro formas de guardar y gastar
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <Card className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-bitcoin flex items-center justify-center">
                    <Bitcoin className="w-6 h-6 text-bitcoin-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-card-foreground">Bitcoin Ahorros</h3>
                    <p className="text-sm text-muted-foreground">On-chain para largo plazo</p>
                  </div>
                  <Badge variant="secondary">BTC</Badge>
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-usdt flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-usdt-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-card-foreground">USDT Ahorros</h3>
                    <p className="text-sm text-muted-foreground">USDT en Liquid/Spark</p>
                  </div>
                  <Badge variant="secondary">USDT</Badge>
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-lightning flex items-center justify-center">
                    <Zap className="w-6 h-6 text-lightning-foreground" fill="currentColor" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-card-foreground">Bitcoin Gastos</h3>
                    <p className="text-sm text-muted-foreground">Lightning instantaneo</p>
                  </div>
                  <Badge variant="secondary">Lightning</Badge>
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-usdt flex items-center justify-center">
                    <Zap className="w-6 h-6 text-usdt-foreground" fill="currentColor" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-card-foreground">USDT Gastos</h3>
                    <p className="text-sm text-muted-foreground">Remesas instantaneas</p>
                  </div>
                  <Badge variant="secondary">Spark</Badge>
                </div>
              </Card>
            </div>
          </div>
        </div>
        <div className="px-6 pb-8 max-w-md mx-auto w-full flex gap-3">
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => setStep("welcome")}
            data-testid="button-back"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            className="flex-1 gap-2"
            size="lg"
            onClick={() => setStep("generate")}
            data-testid="button-next"
          >
            Crear Billetera
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    );
  }

  if (step === "generate") {
    return (
      <div className="min-h-screen flex flex-col bg-background relative">
        <ThemeButton />
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
          <div className="flex flex-col items-center gap-8 max-w-md w-full text-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <Shield className="w-10 h-10 text-primary" />
            </div>
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl font-bold text-foreground">
                Genera tu frase semilla
              </h1>
              <p className="text-muted-foreground">
                12 palabras que son la llave maestra de tus 4 billeteras
              </p>
            </div>

            <Card className="w-full p-4 bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="text-left text-sm">
                  <p className="font-medium text-amber-800 dark:text-amber-300">
                    Importante
                  </p>
                  <p className="text-amber-700 dark:text-amber-400 mt-1">
                    Esta frase es la unica forma de recuperar tus fondos. Guardala
                    en un lugar seguro y nunca la compartas.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
        <div className="px-6 pb-8 max-w-md mx-auto w-full flex gap-3">
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => setStep("features")}
            data-testid="button-back-generate"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            className="flex-1 gap-2"
            size="lg"
            onClick={() => generateMutation.mutate()}
            disabled={generateMutation.isPending}
            data-testid="button-generate"
          >
            {generateMutation.isPending ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generando...
              </>
            ) : (
              <>
                Generar Frase
                <ChevronRight className="w-5 h-5" />
              </>
            )}
          </Button>
        </div>
      </div>
    );
  }

  if (step === "backup") {
    return (
      <div className="min-h-screen flex flex-col bg-background relative">
        <ThemeButton />
        <div className="flex-1 px-6 py-8 overflow-y-auto">
          <div className="flex flex-col gap-6 max-w-md mx-auto">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-foreground mb-2">
                Tu frase semilla
              </h1>
              <p className="text-muted-foreground">
                Escribe estas 12 palabras en orden
              </p>
            </div>

            <Card className="p-4 bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <p className="text-sm text-amber-700 dark:text-amber-400">
                  Nunca compartas estas palabras. Quien las tenga controla tus fondos.
                </p>
              </div>
            </Card>

            <div className="relative">
              <div
                className="grid grid-cols-3 gap-2"
                data-testid="seed-phrase-grid"
              >
                {mnemonic.map((word, index) => (
                  <div
                    key={index}
                    className={`relative flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2.5 select-none ${
                      !isRevealed ? "blur-sm" : ""
                    }`}
                    data-testid={`seed-word-${index + 1}`}
                  >
                    <span className="text-xs font-medium text-muted-foreground tabular-nums w-4">
                      {index + 1}
                    </span>
                    <span className="text-sm font-mono font-medium text-card-foreground">
                      {isRevealed ? word : "••••••"}
                    </span>
                  </div>
                ))}
              </div>
              {!isRevealed && (
                <div className="absolute inset-0 flex items-center justify-center bg-card/80 backdrop-blur-sm rounded-lg">
                  <Button
                    variant="secondary"
                    onClick={() => setIsRevealed(true)}
                    className="gap-2"
                    data-testid="button-reveal"
                  >
                    <Eye className="w-4 h-4" />
                    Mostrar palabras
                  </Button>
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 gap-2"
                onClick={handleCopyMnemonic}
                disabled={!isRevealed}
                data-testid="button-copy"
              >
                {hasCopied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copiado
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copiar
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                className="flex-1 gap-2"
                onClick={() => setIsRevealed(!isRevealed)}
                data-testid="button-toggle-visibility"
              >
                {isRevealed ? (
                  <>
                    <EyeOff className="w-4 h-4" />
                    Ocultar
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4" />
                    Mostrar
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
        <div className="px-6 pb-8 max-w-md mx-auto w-full flex flex-col gap-4">
          <div className="flex items-start gap-3">
            <Checkbox
              id="confirm-backup"
              checked={hasConfirmed}
              onCheckedChange={(checked) => setHasConfirmed(!!checked)}
              data-testid="checkbox-confirm"
            />
            <label
              htmlFor="confirm-backup"
              className="text-sm text-muted-foreground cursor-pointer"
            >
              He escrito mi frase semilla y entiendo que es la unica forma de
              recuperar mis fondos
            </label>
          </div>
          <Button
            className="w-full gap-2"
            size="lg"
            onClick={handleConfirmBackup}
            disabled={!hasConfirmed || !isRevealed}
            data-testid="button-continue"
          >
            Continuar al Dashboard
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    );
  }

  return null;
}
