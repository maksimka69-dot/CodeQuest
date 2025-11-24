import { TaskPanel } from '../TaskPanel';

export default function TaskPanelExample() {
  return (
    <div className="p-4" style={{ maxWidth: '400px' }}>
      <TaskPanel
        title="Сумма двух чисел"
        difficulty="easy"
        description="Создайте функцию sum, которая принимает два числа и возвращает их сумму."
        requirements={[
          "Функция должна называться sum",
          "Принимает два параметра: a и b",
          "Возвращает число",
        ]}
        timeRemaining={245}
        totalTime={300}
        hints={[
          "Используйте оператор + для сложения",
          "Не забудьте вернуть результат с помощью return",
        ]}
      />
    </div>
  );
}
