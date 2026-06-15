// BaseNode.js — shared abstraction for all node types

import { Handle, Position } from 'reactflow';

const NODE_WIDTH = 220;

const styles = {
  node: {
    background: '#1e2535',
    border: '1px solid #3b4a6b',
    borderRadius: '10px',
    minWidth: NODE_WIDTH,
    fontFamily: "'Inter', sans-serif",
    boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
    overflow: 'visible',
  },
  header: {
    background: 'linear-gradient(135deg, #2d3a57, #1a2340)',
    borderRadius: '9px 9px 0 0',
    padding: '8px 12px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    borderBottom: '1px solid #3b4a6b',
  },
  icon: {
    fontSize: '16px',
  },
  title: {
    color: '#c8d4f0',
    fontWeight: 600,
    fontSize: '13px',
    letterSpacing: '0.3px',
  },
  body: {
    padding: '10px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
  },
  label: {
    color: '#7a8fb5',
    fontSize: '10px',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.6px',
  },
  input: {
    background: '#111827',
    border: '1px solid #2d3a57',
    borderRadius: '5px',
    color: '#e2e8f0',
    fontSize: '12px',
    padding: '5px 8px',
    outline: 'none',
    width: '100%',
    boxSizing: 'border-box',
  },
  select: {
    background: '#111827',
    border: '1px solid #2d3a57',
    borderRadius: '5px',
    color: '#e2e8f0',
    fontSize: '12px',
    padding: '5px 8px',
    outline: 'none',
    width: '100%',
    boxSizing: 'border-box',
    cursor: 'pointer',
  },
  textarea: {
    background: '#111827',
    border: '1px solid #2d3a57',
    borderRadius: '5px',
    color: '#e2e8f0',
    fontSize: '12px',
    padding: '5px 8px',
    outline: 'none',
    width: '100%',
    boxSizing: 'border-box',
    resize: 'none',
    fontFamily: 'inherit',
    minHeight: '60px',
  },
  handleLabel: {
    position: 'absolute',
    fontSize: '9px',
    color: '#7a8fb5',
    whiteSpace: 'nowrap',
    pointerEvents: 'none',
  },
};

const HANDLE_COLORS = {
  source: '#4f8ef7',
  target: '#a78bfa',
};

/**
 * BaseNode — renders a styled node with configurable handles and fields.
 *
 * Props:
 *   title       : string        — node label shown in header
 *   icon        : string        — emoji/icon for header
 *   accentColor : string        — optional left-border accent color
 *   fields      : Array<Field>  — form fields rendered in body
 *   inputs      : Array<Handle> — { id, label, style? }
 *   outputs     : Array<Handle> — { id, label, style? }
 *   children    : ReactNode     — optional extra body content
 */
export const BaseNode = ({
  title,
  icon = '⚙️',
  accentColor = '#4f8ef7',
  fields = [],
  inputs = [],
  outputs = [],
  children,
}) => {
  return (
    <div style={{ ...styles.node, borderLeft: `3px solid ${accentColor}` }}>
      {/* Input handles */}
      {inputs.map((h, i) => {
        const topPct = inputs.length === 1 ? 50 : ((i + 1) / (inputs.length + 1)) * 100;
        return (
          <div key={h.id}>
            <Handle
              type="target"
              position={Position.Left}
              id={h.id}
              style={{
                background: HANDLE_COLORS.target,
                border: '2px solid #1e2535',
                width: 10,
                height: 10,
                top: `${topPct}%`,
                ...h.style,
              }}
            />
            {h.label && (
              <span style={{ ...styles.handleLabel, left: 14, top: `calc(${topPct}% - 6px)` }}>
                {h.label}
              </span>
            )}
          </div>
        );
      })}

      {/* Output handles */}
      {outputs.map((h, i) => {
        const topPct = outputs.length === 1 ? 50 : ((i + 1) / (outputs.length + 1)) * 100;
        return (
          <div key={h.id}>
            <Handle
              type="source"
              position={Position.Right}
              id={h.id}
              style={{
                background: HANDLE_COLORS.source,
                border: '2px solid #1e2535',
                width: 10,
                height: 10,
                top: `${topPct}%`,
                ...h.style,
              }}
            />
            {h.label && (
              <span style={{ ...styles.handleLabel, right: 14, top: `calc(${topPct}% - 6px)`, textAlign: 'right' }}>
                {h.label}
              </span>
            )}
          </div>
        );
      })}

      {/* Header */}
      <div style={styles.header}>
        <span style={styles.icon}>{icon}</span>
        <span style={styles.title}>{title}</span>
      </div>

      {/* Body */}
      <div style={styles.body}>
        {fields.map((field) => (
          <div key={field.key} style={styles.field}>
            <span style={styles.label}>{field.label}</span>
            {field.type === 'select' ? (
              <select
                style={styles.select}
                value={field.value}
                onChange={(e) => field.onChange(e.target.value)}
              >
                {field.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            ) : field.type === 'textarea' ? (
              <textarea
                style={{ ...styles.textarea, ...(field.style || {}) }}
                value={field.value}
                onChange={(e) => field.onChange(e.target.value)}
                rows={field.rows || 3}
                placeholder={field.placeholder || ''}
              />
            ) : (
              <input
                style={styles.input}
                type={field.type || 'text'}
                value={field.value}
                onChange={(e) => field.onChange(e.target.value)}
                placeholder={field.placeholder || ''}
              />
            )}
          </div>
        ))}
        {children}
      </div>
    </div>
  );
};

export { styles as nodeStyles };
