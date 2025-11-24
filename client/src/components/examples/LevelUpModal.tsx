import { LevelUpModal } from '../LevelUpModal';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function LevelUpModalExample() {
  const [open, setOpen] = useState(false);
  
  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Открыть модальное окно</Button>
      <LevelUpModal
        open={open}
        onClose={() => setOpen(false)}
        level={6}
        rewards={{ xp: 100, coins: 50 }}
      />
    </div>
  );
}
