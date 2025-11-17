import React from 'react';
import { AnalysisResult } from '../types';
import { MusicIcon, ExternalLinkIcon } from './icons';

interface ResultsDisplayProps {
  result: AnalysisResult;
}

const SongCard: React.FC<{ song: AnalysisResult['songs'][0], index: number }> = ({ song, index }) => {
    const cardStyle: React.CSSProperties = {
        backgroundColor: 'var(--input-bg)',
        padding: '1rem',
        borderRadius: '0.75rem',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        border: '1px solid var(--input-border)',
        transition: 'all 0.2s ease-in-out',
        textDecoration: 'none',
        color: 'inherit',
        opacity: 0,
        animation: 'slideInBottom 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
        animationDelay: `${index * 100}ms`
    };

    const [isHovered, setIsHovered] = React.useState(false);

    const hoverStyle: React.CSSProperties = {
        transform: 'translateY(-3px)',
        boxShadow: '0 4px 20px var(--shadow-color)',
        borderColor: 'var(--text-color-accent)',
    };
    
    const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(song.youtubeSearchQuery)}`;

    return (
        <a
            href={youtubeSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{...cardStyle, ...(isHovered ? hoverStyle : {})}}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div style={{ flexShrink: 0, color: 'var(--text-color-accent)' }}>
                <MusicIcon />
            </div>
            <div style={{ flexGrow: 1, overflow: 'hidden' }}>
                <p style={{ fontWeight: 600, color: 'var(--text-color-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{song.title}</p>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-color-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{song.artist}</p>
                 <p style={{ fontSize: '0.8rem', color: 'var(--text-color-secondary)', marginTop: '0.25rem', fontStyle: 'italic' }}>"{song.reason}"</p>
            </div>
            <div style={{ flexShrink: 0, color: 'var(--icon-color)', transition: 'color 0.2s ease-in-out' }}>
                <ExternalLinkIcon />
            </div>
        </a>
    );
};


const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result }) => {
  return (
    <div className="fade-in" style={{ width: '100%'}}>
      <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        <p style={{ color: 'var(--text-color-secondary)', fontSize: '0.875rem' }}>Detected Emotion</p>
        <h2 style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--text-color-accent)', textTransform: 'capitalize' }}>{result.emotion}</h2>
        <p style={{ fontStyle: 'italic', color: 'var(--text-color-secondary)', maxWidth: '40ch', margin: '0.25rem auto 0' }}>{result.justification}</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {result.songs.map((song, index) => (
          <SongCard key={index} song={song} index={index} />
        ))}
      </div>
    </div>
  );
};

export default ResultsDisplay;