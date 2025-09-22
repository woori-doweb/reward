import React from 'react';
import { Header, BottomNav, PageContainer } from '../components/Layout';

const dailyEarnings = [
  { date: '2025-09-18 14:24:47', amount: 1000, type: '성급' },
  { date: '2025-09-18 13:27:00', amount: 1000, type: '성급' },
  { date: '2025-09-18 10:53:07', amount: 1000, type: '성급' },
  { date: '2025-09-17 20:31:21', amount: -23000, type: '인출' },
  { date: '2025-09-17 19:44:49', amount: 1000, type: '성급' },
];

export const EarningsPage: React.FC = () => (
  <PageContainer>
    <Header title="지난 세부 정보" showBack />
    <div className="p-4">
      <div className="flex mb-4 space-x-2">
        <button className="px-4 py-2 bg-blue-500 text-white rounded">시작 시간</button>
        <button className="px-4 py-2 bg-gray-200 rounded">종료 시간</button>
        <button className="px-4 py-2 bg-gray-200 rounded">유형</button>
      </div>
      <div className="space-y-3">
        {dailyEarnings.map((earning, idx) => (
          <div key={idx} className="bg-white rounded-lg p-4 flex justify-between items-center">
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
  </PageContainer>
);
