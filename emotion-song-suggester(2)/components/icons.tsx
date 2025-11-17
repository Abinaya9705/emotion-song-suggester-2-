
import React from 'react';

// FIX: Use React.SVGProps<SVGSVGElement> instead of React.CSSProperties for iconStyle to avoid type conflicts with SVG attributes.
const iconStyle: React.SVGProps<SVGSVGElement> = {
    stroke: 'currentColor',
    fill: 'none',
    strokeWidth: 1.5,
    strokeLinecap: 'round',
    strokeLinejoin: 'round'
};

export const UploadIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    style={{ height: '3rem', width: '3rem', color: 'var(--icon-color)' }}
    viewBox="0 0 24 24"
    {...iconStyle}
  >
    <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);

export const MusicIcon: React.FC = () => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        style={{ height: '1.5rem', width: '1.5rem' }}
        viewBox="0 0 24 24" 
        {...iconStyle}
        strokeWidth={2}
    >
        <path d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-13c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" />
    </svg>
);

export const SparklesIcon: React.FC = () => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        style={{ height: '1.25rem', width: '1.25rem' }}
        viewBox="0 0 20 20" 
        fill="currentColor"
    >
        <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm6 0a1 1 0 011 1v1h1a1 1 0 010 2h-1v1a1 1 0 01-2 0V6h-1a1 1 0 010-2h1V3a1 1 0 011-1zM3 13a1 1 0 011 1v1h1a1 1 0 010 2H4v1a1 1 0 01-2 0v-1H1a1 1 0 010-2h1v-1a1 1 0 011-1zm12-2a1 1 0 011-1h1a1 1 0 010 2h-1a1 1 0 01-1-1zM9 8a1 1 0 011-1h1a1 1 0 010 2h-1a1 1 0 01-1-1zm6 4a1 1 0 011 1v1h1a1 1 0 010 2h-1v1a1 1 0 01-2 0v-1h-1a1 1 0 010-2h1v-1a1 1 0 011-1z" clipRule="evenodd" />
    </svg>
);

export const ExternalLinkIcon: React.FC = () => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        style={{ height: '1.25rem', width: '1.25rem' }}
        viewBox="0 0 24 24" 
        {...iconStyle}
        strokeWidth={2}
    >
        <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
);

export const SunIcon: React.FC = () => (
    <svg 
      xmlns="http://www.w3.org/2000/svg"
      style={{ height: '1.25rem', width: '1.25rem', color: 'var(--text-color-primary)' }}
      viewBox="0 0 24 24"
      {...iconStyle}
      strokeWidth={2}
    >
        <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M12 16a4 4 0 110-8 4 4 0 010 8z" />
    </svg>
);

export const MoonIcon: React.FC = () => (
    <svg 
      xmlns="http://www.w3.org/2000/svg"
      style={{ height: '1.25rem', width: '1.25rem', color: 'var(--text-color-primary)' }}
      viewBox="0 0 24 24"
      {...iconStyle}
      strokeWidth={2}
    >
      <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
);
