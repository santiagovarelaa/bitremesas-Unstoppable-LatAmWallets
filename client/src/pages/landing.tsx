import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Zap, 
  Shield, 
  Globe, 
  ArrowRight, 
  Bitcoin,
  DollarSign,
  Clock,
  Lock,
  Smartphone,
  ChevronRight,
  Moon,
  Sun
} from "lucide-react";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import bitremesasLogo from "@assets/PHOTO-2023-10-24-17-37-27_(1)_1768253238405.jpg";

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

  const features = [
    {
      icon: Zap,
      title: "Lightning Rapido",
      description: "Transacciones instantaneas con Bitcoin Lightning Network",
      color: "text-lightning bg-lightning/10",
    },
    {
      icon: Shield,
      title: "Auto-custodia",
      description: "Tu controlas tus llaves privadas, siempre",
      color: "text-primary bg-primary/10",
    },
    {
      icon: Globe,
      title: "Sin Fronteras",
      description: "Envia dinero a cualquier parte del mundo",
      color: "text-usdt bg-usdt/10",
    },
    {
      icon: Clock,
      title: "24/7 Disponible",
      description: "Funciona siempre, sin horarios bancarios",
      color: "text-bitcoin bg-bitcoin/10",
    },
  ];

  const walletTypes = [
    {
      icon: Bitcoin,
      name: "Bitcoin Ahorros",
      description: "On-chain para largo plazo",
      network: "Bitcoin Network",
      color: "bg-bitcoin text-bitcoin-foreground",
    },
    {
      icon: Zap,
      name: "Bitcoin Gastos",
      description: "Lightning para el dia a dia",
      network: "Lightning Network",
      color: "bg-lightning text-lightning-foreground",
    },
    {
      icon: DollarSign,
      name: "USDT Ahorros",
      description: "Dolares en Polygon",
      network: "Polygon Network",
      color: "bg-usdt text-usdt-foreground",
    },
    {
      icon: DollarSign,
      name: "USDT Gastos",
      description: "Dolares instantaneos",
      network: "Lightning Network",
      color: "bg-usdt text-usdt-foreground",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <img
              src={bitremesasLogo}
              alt="Bitremesas"
              className="w-10 h-10 rounded-lg object-cover shadow-sm"
              data-testid="header-logo"
            />
            <span className="font-bold text-xl text-foreground">Bitremesas</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              data-testid="button-theme"
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
            <Button variant="default" className="gap-2" onClick={handleGetStarted} data-testid="button-get-started">
              Comenzar
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="py-16 px-4 md:py-24">
          <div className="max-w-3xl mx-auto text-center flex flex-col gap-6">
            <Badge variant="secondary" className="mx-auto gap-2 px-4 py-1.5">
              <Zap className="w-3.5 h-3.5" />
              Remesas Imparables
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Envia dinero a <span className="text-primary">Latinoamerica</span> sin limites
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              La billetera Bitcoin y USDT mas rapida para remesas. 
              Tus fondos siempre disponibles, sin intermediarios, sin censura.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-4">
              <Button size="lg" className="gap-2 w-full sm:w-auto" onClick={handleGetStarted} data-testid="button-create-wallet">
                Crear Billetera
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="gap-2 w-full sm:w-auto"
                data-testid="button-learn-more"
              >
                <Lock className="w-5 h-5" />
                Como Funciona
              </Button>
            </div>

            <div className="flex items-center justify-center gap-6 mt-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-usdt" />
                <span>Auto-custodia</span>
              </div>
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-primary" />
                <span>Mobile-first</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-bitcoin" />
                <span>Sin fronteras</span>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-muted/30">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-3">
                Por que Bitremesas?
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Diseñado especificamente para las necesidades de Latinoamerica
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {features.map((feature, index) => (
                <Card key={index} className="p-6 hover-elevate cursor-pointer" data-testid={`feature-card-${index}`}>
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${feature.color}`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-lg text-card-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-3">
                4 Billeteras en Una
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Ahorra y gasta en Bitcoin y USDT con una sola frase semilla
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {walletTypes.map((wallet, index) => (
                <Card key={index} className="p-5 hover-elevate" data-testid={`wallet-type-${index}`}>
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${wallet.color}`}>
                      <wallet.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-card-foreground">
                        {wallet.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {wallet.description}
                      </p>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {wallet.network}
                    </Badge>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="max-w-3xl mx-auto">
            <Card className="p-8 md:p-12 text-center bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
              <div className="flex flex-col items-center gap-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                  Listo para empezar?
                </h2>
                <p className="text-muted-foreground max-w-md">
                  Crea tu billetera en segundos. Sin KYC, sin limites, sin permisos.
                </p>
                <Button size="lg" className="gap-2" onClick={handleGetStarted} data-testid="button-cta-create">
                  Crear Mi Billetera
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-3">
            <img
              src={bitremesasLogo}
              alt="Bitremesas"
              className="w-8 h-8 rounded-lg object-cover"
            />
            <span>2025 Bitremesas. Remesas imparables.</span>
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
