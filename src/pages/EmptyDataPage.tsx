import React from 'react';
import { Header, BottomNav, PageContainer } from '../components/Layout';
import { Menu } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const EmptyDataPage: React.FC<{ titleKey: string }> = ({ titleKey }) => {
  const { t } = useTranslation();
  return (
    <PageContainer>
      <Header title={t(titleKey)} showBack />
      <div className="flex flex-col items-center justify-center h-96">
        <div className="text-center">
          <div className="w-24 h-24 bg-gray-300 rounded-lg mb-4 mx-auto flex items-center justify-center">
            <Menu className="w-12 h-12 text-gray-500" />
          </div>
          <p className="text-gray-500">{t('noData')}</p>
        </div>
      </div>
      <BottomNav />
    </PageContainer>
  );
};
