import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, Shield, DollarSign, Code2, Layers, Wifi } from "lucide-react";

const techStack = [
  {
    icon: Zap,
    title: "Lightning & Spark",
    subtitle: "Pagos Instantaneos",
    description: "Streaming de dinero y micropagos para humanos y maquinas. Transacciones en milisegundos con comisiones practicamente cero.",
    color: "text-lightning",
    bgColor: "bg-lightning/10 dark:bg-lightning/5",
    borderColor: "border-lightning/20",
    badge: "Live",
    badgeVariant: "default" as const,
  },
  {
    icon: Layers,
    title: "Liquid Network",
    subtitle: "El Riel Financiero",
    description: "El riel principal para USDT, stablecoins locales de LatAm (ARS, MXN, COP) y activos del mundo real (RWA) via Hadron.",
    color: "text-usdt",
    bgColor: "bg-usdt/10 dark:bg-usdt/5",
    borderColor: "border-usdt/20",
    badge: "Live",
    badgeVariant: "default" as const,
  },
  {
    icon: Shield,
    title: "WDK by Tether",
    subtitle: "Soberania Total",
    description: "La libreria open-source que garantiza que tu wallet sea no-custodial, resistente a la censura y 100% bajo tu control.",
    color: "text-primary",
    bgColor: "bg-primary/10 dark:bg-primary/5",
    borderColor: "border-primary/20",
    badge: "Core",
    badgeVariant: "secondary" as const,
  },
  {
    icon: Wifi,
    title: "Bitcoin On-Chain",
    subtitle: "Ahorros Soberanos",
    description: "La red mas robusta del mundo como base de tus ahorros. Inmutable, descentralizada, sin contrapartes.",
    color: "text-bitcoin",
    bgColor: "bg-bitcoin/10 dark:bg-bitcoin/5",
    borderColor: "border-bitcoin/20",
    badge: "Live",
    badgeVariant: "default" as const,
  },
  {
    icon: Code2,
    title: "API Programable",
    subtitle: "Para Agentes de IA",
    description: "Endpoints REST listos para que agentes autonomos liquiden facturas, muevan capital y automaticen pagos en LatAm.",
    color: "text-chart-4",
    bgColor: "bg-chart-4/10 dark:bg-chart-4/5",
    borderColor: "border-chart-4/20",
    badge: "Beta",
    badgeVariant: "secondary" as const,
  },
  {
    icon: DollarSign,
    title: "Multi-Stablecoin",
    subtitle: "Dolares y Mas",
    description: "USDT hoy, stablecoins locales manana. Preparado para ARS, MXN, COP y deuda soberana tokenizada via Hadron.",
    color: "text-usdt",
    bgColor: "bg-usdt/10 dark:bg-usdt/5",
    borderColor: "border-usdt/20",
    badge: "Roadmap",
    badgeVariant: "secondary" as const,
  },
];

export function TechStackGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {techStack.map((item, index) => (
        <Card
          key={index}
          className={`p-6 hover-elevate cursor-default border ${item.borderColor} transition-all duration-300`}
          data-testid={`tech-stack-card-${index}`}
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.bgColor}`}>
              <item.icon className={`w-6 h-6 ${item.color}`} />
            </div>
            <Badge
              variant={item.badgeVariant}
              className={`text-xs ${item.badge === "Live" ? "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20" : ""}`}
            >
              {item.badge}
            </Badge>
          </div>
          <h3 className={`font-bold text-lg ${item.color} mb-0.5`}>
            {item.title}
          </h3>
          <p className="text-sm font-medium text-card-foreground mb-2">
            {item.subtitle}
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {item.description}
          </p>
        </Card>
      ))}
    </div>
  );
}
