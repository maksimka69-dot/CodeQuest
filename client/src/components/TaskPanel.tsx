import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Lightbulb, CheckCircle2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useState } from "react";

interface TaskPanelProps {
  title: string;
  difficulty: "easy" | "medium" | "hard";
  description: string;
  requirements: string[];
  timeRemaining: number;
  totalTime: number;
  hints?: string[];
}

const difficultyConfig = {
  easy: { label: "Легко", color: "bg-accent text-accent-foreground" },
  medium: { label: "Средне", color: "bg-primary text-primary-foreground" },
  hard: { label: "Сложно", color: "bg-destructive text-destructive-foreground" },
};

export function TaskPanel({
  title,
  difficulty,
  description,
  requirements,
  timeRemaining,
  totalTime,
  hints = [],
}: TaskPanelProps) {
  const [showHints, setShowHints] = useState(false);
  const diffConfig = difficultyConfig[difficulty];
  const timeProgress = ((totalTime - timeRemaining) / totalTime) * 100;
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  return (
    <Card className="h-full flex flex-col" data-testid="card-task-panel">
      <CardHeader className="gap-2">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <CardTitle className="text-xl font-bold">{title}</CardTitle>
          <Badge className={diffConfig.color}>{diffConfig.label}</Badge>
        </div>
        
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-lg font-mono font-bold">
            <Clock className="h-5 w-5" />
            <span data-testid="text-timer">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </span>
          </div>
          <Progress value={timeProgress} className="h-2" />
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-4">
        <div>
          <h3 className="font-semibold mb-2">Описание задачи</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Требования</h3>
          <ul className="space-y-2">
            {requirements.map((req, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>

        {hints.length > 0 && (
          <div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowHints(!showHints)}
              className="w-full justify-start gap-2"
              data-testid="button-toggle-hints"
            >
              <Lightbulb className="h-4 w-4" />
              {showHints ? "Скрыть подсказки" : "Показать подсказки"}
            </Button>
            
            {showHints && (
              <div className="mt-3 space-y-2">
                {hints.map((hint, idx) => (
                  <div key={idx} className="p-3 bg-muted rounded-md">
                    <p className="text-sm">{hint}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
