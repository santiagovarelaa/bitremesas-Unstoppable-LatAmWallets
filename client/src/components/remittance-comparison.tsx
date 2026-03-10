import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Clock, DollarSign, Zap, X, CheckCircle, AlertTriangle } from "lucide-react";

const comparisonData = {
  amount: 100,
  swift: {
    name: "SWIFT / Banco Tradicional",
    fee: 12.50,
    feePercent: "8-12%",
    time: "3-5 dias habiles",
    received: 87.50,
    intermediaries: "2-4 bancos",
    availability: "Lun-Vie, horario bancario",
    kyc: "Documentos y verificacion",
    risks: ["Congelamiento de fondos", "Rechazo arbitrario", "Tipo de cambio desfavorable"],
  },
  bitremesas: {
    name: "Bitremesas (Spark L2)",
    fee: 0,
    feePercent: "~0%",
    time: "< 1 segundo",
    received: 100,
    intermediaries: "0 (P2P directo)",
    availability: "24/7, 365 dias",
    kyc: "Sin KYC requerido",
    advantages: ["Sin censura", "Sin congelamiento", "Sin intermediarios"],
  },
};

export function RemittanceComparison() {
  const { amount, swift, bitremesas } = comparisonData;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="p-6 border-destructive/20 relative overflow-hidden" data-testid="comparison-swift">
        <div className="absolute top-0 left-0 right-0 h-1 bg-destructive/60" />

        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-destructive" />
            </div>
            <div>
              <h3 className="font-bold text-card-foreground text-sm">{swift.name}</h3>
              <p className="text-xs text-muted-foreground">Sistema tradicional</p>
            </div>
          </div>
          <Badge variant="secondary" className="text-xs bg-destructive/10 text-destructive border-destructive/20">
            Lento
          </Badge>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center py-2 border-b border-border/50">
            <span className="text-sm text-muted-foreground">Envias</span>
            <span className="font-semibold text-card-foreground">${amount} USD</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-border/50">
            <span className="text-sm text-muted-foreground">Comision</span>
            <span className="font-semibold text-destructive">-${swift.fee.toFixed(2)} ({swift.feePercent})</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-border/50">
            <span className="text-sm text-muted-foreground">Tiempo</span>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="font-medium text-card-foreground text-sm">{swift.time}</span>
            </div>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-border/50">
            <span className="text-sm text-muted-foreground">Intermediarios</span>
            <span className="text-sm text-card-foreground">{swift.intermediaries}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-border/50">
            <span className="text-sm text-muted-foreground">Disponibilidad</span>
            <span className="text-sm text-card-foreground">{swift.availability}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-border/50">
            <span className="text-sm text-muted-foreground">Recibe</span>
            <span className="font-bold text-lg text-destructive">${swift.received.toFixed(2)}</span>
          </div>

          <div className="pt-2 space-y-2">
            {swift.risks.map((risk, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                <AlertTriangle className="w-3.5 h-3.5 text-destructive shrink-0" />
                <span>{risk}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <Card className="p-6 border-primary/30 relative overflow-hidden" data-testid="comparison-bitremesas">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-usdt" />

        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-card-foreground text-sm">{bitremesas.name}</h3>
              <p className="text-xs text-muted-foreground">Bitcoin L2 (Spark)</p>
            </div>
          </div>
          <Badge className="text-xs bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20">
            Instantaneo
          </Badge>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center py-2 border-b border-border/50">
            <span className="text-sm text-muted-foreground">Envias</span>
            <span className="font-semibold text-card-foreground">${amount} USD</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-border/50">
            <span className="text-sm text-muted-foreground">Comision</span>
            <span className="font-semibold text-green-600 dark:text-green-400">$0.00 ({bitremesas.feePercent})</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-border/50">
            <span className="text-sm text-muted-foreground">Tiempo</span>
            <div className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-lightning" />
              <span className="font-medium text-card-foreground text-sm">{bitremesas.time}</span>
            </div>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-border/50">
            <span className="text-sm text-muted-foreground">Intermediarios</span>
            <span className="text-sm text-green-600 dark:text-green-400">{bitremesas.intermediaries}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-border/50">
            <span className="text-sm text-muted-foreground">Disponibilidad</span>
            <span className="text-sm text-card-foreground">{bitremesas.availability}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-border/50">
            <span className="text-sm text-muted-foreground">Recibe</span>
            <span className="font-bold text-lg text-green-600 dark:text-green-400">${bitremesas.received.toFixed(2)}</span>
          </div>

          <div className="pt-2 space-y-2">
            {bitremesas.advantages.map((adv, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                <CheckCircle className="w-3.5 h-3.5 text-green-600 dark:text-green-400 shrink-0" />
                <span>{adv}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
