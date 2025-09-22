import React, { useState } from 'react';
import { RefreshCw, Send, CreditCard, Menu, User, Settings } from 'lucide-react';
import { Header, BottomNav, PageContainer } from '../components/Layout';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export const MainPage: React.FC = () => {
  const { t } = useTranslation();
  const [balance] = useState(5500);
  const [username] = useState('kims2022');

  return (
    <PageContainer>
      <Header title="" />
      <div className="bg-blue-500 text-white p-4 -mt-16 pt-20">
        <div className="flex items-center mb-4">
          <div className="w-12 h-12 bg-orange-500 rounded-full mr-3" />
          <div>
            <h2 className="font-semibold">{username}</h2>
            <div className="flex items-center">
              <span className="text-sm">크레딧 포인트: 100</span>
              <span className="bg-blue-400 px-2 py-1 rounded text-xs ml-2">VIP0</span>
            </div>
          </div>
        </div>
        <div className="bg-white text-black rounded-lg p-4 mb-4">
          <div className="text-center">
            <p className="text-gray-600 mb-2">{t('balance')}</p>
            <div className="flex items-center justify-center mb-4">
              <span className="text-3xl font-bold">{balance.toLocaleString()}</span>
              <RefreshCw className="w-5 h-5 ml-2 text-gray-400" />
            </div>
            <button className="bg-blue-500 text-white w-full py-3 rounded-lg font-semibold">
              인출
            </button>
          </div>
        </div>
      </div>
      <div className="bg-white m-4 rounded-lg p-4 grid grid-cols-3 gap-4">
        <Link to="/withdraw" className="flex flex-col items-center p-4">
          <Send className="w-8 h-8 mb-2 text-gray-600" />
          <span className="text-sm">{t('withdrawHistory')}</span>
        </Link>
        <Link to="/deposit" className="flex flex-col items-center p-4">
          <CreditCard className="w-8 h-8 mb-2 text-gray-600" />
          <span className="text-sm">{t('depositHistory')}</span>
        </Link>
        <Link to="/earnings" className="flex flex-col items-center p-4">
          <Menu className="w-8 h-8 mb-2 text-gray-600" />
          <span className="text-sm">{t('earnings')}</span>
        </Link>
        <div className="flex flex-col items-center p-4">
          <User className="w-8 h-8 mb-2 text-gray-600" />
          <span className="text-sm">내 주문</span>
        </div>
        <div className="flex flex-col items-center p-4">
          <CreditCard className="w-8 h-8 mb-2 text-gray-600" />
          <span className="text-sm">내 지갑</span>
        </div>
        <Link to="/settings" className="flex flex-col items-center p-4">
          <Settings className="w-8 h-8 mb-2 text-gray-600" />
          <span className="text-sm">{t('settings')}</span>
        </Link>
      </div>
      <BottomNav />
    </PageContainer>
  );
};
