import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { HeroSection } from "@/components/HeroSection";
import { GameHeader } from "@/components/GameHeader";
import { ChallengeCard } from "@/components/ChallengeCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Code, Trophy, Target } from "lucide-react";
import characterImage from "@assets/generated_images/pixel_art_programmer_character.png";
import { getChallenges, getPlayerProgress, getPlayer, getOrCreatePlayer } from "@/lib/api";
import { getStoredPlayerId, setStoredPlayerId } from "@/lib/playerStorage";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { Player, Progress } from "@shared/schema";

export default function Home() {
  const [, navigate] = useLocation();
  const [gameStarted, setGameStarted] = useState(false);
  const [playerId, setPlayerId] = useState<string | null>(null);
  const [showNameDialog, setShowNameDialog] = useState(false);
  const [username, setUsername] = useState("");

  useEffect(() => {
    const storedId = getStoredPlayerId();
    if (storedId) {
      setPlayerId(storedId);
      setGameStarted(true);
    }
  }, []);

  const { data: player } = useQuery<Player>({
    queryKey: ["/api/players", playerId],
    enabled: !!playerId,
    queryFn: async () => {
      if (!playerId) throw new Error("No player ID");
      return getPlayer(playerId);
    },
  });

  const { data: challenges = [] } = useQuery({
    queryKey: ["/api/challenges"],
    enabled: gameStarted,
    queryFn: getChallenges,
  });

  const { data: progress = [] } = useQuery<Progress[]>({
    queryKey: ["/api/progress", playerId],
    enabled: !!playerId,
    queryFn: async () => {
      if (!playerId) return [];
      return getPlayerProgress(playerId);
    },
  });

  const handleStart = () => {
    setShowNameDialog(true);
  };

  const handleCreatePlayer = async () => {
    if (!username.trim()) return;
    
    try {
      const newPlayer = await getOrCreatePlayer(username.trim());
      setPlayerId(newPlayer.id);
      setStoredPlayerId(newPlayer.id);
      setGameStarted(true);
      setShowNameDialog(false);
    } catch (error) {
      console.error("Failed to create player:", error);
    }
  };

  const handleChallengeClick = (challengeId: string) => {
    navigate(`/challenge/${challengeId}`);
  };

  if (!gameStarted) {
    return (
      <>
        <HeroSection onStart={handleStart} />
        <Dialog open={showNameDialog} onOpenChange={setShowNameDialog}>
          <DialogContent data-testid="dialog-username">
            <DialogHeader>
              <DialogTitle>Введите ваше имя</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <Input
                placeholder="Ваше имя"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleCreatePlayer()}
                data-testid="input-username"
                autoFocus
              />
              <Button 
                onClick={handleCreatePlayer} 
                className="w-full"
                data-testid="button-start-playing"
              >
                Начать играть
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </>
    );
  }

  const playerData = player ? {
    level: player.level,
    xp: player.xp,
    xpNeeded: Math.floor(100 * Math.pow(1.5, player.level - 1)),
    coins: player.coins,
  } : undefined;

  const progressMap = new Map(progress.map(p => [p.challengeId, p]));
  
  const enrichedChallenges = challenges.map(challenge => {
    const challengeProgress = progressMap.get(challenge.id);
    const completed = challengeProgress?.completed || false;
    
    // Lock challenges based on order
    const previousChallenge = challenges.find(c => c.order === challenge.order - 1);
    const previousCompleted = previousChallenge 
      ? progressMap.get(previousChallenge.id)?.completed 
      : true;
    const locked = challenge.order > 1 && !previousCompleted;

    return {
      ...challenge,
      completed,
      locked,
    };
  });

  const completedCount = enrichedChallenges.filter(c => c.completed).length;
  const availableCount = enrichedChallenges.filter(c => !c.locked).length;

  return (
    <div className="min-h-screen bg-background">
      <GameHeader
        playerData={playerData}
        onBackHome={() => {
          setGameStarted(false);
          setPlayerId(null);
        }}
      />

      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-2xl font-bold flex items-center gap-2">
                <Target className="h-6 w-6 text-primary" />
                Доступные задания
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="all" className="w-full">
                <TabsList className="w-full justify-start mb-4">
                  <TabsTrigger value="all" data-testid="tab-all">Все</TabsTrigger>
                  <TabsTrigger value="easy" data-testid="tab-easy">Легко</TabsTrigger>
                  <TabsTrigger value="medium" data-testid="tab-medium">Средне</TabsTrigger>
                  <TabsTrigger value="hard" data-testid="tab-hard">Сложно</TabsTrigger>
                </TabsList>
                
                <TabsContent value="all" className="space-y-4">
                  {enrichedChallenges.map((challenge) => (
                    <ChallengeCard
                      key={challenge.id}
                      {...challenge}
                      difficulty={challenge.difficulty as "easy" | "medium" | "hard"}
                      onClick={() => handleChallengeClick(challenge.id)}
                    />
                  ))}
                </TabsContent>
                
                <TabsContent value="easy" className="space-y-4">
                  {enrichedChallenges.filter(c => c.difficulty === 'easy').map((challenge) => (
                    <ChallengeCard
                      key={challenge.id}
                      {...challenge}
                      difficulty={challenge.difficulty as "easy" | "medium" | "hard"}
                      onClick={() => handleChallengeClick(challenge.id)}
                    />
                  ))}
                </TabsContent>
                
                <TabsContent value="medium" className="space-y-4">
                  {enrichedChallenges.filter(c => c.difficulty === 'medium').map((challenge) => (
                    <ChallengeCard
                      key={challenge.id}
                      {...challenge}
                      difficulty={challenge.difficulty as "easy" | "medium" | "hard"}
                      onClick={() => handleChallengeClick(challenge.id)}
                    />
                  ))}
                </TabsContent>
                
                <TabsContent value="hard" className="space-y-4">
                  {enrichedChallenges.filter(c => c.difficulty === 'hard').map((challenge) => (
                    <ChallengeCard
                      key={challenge.id}
                      {...challenge}
                      difficulty={challenge.difficulty as "easy" | "medium" | "hard"}
                      onClick={() => handleChallengeClick(challenge.id)}
                    />
                  ))}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                  <Code className="h-5 w-5 text-primary" />
                  Ваш прогресс
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-center">
                  <img 
                    src={characterImage} 
                    alt="Programmer character" 
                    className="w-32 h-32 rounded-lg"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-2xl font-bold text-primary">{completedCount}</p>
                    <p className="text-xs text-muted-foreground">Решено</p>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-2xl font-bold text-accent">{availableCount}</p>
                    <p className="text-xs text-muted-foreground">Доступно</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-primary" />
                  Достижения
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-3">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div
                      key={i}
                      className={`aspect-square rounded-lg flex items-center justify-center ${
                        i <= completedCount ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      <Trophy className="h-6 w-6" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
