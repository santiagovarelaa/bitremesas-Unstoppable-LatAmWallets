import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { SeedPhraseGrid } from "@/components/wallet/SeedPhraseGrid";
import { WalletIcon } from "@/components/wallet/WalletIcon";
import { useWallet } from "@/hooks/use-wallet";
import { Shield, ChevronRight, AlertTriangle, Copy, Check, Eye, EyeOff, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import bitremesasLogo from "@assets/PHOTO-2023-10-24-17-37-27_(1)_1768253238405.jpg";

type Step = "welcome" | "generate" | "backup" | "confirm";

export default function Onboarding() {
  const [step, setStep] = useState<Step>("welcome");
  const [mnemonic, setMnemonic] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [hasCopied, setHasCopied] = useState(false);
  const [hasConfirmed, setHasConfirmed] = useState(false);
  const [, navigate] = useLocation();
  const { generateMnemonic, initializeWallet, confirmBackup, state } = useWallet();
  const { toast } = useToast();

  useEffect(() => {
    if (state.isInitialized && state.hasBackedUp) {
      navigate("/dashboard");
    }
  }, [state.isInitialized, state.hasBackedUp, navigate]);

  const handleGenerateMnemonic = async () => {
    setIsGenerating(true);
    try {
      const words = await generateMnemonic();
      setMnemonic(words);
      await initializeWallet(words);
      setStep("backup");
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo generar la frase semilla. Intenta de nuevo.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyMnemonic = async () => {
    try {
      await navigator.clipboard.writeText(mnemonic.join(" "));
      setHasCopied(true);
      toast({
        title: "Copiado",
        description: "Frase semilla copiada al portapapeles",
      });
      setTimeout(() => setHasCopied(false), 3000);
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo copiar. Intenta manualmente.",
        variant: "destructive",
      });
    }
  };

  const handleConfirmBackup = () => {
    confirmBackup();
    navigate("/dashboard");
  };

  if (step === "welcome") {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
          <div className="flex flex-col items-center gap-8 max-w-md w-full text-center">
            <img
              src={bitremesasLogo}
              alt="Bitremesas"
              className="w-24 h-24 rounded-2xl shadow-lg object-cover"
              data-testid="onboarding-logo"
            />
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-bold text-foreground">
                Bitremesas
              </h1>
              <p className="text-muted-foreground">
                La billetera de remesas Bitcoin y USDT mas rapida de Latinoamerica
              </p>
            </div>

            <div className="grid gap-4 w-full">
              <Card className="flex items-start gap-4 p-4">
                <WalletIcon type="bitcoin" size="md" />
                <div className="text-left">
                  <h3 className="font-semibold text-card-foreground">Bitcoin</h3>
                  <p className="text-sm text-muted-foreground">
                    Ahorra en BTC on-chain y gasta con Lightning
                  </p>
                </div>
              </Card>
              <Card className="flex items-start gap-4 p-4">
                <WalletIcon type="usdt" size="md" />
                <div className="text-left">
                  <h3 className="font-semibold text-card-foreground">USDT</h3>
                  <p className="text-sm text-muted-foreground">
                    Dolares digitales en Polygon y Lightning
                  </p>
                </div>
              </Card>
              <Card className="flex items-start gap-4 p-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground">
                  <Shield className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-card-foreground">Auto-custodia</h3>
                  <p className="text-sm text-muted-foreground">
                    Tu controlas tus llaves, siempre
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>

        <div className="px-6 pb-8">
          <Button
            className="w-full h-14 text-lg gap-2"
            onClick={() => setStep("generate")}
            data-testid="button-start"
          >
            Crear billetera
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    );
  }

  if (step === "generate") {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
          <div className="flex flex-col items-center gap-8 max-w-md w-full text-center">
            <div className="flex items-center justify-center w-20 h-20 rounded-full bg-primary/10">
              <Shield className="w-10 h-10 text-primary" />
            </div>
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl font-bold text-foreground">
                Genera tu frase semilla
              </h1>
              <p className="text-muted-foreground">
                Crearemos 12 palabras unicas que son la llave maestra de tu billetera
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
                    Esta frase es la unica forma de recuperar tu billetera. 
                    Guardala en un lugar seguro y nunca la compartas con nadie.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="px-6 pb-8 flex flex-col gap-3">
          <Button
            className="w-full h-14 text-lg gap-2"
            onClick={handleGenerateMnemonic}
            disabled={isGenerating}
            data-testid="button-generate"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generando...
              </>
            ) : (
              <>
                Generar frase semilla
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
      <div className="min-h-screen flex flex-col bg-background">
        <div className="flex-1 px-6 py-8 overflow-y-auto">
          <div className="flex flex-col gap-6 max-w-md mx-auto">
            <div className="flex flex-col gap-2 text-center">
              <h1 className="text-2xl font-bold text-foreground">
                Tu frase semilla
              </h1>
              <p className="text-muted-foreground">
                Escribe estas 12 palabras en orden y guardalas en un lugar seguro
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
              <SeedPhraseGrid words={mnemonic} revealed={isRevealed} />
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
                className="flex-1 h-12 gap-2"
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
                className="flex-1 h-12 gap-2"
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

        <div className="px-6 pb-8 flex flex-col gap-4">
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
              He escrito mi frase semilla y entiendo que es la unica forma de recuperar mi billetera
            </label>
          </div>
          <Button
            className="w-full h-14 text-lg gap-2"
            onClick={handleConfirmBackup}
            disabled={!hasConfirmed || !isRevealed}
            data-testid="button-continue"
          >
            Continuar
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    );
  }

  return null;
}
