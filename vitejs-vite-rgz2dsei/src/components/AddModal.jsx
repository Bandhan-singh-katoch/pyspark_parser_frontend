// components/AddModal.jsx
import React from 'react';

const AddModal = ({ isOpen, onClose, onSubmit, title, children }) => {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'rgb(244, 246, 248)',
          borderRadius: '12px',
          width: '560px',
          maxWidth: '90%',
          padding: '24px',
          boxShadow: '0 6px 20px rgba(0, 0, 0, 0.25)',
          fontFamily: 'Segoe UI, sans-serif',
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: '20px' }}>
          <h2
            style={{
              margin: 0,
              fontSize: '20px',
              fontWeight: '600',
              color: '#333',
            }}
          >
            {title}
          </h2>
        </div>

        {/* Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {children}
        </div>

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            marginTop: '24px',
            gap: '10px',
          }}
        >
          <button
            onClick={onClose}
            style={buttonStyle('#f0f0f0', '#333', '#ccc')}
          >
            Cancel
          </button>
          <button onClick={onSubmit} style={buttonStyle('#1976d2', '#fff')}>
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

const buttonStyle = (bg, color, border = 'transparent') => ({
  padding: '8px 16px',
  background: bg,
  color,
  fontWeight: '600',
  border: `1px solid ${border}`,
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '14px',
  transition: 'background 0.2s',
});

export default AddModal;
