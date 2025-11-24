import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface TestCase {
  name: string;
  passed: boolean;
  input?: string;
  expected?: string;
  actual?: string;
}

interface TestResultsProps {
  tests: TestCase[];
  error?: string;
}

export function TestResults({ tests = [], error }: TestResultsProps) {
  const passedCount = tests.filter(t => t.passed).length;
  const totalCount = tests.length;
  const allPassed = passedCount === totalCount && !error && tests.length > 0;

  return (
    <Card data-testid="card-test-results">
      <CardHeader className="gap-2">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <CardTitle className="text-lg font-bold">Результаты тестов</CardTitle>
          <Badge variant={allPassed ? "default" : "secondary"} className={allPassed ? "bg-accent text-accent-foreground" : ""}>
            {passedCount} / {totalCount}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {error && (
          <div className="flex items-start gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-md">
            <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-semibold text-sm text-destructive">Ошибка выполнения</p>
              <p className="text-sm text-muted-foreground mt-1 font-mono">{error}</p>
            </div>
          </div>
        )}

        {tests.map((test, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-2 p-3 rounded-md border ${
              test.passed
                ? 'bg-accent/10 border-accent/20'
                : 'bg-destructive/10 border-destructive/20'
            }`}
            data-testid={`test-result-${idx}`}
          >
            {test.passed ? (
              <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
            ) : (
              <XCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
            )}
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm">{test.name}</p>
              {!test.passed && (
                <div className="mt-2 space-y-1 text-xs font-mono">
                  {test.input && <p className="text-muted-foreground">Вход: {test.input}</p>}
                  {test.expected && <p className="text-accent">Ожидалось: {test.expected}</p>}
                  {test.actual && <p className="text-destructive">Получено: {test.actual}</p>}
                </div>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
