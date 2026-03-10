import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TechStackGrid } from "@/components/tech-stack-grid";
import { RemittanceComparison } from "@/components/remittance-comparison";
import {
  Zap,
  Shield,
  Globe,
  ArrowRight,
  Bitcoin,
  DollarSign,
  Lock,
  ChevronRight,
  Moon,
  Sun,
  Users,
  Bot,
  Briefcase,
  Building2,
  CircleDot,
  CheckCircle,
  Clock,
  FileText,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import bitremesasLogo from "@assets/PHOTO-2023-10-24-17-37-27_(1)_1768259247490.jpg";

export default function Landing() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [, navigate] = useLocation();

  useEffect(() => {
    const stored = localStorage.getItem("bitremesas-theme") as "light" | "dark";
    if (stored) {
      setTheme(stored);
      document.documentElement.classList.toggle("dark", stored === "dark");
    }
  }, []);

  const handleGetStarted = () => {
    navigate("/onboarding");
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("bitremesas-theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <img
              src={bitremesasLogo}
              alt="bitremesas"
              className="w-9 h-9 object-contain"
              data-testid="header-logo"
            />
            <span className="font-bold text-xl bg-gradient-to-r from-primary to-destructive bg-clip-text text-transparent">bitremesas</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              data-testid="button-theme"
              aria-label={theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
            <Button variant="default" className="gap-2" onClick={handleGetStarted} data-testid="button-get-started">
              Lanzar Wallet
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative py-20 px-4 md:py-28 overflow-hidden" data-testid="hero-section">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background dark:from-primary/10 dark:via-background" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--bitcoin)/0.08),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_top,hsl(var(--bitcoin)/0.12),transparent_60%)]" />

          <div className="max-w-5xl mx-auto text-center flex flex-col items-center gap-8 relative z-10">
            <img
              src={bitremesasLogo}
              alt="bitremesas"
              className="w-28 h-28 md:w-36 md:h-36 object-contain drop-shadow-lg"
              data-testid="hero-logo"
            />

            <div className="flex flex-col gap-4 max-w-4xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight tracking-tight">
                La infraestructura de remesas{" "}
                <span className="bg-gradient-to-r from-primary to-destructive bg-clip-text text-transparent">imparable</span>{" "}
                para LatAm
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Liberando el capital de la prision financiera tradicional a traves de tecnologia
                Open-Source (WDK by Tether). Mueve tu dinero en Latinoamerica sin limites.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-2">
              <Button size="lg" className="gap-2 w-full sm:w-auto text-base px-8 py-6" onClick={handleGetStarted} data-testid="button-create-wallet">
                Lanzar Wallet
                <ArrowRight className="w-5 h-5" />
              </Button>
              <a
                href="https://github.com/nicomenzi/bitremesas"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="button-whitepaper"
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="gap-2 w-full sm:w-auto text-base px-8 py-6"
                >
                  <FileText className="w-5 h-5" />
                  Explorar Protocolo
                </Button>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 mt-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                <span>No-custodial</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-usdt" />
                <span>Resistente a censura</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-lightning" />
                <span>Comisiones ~0</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-bitcoin" />
                <span>Open-Source</span>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 border-t border-border/50 bg-muted/20 dark:bg-muted/10" data-testid="manifesto-section">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <Badge variant="secondary" className="mb-4 text-xs gap-1">
                <Shield className="w-3 h-3" />
                El Manifiesto
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                ¿Por que <span className="text-primary">bitremesas</span>?
              </h2>
            </div>

            <div className="space-y-6 text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              <p>
                Latinoamerica depende profundamente de las remesas. Sin embargo, estos sistemas estan
                plagados de friccion:{" "}
                <span className="text-foreground font-medium">comisiones abusivas, tiempos de espera de dias,
                exclusion bancaria y censura arbitraria.</span>
              </p>
              <p>
                La infraestructura financiera tradicional es una{" "}
                <span className="text-destructive font-semibold">prision de capital</span>.
                Tu dinero queda atrapado entre intermediarios que deciden cuando, cuanto y si
                puedes moverlo.
              </p>
              <p>
                <span className="text-primary font-semibold">Bitremesas es libertad.</span>{" "}
                Construido sobre Bitcoin, Lightning, Liquid y el WDK de Tether, bitremesas es
                infraestructura de remesas imparable — sin intermediarios, sin censura,
                sin fronteras. Tu dinero, tus reglas.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 border-t border-border/50" data-testid="comparison-section">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <Badge variant="secondary" className="mb-4 text-xs gap-1">
                <DollarSign className="w-3 h-3" />
                Comparativa
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                Enviar $100 USD a LatAm
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                La diferencia entre la prision financiera y la libertad
              </p>
            </div>
            <RemittanceComparison />
          </div>
        </section>

        <section className="py-16 px-4 border-t border-border/50" data-testid="tech-stack-section">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <Badge variant="secondary" className="mb-4 text-xs gap-1">
                <Zap className="w-3 h-3" />
                Arquitectura
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                The Tech Stack of Freedom
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Cada componente fue elegido para maximizar la soberania financiera
                y minimizar la dependencia de terceros
              </p>
            </div>
            <TechStackGrid />
          </div>
        </section>

        <section className="py-16 px-4 border-t border-border/50 bg-muted/20 dark:bg-muted/10" data-testid="use-cases-section">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <Badge variant="secondary" className="mb-4 text-xs gap-1">
                <Users className="w-3 h-3" />
                Casos de Uso
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                Para Humanos & Agentes de IA
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Infraestructura programable y resiliente para el mercado latinoamericano
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6 md:p-8 border-primary/20 hover-elevate" data-testid="use-case-humans">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-card-foreground">Para el Latinoamericano</h3>
                    <p className="text-sm text-muted-foreground">Personas y familias</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-bitcoin/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Bitcoin className="w-4 h-4 text-bitcoin" />
                    </div>
                    <div>
                      <p className="font-medium text-card-foreground">Remesas transfronterizas sin friccion</p>
                      <p className="text-sm text-muted-foreground">Envia dinero de EE.UU. a Mexico, Colombia, Argentina en segundos, no dias</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-usdt/10 flex items-center justify-center shrink-0 mt-0.5">
                      <DollarSign className="w-4 h-4 text-usdt" />
                    </div>
                    <div>
                      <p className="font-medium text-card-foreground">Ahorro en USDT</p>
                      <p className="text-sm text-muted-foreground">Protege tu poder adquisitivo contra la inflacion con dolares digitales</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-lightning/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Zap className="w-4 h-4 text-lightning" />
                    </div>
                    <div>
                      <p className="font-medium text-card-foreground">Ahorro en Bitcoin</p>
                      <p className="text-sm text-muted-foreground">Acumula sats para el largo plazo con la custodia de tus propias llaves</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 md:p-8 border-usdt/20 hover-elevate" data-testid="use-case-ai">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-usdt/10 flex items-center justify-center">
                    <Bot className="w-6 h-6 text-usdt" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-card-foreground">Para Pymes y Agentes de IA</h3>
                    <p className="text-sm text-muted-foreground">Emprendedores y desarrolladores</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Briefcase className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-card-foreground">Pagos programaticos</p>
                      <p className="text-sm text-muted-foreground">Agentes de IA que liquidan facturas y mueven capital automaticamente</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-usdt/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Building2 className="w-4 h-4 text-usdt" />
                    </div>
                    <div>
                      <p className="font-medium text-card-foreground">Infraestructura para Pymes</p>
                      <p className="text-sm text-muted-foreground">Cobra y paga en USDT sin necesidad de cuenta bancaria tradicional</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-bitcoin/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Globe className="w-4 h-4 text-bitcoin" />
                    </div>
                    <div>
                      <p className="font-medium text-card-foreground">API REST abierta</p>
                      <p className="text-sm text-muted-foreground">Integra pagos Bitcoin y USDT en cualquier aplicacion con endpoints simples</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 border-t border-border/50" data-testid="roadmap-section">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <Badge variant="secondary" className="mb-4 text-xs gap-1">
                <CircleDot className="w-3 h-3" />
                Roadmap
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                De MVP a Infraestructura Regional
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Construyendo paso a paso la infraestructura financiera imparable para toda Latinoamerica
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6 md:p-8 border-primary/30 relative overflow-hidden" data-testid="roadmap-stage-1">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-bitcoin" />
                <div className="flex items-center gap-3 mb-6">
                  <Badge className="bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20 gap-1">
                    <CheckCircle className="w-3 h-3" />
                    Live
                  </Badge>
                  <h3 className="text-xl font-bold text-card-foreground">Stage 1: MVP</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-5">
                  4 billeteras controladas por una sola frase semilla BIP-39
                </p>
                <div className="space-y-3">
                  {[
                    { label: "Bitcoin Ahorros", desc: "On-chain BTC", color: "text-bitcoin", live: true },
                    { label: "Bitcoin Gastos", desc: "Lightning Network", color: "text-lightning", live: true },
                    { label: "Dolares Estables", desc: "USDT via Spark/Liquid", color: "text-usdt", live: true },
                    { label: "USDT Gastos", desc: "Lightning USDT", color: "text-usdt", live: true },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                      <div className="flex items-center gap-2">
                        <CheckCircle className={`w-4 h-4 ${item.color}`} />
                        <span className="text-sm font-medium text-card-foreground">{item.label}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">{item.desc}</span>
                        <Badge variant="secondary" className="text-[10px] bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20">
                          Live
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6 md:p-8 border-usdt/30 relative overflow-hidden" data-testid="roadmap-stage-2">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-usdt to-primary" />
                <div className="flex items-center gap-3 mb-6">
                  <Badge variant="secondary" className="gap-1">
                    <Clock className="w-3 h-3" />
                    En Desarrollo
                  </Badge>
                  <h3 className="text-xl font-bold text-card-foreground">Stage 2: Evolucion</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-5">
                  Expansion del ecosistema hacia toda Latinoamerica
                </p>
                <div className="space-y-3">
                  {[
                    { label: "Stablecoins LatAm", desc: "ARS, MXN, COP en Liquid", color: "text-usdt" },
                    { label: "Deuda Soberana", desc: "Tokenizada via Hadron", color: "text-primary" },
                    { label: "RWA (Activos Reales)", desc: "Liquid Asset Issuance", color: "text-bitcoin" },
                    { label: "On/Off Ramps P2P", desc: "Nostr + Vouchers locales", color: "text-lightning" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                      <div className="flex items-center gap-2">
                        <CircleDot className={`w-4 h-4 ${item.color}`} />
                        <span className="text-sm font-medium text-card-foreground">{item.label}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">{item.desc}</span>
                        <Badge variant="secondary" className="text-[10px]">
                          Pronto
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 border-t border-border/50 bg-muted/20 dark:bg-muted/10" data-testid="wallets-section">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-foreground mb-3">
                4 Billeteras en Una
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Ahorra y gasta en Bitcoin y USDT con una sola frase semilla
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: Bitcoin, name: "Bitcoin Ahorros", desc: "On-chain para largo plazo", network: "Bitcoin", color: "bg-bitcoin text-bitcoin-foreground" },
                { icon: Zap, name: "Bitcoin Gastos", desc: "Lightning para el dia a dia", network: "Lightning", color: "bg-lightning text-lightning-foreground" },
                { icon: DollarSign, name: "Dolares Estables", desc: "USDT en Liquid/Spark", network: "Spark", color: "bg-usdt text-usdt-foreground" },
                { icon: DollarSign, name: "USDT Gastos", desc: "Dolares instantaneos", network: "Lightning", color: "bg-usdt text-usdt-foreground" },
              ].map((wallet, index) => (
                <Card key={index} className="p-5 hover-elevate" data-testid={`wallet-type-${index}`}>
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${wallet.color}`}>
                      <wallet.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-card-foreground">{wallet.name}</h3>
                      <p className="text-sm text-muted-foreground">{wallet.desc}</p>
                    </div>
                    <Badge variant="secondary" className="text-xs">{wallet.network}</Badge>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-4 border-t border-border/50">
          <div className="max-w-3xl mx-auto">
            <Card className="p-8 md:p-12 text-center bg-gradient-to-br from-primary/5 to-destructive/5 dark:from-primary/10 dark:to-destructive/10 border-primary/20">
              <div className="flex flex-col items-center gap-6">
                <img
                  src={bitremesasLogo}
                  alt="bitremesas"
                  className="w-16 h-16 object-contain"
                />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                  Remesas <span className="text-primary">Imparables</span>
                </h2>
                <p className="text-muted-foreground max-w-md">
                  Crea tu billetera en segundos. Sin KYC, sin limites, sin permisos.
                  Tu dinero, tus reglas.
                </p>
                <Button size="lg" className="gap-2 px-8 py-6 text-base" onClick={handleGetStarted} data-testid="button-cta-create">
                  Lanzar Mi Wallet
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <img
              src={bitremesasLogo}
              alt="bitremesas"
              className="w-7 h-7 object-contain"
            />
            <span>2025 bitremesas. Infraestructura imparable para LatAm.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-foreground transition-colors" data-testid="link-privacy">
              Privacidad
            </a>
            <a href="#" className="hover:text-foreground transition-colors" data-testid="link-terms">
              Terminos
            </a>
            <a href="#" className="hover:text-foreground transition-colors" data-testid="link-github">
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
