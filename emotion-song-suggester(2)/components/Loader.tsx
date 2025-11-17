import React from 'react';

interface LoaderProps {
  small?: boolean;
}

const Loader: React.FC<LoaderProps> = ({ small = false }) => {
  const containerSize = small ? '1.25rem' : '3rem';
  const dotSize = small ? '0.3rem' : '0.6rem';

  const styles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: small ? '0.2rem' : '0.4rem',
    height: containerSize,
    width: containerSize,
  };

  const dotStyles: React.CSSProperties = {
    height: dotSize,
    width: dotSize,
    backgroundColor: 'var(--text-color-accent)',
    borderRadius: '50%',
    animation: 'pulse 1.4s infinite ease-in-out both',
  };

  return (
    <>
      <style>
        {`
          @keyframes pulse {
            0%, 80%, 100% { transform: scale(0); }
            40% { transform: scale(1.0); }
          }
        `}
      </style>
      <div style={styles} role="status">
        <div style={{ ...dotStyles, animationDelay: '-0.32s' }}></div>
        <div style={{ ...dotStyles, animationDelay: '-0.16s' }}></div>
        <div style={dotStyles}></div>
        <span className="sr-only">Loading...</span>
      </div>
    </>
  );
};

export default Loader;
