import { CodeEditor } from '../CodeEditor';
import { useState } from 'react';

export default function CodeEditorExample() {
  const [code, setCode] = useState('function sum(a, b) {\n  return a + b;\n}');
  
  return (
    <div className="p-4">
      <CodeEditor value={code} onChange={setCode} />
    </div>
  );
}
