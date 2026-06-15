// transformNode.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

export const TransformNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || 'uppercase');
  const updateNodeField = useStore((s) => s.updateNodeField);

  return (
    <BaseNode
      title="Transform"
      icon="⚡"
      accentColor="#fb923c"
      inputs={[{ id: `${id}-input`, label: 'input' }]}
      outputs={[{ id: `${id}-output`, label: 'output' }]}
      fields={[
        {
          key: 'operation',
          label: 'Operation',
          type: 'select',
          value: operation,
          options: [
            { value: 'uppercase', label: 'Uppercase' },
            { value: 'lowercase', label: 'Lowercase' },
            { value: 'trim', label: 'Trim Whitespace' },
            { value: 'reverse', label: 'Reverse' },
            { value: 'json_parse', label: 'JSON Parse' },
            { value: 'json_stringify', label: 'JSON Stringify' },
          ],
          onChange: (v) => { setOperation(v); updateNodeField(id, 'operation', v); },
        },
      ]}
    />
  );
};
