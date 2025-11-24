import { Trophy, Zap, Coins } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface PlayerStatsProps {
  level: number;
  xp: number;
  xpNeeded: number;
  coins: number;
}

export function PlayerStats({ level, xp, xpNeeded, coins }: PlayerStatsProps) {
  const progress = (xp / xpNeeded) * 100;

  return (
    <div className="flex items-center gap-4 flex-wrap" data-testid="container-player-stats">
      <Badge 
        variant="secondary" 
        className="flex items-center gap-2 px-3 py-1.5"
        data-testid="badge-level"
      >
        <Trophy className="h-4 w-4" />
        <span className="font-semibold">Уровень {level}</span>
      </Badge>
      
      <div className="flex items-center gap-2 min-w-[200px]">
        <Zap className="h-4 w-4 text-primary" />
        <div className="flex-1">
          <Progress value={progress} className="h-2" data-testid="progress-xp" />
          <p className="text-xs text-muted-foreground mt-0.5">
            {xp} / {xpNeeded} XP
          </p>
        </div>
      </div>

      <Badge 
        variant="secondary" 
        className="flex items-center gap-2 px-3 py-1.5"
        data-testid="badge-coins"
      >
        <Coins className="h-4 w-4 text-accent" />
        <span className="font-semibold">{coins}</span>
      </Badge>
    </div>
  );
}
