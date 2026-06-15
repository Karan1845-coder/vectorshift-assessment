// inputNode.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');
  const updateNodeField = useStore((s) => s.updateNodeField);

  return (
    <BaseNode
      title="Input"
      icon="📥"
      accentColor="#22d3ee"
      outputs={[{ id: `${id}-value`, label: 'value' }]}
      fields={[
        {
          key: 'name',
          label: 'Name',
          type: 'text',
          value: currName,
          onChange: (v) => { setCurrName(v); updateNodeField(id, 'inputName', v); },
        },
        {
          key: 'type',
          label: 'Type',
          type: 'select',
          value: inputType,
          options: [{ value: 'Text', label: 'Text' }, { value: 'File', label: 'File' }],
          onChange: (v) => { setInputType(v); updateNodeField(id, 'inputType', v); },
        },
      ]}
    />
  );
};
