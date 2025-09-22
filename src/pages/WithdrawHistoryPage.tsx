import React from 'react';
import { Header, BottomNav, PageContainer } from '../components/Layout';

const transactions = [
  { id: 'TX82291523378479196', date: '2025-09-17 20:31:21', amount: 23000, status: '완료' },
  { id: 'TX82183059352741932', date: '2025-09-14 20:41:22', amount: 54500, status: '완료' },
  { id: 'TX82146862644278625', date: '2025-09-13 20:43:03', amount: 34000, status: '완료' },
  { id: 'TX82110362937196999', date: '2025-09-12 20:32:41', amount: 23000, status: '완료' },
];

export const WithdrawHistoryPage: React.FC = () => (
  <PageContainer>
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
              <span className="text-green-500 font-semibold">{tx.amount.toLocaleString()}KRW</span>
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
  </PageContainer>
);
