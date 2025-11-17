import { AnalysisResult, Language, Decade } from '../types';

const DEFAULT_API_BASE_URL = '/api';
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? DEFAULT_API_BASE_URL).replace(/\/$/, '');

interface AnalyzePayload {
  imageBase64: string;
  mimeType: string;
  language: Language;
  decade: Decade;
}

const toJson = async (response: Response) => {
  const contentType = response.headers.get('content-type') ?? '';
  if (contentType.includes('application/json')) {
    return response.json();
  }
  const text = await response.text();
  throw new Error(text || 'Unexpected response from backend');
};

export const analyzeImageAndSuggestSongs = async (
  base64Image: string,
  mimeType: string,
  language: Language,
  decade: Decade
): Promise<AnalysisResult> => {
  const payload: AnalyzePayload = {
    imageBase64: base64Image,
    mimeType,
    language,
    decade,
  };

  const response = await fetch(`${API_BASE_URL}/analyze`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorBody = await toJson(response).catch((err) => ({ detail: err.message }));
    const backendMessage = typeof errorBody === 'object' && errorBody?.detail ? errorBody.detail : response.statusText;
    throw new Error(backendMessage || 'Backend request failed');
  }

  return toJson(response) as Promise<AnalysisResult>;
};