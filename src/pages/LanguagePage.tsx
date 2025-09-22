import React from 'react';
import { useNavigate } from 'react-router-dom';
import { DEFAULT_LOCALE } from '../config/env';
import { PageContainer } from '../components/Layout';

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  { code: 'th', name: 'แบบไทย', flag: '🇹🇭' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
  { code: 'es', name: 'español', flag: '🇪🇸' },
];

export const LanguagePage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <PageContainer>
      <div className="bg-blue-500 text-white p-4">
        <button onClick={() => navigate('/login')} className="text-white mb-4">
          <svg
            className="w-6 h-6 rotate-180"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">TilvOoil0IjJn</h1>
        </div>
      </div>
      <div className="p-4">
        <div className="bg-white rounded-lg overflow-hidden">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => navigate('/login')}
              className={`w-full p-4 text-left border-b border-gray-100 last:border-b-0 flex items-center ${lang.code === DEFAULT_LOCALE ? 'bg-blue-50' : ''}`}
            >
              <span className="text-2xl mr-3">{lang.flag}</span>
              <span>{lang.name}</span>
            </button>
          ))}
        </div>
      </div>
    </PageContainer>
  );
};
