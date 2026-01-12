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
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { KeyRound, Loader2, AlertTriangle } from "lucide-react";

interface WalletImportDialogProps {
  onMnemonicLoaded: (mnemonic: string[]) => void;
  children: React.ReactNode;
}

export function WalletImportDialog({ onMnemonicLoaded, children }: WalletImportDialogProps) {
  const [open, setOpen] = useState(false);
  const [words, setWords] = useState<string[]>(Array(12).fill(""));
  const [isValidating, setIsValidating] = useState(false);
  const { toast } = useToast();

  const handleWordChange = (index: number, value: string) => {
    const newWords = [...words];
    newWords[index] = value.toLowerCase().trim();
    setWords(newWords);
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const pastedText = e.clipboardData.getData("text");
    const pastedWords = pastedText.trim().toLowerCase().split(/\s+/);
    
    if (pastedWords.length === 12) {
      e.preventDefault();
      setWords(pastedWords);
      toast({
        title: "Frase pegada",
        description: "12 palabras detectadas",
      });
    }
  };

  const handleSubmit = async () => {
    const filledWords = words.filter((w) => w.length > 0);
    if (filledWords.length !== 12) {
      toast({
        title: "Error",
        description: "Ingresa las 12 palabras",
        variant: "destructive",
      });
      return;
    }

    setIsValidating(true);
    try {
      const response = await apiRequest("POST", "/api/wallet/validate", { mnemonic: words });
      const result = await response.json();

      if (result.valid) {
        onMnemonicLoaded(words);
        setOpen(false);
        setWords(Array(12).fill(""));
        toast({
          title: "Billetera cargada",
          description: "Conectando con Bitcoin y Polygon...",
        });
      } else {
        toast({
          title: "Frase invalida",
          description: "Verifica las palabras e intenta de nuevo",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo validar la frase",
        variant: "destructive",
      });
    } finally {
      setIsValidating(false);
    }
  };

  const allWordsFilled = words.every((w) => w.length > 0);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <KeyRound className="w-5 h-5" />
            Cargar Billetera
          </DialogTitle>
          <DialogDescription>
            Ingresa tu frase semilla de 12 palabras para ver tus saldos reales.
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900">
          <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-700 dark:text-amber-400">
            Tu frase semilla solo se guarda en memoria durante esta sesion. 
            Nunca sale de tu dispositivo - las claves privadas solo se usan para firmar transacciones localmente.
          </p>
        </div>

        <div 
          className="grid grid-cols-3 gap-2"
          onPaste={handlePaste}
        >
          {words.map((word, index) => (
            <div key={index} className="flex items-center gap-1">
              <span className="text-xs text-muted-foreground w-4 tabular-nums">
                {index + 1}
              </span>
              <Input
                value={word}
                onChange={(e) => handleWordChange(index, e.target.value)}
                placeholder="..."
                className="text-sm font-mono"
                data-testid={`input-word-${index + 1}`}
              />
            </div>
          ))}
        </div>

        <p className="text-xs text-muted-foreground text-center">
          Puedes pegar las 12 palabras separadas por espacios
        </p>

        <div className="flex gap-3">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => {
              setOpen(false);
              setWords(Array(12).fill(""));
            }}
          >
            Cancelar
          </Button>
          <Button
            className="flex-1 gap-2"
            onClick={handleSubmit}
            disabled={!allWordsFilled || isValidating}
            data-testid="button-load-wallet"
          >
            {isValidating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Validando...
              </>
            ) : (
              "Cargar"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
