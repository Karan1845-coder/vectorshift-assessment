// textNode.js — dynamic text node with {{variable}} handle extraction & auto-resize

import { useState, useEffect, useRef, useCallback } from 'react';
import { Handle, Position, useUpdateNodeInternals } from 'reactflow';
import { useStore } from '../store';
import { nodeStyles } from './BaseNode';

const VARIABLE_REGEX = /\{\{([a-zA-Z_$][a-zA-Z0-9_$]*)\}\}/g;

function extractVariables(text) {
  const vars = new Set();
  let match;
  const re = new RegExp(VARIABLE_REGEX.source, 'g');
  while ((match = re.exec(text)) !== null) {
    vars.add(match[1]);
  }
  return [...vars];
}

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState(() => extractVariables(data?.text || '{{input}}'));
  const textareaRef = useRef(null);
  const updateNodeField = useStore((s) => s.updateNodeField);
  const updateNodeInternals = useUpdateNodeInternals();

  // Auto-resize textarea
  const autoResize = useCallback(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = 'auto';
      el.style.height = `${el.scrollHeight}px`;
    }
  }, []);

  useEffect(() => {
    autoResize();
  }, [currText, autoResize]);

  const handleTextChange = (e) => {
    const val = e.target.value;
    setCurrText(val);
    updateNodeField(id, 'text', val);
    const newVars = extractVariables(val);
    setVariables(newVars);
    // Notify ReactFlow that handles changed
    setTimeout(() => updateNodeInternals(id), 0);
  };

  const ACCENT = '#fbbf24';

  return (
    <div style={{
      ...nodeStyles.node,
      borderLeft: `3px solid ${ACCENT}`,
      minWidth: 240,
    }}>
      {/* Dynamic input handles for each {{variable}} */}
      {variables.map((varName, i) => {
        const topPct = variables.length === 1 ? 50 : ((i + 1) / (variables.length + 1)) * 100;
        return (
          <div key={varName}>
            <Handle
              type="target"
              position={Position.Left}
              id={`${id}-${varName}`}
              style={{
                background: '#a78bfa',
                border: '2px solid #1e2535',
                width: 10,
                height: 10,
                top: `${topPct}%`,
              }}
            />
            <span style={{
              ...nodeStyles.handleLabel,
              left: 14,
              top: `calc(${topPct}% - 6px)`,
              color: '#a78bfa',
              fontSize: '9px',
            }}>
              {varName}
            </span>
          </div>
        );
      })}

      {/* Output handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{
          background: '#4f8ef7',
          border: '2px solid #1e2535',
          width: 10,
          height: 10,
        }}
      />

      {/* Header */}
      <div style={nodeStyles.header}>
        <span style={nodeStyles.icon}>📝</span>
        <span style={nodeStyles.title}>Text</span>
        {variables.length > 0 && (
          <span style={{
            marginLeft: 'auto',
            fontSize: '9px',
            color: ACCENT,
            background: 'rgba(251,191,36,0.15)',
            borderRadius: '4px',
            padding: '1px 5px',
          }}>
            {variables.length} var{variables.length !== 1 ? 's' : ''}
          </span>
        )}
      </div>

      {/* Body */}
      <div style={nodeStyles.body}>
        <div style={nodeStyles.field}>
          <span style={nodeStyles.label}>Template</span>
          <textarea
            ref={textareaRef}
            style={{
              ...nodeStyles.textarea,
              minHeight: '60px',
              overflow: 'hidden',
              lineHeight: '1.5',
            }}
            value={currText}
            onChange={handleTextChange}
            placeholder="Type text with {{variables}}"
          />
        </div>
        {variables.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
            {variables.map((v) => (
              <span key={v} style={{
                background: 'rgba(167,139,250,0.15)',
                color: '#a78bfa',
                fontSize: '10px',
                borderRadius: '4px',
                padding: '1px 6px',
                border: '1px solid rgba(167,139,250,0.3)',
              }}>
                {`{{${v}}}`}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
