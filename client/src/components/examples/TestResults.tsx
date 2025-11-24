import { TestResults } from '../TestResults';

export default function TestResultsExample() {
  const tests = [
    { name: 'Тест 1: sum(2, 3) = 5', passed: true },
    { name: 'Тест 2: sum(0, 0) = 0', passed: true },
    { 
      name: 'Тест 3: sum(-1, 1) = 0', 
      passed: false,
      input: 'sum(-1, 1)',
      expected: '0',
      actual: 'undefined'
    },
  ];

  return (
    <div className="p-4 space-y-4">
      <TestResults tests={tests} />
      <TestResults tests={tests} error="ReferenceError: sum is not defined" />
    </div>
  );
}
