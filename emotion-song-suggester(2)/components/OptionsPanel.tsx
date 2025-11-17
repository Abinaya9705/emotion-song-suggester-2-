
import React from 'react';
import { Language, Decade } from '../types';

interface OptionsPanelProps {
  language: Language;
  setLanguage: (language: Language) => void;
  decade: Decade;
  setDecade: (decade: Decade) => void;
  isDisabled: boolean;
}

const languages: { value: Language; label: string }[] = [
  { value: 'any', label: 'Any Language' },
  { value: 'english', label: 'English' },
  { value: 'tamil', label: 'Tamil' },
  { value: 'hindi', label: 'Hindi' },
  { value: 'french', label: 'French' },
  { value: 'telugu', label: 'Telugu' },
  { value: 'malayalam', label: 'Malayalam' },
  { value: 'german', label: 'German' },
];

const decades: { value: Decade; label: string }[] = [
  { value: 'any', label: 'Any Decade' },
  { value: '2020s', label: '2020s' },
  { value: '2010s', label: '2010s' },
  { value: '2000s', label: '2000s' },
  { value: '1990s', label: '1990s' },
  { value: '1980s', label: '1980s' },
  { value: '1970s', label: '1970s' },
];

const SelectInput: React.FC<{
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: { value: string; label: string }[];
  isDisabled: boolean;
}> = ({ label, value, onChange, options, isDisabled }) => (
  <div style={{ flex: '1 1 0px', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
    <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-color-secondary)' }}>
      {label}
    </label>
    <select
      value={value}
      onChange={onChange}
      disabled={isDisabled}
      style={{
        width: '100%',
        padding: '0.5rem 0.75rem',
        backgroundColor: 'var(--input-bg)',
        border: '1px solid var(--input-border)',
        borderRadius: '0.5rem',
        color: 'var(--text-color-primary)',
        cursor: isDisabled ? 'not-allowed' : 'pointer',
      }}
    >
      {options.map(option => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </div>
);

const OptionsPanel: React.FC<OptionsPanelProps> = ({ language, setLanguage, decade, setDecade, isDisabled }) => {
  return (
    <div style={{ width: '100%', maxWidth: '320px', display: 'flex', gap: '1rem' }}>
      <SelectInput
        label="Language"
        value={language}
        onChange={(e) => setLanguage(e.target.value as Language)}
        options={languages}
        isDisabled={isDisabled}
      />
      <SelectInput
        label="Decade"
        value={decade}
        onChange={(e) => setDecade(e.target.value as Decade)}
        options={decades}
        isDisabled={isDisabled}
      />
    </div>
  );
};

export default OptionsPanel;
