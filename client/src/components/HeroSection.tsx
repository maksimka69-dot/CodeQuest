import { Button } from "@/components/ui/button";
import { Code, Zap, Trophy } from "lucide-react";
import heroImage from "@assets/generated_images/programmer_workspace_hero_image.png";

interface HeroSectionProps {
  onStart: () => void;
}

export function HeroSection({ onStart }: HeroSectionProps) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.8)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 py-16 text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-6xl md:text-8xl font-black tracking-tight text-white">
            Код Мастер
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-medium max-w-2xl mx-auto">
            Станьте программистом мирового класса через решение интерактивных задач
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-white/80">
          <div className="flex items-center gap-2">
            <Code className="h-5 w-5" />
            <span className="font-semibold">50+ Заданий</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            <span className="font-semibold">Прогрессия</span>
          </div>
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5" />
            <span className="font-semibold">Награды</span>
          </div>
        </div>

        <div className="pt-4">
          <Button
            size="lg"
            onClick={onStart}
            className="text-lg px-8 py-6 h-auto bg-primary/90 backdrop-blur-sm hover:bg-primary border border-primary-border"
            data-testid="button-start-game"
          >
            Начать кодить
          </Button>
        </div>
      </div>
    </div>
  );
}
