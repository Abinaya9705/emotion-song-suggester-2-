
import React, { useState, useCallback, useEffect } from 'react';
import { AnalysisResult, Language, Decade } from './types';
import { fileToBase64 } from './utils/fileUtils';
import { analyzeImageAndSuggestSongs } from './services/geminiService';
import ImageUploader from './components/ImageUploader';
import ResultsDisplay from './components/ResultsDisplay';
import Loader from './components/Loader';
import OptionsPanel from './components/OptionsPanel';
import { SparklesIcon, MoonIcon, SunIcon } from './components/icons';

type Theme = 'light' | 'dark';

const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  const [language, setLanguage] = useState<Language>('english');
  const [decade, setDecade] = useState<Decade>('any');

  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('theme') as Theme) || 'dark';
    }
    return 'dark';
  });
  
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);
  
  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    setIsDesktop(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleImageUpload = (file: File) => {
    setImageFile(file);
    setImageUrl(URL.createObjectURL(file));
    setAnalysisResult(null);
    setError(null);
  };

  const handleReset = () => {
    setImageFile(null);
    setImageUrl(null);
    setAnalysisResult(null);
    setError(null);
    // Keep filter settings for convenience
  };

  const handleAnalyzeClick = useCallback(async () => {
    if (!imageFile) {
      setError("Please upload an image first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const base64Image = await fileToBase64(imageFile);
      const result = await analyzeImageAndSuggestSongs(base64Image, imageFile.type, language, decade);
      setAnalysisResult(result);
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(`Failed to analyze the image. ${errorMessage} Please try again.`);
    } finally {
      setIsLoading(false);
    }
  }, [imageFile, language, decade]);
  
  const showResults = !isLoading && analysisResult;
  const isInitialState = !imageFile && !analysisResult && !isLoading && !error;

  return (
    <div style={{width: '100%', maxWidth: '1200px', padding: '1rem'}}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-color-primary)' }}>
          Emotion <span style={{ color: 'var(--text-color-accent)' }}>Song</span> Suggester
        </h1>
        <button onClick={toggleTheme} style={{ background: 'var(--panel-bg)', border: '1px solid var(--panel-border)', borderRadius: '9999px', padding: '0.5rem', cursor: 'pointer', transition: 'transform 0.2s ease' }} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
          {theme === 'light' ? <MoonIcon /> : <SunIcon />}
        </button>
      </header>

      <main style={{
          background: 'var(--panel-bg)',
          border: '1px solid var(--panel-border)',
          borderRadius: '1.5rem',
          padding: '2rem',
          boxShadow: '0 8px 32px 0 var(--shadow-color)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: isDesktop ? '1fr 1.2fr' : '1fr', gap: '2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
            <ImageUploader onImageUpload={handleImageUpload} imageUrl={imageUrl} isLoading={isLoading} />
            <OptionsPanel
              language={language}
              setLanguage={setLanguage}
              decade={decade}
              setDecade={setDecade}
              isDisabled={isLoading}
            />
            <button
              onClick={analysisResult ? handleReset : handleAnalyzeClick}
              disabled={isLoading || (!analysisResult && !imageFile)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                width: '100%',
                maxWidth: '320px',
                padding: '0.75rem 1.5rem',
                fontWeight: 600,
                color: 'var(--button-text)',
                backgroundColor: 'var(--button-bg)',
                borderRadius: '0.5rem',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                transform: 'scale(1)',
                opacity: 1,
              }}
              onMouseOver={e => e.currentTarget.style.backgroundColor = 'var(--button-hover-bg)'}
              onMouseOut={e => e.currentTarget.style.backgroundColor = 'var(--button-bg)'}
            >
              {isLoading ? (
                <>
                  <Loader small={true} />
                  Analyzing...
                </>
              ) : analysisResult ? (
                'Analyze Another Photo'
              ) : (
                <>
                  <SparklesIcon />
                  Analyze Emotion
                </>
              )}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '400px' }}>
            {isLoading && (
               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: 'var(--text-color-secondary)' }}>
                  <Loader />
                  <p style={{ marginTop: '1rem', fontSize: '1.125rem', fontWeight: 500 }}>Detecting emotion and curating your playlist...</p>
                  <p style={{ fontSize: '0.875rem' }}>This might take a moment.</p>
               </div>
            )}
            {error && <div style={{ color: '#f87171', backgroundColor: 'rgba(127, 29, 29, 0.3)', padding: '1rem', borderRadius: '0.5rem', textAlign: 'center' }}>{error}</div>}
            {showResults && (
              <ResultsDisplay result={analysisResult} />
            )}
             {isInitialState && (
              <div style={{ textAlign: 'center', color: 'var(--text-color-secondary)' }}>
                <p style={{ fontSize: '1.25rem', fontWeight: 500 }}>Upload a photo to begin</p>
                <p>Your personalized song suggestions will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <footer style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-color-secondary)', fontSize: '0.875rem' }}>
          <p>Powered by Google Gemini</p>
      </footer>
    </div>
  );
};

export default App;
