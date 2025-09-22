import React, { useState } from 'react';
import {
  Eye,
  EyeOff,
  Menu,
  Bell,
  ChevronRight,
  RefreshCw,
  Send,
  CreditCard,
  User,
  Settings,
  Globe,
} from 'lucide-react';

const CryptoApp = () => {
  // 초기 페이지를 메인으로 설정 (요청 원본 코드에서는 main이 기본)
  const [currentPage, setCurrentPage] = useState('main');
  const [showPassword, setShowPassword] = useState(false);
  const [balance, setBalance] = useState(5500);
  const [earnings, setEarnings] = useState(0);
  const [username, setUsername] = useState('kims2022');
  const [password, setPassword] = useState('');

  const transactions = [
    {
      id: 'TX82291523378479196',
      date: '2025-09-17 20:31:21',
      amount: 23000,
      type: '입금',
      status: '완료',
    },
    {
      id: 'TX82183059352741932',
      date: '2025-09-14 20:41:22',
      amount: 54500,
      type: '입금',
      status: '완료',
    },
    {
      id: 'TX82146862644278625',
      date: '2025-09-13 20:43:03',
      amount: 34000,
      type: '입금',
      status: '완료',
    },
    {
      id: 'TX82110362937196999',
      date: '2025-09-12 20:32:41',
      amount: 23000,
      type: '입금',
      status: '완료',
    },
  ];

  const dailyEarnings = [
    { date: '2025-09-18 14:24:47', amount: 1000, type: '성급' },
    { date: '2025-09-18 13:27:00', amount: 1000, type: '성급' },
    { date: '2025-09-18 10:53:07', amount: 1000, type: '성급' },
    { date: '2025-09-17 20:31:21', amount: -23000, type: '인출' },
    { date: '2025-09-17 19:44:49', amount: 1000, type: '성급' },
  ];

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
    { code: 'th', name: 'แบบไทย', flag: '🇹🇭' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' },
    { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
    { code: 'es', name: 'español', flag: '🇪🇸' },
  ];

  const Header = ({ title, showNotification = true, showBack = false }) => (
    <div className="bg-blue-500 text-white p-4 flex items-center justify-between">
      {showBack && (
        <button onClick={() => setCurrentPage('main')} className="text-white">
          <ChevronRight className="w-6 h-6 rotate-180" />
        </button>
      )}
      <h1 className="text-lg font-semibold flex-1 text-center">{title}</h1>
      {showNotification && <Bell className="w-6 h-6" />}
    </div>
  );

  const BottomNav = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex">
      <button
        onClick={() => setCurrentPage('main')}
        className={`flex-1 flex flex-col items-center py-3 ${currentPage === 'main' ? 'text-blue-500' : 'text-gray-500'}`}
      >
        <Menu className="w-5 h-5 mb-1" />
        <span className="text-xs">재무 관리</span>
      </button>
      <button
        onClick={() => setCurrentPage('user')}
        className={`flex-1 flex flex-col items-center py-3 ${currentPage === 'user' ? 'text-blue-500' : 'text-gray-500'}`}
      >
        <User className="w-5 h-5 mb-1" />
        <span className="text-xs">사용자</span>
      </button>
    </div>
  );

  const MainPage = () => (
    <div className="min-h-screen bg-gray-100">
      <Header title="" />
      <div className="bg-blue-500 text-white p-4 -mt-16 pt-20">
        <div className="flex items-center mb-4">
          <div className="w-12 h-12 bg-orange-500 rounded-full mr-3"></div>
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
            <p className="text-gray-600 mb-2">계정 잔액(KRW):</p>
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
        <button
          onClick={() => setCurrentPage('withdrawHistory')}
          className="flex flex-col items-center p-4"
        >
          <Send className="w-8 h-8 mb-2 text-gray-600" />
          <span className="text-sm">출금 기록</span>
        </button>
        <button
          onClick={() => setCurrentPage('depositHistory')}
          className="flex flex-col items-center p-4"
        >
          <CreditCard className="w-8 h-8 mb-2 text-gray-600" />
          <span className="text-sm">충전 기록</span>
        </button>
        <button
          onClick={() => setCurrentPage('earnings')}
          className="flex flex-col items-center p-4"
        >
          <Menu className="w-8 h-8 mb-2 text-gray-600" />
          <span className="text-sm">내 재정</span>
        </button>
        <button className="flex flex-col items-center p-4">
          <User className="w-8 h-8 mb-2 text-gray-600" />
          <span className="text-sm">내 주문</span>
        </button>
        <button className="flex flex-col items-center p-4">
          <CreditCard className="w-8 h-8 mb-2 text-gray-600" />
          <span className="text-sm">내 지갑</span>
        </button>
        <button
          onClick={() => setCurrentPage('settings')}
          className="flex flex-col items-center p-4"
        >
          <Settings className="w-8 h-8 mb-2 text-gray-600" />
          <span className="text-sm">설정</span>
        </button>
      </div>
      <BottomNav />
    </div>
  );

  const LoginPage = () => (
    <div className="min-h-screen bg-blue-500">
      <Header title="" showNotification={false} />
      <div className="p-6 pt-20">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">TilvOoil0IjJn</h1>
        </div>
        <div className="bg-white rounded-lg p-6">
          <div className="mb-6">
            <label className="text-gray-600 text-sm mb-2 flex items-center">
              <User className="w-4 h-4 mr-2" /> 사용자 이름
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 border-b border-gray-300 focus:border-blue-500 outline-none"
            />
          </div>
          <div className="mb-6">
            <label className="text-gray-600 text-sm mb-2 flex items-center">
              <Eye className="w-4 h-4 mr-2" /> 비밀번호
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 border-b border-gray-300 focus:border-blue-500 outline-none pr-10"
                placeholder="비밀번호를 입력하세요"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-3 text-gray-400"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          <button
            onClick={() => setCurrentPage('main')}
            className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold mb-4"
          >
            로그인
          </button>
          <div className="text-center">
            <p className="text-gray-600">
              계정이 없나요? <button className="text-blue-500 ml-1">지금 등록하세요</button>
            </p>
          </div>
        </div>
        <div className="mt-6">
          <button
            onClick={() => setCurrentPage('language')}
            className="w-full bg-white rounded-lg p-4 flex items-center justify-center"
          >
            <Globe className="w-5 h-5 mr-2" /> <span>언어 선택</span>
          </button>
        </div>
      </div>
    </div>
  );

  const WithdrawHistoryPage = () => (
    <div className="min-h-screen bg-gray-100">
      <Header title="출금 기록" showBack />
      <div className="p-4">
        <div className="flex mb-4 space-x-2">
          <button className="px-4 py-2 bg-blue-500 text-white rounded">시작 시간</button>
          <button className="px-4 py-2 bg-gray-200 rounded">종료 시간</button>
        </div>
        <div className="space-y-4">
          {transactions.map((tx) => (
            <div key={tx.id} className="bg-white rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-mono text-gray-600">{tx.id}</span>
                <span className="text-green-500 font-semibold">
                  {tx.amount.toLocaleString()}KRW
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">{tx.date}</span>
                <button className="bg-blue-500 text-white px-3 py-1 rounded text-sm">
                  상세 내역을 확인하세요
                </button>
              </div>
              <div className="mt-2">
                <span className="text-green-600 text-sm">{tx.status}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8 text-gray-500">더 이상은 없음</div>
      </div>
      <BottomNav />
    </div>
  );

  const EarningsPage = () => (
    <div className="min-h-screen bg-gray-100">
      <Header title="지난 세부 정보" showBack />
      <div className="p-4">
        <div className="flex mb-4 space-x-2">
          <button className="px-4 py-2 bg-blue-500 text-white rounded">시작 시간</button>
          <button className="px-4 py-2 bg-gray-200 rounded">종료 시간</button>
          <button className="px-4 py-2 bg-gray-200 rounded">유형</button>
        </div>
        <div className="space-y-3">
          {dailyEarnings.map((earning, index) => (
            <div key={index} className="bg-white rounded-lg p-4 flex justify-between items-center">
              <div>
                <div className="font-medium">{earning.type}</div>
                <div className="text-sm text-gray-500">{earning.date}</div>
              </div>
              <div
                className={`font-semibold ${earning.amount > 0 ? 'text-green-500' : 'text-red-500'}`}
              >
                {earning.amount > 0 ? '+' : ''}
                {earning.amount.toLocaleString()}KRW
              </div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );

  const SettingsPage = () => (
    <div className="min-h-screen bg-gray-100">
      <Header title="설정" showBack />
      <div className="p-4 space-y-4">
        <button className="w-full bg-white rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center">
            <Settings className="w-5 h-5 mr-3" />
            <span>지불 방법</span>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>
        <button className="w-full bg-white rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center">
            <Eye className="w-5 h-5 mr-3" />
            <span>로그인 비밀번호</span>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>
        <button className="w-full bg-white rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center">
            <Eye className="w-5 h-5 mr-3" />
            <span>자금 비밀번호</span>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>
        <button className="w-full bg-white rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center">
            <Settings className="w-5 h-5 mr-3" />
            <span>휴대폰 번호</span>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>
        <button
          onClick={() => {
            if (confirm('로그아웃하시겠습니까?')) {
              setCurrentPage('login');
            }
          }}
          className="w-full bg-blue-500 text-white rounded-lg p-4 font-semibold mt-8"
        >
          로그아웃
        </button>
      </div>
      <BottomNav />
    </div>
  );

  const LanguagePage = () => (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-blue-500 text-white p-4">
        <button onClick={() => setCurrentPage('login')} className="text-white mb-4">
          <ChevronRight className="w-6 h-6 rotate-180" />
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
              onClick={() => setCurrentPage('login')}
              className="w-full p-4 text-left border-b border-gray-100 last:border-b-0 flex items-center"
            >
              <span className="text-2xl mr-3">{lang.flag}</span>
              <span>{lang.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const EmptyDataPage = ({ title }) => (
    <div className="min-h-screen bg-gray-100">
      <Header title={title} showBack />
      <div className="flex flex-col items-center justify-center h-96">
        <div className="text-center">
          <div className="w-24 h-24 bg-gray-300 rounded-lg mb-4 mx-auto flex items-center justify-center">
            <Menu className="w-12 h-12 text-gray-500" />
          </div>
          <p className="text-gray-500">데이터 없음</p>
        </div>
      </div>
      <BottomNav />
    </div>
  );

  if (currentPage === 'login') return <LoginPage />;
  if (currentPage === 'language') return <LanguagePage />;
  if (currentPage === 'main') return <MainPage />;
  if (currentPage === 'withdrawHistory') return <WithdrawHistoryPage />;
  if (currentPage === 'depositHistory') return <EmptyDataPage title="충전 기록" />;
  if (currentPage === 'earnings') return <EarningsPage />;
  if (currentPage === 'settings') return <SettingsPage />;
  if (currentPage === 'user') return <EmptyDataPage title="사용자" />;
  return <LoginPage />;
};

export default CryptoApp;
