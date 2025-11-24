import { useState, useEffect } from "react";
import { useRoute, useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { GameHeader } from "@/components/GameHeader";
import { CodeEditor } from "@/components/CodeEditor";
import { TaskPanel } from "@/components/TaskPanel";
import { TestResults } from "@/components/TestResults";
import { LevelUpModal } from "@/components/LevelUpModal";
import { Button } from "@/components/ui/button";
import { Play, RotateCcw, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { getChallenge, getPlayer, submitCode } from "@/lib/api";
import { getStoredPlayerId } from "@/lib/playerStorage";
import { queryClient } from "@/lib/queryClient";
import { runTests } from "@/lib/codeRunner";
import type { Player } from "@shared/schema";

export default function Challenge() {
  const [match, params] = useRoute("/challenge/:id");
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const challengeId = params?.id || "";
  
  const [code, setCode] = useState("");
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [levelUpData, setLevelUpData] = useState<any>(null);
  const [testResults, setTestResults] = useState<any>(null);
  const [startTime] = useState(Date.now());
  
  const playerId = getStoredPlayerId();

  const { data: challenge } = useQuery({
    queryKey: ["/api/challenges", challengeId],
    enabled: !!challengeId,
    queryFn: async () => {
      const data = await getChallenge(challengeId);
      setCode(data.starterCode);
      setTimeRemaining(data.timeLimit);
      return data;
    },
  });

  const { data: player } = useQuery<Player>({
    queryKey: ["/api/players", playerId],
    enabled: !!playerId,
    queryFn: async () => {
      if (!playerId) throw new Error("No player ID");
      return getPlayer(playerId);
    },
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleRunCode = () => {
    if (!challenge || !code) return;
    
    try {
      const testCases = JSON.parse(challenge.testCases);
      const results = runTests(code, testCases);
      
      setTestResults({
        tests: results.results,
        error: results.error,
      });
      
      toast({
        title: "Тесты выполнены",
        description: `Пройдено ${results.results.filter(t => t.passed).length} из ${results.results.length} тестов`,
      });
    } catch (err) {
      toast({
        title: "Ошибка",
        description: "Не удалось выполнить тесты",
        variant: "destructive",
      });
    }
  };

  const submitMutation = useMutation({
    mutationFn: async () => {
      if (!playerId || !challengeId || !code || !challenge) throw new Error("Missing data");
      
      // Run tests client-side first
      const testCases = JSON.parse(challenge.testCases);
      const results = runTests(code, testCases);
      
      if (!results.allPassed) {
        throw new Error("NOT_ALL_TESTS_PASSED");
      }
      
      const timeSpent = Math.floor((Date.now() - startTime) / 1000);
      return submitCode(playerId, challengeId, code, timeSpent);
    },
    onSuccess: (data) => {
      setTestResults({
        tests: data.tests,
        error: data.error,
      });

      if (data.success) {
        toast({
          title: "Поздравляем!",
          description: `Вы получили ${data.levelUp?.xpReward || 0} XP и ${data.levelUp?.coinReward || 0} монет`,
        });

        if (data.levelUp) {
          setLevelUpData(data.levelUp);
          setShowLevelUp(true);
        }

        // Refresh player data
        queryClient.invalidateQueries({ queryKey: ["/api/players", playerId] });
        queryClient.invalidateQueries({ queryKey: ["/api/progress", playerId] });

        // Navigate back after a delay
        setTimeout(() => {
          navigate("/");
        }, data.levelUp ? 3000 : 1500);
      } else {
        toast({
          title: "Не все тесты пройдены",
          description: "Попробуйте еще раз",
          variant: "destructive",
        });
      }
    },
    onError: (error: any) => {
      if (error.message === "NOT_ALL_TESTS_PASSED") {
        toast({
          title: "Не все тесты пройдены",
          description: "Запустите тесты перед отправкой",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Ошибка",
          description: "Не удалось отправить решение",
          variant: "destructive",
        });
      }
    },
  });

  const handleSubmit = () => {
    submitMutation.mutate();
  };

  const handleReset = () => {
    if (challenge) {
      setCode(challenge.starterCode);
      setTestResults(null);
    }
  };

  if (!challenge || !player) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Загрузка...</p>
      </div>
    );
  }

  const playerData = {
    level: player.level,
    xp: player.xp,
    xpNeeded: Math.floor(100 * Math.pow(1.5, player.level - 1)),
    coins: player.coins,
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <GameHeader playerData={playerData} onBackHome={() => navigate("/")} />

      <main className="flex-1 container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-[1fr,400px] gap-6 h-[calc(100vh-180px)]">
          <div className="flex flex-col gap-4">
            <CodeEditor value={code} onChange={setCode} />
            
            <div className="flex items-center gap-3 flex-wrap">
              <Button 
                onClick={handleRunCode} 
                className="gap-2"
                data-testid="button-run-code"
              >
                <Play className="h-4 w-4" />
                Запустить
              </Button>
              
              <Button 
                onClick={handleSubmit} 
                variant="default"
                className="gap-2 bg-accent hover:bg-accent"
                disabled={submitMutation.isPending}
                data-testid="button-submit"
              >
                <Send className="h-4 w-4" />
                {submitMutation.isPending ? "Отправка..." : "Отправить"}
              </Button>
              
              <Button 
                onClick={handleReset} 
                variant="outline"
                className="gap-2"
                data-testid="button-reset"
              >
                <RotateCcw className="h-4 w-4" />
                Сбросить
              </Button>
            </div>

            {testResults && <TestResults {...testResults} />}
          </div>

          <div className="lg:overflow-y-auto">
            <TaskPanel
              title={challenge.title}
              difficulty={challenge.difficulty as "easy" | "medium" | "hard"}
              description={challenge.description}
              requirements={challenge.requirements}
              timeRemaining={timeRemaining}
              totalTime={challenge.timeLimit}
              hints={challenge.hints}
            />
          </div>
        </div>
      </main>

      {levelUpData && (
        <LevelUpModal
          open={showLevelUp}
          onClose={() => setShowLevelUp(false)}
          level={levelUpData.newLevel}
          rewards={{ 
            xp: levelUpData.xpReward, 
            coins: levelUpData.coinReward 
          }}
        />
      )}
    </div>
  );
}
