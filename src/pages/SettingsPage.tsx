import React from 'react';
import { Header, BottomNav, PageContainer } from '../components/Layout';
import { Settings, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
// 브라우저 전역 confirm 래퍼 (테스트/추후 커스텀 다이얼로그 대체 대비)
const askConfirm = (message: string) => (typeof confirm !== 'undefined' ? confirm(message) : false);

export const SettingsPage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <PageContainer>
      <Header title="설정" showBack />
      <div className="p-4 space-y-4">
        <button className="w-full bg-white rounded-lg p-4 flex items-center justify-between" type="button">
          <div className="flex items-center">
            <Settings className="w-5 h-5 mr-3" />
            <span>지불 방법</span>
          </div>
          <span className="text-gray-400">&gt;</span>
        </button>
        <button className="w-full bg-white rounded-lg p-4 flex items-center justify-between" type="button">
          <div className="flex items-center">
            <Eye className="w-5 h-5 mr-3" />
            <span>로그인 비밀번호</span>
          </div>
          <span className="text-gray-400">&gt;</span>
        </button>
        <button className="w-full bg-white rounded-lg p-4 flex items-center justify-between" type="button">
          <div className="flex items-center">
            <Eye className="w-5 h-5 mr-3" />
            <span>자금 비밀번호</span>
          </div>
          <span className="text-gray-400">&gt;</span>
        </button>
        <button className="w-full bg-white rounded-lg p-4 flex items-center justify-between" type="button">
          <div className="flex items-center">
            <Settings className="w-5 h-5 mr-3" />
            <span>휴대폰 번호</span>
          </div>
          <span className="text-gray-400">&gt;</span>
        </button>
        <button
          onClick={() => { if (askConfirm('로그아웃하시겠습니까?')) navigate('/login'); }}
          className="w-full bg-blue-500 text-white rounded-lg p-4 font-semibold mt-8"
          type="button"
        >
          로그아웃
        </button>
      </div>
      <BottomNav />
    </PageContainer>
  );
};
