import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  ko: {
    translation: {
      appTitle: 'TilvOoil0IjJn',
      login: '로그인',
      logout: '로그아웃',
      username: '사용자 이름',
      password: '비밀번호',
      noData: '데이터 없음',
      withdrawHistory: '출금 기록',
      depositHistory: '충전 기록',
      earnings: '지난 세부 정보',
      settings: '설정',
      financial: '재무 관리',
      user: '사용자',
      balance: '계정 잔액(KRW):',
      selectLanguage: '언어 선택',
    },
  },
  en: {
    translation: {
      appTitle: 'TilvOoil0IjJn',
      login: 'Login',
      logout: 'Logout',
      username: 'Username',
      password: 'Password',
      noData: 'No Data',
      withdrawHistory: 'Withdraw History',
      depositHistory: 'Deposit History',
      earnings: 'Earnings Detail',
      settings: 'Settings',
      financial: 'Finance',
      user: 'User',
      balance: 'Account Balance (KRW):',
      selectLanguage: 'Select Language',
    },
  },
};

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    resources,
    fallbackLng: import.meta.env.VITE_DEFAULT_LOCALE || 'ko',
    interpolation: { escapeValue: false },
  });

export default i18n;
