// noteNode.js — a sticky note / annotation node (no handles)
import { useState } from 'react';
import { useStore } from '../store';
import { nodeStyles } from './BaseNode';

export const NoteNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || 'Add a note...');
  const updateNodeField = useStore((s) => s.updateNodeField);

  return (
    <div style={{
      background: '#2d2a14',
      border: '1px solid #78716c',
      borderLeft: '3px solid #facc15',
      borderRadius: '10px',
      minWidth: 200,
      boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
    }}>
      <div style={{ ...nodeStyles.header, background: 'linear-gradient(135deg, #3d3820, #2d2a14)' }}>
        <span style={nodeStyles.icon}>📌</span>
        <span style={nodeStyles.title}>Note</span>
      </div>
      <div style={nodeStyles.body}>
        <textarea
          style={{
            ...nodeStyles.textarea,
            background: 'transparent',
            border: 'none',
            color: '#fef9c3',
            minHeight: '80px',
            fontSize: '13px',
            resize: 'both',
          }}
          value={text}
          onChange={(e) => { setText(e.target.value); updateNodeField(id, 'text', e.target.value); }}
        />
      </div>
    </div>
  );
};
