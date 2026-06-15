// filterNode.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || '');
  const updateNodeField = useStore((s) => s.updateNodeField);

  return (
    <BaseNode
      title="Filter"
      icon="🔍"
      accentColor="#34d399"
      inputs={[{ id: `${id}-input`, label: 'input' }]}
      outputs={[
        { id: `${id}-pass`, label: 'pass' },
        { id: `${id}-fail`, label: 'fail' },
      ]}
      fields={[
        {
          key: 'condition',
          label: 'Condition',
          type: 'text',
          value: condition,
          placeholder: 'e.g. value > 10',
          onChange: (v) => { setCondition(v); updateNodeField(id, 'condition', v); },
        },
      ]}
    />
  );
};
