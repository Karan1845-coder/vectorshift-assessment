// llmNode.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

export const LLMNode = ({ id, data }) => {
  const [model, setModel] = useState(data?.model || 'gpt-4o');
  const updateNodeField = useStore((s) => s.updateNodeField);

  return (
    <BaseNode
      title="LLM"
      icon="🤖"
      accentColor="#a78bfa"
      inputs={[
        { id: `${id}-system`, label: 'system' },
        { id: `${id}-prompt`, label: 'prompt' },
      ]}
      outputs={[{ id: `${id}-response`, label: 'response' }]}
      fields={[
        {
          key: 'model',
          label: 'Model',
          type: 'select',
          value: model,
          options: [
            { value: 'gpt-4o', label: 'GPT-4o' },
            { value: 'gpt-4-turbo', label: 'GPT-4 Turbo' },
            { value: 'claude-3-5-sonnet', label: 'Claude 3.5 Sonnet' },
            { value: 'gemini-1.5-pro', label: 'Gemini 1.5 Pro' },
          ],
          onChange: (v) => { setModel(v); updateNodeField(id, 'model', v); },
        },
      ]}
    />
  );
};
