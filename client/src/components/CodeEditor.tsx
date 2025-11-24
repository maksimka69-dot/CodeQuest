import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  readOnly?: boolean;
}

export function CodeEditor({ value, onChange, readOnly = false }: CodeEditorProps) {
  return (
    <Card className="p-0 overflow-hidden" data-testid="card-code-editor">
      <div className="bg-muted px-4 py-2 border-b">
        <p className="text-xs font-mono font-semibold text-muted-foreground uppercase tracking-wide">
          Редактор кода
        </p>
      </div>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        readOnly={readOnly}
        className="font-mono text-sm min-h-[400px] resize-none border-0 rounded-none focus-visible:ring-0"
        placeholder="// Напишите ваш код здесь..."
        data-testid="textarea-code"
      />
    </Card>
  );
}
