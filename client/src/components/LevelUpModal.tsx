import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Trophy, Sparkles } from "lucide-react";
import trophyImage from "@assets/generated_images/achievement_trophy_icon.png";

interface LevelUpModalProps {
  open: boolean;
  onClose: () => void;
  level: number;
  rewards: {
    xp: number;
    coins: number;
  };
}

export function LevelUpModal({ open, onClose, level, rewards }: LevelUpModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-testid="modal-level-up">
        <DialogHeader>
          <DialogTitle className="sr-only">Новый уровень!</DialogTitle>
        </DialogHeader>
        
        <div className="text-center space-y-6 py-4">
          <div className="flex justify-center">
            <div className="relative">
              <img 
                src={trophyImage} 
                alt="Trophy" 
                className="w-32 h-32 animate-pulse"
              />
              <Sparkles className="absolute -top-2 -right-2 h-8 w-8 text-primary animate-pulse" />
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-4xl font-black tracking-tight">
              Уровень {level}!
            </h2>
            <p className="text-lg text-muted-foreground">
              Поздравляем с повышением уровня!
            </p>
          </div>

          <div className="flex items-center justify-center gap-6 py-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-primary">
                <Trophy className="h-5 w-5" />
                <span className="text-2xl font-bold">+{rewards.xp}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Опыт</p>
            </div>
            
            <div className="h-12 w-px bg-border" />
            
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-accent">
                <span className="text-2xl">💰</span>
                <span className="text-2xl font-bold">+{rewards.coins}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Монет</p>
            </div>
          </div>

          <Button 
            onClick={onClose} 
            className="w-full" 
            size="lg"
            data-testid="button-continue"
          >
            Продолжить
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
