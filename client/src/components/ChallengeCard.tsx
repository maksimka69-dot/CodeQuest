import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Code, Clock, Zap, Lock, CheckCircle2 } from "lucide-react";

interface ChallengeCardProps {
  id: string;
  title: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  xpReward: number;
  timeLimit: number;
  completed?: boolean;
  locked?: boolean;
  onClick?: () => void;
}

const difficultyConfig = {
  easy: { label: "Легко", color: "bg-accent text-accent-foreground" },
  medium: { label: "Средне", color: "bg-primary text-primary-foreground" },
  hard: { label: "Сложно", color: "bg-destructive text-destructive-foreground" },
};

export function ChallengeCard({
  title,
  description,
  difficulty,
  xpReward,
  timeLimit,
  completed = false,
  locked = false,
  onClick,
}: ChallengeCardProps) {
  const diffConfig = difficultyConfig[difficulty];

  return (
    <Card 
      className={`hover-elevate active-elevate-2 transition-all ${locked ? 'opacity-60' : 'cursor-pointer'}`}
      onClick={locked ? undefined : onClick}
      data-testid={`card-challenge-${title}`}
    >
      <CardHeader className="gap-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg font-bold flex items-center gap-2">
            <Code className="h-5 w-5 text-primary" />
            {title}
          </CardTitle>
          {completed && <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />}
          {locked && <Lock className="h-5 w-5 text-muted-foreground flex-shrink-0" />}
        </div>
        <Badge className={diffConfig.color}>{diffConfig.label}</Badge>
      </CardHeader>
      
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
      </CardContent>
      
      <CardFooter className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{timeLimit} мин</span>
          </div>
          <div className="flex items-center gap-1.5 text-primary font-semibold">
            <Zap className="h-4 w-4" />
            <span>+{xpReward} XP</span>
          </div>
        </div>
        
        {!locked && (
          <Button size="sm" variant="default" data-testid="button-start-challenge">
            {completed ? "Повторить" : "Начать"}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
