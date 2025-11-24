import { ChallengeCard } from '../ChallengeCard';

export default function ChallengeCardExample() {
  return (
    <div className="grid gap-4 p-4" style={{ maxWidth: '400px' }}>
      <ChallengeCard
        id="1"
        title="Первая функция"
        description="Создайте функцию, которая возвращает сумму двух чисел"
        difficulty="easy"
        xpReward={50}
        timeLimit={5}
        onClick={() => console.log('Challenge clicked')}
      />
      <ChallengeCard
        id="2"
        title="Массивы и циклы"
        description="Напишите функцию для фильтрации массива по условию"
        difficulty="medium"
        xpReward={150}
        timeLimit={10}
        completed
        onClick={() => console.log('Challenge clicked')}
      />
      <ChallengeCard
        id="3"
        title="Алгоритмы сортировки"
        description="Реализуйте быструю сортировку для массива чисел"
        difficulty="hard"
        xpReward={300}
        timeLimit={20}
        locked
      />
    </div>
  );
}
