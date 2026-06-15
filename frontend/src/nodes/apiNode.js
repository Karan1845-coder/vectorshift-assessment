// apiNode.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

export const APINode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || '');
  const [method, setMethod] = useState(data?.method || 'GET');
  const updateNodeField = useStore((s) => s.updateNodeField);

  return (
    <BaseNode
      title="API Call"
      icon="🌐"
      accentColor="#38bdf8"
      inputs={[
        { id: `${id}-body`, label: 'body' },
        { id: `${id}-headers`, label: 'headers' },
      ]}
      outputs={[
        { id: `${id}-response`, label: 'response' },
        { id: `${id}-error`, label: 'error' },
      ]}
      fields={[
        {
          key: 'method',
          label: 'Method',
          type: 'select',
          value: method,
          options: [
            { value: 'GET', label: 'GET' },
            { value: 'POST', label: 'POST' },
            { value: 'PUT', label: 'PUT' },
            { value: 'DELETE', label: 'DELETE' },
          ],
          onChange: (v) => { setMethod(v); updateNodeField(id, 'method', v); },
        },
        {
          key: 'url',
          label: 'URL',
          type: 'text',
          value: url,
          placeholder: 'https://api.example.com/endpoint',
          onChange: (v) => { setUrl(v); updateNodeField(id, 'url', v); },
        },
      ]}
    />
  );
};
