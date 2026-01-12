import { Landmark, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface BottomNavigationProps {
  activeTab: "ahorros" | "gastos";
  onTabChange: (tab: "ahorros" | "gastos") => void;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/95 backdrop-blur-sm"
      data-testid="bottom-navigation"
    >
      <div className="max-w-md mx-auto flex h-16 items-center justify-around px-4 pb-safe">
        <button
          onClick={() => onTabChange("ahorros")}
          className={cn(
            "flex flex-1 flex-col items-center justify-center gap-1 py-2 transition-colors",
            activeTab === "ahorros"
              ? "text-primary"
              : "text-muted-foreground hover:text-foreground"
          )}
          data-testid="nav-ahorros"
        >
          <Landmark
            className={cn(
              "w-6 h-6 transition-transform",
              activeTab === "ahorros" && "scale-110"
            )}
          />
          <span
            className={cn(
              "text-xs transition-all",
              activeTab === "ahorros" ? "font-semibold" : "font-medium"
            )}
          >
            Ahorros
          </span>
          {activeTab === "ahorros" && (
            <div className="absolute bottom-2 h-0.5 w-12 rounded-full bg-primary" />
          )}
        </button>

        <button
          onClick={() => onTabChange("gastos")}
          className={cn(
            "flex flex-1 flex-col items-center justify-center gap-1 py-2 transition-colors",
            activeTab === "gastos"
              ? "text-primary"
              : "text-muted-foreground hover:text-foreground"
          )}
          data-testid="nav-gastos"
        >
          <Zap
            className={cn(
              "w-6 h-6 transition-transform",
              activeTab === "gastos" && "scale-110"
            )}
          />
          <span
            className={cn(
              "text-xs transition-all",
              activeTab === "gastos" ? "font-semibold" : "font-medium"
            )}
          >
            Gastos
          </span>
          {activeTab === "gastos" && (
            <div className="absolute bottom-2 h-0.5 w-12 rounded-full bg-primary" />
          )}
        </button>
      </div>
    </nav>
  );
}
