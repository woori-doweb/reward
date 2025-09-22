import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { MainPage } from './MainPage';
import { LoginPage } from './LoginPage';
import { LanguagePage } from './LanguagePage';
import { WithdrawHistoryPage } from './WithdrawHistoryPage';
import { EarningsPage } from './EarningsPage';
import { SettingsPage } from './SettingsPage';
import { EmptyDataPage } from './EmptyDataPage';

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/language" element={<LanguagePage />} />
      <Route path="/withdraw" element={<WithdrawHistoryPage />} />
      <Route path="/earnings" element={<EarningsPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/deposit" element={<EmptyDataPage titleKey="depositHistory" />} />
      <Route path="/user" element={<EmptyDataPage titleKey="user" />} />
      <Route path="*" element={<LoginPage />} />
    </Routes>
  );
};

export default App;
