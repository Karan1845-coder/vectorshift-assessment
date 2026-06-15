// outputNode.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');
  const updateNodeField = useStore((s) => s.updateNodeField);

  return (
    <BaseNode
      title="Output"
      icon="📤"
      accentColor="#f472b6"
      inputs={[{ id: `${id}-value`, label: 'value' }]}
      fields={[
        {
          key: 'name',
          label: 'Name',
          type: 'text',
          value: currName,
          onChange: (v) => { setCurrName(v); updateNodeField(id, 'outputName', v); },
        },
        {
          key: 'type',
          label: 'Type',
          type: 'select',
          value: outputType,
          options: [{ value: 'Text', label: 'Text' }, { value: 'Image', label: 'Image' }],
          onChange: (v) => { setOutputType(v); updateNodeField(id, 'outputType', v); },
        },
      ]}
    />
  );
};
