// draggableNode.js
export const DraggableNode = ({ type, label, icon = '⚙️', accentColor = '#4f8ef7' }) => {
  const onDragStart = (event) => {
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType: type }));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragEnd={(e) => (e.target.style.cursor = 'grab')}
      style={{
        cursor: 'grab',
        minWidth: '80px',
        height: '52px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        borderRadius: '8px',
        background: '#1e2535',
        border: `1px solid #2d3a57`,
        borderLeft: `3px solid ${accentColor}`,
        justifyContent: 'center',
        padding: '0 12px',
        transition: 'all 0.15s ease',
        userSelect: 'none',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = '#253047';
        e.currentTarget.style.boxShadow = `0 0 12px ${accentColor}33`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = '#1e2535';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <span style={{ fontSize: '14px' }}>{icon}</span>
      <span style={{ color: '#c8d4f0', fontSize: '12px', fontWeight: 500, fontFamily: "'Inter', sans-serif" }}>
        {label}
      </span>
    </div>
  );
};
