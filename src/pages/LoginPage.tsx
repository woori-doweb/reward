import React, { useState } from 'react';
import { Eye, EyeOff, User, Globe } from 'lucide-react';
import { Header, PageContainer } from '../components/Layout';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export const LoginPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState('kims2022');
  const [password, setPassword] = useState('');

  return (
    <PageContainer className="bg-blue-500">
      <Header title="" showNotification={false} />
      <div className="p-6 pt-20">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">TilvOoil0IjJn</h1>
        </div>
        <div className="bg-white rounded-lg p-6">
          <div className="mb-6">
            <label className="text-gray-600 text-sm mb-2 flex items-center">
              <User className="w-4 h-4 mr-2" /> {t('username')}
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
              <Eye className="w-4 h-4 mr-2" /> {t('password')}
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
            onClick={() => navigate('/')}
            className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold mb-4"
          >
            {t('login')}
          </button>
          <div className="text-center">
            <p className="text-gray-600">
              계정이 없나요? <button className="text-blue-500 ml-1">지금 등록하세요</button>
            </p>
          </div>
        </div>
        <div className="mt-6">
          <button
            onClick={() => navigate('/language')}
            className="w-full bg-white rounded-lg p-4 flex items-center justify-center"
          >
            <Globe className="w-5 h-5 mr-2" /> <span>언어 선택</span>
          </button>
        </div>
      </div>
    </PageContainer>
  );
};
