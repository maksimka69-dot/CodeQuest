// Client-side code execution - safe since it runs in browser sandbox

interface TestCase {
  name: string;
  input: any[];
  expected: any;
}

interface TestResult {
  name: string;
  passed: boolean;
  input: string;
  expected: string;
  actual: string;
}

export function runTests(code: string, testCases: TestCase[]): {
  results: TestResult[];
  allPassed: boolean;
  error: string | null;
} {
  try {
    // Extract function name
    const functionMatch = code.match(/function\s+(\w+)/);
    if (!functionMatch) {
      return {
        results: [],
        allPassed: false,
        error: "Функция не найдена. Убедитесь, что вы определили функцию."
      };
    }

    const functionName = functionMatch[1];

    // Create function in isolated scope
    let userFunction: Function;
    try {
      const wrappedCode = `
        'use strict';
        ${code}
        return ${functionName};
      `;
      userFunction = new Function(wrappedCode)();
    } catch (err: any) {
      return {
        results: [],
        allPassed: false,
        error: `Синтаксическая ошибка: ${err.message}`
      };
    }

    // Run tests
    const results: TestResult[] = [];
    let allPassed = true;

    for (const testCase of testCases) {
      try {
        const startTime = Date.now();
        const result = userFunction(...testCase.input);
        const elapsed = Date.now() - startTime;

        if (elapsed > 1000) {
          results.push({
            name: testCase.name,
            passed: false,
            input: testCase.input.map(v => JSON.stringify(v)).join(', '),
            expected: JSON.stringify(testCase.expected),
            actual: "Превышено время выполнения"
          });
          allPassed = false;
          continue;
        }

        const passed = deepEqual(result, testCase.expected);
        
        results.push({
          name: testCase.name,
          passed,
          input: testCase.input.map(v => JSON.stringify(v)).join(', '),
          expected: JSON.stringify(testCase.expected),
          actual: JSON.stringify(result)
        });

        if (!passed) {
          allPassed = false;
        }
      } catch (err: any) {
        results.push({
          name: testCase.name,
          passed: false,
          input: testCase.input.map(v => JSON.stringify(v)).join(', '),
          expected: JSON.stringify(testCase.expected),
          actual: `Ошибка: ${err.message}`
        });
        allPassed = false;
      }
    }

    return {
      results,
      allPassed,
      error: null
    };
  } catch (err: any) {
    return {
      results: [],
      allPassed: false,
      error: err.message
    };
  }
}

function deepEqual(a: any, b: any): boolean {
  if (a === b) return true;
  
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((val, index) => deepEqual(val, b[index]));
  }
  
  if (typeof a === 'object' && typeof b === 'object' && a !== null && b !== null) {
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    return keysA.every(key => deepEqual(a[key], b[key]));
  }
  
  return false;
}
