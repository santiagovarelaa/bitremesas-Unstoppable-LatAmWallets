import { Settings, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/lib/theme-provider";
import bitremesasLogo from "@assets/PHOTO-2023-10-24-17-37-27_(1)_1768253238405.jpg";

interface HeaderProps {
  title?: string;
  showSettings?: boolean;
  onSettingsClick?: () => void;
}

export function Header({ title, showSettings = true, onSettingsClick }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header
      className="sticky top-0 z-40 flex items-center justify-between gap-4 border-b border-border bg-background/95 backdrop-blur-sm px-4 py-3"
      data-testid="app-header"
    >
      <div className="flex items-center gap-3">
        <img
          src={bitremesasLogo}
          alt="Bitremesas"
          className="w-10 h-10 rounded-lg object-cover"
          data-testid="logo"
        />
        {title && (
          <h1 className="text-xl font-bold text-foreground">{title}</h1>
        )}
      </div>
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          data-testid="button-theme-toggle"
        >
          {theme === "dark" ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </Button>
        {showSettings && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onSettingsClick}
            data-testid="button-settings"
          >
            <Settings className="w-5 h-5" />
          </Button>
        )}
      </div>
    </header>
  );
}
