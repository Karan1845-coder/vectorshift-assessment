// submit.js
import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (s) => ({ nodes: s.nodes, edges: s.edges });

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      const data = await response.json();

      // Native browser alert as required by the spec
      alert(
        `Pipeline Analysis\n` +
        `─────────────────\n` +
        `Nodes:  ${data.num_nodes}\n` +
        `Edges:  ${data.num_edges}\n` +
        `Is DAG: ${data.is_dag ? 'Yes ✅' : 'No ⚠️ (cycle detected)'}`
      );
    } catch (err) {
      alert(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      padding: '16px',
      background: '#0f172a',
      borderTop: '1px solid #1e2d45',
    }}>
      <button
        onClick={handleSubmit}
        disabled={loading}
        style={{
          background: loading ? '#2d3a57' : 'linear-gradient(135deg, #4f8ef7, #7c3aed)',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          padding: '10px 32px',
          fontSize: '14px',
          fontWeight: 600,
          cursor: loading ? 'not-allowed' : 'pointer',
          fontFamily: "'Inter', sans-serif",
          letterSpacing: '0.3px',
          transition: 'opacity 0.2s',
          opacity: loading ? 0.7 : 1,
        }}
      >
        {loading ? 'Analyzing…' : 'Submit Pipeline'}
      </button>
    </div>
  );
};
