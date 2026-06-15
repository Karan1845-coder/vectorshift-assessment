// toolbar.js
import { DraggableNode } from './draggableNode';

const NODE_DEFS = [
  { type: 'customInput', label: 'Input',     icon: '📥', color: '#22d3ee' },
  { type: 'llm',         label: 'LLM',       icon: '🤖', color: '#a78bfa' },
  { type: 'customOutput',label: 'Output',    icon: '📤', color: '#f472b6' },
  { type: 'text',        label: 'Text',      icon: '📝', color: '#fbbf24' },
  { type: 'filter',      label: 'Filter',    icon: '🔍', color: '#34d399' },
  { type: 'transform',   label: 'Transform', icon: '⚡', color: '#fb923c' },
  { type: 'api',         label: 'API Call',  icon: '🌐', color: '#38bdf8' },
  { type: 'merge',       label: 'Merge',     icon: '🔀', color: '#e879f9' },
  { type: 'note',        label: 'Note',      icon: '📌', color: '#facc15' },
];

export const PipelineToolbar = () => (
  <div style={{
    background: 'linear-gradient(180deg, #0f172a 0%, #111827 100%)',
    borderBottom: '1px solid #1e2d45',
    padding: '12px 20px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  }}>
    {/* Brand */}
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginRight: '12px' }}>
      <span style={{ fontSize: '20px' }}>🔗</span>
      <span style={{
        color: '#c8d4f0',
        fontWeight: 700,
        fontSize: '15px',
        letterSpacing: '0.5px',
        fontFamily: "'Inter', sans-serif",
      }}>
        VectorShift
      </span>
    </div>

    <div style={{ width: '1px', height: '36px', background: '#1e2d45' }} />

    <span style={{
      color: '#4a5568',
      fontSize: '11px',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.8px',
      fontFamily: "'Inter', sans-serif",
    }}>
      Nodes
    </span>

    {/* Node palette */}
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
      {NODE_DEFS.map((n) => (
        <DraggableNode key={n.type} type={n.type} label={n.label} icon={n.icon} accentColor={n.color} />
      ))}
    </div>
  </div>
);
