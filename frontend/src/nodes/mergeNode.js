// mergeNode.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

export const MergeNode = ({ id, data }) => {
  const [separator, setSeparator] = useState(data?.separator || '\\n');
  const updateNodeField = useStore((s) => s.updateNodeField);

  return (
    <BaseNode
      title="Merge"
      icon="🔀"
      accentColor="#e879f9"
      inputs={[
        { id: `${id}-a`, label: 'A' },
        { id: `${id}-b`, label: 'B' },
        { id: `${id}-c`, label: 'C' },
      ]}
      outputs={[{ id: `${id}-output`, label: 'output' }]}
      fields={[
        {
          key: 'separator',
          label: 'Separator',
          type: 'select',
          value: separator,
          options: [
            { value: '\\n', label: 'Newline' },
            { value: ' ', label: 'Space' },
            { value: ', ', label: 'Comma' },
            { value: ' | ', label: 'Pipe' },
          ],
          onChange: (v) => { setSeparator(v); updateNodeField(id, 'separator', v); },
        },
      ]}
    />
  );
};
