import { ThemeToggle } from "./ThemeToggle";
import { PlayerStats } from "./PlayerStats";
import { Button } from "@/components/ui/button";
import { Menu, Home } from "lucide-react";

interface GameHeaderProps {
  playerData?: {
    level: number;
    xp: number;
    xpNeeded: number;
    coins: number;
  };
  onBackHome?: () => void;
  onMenuToggle?: () => void;
}

export function GameHeader({ playerData, onBackHome, onMenuToggle }: GameHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            {onMenuToggle && (
              <Button
                variant="ghost"
                size="icon"
                onClick={onMenuToggle}
                data-testid="button-menu-toggle"
              >
                <Menu className="h-5 w-5" />
              </Button>
            )}
            
            <h1 className="text-xl md:text-2xl font-black tracking-tight font-mono">
              {"<КодМастер/>"}
            </h1>
          </div>

          {playerData && (
            <div className="flex-1 max-w-2xl">
              <PlayerStats {...playerData} />
            </div>
          )}

          <div className="flex items-center gap-2">
            {onBackHome && (
              <Button
                variant="ghost"
                size="icon"
                onClick={onBackHome}
                data-testid="button-home"
              >
                <Home className="h-5 w-5" />
              </Button>
            )}
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
