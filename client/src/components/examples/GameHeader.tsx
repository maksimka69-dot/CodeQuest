import { GameHeader } from '../GameHeader';

export default function GameHeaderExample() {
  return (
    <div>
      <GameHeader
        playerData={{
          level: 5,
          xp: 750,
          xpNeeded: 1000,
          coins: 420,
        }}
        onBackHome={() => console.log('Back home')}
        onMenuToggle={() => console.log('Menu toggle')}
      />
      <div className="p-8 text-center text-muted-foreground">
        <p>Остальной контент страницы...</p>
      </div>
    </div>
  );
}
