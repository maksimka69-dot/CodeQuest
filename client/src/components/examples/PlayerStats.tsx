import { PlayerStats } from '../PlayerStats';

export default function PlayerStatsExample() {
  return (
    <div className="p-4 bg-card">
      <PlayerStats level={5} xp={750} xpNeeded={1000} coins={420} />
    </div>
  );
}
