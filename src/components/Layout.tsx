import React from 'react';
import { Bell, Menu, User } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export const Header: React.FC<{
  title?: string;
  showNotification?: boolean;
  showBack?: boolean;
}> = ({ title = '', showNotification = true, showBack = false }) => {
  const navigate = useNavigate();
  return (
    <div className="bg-blue-500 text-white p-4 flex items-center justify-between">
      {showBack ? (
        <button onClick={() => navigate(-1)} className="text-white">
          <span className="sr-only">back</span>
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
      ) : (
        <div className="w-6" />
      )}
      <h1 className="text-lg font-semibold flex-1 text-center">{title}</h1>
      {showNotification ? <Bell className="w-6 h-6" /> : <div className="w-6" />}
    </div>
  );
};

export const BottomNav: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex z-10">
      <button
        onClick={() => navigate('/')}
        className={`flex-1 flex flex-col items-center py-3 ${location.pathname === '/' ? 'text-blue-500' : 'text-gray-500'}`}
      >
        <Menu className="w-5 h-5 mb-1" />
        <span className="text-xs">{t('financial')}</span>
      </button>
      <button
        onClick={() => navigate('/user')}
        className={`flex-1 flex flex-col items-center py-3 ${location.pathname === '/user' ? 'text-blue-500' : 'text-gray-500'}`}
      >
        <User className="w-5 h-5 mb-1" />
        <span className="text-xs">{t('user')}</span>
      </button>
    </div>
  );
};

export const PageContainer: React.FC<React.PropsWithChildren<{ className?: string }>> = ({
  children,
  className = '',
}) => <div className={`min-h-screen bg-gray-100 pb-20 ${className}`}>{children}</div>;
