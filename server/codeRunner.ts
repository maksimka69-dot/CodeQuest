// Secure server-side code evaluation using isolated-vm
import ivm from 'isolated-vm';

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

export async function evaluateCode(code: string, testCases: TestCase[]): Promise<{
  results: TestResult[];
  allPassed: boolean;
  error: string | null;
}> {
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

    // Create isolated VM instance
    const isolate = new ivm.Isolate({ memoryLimit: 8 }); // 8MB memory limit
    const context = await isolate.createContext();

    // Add JSON for serialization
    await context.eval('globalThis.JSON = JSON');
    
    // Compile and run user code
    try {
      await context.eval(code);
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
        // Create test execution script
        const testScript = `
          ${functionName}(${testCase.input.map(v => JSON.stringify(v)).join(', ')})
        `;

        // Run with timeout (1 second)
        const result = await context.eval(testScript, { timeout: 1000 });
        const actualValue = await result.copy();

        // Compare result
        const passed = deepEqual(actualValue, testCase.expected);
        
        results.push({
          name: testCase.name,
          passed,
          input: testCase.input.map(v => JSON.stringify(v)).join(', '),
          expected: JSON.stringify(testCase.expected),
          actual: JSON.stringify(actualValue)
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

    // Cleanup
    isolate.dispose();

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
