// NOTE: This file contains the large single-component version the user asked to apply.
/* eslint-disable no-useless-escape */
/* eslint-disable @typescript-eslint/no-unused-vars */
// It co-exists with the modular routed version. You can swap which one renders in main.tsx.
// Minimal typing applied; for rapid adoption we suppress exhaustive typing where not critical.
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
import React, { useState } from 'react';
import { Eye, EyeOff, Menu, Bell, ChevronRight, RefreshCw, Send, CreditCard, User, Settings, Globe, TrendingUp, TrendingDown, X, Check, AlertCircle, Clock, Wallet, Phone, Lock, Plus, Trash2 } from 'lucide-react';

const CryptoAppLarge: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('user');
  const [showPassword, setShowPassword] = useState(false);
  const [showFundPassword, setShowFundPassword] = useState(false);
  const [balance] = useState(5500);
  const [totalEarnings] = useState(0);
  const [creditPoints] = useState(100);
  const [vipLevel] = useState(0);
  const [username, setUsername] = useState('kims2022');
  const [password, setPassword] = useState('');
  const [fundPassword, setFundPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('ko');
  const [dateFilter] = useState('전체');
  const [statusFilter] = useState('전체');
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState(0);  // 기본값 0 (1.png)
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawAccount, setWithdrawAccount] = useState('카카오뱅크 ***5615');

  const avatarImages = [
    'images/avatar/01.png','images/avatar/02.png','images/avatar/03.png','images/avatar/04.png','images/avatar/05.png',
    'images/avatar/06.png','images/avatar/07.png','images/avatar/08.png','images/avatar/09.png','images/avatar/10.png',
    'images/avatar/11.png','images/avatar/12.png','images/avatar/13.png','images/avatar/14.png','images/avatar/15.png',
    'images/avatar/16.png','images/avatar/17.png','images/avatar/18.png','images/avatar/19.png','images/avatar/20.png',
    'images/cartoon/01.png','images/cartoon/02.png','images/cartoon/03.png','images/cartoon/04.png','images/cartoon/05.png',
    'images/cartoon/06.png','images/cartoon/07.png','images/cartoon/08.png','images/cartoon/09.png','images/cartoon/10.png',
    'images/cartoon/11.png','images/cartoon/12.png','images/cartoon/13.png','images/cartoon/14.png','images/cartoon/15.png',
    'images/cartoon/16.png','images/cartoon/17.png','images/cartoon/18.png','images/cartoon/19.png','images/cartoon/20.png'
  ];

  const notifications = [
    { id: 1, type: 'success', title: '출금 완료', message: '23,000 KRW 출금이 성공적으로 처리되었습니다.', time: '2시간 전', read: false },
    { id: 2, type: 'info', title: '시스템 점검', message: '오늘 밤 2:00-4:00 시스템 점검이 예정되어 있습니다.', time: '5시간 전', read: false },
    { id: 3, type: 'earning', title: '일일 수익', message: '오늘 1,500 KRW의 수익이 발생했습니다.', time: '8시간 전', read: true },
    { id: 4, type: 'warning', title: '보안 알림', message: '새로운 기기에서 로그인이 감지되었습니다.', time: '1일 전', read: true },
    { id: 5, type: 'success', title: '충전 완료', message: '50,000 KRW 충전이 완료되었습니다.', time: '2일 전', read: true }
  ];

  const withdrawHistory = [
    { id: 'TX82291523378479196', date: '2025-09-17 20:31:21', amount: 23000, status: '출금 성공', fee: 1000, account: '카카오뱅크 ***5615' },
    { id: 'TX82183059352741932', date: '2025-09-14 20:41:22', amount: 54500, status: '출금 성공', fee: 2000, account: '카카오뱅크 ***5615' },
    { id: 'TX82146862644278625', date: '2025-09-13 20:43:03', amount: 34000, status: '출금 성공', fee: 1500, account: '카카오뱅크 ***5615' },
    { id: 'TX82110362937196999', date: '2025-09-12 20:32:41', amount: 23000, status: '출금 성공', fee: 1000, account: '카카오뱅크 ***5615' },
  ];

  const walletHistory = [
    { date: '2025-09-18 14:24:47', amount: 1000, type: '성급', description: '일일 수익' },
    { date: '2025-09-18 13:27:00', amount: 1000, type: '성급', description: '일일 수익' },
    { date: '2025-09-18 10:53:07', amount: 1000, type: '성급', description: '일일 수익' },
    { date: '2025-09-18 10:19:37', amount: 1000, type: '성급', description: '일일 수익' },
    { date: '2025-09-18 09:48:21', amount: 1500, type: '성급', description: '일일 수익' },
    { date: '2025-09-17 20:31:21', amount: -23000, type: '출금', description: '계좌 출금' },
    { date: '2025-09-17 20:25:44', amount: 1000, type: '성급', description: '일일 수익' },
  ];

  const paymentMethods = [
    { id: 1, type: '은행 카드', number: '***5615', bank: '카카오뱅크', isDefault: true },
  ];

  const languages = [
    { code: 'en', name: 'English', flag: <div className="w-8 h-6 rounded border border-gray-200 bg-gradient-to-r from-blue-800 via-white to-red-600 flex items-center justify-center overflow-hidden"><svg viewBox="0 0 60 30" className="w-full h-full"><rect width="60" height="30" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="white" strokeWidth="6"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="4"/><path d="M30,0 L30,30 M0,15 L60,15" stroke="white" strokeWidth="10"/><path d="M30,0 L30,30 M0,15 L60,15" stroke="#C8102E" strokeWidth="6"/></svg></div> },
    { code: 'it', name: 'Italiano', flag: <div className="w-8 h-6 rounded border border-gray-200 flex"><div className="w-1/3 h-full bg-green-600"/><div className="w-1/3 h-full bg-white"/><div className="w-1/3 h-full bg-red-600"/></div> },
    { code: 'th', name: 'แบบไทย', flag: <div className="w-8 h-6 rounded border border-gray-200 flex flex-col"><div className="h-1/6 bg-red-600"/><div className="h-1/6 bg-white"/><div className="h-1/3 bg-blue-800"/><div className="h-1/6 bg-white"/><div className="h-1/6 bg-red-600"/></div> },
    { code: 'ja', name: '日本語', flag: <div className="w-8 h-6 rounded border border-gray-200 bg-white flex items-center justify-center"><div className="w-4 h-4 bg-red-600 rounded-full"/></div> },
    { code: 'ko', name: '한국어', flag: <div className="w-8 h-6 rounded border border-gray-200 bg-white flex items-center justify-center relative overflow-hidden"><svg viewBox="0 0 3 2" className="w-full h-full"><rect width="3" height="2" fill="white"/><circle cx="1.5" cy="1" r="0.6" fill="#CD212A"/><circle cx="1.5" cy="1" r="0.3" fill="#0047A0"/><path d="M1.5,0.4 A0.6,0.6 0 0,1 1.5,1.6 A0.3,0.3 0 0,0 1.5,0.4" fill="#CD212A"/><path d="M0.2,0.3 L0.7,0.3 M0.2,0.4 L0.6,0.4 M0.2,0.5 L0.7,0.5" stroke="black" strokeWidth="0.03"/><path d="M2.3,0.3 L2.8,0.3 M2.4,0.4 L2.8,0.4 M2.3,0.5 L2.8,0.5" stroke="black" strokeWidth="0.03"/><path d="M0.2,1.5 L0.7,1.5 M0.2,1.6 L0.6,1.6 M0.2,1.7 L0.7,1.7" stroke="black" strokeWidth="0.03"/><path d="M2.3,1.5 L2.8,1.5 M2.4,1.6 L2.8,1.6 M2.3,1.7 L2.8,1.7" stroke="black" strokeWidth="0.03"/></svg></div> },
    { code: 'vi', name: 'Tiếng Việt', flag: <div className="w-8 h-6 rounded border border-gray-200 bg-red-600 flex items-center justify-center"><svg viewBox="0 0 30 20" className="w-6 h-4"><polygon points="15,4 16.2,8.2 20.5,8.2 17.15,10.8 18.35,15 15,12.4 11.65,15 12.85,10.8 9.5,8.2 13.8,8.2" fill="#FFD700"/></svg></div> },
    { code: 'es', name: 'español', flag: <div className="w-8 h-6 rounded border border-gray-200 flex flex-col"><div className="h-1/4 bg-red-600"/><div className="h-2/4 bg-yellow-400"/><div className="h-1/4 bg-red-600"/></div> },
  ];

  const Header = ({ title, showNotification = true, showBack = false, onBack = null }) => (
    <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 flex items-center justify-between shadow-lg">
      {showBack && (
  <button aria-label="뒤로가기" onClick={() => (onBack ? onBack() : setCurrentPage('main'))} className="text-white p-1">
          <ChevronRight className="w-6 h-6 rotate-180" />
        </button>
      )}
      <h1 className="text-lg font-semibold flex-1 text-center">{title}</h1>
      {showNotification && (
  <button aria-label="알림 열기" onClick={() => setShowNotificationModal(true)} className="relative p-1">
          <Bell className="w-6 h-6" />
          {notifications.filter(n => !n.read).length > 0 && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-xs text-white font-bold">{notifications.filter(n => !n.read).length}</span>
            </div>
          )}
        </button>
      )}
    </div>
  );

  const DateRangeFilter = ({
    startDate,
    endDate,
    type,
    onChangeStart,
    onChangeEnd,
    onChangeType,
    showType = true,
    signupDate = '', // YYYY-MM-DD (회원 가입일). 전체 선택 시 시작값으로 사용
  }) => {
    // Helpers are defined at component scope (no hooks usage)
    function fmt(d) {
      if (!d) return '';
      const dd = new Date(d);
      if (Number.isNaN(dd.getTime())) return '';
      const y = dd.getFullYear();
      const m = String(dd.getMonth() + 1).padStart(2, '0');
      const day = String(dd.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    }
    function toStr(d) {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    }
    function parse(s) {
      if (!s) return null;
      const [y, m, d] = s.split('-').map(Number);
      const dt = new Date(y, (m || 1) - 1, d || 1);
      return Number.isNaN(dt.getTime()) ? null : dt;
    }
    function addMonths(date, delta) {
      return new Date(date.getFullYear(), date.getMonth() + delta, 1);
    }
    function monthTitle(date) {
      return `${date.getFullYear()}년 ${date.getMonth() + 1}월`;
    }
    function buildMonth(date) {
      const first = new Date(date.getFullYear(), date.getMonth(), 1);
      const last = new Date(date.getFullYear(), date.getMonth() + 1, 0);
      const startIdx = first.getDay();
      const days = [];
      for (let i = 0; i < startIdx; i++) days.push(null);
      for (let d = 1; d <= last.getDate(); d++) days.push(new Date(date.getFullYear(), date.getMonth(), d));
      while (days.length % 7 !== 0) days.push(null);
      return days;
    }

    const [open, setOpen] = React.useState(false);
    const [tmpStart, setTmpStart] = React.useState(startDate || '');
    const [tmpEnd, setTmpEnd] = React.useState(endDate || '');
    const [view, setView] = React.useState(() => {
      const base = parse(startDate) || new Date();
      return new Date(base.getFullYear(), base.getMonth(), 1);
    });
    // 모바일 전용 모드: 항상 모바일 레이아웃 사용
    const isMobile = true;

    React.useEffect(() => {
      setTmpStart(startDate || '');
    }, [startDate]);
    React.useEffect(() => {
      setTmpEnd(endDate || '');
    }, [endDate]);
    // ESC 닫기 및 초기 포커스(모바일/데스크톱 구분) - 훅은 최상위에서만 호출
    React.useEffect(() => {
      if (!open) return;
      const onKey = (e) => {
        if (e.key === 'Escape') {
          setOpen(false);
        }
      };
      document.addEventListener('keydown', onKey);
      const toFocus = document.querySelector('#date-range-apply-mobile');
      if (toFocus && 'focus' in toFocus) {
        window.setTimeout(() => toFocus.focus(), 0);
      }
      return () => document.removeEventListener('keydown', onKey);
    }, [open]);
    // matchMedia/강제 토글 로직 제거(모바일 전용)

  const today = new Date();
  today.setHours(0,0,0,0);
  const todayStr = fmt(today);
    const offsetStr = (days) => {
      const d = new Date();
      d.setDate(d.getDate() - days);
      return fmt(d);
    };
    const startOfMonth = (d) => new Date(d.getFullYear(), d.getMonth(), 1);
    const endOfMonth = (d) => new Date(d.getFullYear(), d.getMonth() + 1, 0);
    const fmtDate = (d) => fmt(d);
    const quickSet = (label) => {
      switch (label) {
        case '오늘':
          setTmpStart(todayStr);
          setTmpEnd(todayStr);
          break;
        case '어제': {
          const y = new Date(today);
          y.setDate(y.getDate() - 1);
          const ys = fmtDate(y);
          setTmpStart(ys);
          setTmpEnd(ys);
          break;
        }
        case '1주일':
          setTmpStart(offsetStr(6));
          setTmpEnd(todayStr);
          break;
        case '1개월':
          setTmpStart(offsetStr(29));
          setTmpEnd(todayStr);
          break;
        case '3개월':
          setTmpStart(offsetStr(89));
          setTmpEnd(todayStr);
          break;
        case '6개월':
          setTmpStart(offsetStr(179));
          setTmpEnd(todayStr);
          break;
        case '1년':
          setTmpStart(offsetStr(364));
          setTmpEnd(todayStr);
          break;
        case '이번 달': {
          const s = startOfMonth(today);
          const e = endOfMonth(today);
          setTmpStart(fmtDate(s));
          setTmpEnd(fmtDate(e));
          break;
        }
        case '지난 달': {
          const last = new Date(today.getFullYear(), today.getMonth() - 1, 1);
          const s = startOfMonth(last);
          const e = endOfMonth(last);
          setTmpStart(fmtDate(s));
          setTmpEnd(fmtDate(e));
          break;
        }
        case '전체': {
          // 가입일부터 오늘까지 전체 범위
          // signupDate가 제공되지 않으면 기존 동작과 최대한 유사하게 유지(시작은 공백: 하한 없음)
          setTmpStart(signupDate || '');
          setTmpEnd(todayStr);
          break;
        }
        default:
          break;
      }
    };
    const apply = () => {
      onChangeStart?.(tmpStart || '');
      onChangeEnd?.(tmpEnd || '');
      setOpen(false);
    };
    const labelText = startDate && endDate ? `${startDate} ~ ${endDate}` : '기간 선택';

    return (
      <div className="bg-white p-4 border-b border-gray-200">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <button
              type="button"
              aria-label="기간 선택"
              onClick={() => setOpen(true)}
              className="w-full bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium text-left truncate"
              title={labelText}
            >
              {labelText}
            </button>
            {open && (() => {
              const clickDay = (d) => {
                if (!d) return;
                const s = parse(tmpStart);
                const e = parse(tmpEnd);
                if (!s || (s && e)) {
                  setTmpStart(toStr(d));
                  setTmpEnd('');
                  return;
                }
                // s 존재, e 없음
                if (d < s) {
                  setTmpEnd(toStr(s));
                  setTmpStart(toStr(d));
                } else {
                  setTmpEnd(toStr(d));
                }
              };

              const left = view;
              const right = addMonths(view, 1);
              const leftDays = buildMonth(left);
              const rightDays = buildMonth(right);
              const todayStr = toStr(new Date());
              const isBetween = (d) => {
                if (!d) return false;
                const ds = toStr(d);
                if (tmpStart && tmpEnd) {
                  return ds > tmpStart && ds < tmpEnd;
                }
                return false;
              };

              const panel = (
                <div>
                  <div className="flex flex-wrap gap-2">
                    {['오늘','어제','1주일','1개월','3개월','6개월','1년','이번 달','지난 달','전체'].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => quickSet(p)}
                        className="px-3 py-1 text-xs bg-gray-100 rounded-full text-gray-600"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                  <div className="border-b border-gray-200 my-3" />
                  <div className="flex items-center justify-between px-1 mb-2">
                    <button
                      type="button"
                      aria-label="이전 달"
                      onClick={() => setView(addMonths(view, -1))}
                      className="px-2 py-1 rounded hover:bg-gray-100"
                    >
                      ‹
                    </button>
                    <div className="text-sm font-medium text-gray-700 flex items-center gap-3">
                      <span>{monthTitle(left)}</span>
                    </div>
                    <button
                      type="button"
                      aria-label="다음 달"
                      onClick={() => setView(addMonths(view, 1))}
                      className="px-2 py-1 rounded hover:bg-gray-100"
                    >
                      ›
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    {[{ title: monthTitle(left), days: leftDays }].map((month, idx) => (
                      <div key={idx}>
                        <div className="grid grid-cols-7 text-xs text-gray-500 mb-1">
                          {['일', '월', '화', '수', '목', '금', '토'].map((d) => (
                            <div key={d} className="h-6 flex items-center justify-center">{d}</div>
                          ))}
                        </div>
                        <div className="grid grid-cols-7 gap-1">
                          {month.days.map((d, i) => {
                            if (!d) return <div key={i} className="h-9" />;
                            const ds = toStr(d);
                            const isStart = tmpStart && ds === tmpStart;
                            const isEnd = tmpEnd && ds === tmpEnd;
                            const isToday = ds === todayStr;
                            const isFuture = d.getTime() > today.getTime();
                            const between = isBetween(d);
                            const base = 'h-9 w-9 flex items-center justify-center rounded text-sm';
                            let cls = isFuture ? 'text-gray-300 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100';
                            if (between) cls = 'bg-blue-100 text-blue-700';
                            if (isStart || isEnd) cls = 'bg-blue-500 text-white';
                            return (
                              <button
                                key={i}
                                type="button"
                                onClick={() => !isFuture && clickDay(d)}
                                aria-label={`${ds}`}
                                className={`${base} ${cls} relative`}
                                disabled={isFuture}
                              >
                                {isToday && <span className="absolute -top-1 right-1 w-1.5 h-1.5 bg-blue-500 rounded-full" />}
                                {d.getDate()}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="hidden md:flex justify-end gap-2 mt-3">
                    <button type="button" className="px-3 py-2 text-sm rounded-lg border" onClick={() => setOpen(false)}>취소</button>
                    <button type="button" className="px-3 py-2 text-sm rounded-lg bg-blue-500 text-white" onClick={apply}>적용</button>
                  </div>
                </div>
              );

              return (
                <>
                  <div className="fixed inset-0 z-30 bg-black/30" onClick={() => setOpen(false)} />
                  {isMobile ? (
                    <div role="dialog" aria-modal="true" className="fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-sm z-50 flex flex-col bg-white">
                      <div className="bg-white p-4 border-b border-gray-200 flex items-center justify-between">
                        <button type="button" aria-label="닫기" onClick={() => setOpen(false)} className="px-2 py-1 text-sm text-gray-600">취소</button>
                        <div className="text-sm font-medium text-gray-800">기간 선택</div>
                        <button id="date-range-apply-mobile" type="button" aria-label="적용" onClick={apply} className="px-3 py-1.5 text-sm rounded-lg bg-blue-500 text-white">적용</button>
                      </div>
                      <div className="flex-1 overflow-y-auto p-3">
                        {panel}
                      </div>
                      <div className="sticky bottom-0 bg-white border-t border-gray-200 p-3 flex justify-end gap-2 md:hidden">
                        <button type="button" className="px-3 py-2 text-sm rounded-lg border" onClick={() => setOpen(false)}>취소</button>
                        <button type="button" className="px-3 py-2 text-sm rounded-lg bg-blue-500 text-white" onClick={apply}>적용</button>
                      </div>
                    </div>
                  ) : (
                    <div className="absolute z-40 left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-xl p-3" role="dialog" aria-modal="true">
                      {panel}
                      <div className="hidden md:flex justify-end gap-2 mt-3">
                        <button type="button" className="px-3 py-2 text-sm rounded-lg border" onClick={() => setOpen(false)}>취소</button>
                        <button id="date-range-apply-desktop" type="button" className="px-3 py-2 text-sm rounded-lg bg-blue-500 text-white" onClick={apply}>적용</button>
                      </div>
                      <div className="sr-only" aria-hidden="true">
                        {/* Desktop apply button for focus target */}
                      </div>
                    </div>
                  )}
                </>
              );
            })()}
          </div>
          {showType && (
            <div className="w-32 shrink-0">
              <select
                aria-label="유형"
                value={type || ''}
                onChange={(e) => onChangeType?.(e.target.value)}
                className="w-full px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium"
              >
                <option value="">전체</option>
                <option value="출금신청">출금신청</option>
                <option value="출금성공">출금성공</option>
                <option value="출금실패">출금실패</option>
              </select>
            </div>
          )}
        </div>
      </div>
    );
  };

  const StatusChip = ({ status }) => {
    const getStatusColor = (status) => {
      switch (status) {
        case '출금 성공': return 'bg-green-100 text-green-700';
        case '처리중': return 'bg-yellow-100 text-yellow-700';
        case '대기': return 'bg-blue-100 text-blue-700';
        case '실패': return 'bg-red-100 text-red-700';
        default: return 'bg-gray-100 text-gray-700';
      }
    };
    return <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(status)}`}>{status}</span>;
  };

  const BottomNav = () => (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-sm bg-white border-t border-gray-200 flex shadow-lg z-40">
      <button onClick={() => setCurrentPage('financialManagement')} className={`flex-1 flex flex-col items-center py-3 ${currentPage === 'financialManagement' ? 'text-blue-500' : 'text-gray-500'}`}><Menu className="w-5 h-5 mb-1" /><span className="text-xs">재무 관리</span></button>
      <button onClick={() => setCurrentPage('user')} className={`flex-1 flex flex-col items-center py-3 ${currentPage === 'user' ? 'text-blue-500' : 'text-gray-500'}`}><User className="w-5 h-5 mb-1" /><span className="text-xs">사용자</span></button>
    </div>
  );

  // --- Pages (trimmed comments for brevity) ---
  const FinancialManagementPage = () => (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="재무 관리" />
      <div className="p-4">
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-4">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">총 수익(KRW)</h3>
            <div className="flex items-center justify-center mb-4"><span className="text-4xl font-bold text-gray-800">{totalEarnings.toLocaleString()}</span><button aria-label="총 수익 새로고침" className="ml-3 p-2 hover:bg-gray-100 rounded-full"><RefreshCw className="w-5 h-5 text-gray-400" /></button></div>
            <button onClick={() => setCurrentPage('myAssets')} className="bg-blue-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-600 transition-colors">내 소유물</button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm"><div className="text-center"><div className="w-10 h-10 bg-green-100 rounded-lg mx-auto mb-3 flex items-center justify-center"><TrendingUp className="w-5 h-5 text-green-600" /></div><h4 className="text-sm font-medium text-gray-600 mb-1">오늘 수익</h4><p className="text-lg font-bold text-green-600">+1,500 KRW</p></div></div>
          <div className="bg-white rounded-2xl p-4 shadow-sm"><div className="text-center"><div className="w-10 h-10 bg-blue-100 rounded-lg mx-auto mb-3 flex items-center justify-center"><Wallet className="w-5 h-5 text-blue-600" /></div><h4 className="text-sm font-medium text-gray-600 mb-1">총 자산</h4><p className="text-lg font-bold text-blue-600">{balance.toLocaleString()} KRW</p></div></div>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm mt-4"><h4 className="font-semibold text-gray-800 mb-4">최근 수익 내역</h4><div className="space-y-3">{walletHistory.filter(i=>i.amount>0).slice(0,5).map((item,index)=>(<div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0"><div><div className="text-sm font-medium text-gray-800">{item.type}</div><div className="text-xs text-gray-500">{item.date}</div></div><div className="text-green-600 font-semibold">+{item.amount.toLocaleString()} KRW</div></div>))}</div></div>
      </div>
      <BottomNav />
    </div>
  );

  const MyAssetsPage = () => (
    <div className="min-h-screen bg-gray-50 pb-20"><Header title="내 소유물" showBack /><div className="flex flex-col items-center justify-center h-96 p-8"><div className="w-24 h-24 bg-gray-100 rounded-2xl mb-6 flex items-center justify-center"><Wallet className="w-12 h-12 text-gray-400" /></div><h3 className="text-lg font-medium text-gray-800 mb-2">데이터 없음</h3><p className="text-gray-500 text-center mb-6">아직 소유하신 자산이 없습니다</p><button onClick={() => setCurrentPage('financialManagement')} className="bg-blue-500 text-white px-6 py-3 rounded-xl font-medium">돌아가기</button></div><BottomNav /></div>
  );

  const UserPage = () => (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="" />
      <div className="bg-gradient-to-b from-blue-500 to-blue-600 text-white p-4 -mt-16 pt-20">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <button onClick={() => setShowProfileModal(true)} className="w-14 h-14 bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600 rounded-2xl mr-4 flex items-center justify-center shadow-lg hover:shadow-xl transition-all overflow-hidden">
              {selectedAvatar !== null ? (
                <img src={avatarImages[selectedAvatar]} alt="Profile" className="w-full h-full object-cover" onError={(e:any)=>{e.target.style.display='none'; e.target.parentNode.innerHTML='<svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>'; }} />
              ) : (
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
              )}
            </button>
            <div><h2 className="font-bold text-xl text-white">{username}</h2><div className="flex items-center space-x-2"><span className="text-sm opacity-90 text-blue-100">크레딧 포인트: {creditPoints}</span><span className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 px-2.5 py-0.5 rounded-lg text-xs font-bold shadow-sm">VIP{vipLevel}</span></div></div>
          </div>
          <div className="flex flex-col space-y-2">
            <button onClick={() => setCurrentPage('login')} className="bg-white bg-opacity-25 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-semibold text-white hover:bg-opacity-35 transition-all shadow-sm border border-white border-opacity-20">로그인</button>
            <button onClick={() => setCurrentPage('register')} className="bg-blue-400 bg-opacity-40 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-semibold text-white hover:bg-opacity-60 transition-all shadow-sm border border-white border-opacity-10">등록</button>
          </div>
        </div>
  <div className="bg-white text-black rounded-2xl p-6 shadow-xl"><div className="text-center"><p className="text-gray-600 mb-2 text-sm">계정 잔액(KRW):</p><div className="flex items-center justify-center mb-4"><span className="text-4xl font-bold text-gray-800">{balance.toLocaleString()}</span><button aria-label="잔액 새로고침" className="ml-3 p-2 hover:bg-gray-100 rounded-full"><RefreshCw className="w-5 h-5 text-gray-400" /></button></div><div className="text-xs text-gray-500 mb-4 space-y-1"><div>출금가능: {creditPoints.toLocaleString()} P</div><div>출금수수료: 1,000~2,000 KRW (금액별 차등)</div><div>처리시간: 1~3 영업일</div></div><button onClick={()=>setShowWithdrawModal(true)} className="bg-gradient-to-r from-blue-500 to-blue-600 text-white w-full py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all">출금</button></div></div>
      </div>
      <div className="bg-white m-4 rounded-2xl p-6 shadow-lg"><div className="grid grid-cols-3">
        <button onClick={()=>setCurrentPage('withdrawHistory')} className="flex flex-col items-center p-4 hover:bg-gray-50 transition-colors border-r border-b border-gray-100"><div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-3"><svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg></div><span className="text-xs font-medium text-gray-700 text-center">출금 기록</span></button>
        <button onClick={()=>setCurrentPage('depositHistory')} className="flex flex-col items-center p-4 hover:bg-gray-50 transition-colors border-r border-b border-gray-100"><div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-3"><svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg></div><span className="text-xs font-medium text-gray-700 text-center">충전 기록</span></button>
        <button onClick={()=>setCurrentPage('financial')} className="flex flex-col items-center p-4 hover:bg-gray-50 transition-colors border-b border-gray-100"><div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-3"><svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg></div><span className="text-xs font-medium text-gray-700 text-center">지난 세부 정보</span></button>
        <button onClick={()=>setCurrentPage('orders')} className="flex flex-col items-center p-4 hover:bg-gray-50 transition-colors border-r border-gray-100"><div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-3"><svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg></div><span className="text-xs font-medium text-gray-700 text-center">내 주문</span></button>
        <button onClick={()=>setCurrentPage('wallet')} className="flex flex-col items-center p-4 hover:bg-gray-50 transition-colors border-r border-gray-100"><div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-3"><svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg></div><span className="text-xs font-medium text-gray-700 text-center">내 지갑</span></button>
        <button onClick={()=>setCurrentPage('settings')} className="flex flex-col items-center p-4 hover:bg-gray-50 transition-colors"><div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-3"><svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg></div><span className="text-xs font-medium text-gray-700 text-center">설정</span></button>
      </div></div>
      <BottomNav />
      <WithdrawModal />
      <ProfileBottomSheet />
    </div>
  );

  const WithdrawModal = () => {
    const [submitAttempted, setSubmitAttempted] = useState(false);
    const [inputValue, setInputValue] = useState('');
  const amountInputRef = React.useRef(null);
    const desiredCaretPosRef = React.useRef<number | null>(null);

    // 입력값이 변경될 때마다 withdrawAmount 상태도 업데이트
    React.useEffect(() => {
      setWithdrawAmount(inputValue);
    }, [inputValue]);

    // 모달이 열릴 때 현재 전역 값으로 로컬 입력 초기화
    React.useEffect(() => {
      if (showWithdrawModal) {
        setInputValue(withdrawAmount || '');
      }
    }, [showWithdrawModal]);

    const handleAmountChange = (e) => {
      const input = e.target;
      const raw = input.value;
      const start = input.selectionStart ?? raw.length;

      // 숫자만 남김
      const next = raw.replace(/\D+/g, '');

      // 커서 앞의 숫자 개수만큼 새로운 커서 위치 계산
      const digitsBefore = raw.slice(0, start).replace(/\D+/g, '').length;
      desiredCaretPosRef.current = Math.min(digitsBefore, next.length);

      setInputValue(next);
    };

    // 값이 업데이트된 직후 커서를 복원 (렌더 직후 동기적으로 실행)
    React.useLayoutEffect(() => {
      if (desiredCaretPosRef.current == null) return;
      const el = amountInputRef.current;
      if (!el) {
        desiredCaretPosRef.current = null;
        return;
      }
      if (document.activeElement !== el) {
        desiredCaretPosRef.current = null;
        return;
      }
      try {
        const pos = desiredCaretPosRef.current;
        if (typeof pos === 'number') {
          el.setSelectionRange(pos, pos);
        }
      } catch (err) { void err; }
      desiredCaretPosRef.current = null;
    }, [inputValue]);

    if (!showWithdrawModal) return null;

  // 출금가능 = 현재 적립 포인트
  const withdrawable = creditPoints;
    const minAmount = 20000;
    const amountNum = Number(withdrawAmount);
    const amountEmpty = withdrawAmount === '' || Number.isNaN(amountNum);
    const amountTooLow = !amountEmpty && amountNum < minAmount;
    const amountTooHigh = !amountEmpty && amountNum > withdrawable;
    const invalidAmount = amountEmpty || amountNum <= 0 || amountTooLow || amountTooHigh;
    const passwordEmpty = !fundPassword || fundPassword.trim().length === 0;
    const accountEmpty = !withdrawAccount || withdrawAccount.trim().length === 0;
    const canSubmit = !invalidAmount && !passwordEmpty && !accountEmpty;

    const onSubmit = () => {
      setSubmitAttempted(true);
      if (!canSubmit) return;
      // 데모용 처리: 성공으로 간주하고 모달 닫기 및 필드 초기화
      window.setTimeout(() => {
        setShowWithdrawModal(false);
        setWithdrawAmount('');
        setFundPassword('');
        setSubmitAttempted(false);
      }, 200);
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl p-6 w-full max-w-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">출금 신청</h3>
            <button aria-label="닫기" onClick={() => setShowWithdrawModal(false)}>
              <X className="w-6 h-6 text-gray-400" />
            </button>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">출금 금액</label>
              <input
                ref={amountInputRef}
                type="text"
                inputMode="numeric"
                value={inputValue}
                onChange={handleAmountChange}
                placeholder="출금할 금액을 숫자만 입력"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">출금가능: {withdrawable.toLocaleString()} P</p>
              {submitAttempted && (
                <div className="text-xs mt-1">
                  {amountEmpty && <p className="text-red-600">출금 금액을 입력해 주세요.</p>}
                  {!amountEmpty && amountNum <= 0 && <p className="text-red-600">유효한 금액을 입력해 주세요.</p>}
                  {!amountEmpty && amountTooLow && (
                    <>
                      <p className="text-red-600 font-semibold">{amountNum.toLocaleString()} KRW</p>
                      <p className="text-red-600">최소 출금액 미달</p>
                    </>
                  )}
                  {!amountEmpty && amountTooHigh && (
                    <>
                      <p className="text-blue-600 font-semibold">{amountNum.toLocaleString()} KRW</p>
                      <p className="text-blue-600">출금가능액 초과</p>
                    </>
                  )}
                </div>
              )}
              {!submitAttempted && (
                <p className="text-[11px] text-gray-500 mt-1">출금 요청은 {minAmount.toLocaleString()} KRW 부터 가능합니다.</p>
              )}
            </div>

            <div>
              <label htmlFor="withdraw-account" className="block text-sm font-medium text-gray-700 mb-2">출금 계좌</label>
              <select
                id="withdraw-account"
                value={withdrawAccount}
                onChange={(e) => setWithdrawAccount(e.target.value)}
                className={`w-full p-3 border rounded-lg ${submitAttempted && accountEmpty ? 'border-red-500' : 'border-gray-300'}`}
              >
                <option value="카카오뱅크 ***5615">카카오뱅크 ***5615</option>
              </select>
              {submitAttempted && accountEmpty && (
                <p className="text-xs text-red-600 mt-1">출금 계좌를 선택해 주세요.</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">자금 비밀번호</label>
              <div className="relative">
                <input
                  type={showFundPassword ? 'text' : 'password'}
                  value={fundPassword}
                  onChange={(e) => setFundPassword(e.target.value)}
                  className={`w-full p-3 border rounded-lg pr-10 ${submitAttempted && passwordEmpty ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="자금 비밀번호를 입력하세요"
                  
                />
                <button
                  type="button"
                  aria-label={showFundPassword ? '비밀번호 숨기기' : '비밀번호 표시'}
                  onClick={() => setShowFundPassword(!showFundPassword)}
                  className="absolute right-3 top-3 text-gray-400"
                >
                  {showFundPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {submitAttempted && passwordEmpty && (
                <p className="text-xs text-red-600 mt-1">자금 비밀번호를 입력해 주세요.</p>
              )}
            </div>
          </div>
          <div className="flex space-x-3 mt-6">
            <button onClick={() => setShowWithdrawModal(false)} className="flex-1 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium">취소</button>
            <button
              onClick={onSubmit}
              disabled={!canSubmit}
              className={`flex-1 py-3 rounded-lg font-medium text-white ${canSubmit ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              출금 신청
            </button>
          </div>
        </div>
      </div>
    );
  };

  const WithdrawHistoryPage = () => {
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [type, setType] = useState(''); // '', '출금신청', '출금성공', '출금실패'
    const [detailTx, setDetailTx] = useState(null);
    const [showDetail, setShowDetail] = useState(false);

    const inRange = (txDateStr) => {
      const txDate = new Date(txDateStr.replace(' ', 'T'));
      if (Number.isNaN(txDate.getTime())) return false;
      if (startDate) {
        const s = new Date(`${startDate}T00:00:00`);
        if (txDate < s) return false;
      }
      if (endDate) {
        const e = new Date(`${endDate}T23:59:59`);
        if (txDate > e) return false;
      }
      return true;
    };

    const matchesType = (status) => {
      if (!type) return true;
      const s = String(status).replace(/\s/g, '');
      switch (type) {
        case '출금성공':
          return s.includes('출금성공') || s.includes('성공');
        case '출금실패':
          return s.includes('실패');
        case '출금신청':
          return s.includes('처리중') || s.includes('대기') || s.includes('요청');
        default:
          return true;
      }
    };

    const list = withdrawHistory.filter((tx) => inRange(tx.date) && matchesType(tx.status));

    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        <Header title="출금 기록" showBack />
        <DateRangeFilter
          startDate={startDate}
          endDate={endDate}
          type={type}
          onChangeStart={setStartDate}
          onChangeEnd={setEndDate}
          onChangeType={setType}
          showType={true}
        />
        <div className="p-4 space-y-4">
          {list.map((tx) => (
            <div key={tx.id} className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <div className="text-sm font-mono text-gray-500 mb-1">{tx.id}</div>
                  <div className="text-sm text-gray-600">{tx.date}</div>
                  <div className="text-xs text-gray-500">{tx.account}</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-gray-800 mb-1">{tx.amount.toLocaleString()} KRW</div>
                  <div className="text-xs text-gray-500">수수료: {tx.fee.toLocaleString()} KRW</div>
                  <StatusChip status={tx.status} />
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div className="text-xs text-gray-500">실제 입금: {(tx.amount - tx.fee).toLocaleString()} KRW</div>
                <button
                  className="bg-blue-500 text-white px-3 py-1 rounded-lg text-xs font-medium"
                  onClick={() => { setDetailTx(tx); setShowDetail(true); }}
                >
                  상세 보기
                </button>
              </div>
            </div>
          ))}
          {list.length === 0 && (
            <div className="text-center py-8">
              <div className="text-gray-400 mb-2">
                <Menu className="w-12 h-12 mx-auto mb-2 opacity-50" />
              </div>
              <p className="text-gray-500 text-sm">조건에 맞는 기록이 없습니다</p>
              <button
                className="text-blue-500 text-sm mt-2"
                onClick={() => {
                  setStartDate('');
                  setEndDate('');
                  setType('');
                }}
              >
                필터 초기화
              </button>
            </div>
          )}
        </div>
        <BottomNav />
        <WithdrawModal />
        {showDetail && detailTx && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-2xl shadow-xl">
              <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-base font-semibold text-gray-800">출금 상세</h3>
                <button aria-label="닫기" className="text-gray-500 px-2 py-1" onClick={() => setShowDetail(false)}>닫기</button>
              </div>
              <div className="p-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">주문번호</span>
                  <span className="font-mono text-gray-800">{detailTx.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">주문일</span>
                  <span className="text-gray-800">{detailTx.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">출금계좌</span>
                  <span className="text-gray-800">{detailTx.account}</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-gray-500">요청금액</span>
                  <span className="text-gray-800 font-semibold">{detailTx.amount.toLocaleString()} KRW</span>
                </div>
                <p className="text-[11px] text-gray-500">요청은 20,000원 이상일 때만 가능합니다.</p>
                <div className="flex justify-between">
                  <span className="text-gray-500">상태</span>
                  <span className="text-gray-800 font-medium">{
                    (() => {
                      const s = String(detailTx.status);
                      if (s.includes('성공')) return '성공';
                      if (s.includes('실패')) return '실패';
                      if (s.includes('대기') || s.includes('처리중')) return '대기';
                      if (s.includes('요청')) return '출금요청';
                      return s;
                    })()
                  }</span>
                </div>
                {detailTx.failReason && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">실패 사유</span>
                    <span className="text-gray-800">{detailTx.failReason}</span>
                  </div>
                )}
              </div>
              <div className="p-4 pt-0 flex justify-end gap-2">
                <button className="px-4 py-2 rounded-lg border text-sm" onClick={() => setShowDetail(false)}>닫기</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const FinancialPage = () => (
  <div className="min-h-screen bg-gray-50 pb-20"><Header title="내 재정" showBack /><div className="p-4 space-y-4"><div className="grid grid-cols-2 gap-4"><div className="bg-white rounded-2xl p-4 shadow-sm"><div className="flex items-center justify-between mb-2"><span className="text-sm text-gray-600">보유 잔액</span><Wallet className="w-5 h-5 text-blue-500" /></div><div className="text-2xl font-bold text-gray-800">{balance.toLocaleString()}</div><div className="text-xs text-gray-500">KRW</div></div><div className="bg-white rounded-2xl p-4 shadow-sm"><div className="flex items-center justify-between mb-2"><span className="text-sm text-gray-600">출금가능</span><Send className="w-5 h-5 text-green-500" /></div><div className="text-2xl font-bold text-gray-800">{creditPoints.toLocaleString()}</div><div className="text-xs text-gray-500">P</div></div><div className="bg-white rounded-2xl p-4 shadow-sm"><div className="flex items-center justify-between mb-2"><span className="text-sm text-gray-600">당월 적립</span><TrendingUp className="w-5 h-5 text-purple-500" /></div><div className="text-2xl font-bold text-green-600">+15,500</div><div className="text-xs text-gray-500">KRW</div></div><div className="bg-white rounded-2xl p-4 shadow-sm"><div className="flex items-center justify-between mb-2"><span className="text-sm text-gray-600">당월 출금</span><TrendingDown className="w-5 h-5 text-red-500" /></div><div className="text-2xl font-bold text-red-600">-134,500</div><div className="text-xs text-gray-500">KRW</div></div></div><div className="bg-white rounded-2xl p-4 shadow-sm"><h3 className="text-lg font-semibold mb-4">수익 추이</h3><div className="h-32 bg-gray-50 rounded-lg flex items-center justify-center"><div className="text-center"><TrendingUp className="w-8 h-8 text-gray-400 mx-auto mb-2" /><p className="text-sm text-gray-500">차트 데이터 준비중</p></div></div></div><div className="bg-white rounded-2xl p-4 shadow-sm"><h3 className="text-lg font-semibold mb-4">최근 7일 하이라이트</h3><div className="space-y-3"><div className="flex justify-between items-center"><span className="text-sm text-gray-600">일일 평균 수익</span><span className="font-semibold text-green-600">+1,200 KRW</span></div><div className="flex justify-between items-center"><span className="text-sm text-gray-600">총 출금 횟수</span><span className="font-semibold">4회</span></div><div className="flex justify-between items-center"><span className="text-sm text-gray-600">평균 출금액</span><span className="font-semibold">33,625 KRW</span></div></div></div></div><BottomNav /></div>
  );

  const WalletPage = () => (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="내 지갑" showBack />
      <DateRangeFilter showType={false} />
      <div className="p-4">
        <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <div className="text-center">
            <div className="text-sm text-gray-600 mb-2">기간 내 합계</div>
            <div className="flex justify-center space-x-8">
              <div>
                <div className="text-lg font-bold text-green-600">+8,500</div>
                <div className="text-xs text-gray-500">수입</div>
              </div>
              <div>
                <div className="text-lg font-bold text-red-600">-23,000</div>
                <div className="text-xs text-gray-500">지출</div>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-3">
          {walletHistory.map((item, index) => (
            <div key={index} className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex justify-between items-center">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-gray-800">{item.type}</span>
                    {item.amount > 0 ? (
                      <TrendingUp className="w-4 h-4 text-green-500" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-500" />
                    )}
                  </div>
                  <div className="text-sm text-gray-600">{item.description}</div>
                  <div className="text-xs text-gray-500">{item.date}</div>
                </div>
                <div className={`text-lg font-bold ${item.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {item.amount > 0 ? '+' : ''}
                  {item.amount.toLocaleString()} KRW
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );

  const SettingsPage = () => (
    <div className="min-h-screen bg-gray-50 pb-20"><Header title="설정" showBack /><div className="p-4 space-y-4"><div className="bg-white rounded-2xl shadow-sm overflow-hidden"><button onClick={()=>setCurrentPage('paymentMethods')} className="w-full p-4 flex items-center justify-between hover:bg-gray-50"><div className="flex items-center"><CreditCard className="w-5 h-5 mr-3 text-blue-500" /><span className="font-medium">지불 방법</span></div><ChevronRight className="w-5 h-5 text-gray-400" /></button><div className="border-t border-gray-100"><button onClick={()=>setCurrentPage('changePassword')} className="w-full p-4 flex items-center justify-between hover:bg-gray-50"><div className="flex items-center"><Lock className="w-5 h-5 mr-3 text-green-500" /><span className="font-medium">로그인 비밀번호</span></div><ChevronRight className="w-5 h-5 text-gray-400" /></button></div><div className="border-t border-gray-100"><button onClick={()=>setCurrentPage('changeFundPassword')} className="w-full p-4 flex items-center justify-between hover:bg-gray-50"><div className="flex items-center"><Eye className="w-5 h-5 mr-3 text-purple-500" /><span className="font-medium">자금 비밀번호</span></div><ChevronRight className="w-5 h-5 text-gray-400" /></button></div><div className="border-t border-gray-100"><button onClick={()=>setCurrentPage('phoneVerification')} className="w-full p-4 flex items-center justify-between hover:bg-gray-50"><div className="flex items-center"><Phone className="w-5 h-5 mr-3 text-orange-500" /><span className="font-medium">휴대폰 번호</span></div><ChevronRight className="w-5 h-5 text-gray-400" /></button></div></div><button onClick={()=>setShowLogoutModal(true)} className="w-full bg-red-500 text-white rounded-2xl p-4 font-semibold shadow-sm hover:bg-red-600 transition-colors">로그아웃</button></div>{showLogoutModal && (<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"><div className="bg-white rounded-2xl p-6 w-full max-w-sm"><div className="text-center"><AlertCircle className="w-12 h-12 text-blue-500 mx-auto mb-4" /><h3 className="text-lg font-semibold mb-2">로그아웃하시겠습니까?</h3><div className="flex space-x-3 mt-6"><button onClick={()=>setShowLogoutModal(false)} className="flex-1 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium">취소</button><button onClick={()=>{setShowLogoutModal(false); setCurrentPage('login');}} className="flex-1 py-3 bg-blue-500 text-white rounded-lg font-medium">확인</button></div></div></div></div>)}<BottomNav /></div>
  );

  const PaymentMethodsPage = () => (
    <div className="min-h-screen bg-gray-50 pb-20"><Header title="지불 방법" showBack onBack={() => setCurrentPage('settings')} /><div className="p-4 space-y-4"><div className="bg-white rounded-2xl p-4 shadow-sm"><h3 className="text-lg font-semibold mb-4">등록된 결제수단</h3>{paymentMethods.map(method => (<div key={method.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl"><div className="flex items-center"><CreditCard className="w-8 h-8 text-blue-500 mr-3" /><div><div className="font-medium">{method.type}</div><div className="text-sm text-gray-600">{method.number}</div><div className="text-sm text-gray-600">{method.bank}</div>{method.isDefault && <div className="text-xs text-blue-500 font-medium">기본 결제수단</div>}</div></div><div className="flex space-x-2"><button aria-label="결제수단 설정" className="p-2 text-gray-400 hover:text-gray-600"><Settings className="w-4 h-4" /></button><button aria-label="결제수단 삭제" className="p-2 text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button></div></div>))}</div><button className="w-full bg-blue-500 text-white rounded-2xl p-4 font-semibold shadow-sm flex items-center justify-center"><Plus className="w-5 h-5 mr-2" />결제 수단 추가</button></div><BottomNav /></div>
  );

  const ChangePasswordPage = () => {
    const [oldPw, setOldPw] = useState('');
    const [newPw, setNewPw] = useState('');
    const [confirmPw, setConfirmPw] = useState('');
    const [showOld, setShowOld] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [error, setError] = useState('');
    const [ok, setOk] = useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      setError('');
      setOk('');
      if (!oldPw || !newPw || !confirmPw) {
        setError('모든 항목을 입력해 주세요.');
        return;
      }
      if (newPw.length < 8) {
        setError('새 비밀번호는 8자 이상이어야 합니다.');
        return;
      }
      if (newPw !== confirmPw) {
        setError('새 비밀번호와 확인이 일치하지 않습니다.');
        return;
      }
      // 데모용 성공 처리
      setOk('비밀번호가 변경되었습니다. 다음 로그인부터 적용됩니다.');
      window.setTimeout(() => setCurrentPage('settings'), 1000);
    };

    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        <Header title="로그인 비밀번호" showBack onBack={() => setCurrentPage('settings')} />
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm space-y-4">
            <div>
              <label className="text-gray-700 text-sm font-medium mb-2 flex items-center"><Lock className="w-4 h-4 mr-2 text-green-500" />현재 비밀번호</label>
              <div className="relative">
                <input type={showOld ? 'text' : 'password'} value={oldPw} onChange={(e)=>setOldPw(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg pr-10" placeholder="현재 비밀번호" />
                <button type="button" aria-label={showOld? '비밀번호 숨기기':'비밀번호 표시'} onClick={()=>setShowOld(!showOld)} className="absolute right-3 top-3 text-gray-400">{showOld?<EyeOff className="w-5 h-5" />:<Eye className="w-5 h-5" />}</button>
              </div>
            </div>
            <div>
              <label className="text-gray-700 text-sm font-medium mb-2 flex items-center"><Lock className="w-4 h-4 mr-2 text-green-500" />새 비밀번호</label>
              <div className="relative">
                <input type={showNew ? 'text' : 'password'} value={newPw} onChange={(e)=>setNewPw(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg pr-10" placeholder="새 비밀번호 (8자 이상)" />
                <button type="button" aria-label={showNew? '비밀번호 숨기기':'비밀번호 표시'} onClick={()=>setShowNew(!showNew)} className="absolute right-3 top-3 text-gray-400">{showNew?<EyeOff className="w-5 h-5" />:<Eye className="w-5 h-5" />}</button>
              </div>
            </div>
            <div>
              <label className="text-gray-700 text-sm font-medium mb-2 flex items-center"><Lock className="w-4 h-4 mr-2 text-green-500" />새 비밀번호 확인</label>
              <div className="relative">
                <input type={showConfirm ? 'text' : 'password'} value={confirmPw} onChange={(e)=>setConfirmPw(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg pr-10" placeholder="새 비밀번호 확인" />
                <button type="button" aria-label={showConfirm? '비밀번호 숨기기':'비밀번호 표시'} onClick={()=>setShowConfirm(!showConfirm)} className="absolute right-3 top-3 text-gray-400">{showConfirm?<EyeOff className="w-5 h-5" />:<Eye className="w-5 h-5" />}</button>
              </div>
            </div>
            {error && (<div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm">{error}</div>)}
            {ok && (<div className="p-3 rounded-lg bg-green-50 text-green-700 text-sm">{ok}</div>)}
            <button type="submit" className="w-full bg-blue-500 text-white rounded-xl p-4 font-semibold shadow-sm">변경 완료</button>
          </div>
        </form>
        <BottomNav />
      </div>
    );
  };

  const ChangeFundPasswordPage = () => {
    const [oldPw, setOldPw] = useState('');
    const [newPw, setNewPw] = useState('');
    const [confirmPw, setConfirmPw] = useState('');
    const [showOld, setShowOld] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [error, setError] = useState('');
    const [ok, setOk] = useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      setError('');
      setOk('');
      if (!oldPw || !newPw || !confirmPw) {
        setError('모든 항목을 입력해 주세요.');
        return;
      }
      if (newPw.length < 8) {
        setError('새 비밀번호는 8자 이상이어야 합니다.');
        return;
      }
      if (newPw !== confirmPw) {
        setError('새 비밀번호와 확인이 일치하지 않습니다.');
        return;
      }
      // 데모용 성공 처리
      setOk('자금 비밀번호가 변경되었습니다. 출금 시부터 적용됩니다.');
      window.setTimeout(() => setCurrentPage('settings'), 1000);
    };

    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        <Header title="자금 비밀번호" showBack onBack={() => setCurrentPage('settings')} />
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm space-y-4">
            <div>
              <label className="text-gray-700 text-sm font-medium mb-2 flex items-center"><Lock className="w-4 h-4 mr-2 text-purple-500" />현재 자금 비밀번호</label>
              <div className="relative">
                <input type={showOld ? 'text' : 'password'} value={oldPw} onChange={(e)=>setOldPw(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg pr-10" placeholder="현재 자금 비밀번호" />
                <button type="button" aria-label={showOld? '비밀번호 숨기기':'비밀번호 표시'} onClick={()=>setShowOld(!showOld)} className="absolute right-3 top-3 text-gray-400">{showOld?<EyeOff className="w-5 h-5" />:<Eye className="w-5 h-5" />}</button>
              </div>
            </div>
            <div>
              <label className="text-gray-700 text-sm font-medium mb-2 flex items-center"><Lock className="w-4 h-4 mr-2 text-purple-500" />새 자금 비밀번호</label>
              <div className="relative">
                <input type={showNew ? 'text' : 'password'} value={newPw} onChange={(e)=>setNewPw(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg pr-10" placeholder="새 자금 비밀번호 (8자 이상)" />
                <button type="button" aria-label={showNew? '비밀번호 숨기기':'비밀번호 표시'} onClick={()=>setShowNew(!showNew)} className="absolute right-3 top-3 text-gray-400">{showNew?<EyeOff className="w-5 h-5" />:<Eye className="w-5 h-5" />}</button>
              </div>
            </div>
            <div>
              <label className="text-gray-700 text-sm font-medium mb-2 flex items-center"><Lock className="w-4 h-4 mr-2 text-purple-500" />새 자금 비밀번호 확인</label>
              <div className="relative">
                <input type={showConfirm ? 'text' : 'password'} value={confirmPw} onChange={(e)=>setConfirmPw(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg pr-10" placeholder="새 자금 비밀번호 확인" />
                <button type="button" aria-label={showConfirm? '비밀번호 숨기기':'비밀번호 표시'} onClick={()=>setShowConfirm(!showConfirm)} className="absolute right-3 top-3 text-gray-400">{showConfirm?<EyeOff className="w-5 h-5" />:<Eye className="w-5 h-5" />}</button>
              </div>
            </div>
            {error && (<div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm">{error}</div>)}
            {ok && (<div className="p-3 rounded-lg bg-green-50 text-green-700 text-sm">{ok}</div>)}
            <button type="submit" className="w-full bg-blue-500 text-white rounded-xl p-4 font-semibold shadow-sm">변경 완료</button>
          </div>
        </form>
        <BottomNav />
      </div>
    );
  };

  const PhoneVerificationPage = () => {
    const countryCodes = [
      { code: '+1', label: '미국/캐나다 +1' },
      { code: '+86', label: '중국 +86' },
      { code: '+91', label: '인도 +91' },
      { code: '+82', label: '대한민국 +82' },
      { code: '+81', label: '일본 +81' },
      { code: '+44', label: '영국 +44' },
      { code: '+49', label: '독일 +49' },
      { code: '+33', label: '프랑스 +33' },
      { code: '+61', label: '호주 +61' },
      { code: '+65', label: '싱가포르 +65' },
      { code: '+852', label: '홍콩 +852' },
      { code: '+886', label: '대만 +886' },
      { code: '+84', label: '베트남 +84' },
      { code: '+66', label: '태국 +66' },
      { code: '+62', label: '인도네시아 +62' },
      { code: '+63', label: '필리핀 +63' },
      { code: '+60', label: '말레이시아 +60' },
      { code: '+7', label: '러시아 +7' },
      { code: '+55', label: '브라질 +55' },
      { code: '+52', label: '멕시코 +52' },
    ];
    const [dialCode, setDialCode] = useState(countryCodes[0].code);
    const [phone, setPhone] = useState('');
    const [code, setCode] = useState('');
    const [requested, setRequested] = useState(false);
    const [secondsLeft, setSecondsLeft] = useState(0);
    const [error, setError] = useState('');
    const [ok, setOk] = useState('');
    const [editing, setEditing] = useState(!phoneNumber ? true : false);
    const [attempts, setAttempts] = useState(0);
    const maxAttempts = 3;

    const formatTime = (s) => {
      const m = Math.floor(s / 60).toString().padStart(1, '0');
      const r = (s % 60).toString().padStart(2, '0');
      return `${m}:${r}`;
    };

    const startTimer = (sec = 180) => {
      setSecondsLeft(sec);
      const id = window.setInterval(() => {
        setSecondsLeft(prev => {
          if (prev <= 1) {
            window.clearInterval(id);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    };

    const requestCode = () => {
      setError('');
      setOk('');
      if (!phone || phone.replace(/\D/g, '').length < 8) {
        setError('유효한 휴대폰 번호를 입력해 주세요.');
        return;
      }
      if (attempts >= maxAttempts) {
        setError('인증번호 요청 제한을 초과했습니다. 잠시 후 다시 시도해 주세요.');
        return;
      }
      setRequested(true);
      setAttempts(a => a + 1);
      startTimer(180);
      setOk('인증번호를 전송했습니다. 도착까지 최대 1분 소요될 수 있습니다.');
    };

    const resendCode = () => {
      if (secondsLeft > 0) return;
      if (attempts >= maxAttempts) {
        setError('재전송 제한을 초과했습니다. 잠시 후 다시 시도해 주세요.');
        return;
      }
      requestCode();
    };

    const handleConfirm = (e) => {
      e.preventDefault();
      setError('');
      setOk('');
      if (!requested) {
        setError('먼저 인증번호를 요청해 주세요.');
        return;
      }
      if (!code || code.trim().length < 4) {
        setError('인증번호 4자리 이상을 입력해 주세요.');
        return;
      }
      setOk('휴대폰 번호가 인증되었습니다.');
      // 인증 성공으로 상위 상태에 저장 (국가 코드 포함)
      setPhoneNumber(`${dialCode} ${phone}`.trim());
      window.setTimeout(() => setCurrentPage('settings'), 1000);
    };

    // 요약 화면: 기존 인증된 휴대폰 번호가 있을 때 기본 노출
    if (!editing && phoneNumber) {
      return (
        <div className="min-h-screen bg-gray-50 pb-20">
          <Header title="휴대폰 번호" showBack onBack={() => setCurrentPage('settings')} />
          <div className="p-4">
            <div className="bg-white rounded-2xl p-4 shadow-sm space-y-4">
              <div className="flex items-center text-gray-700 text-sm font-medium">
                <Phone className="w-4 h-4 mr-2 text-orange-500" />
                현재 등록된 번호
              </div>
              <div className="p-3 border border-gray-200 rounded-lg flex items-center justify-between">
                <span className="font-semibold text-gray-800">{phoneNumber}</span>
                <span className="text-green-600 text-sm flex items-center"><Check className="w-4 h-4 mr-1" />인증 완료</span>
              </div>
              <button
                onClick={() => {
                  // 기존 번호를 국가 코드/번호로 분리하여 편집에 반영
                  const match = countryCodes.find(c => phoneNumber.startsWith(c.code));
                  if (match) {
                    setDialCode(match.code);
                    const rest = phoneNumber.slice(match.code.length).trim().replace(/^[-\s]+/, '');
                    setPhone(rest);
                  } else {
                    setPhone(phoneNumber);
                  }
                  setEditing(true);
                  setRequested(false);
                  setSecondsLeft(0);
                  setCode('');
                  setError('');
                  setOk('');
                  setAttempts(0);
                }}
                className="w-full bg-blue-500 text-white rounded-xl p-4 font-semibold shadow-sm"
              >수정</button>
            </div>
          </div>
          <BottomNav />
        </div>
      );
    }

    // 편집/인증 화면
    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        <Header title="휴대폰 번호" showBack onBack={() => setCurrentPage('settings')} />
        <form onSubmit={handleConfirm} className="p-4 space-y-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm space-y-4">
            <div>
              <label className="text-gray-700 text-sm font-medium mb-2 flex items-center"><Phone className="w-4 h-4 mr-2 text-orange-500" />휴대폰 번호</label>
              <div className="flex items-center space-x-2">
                <select aria-label="국가 코드" value={dialCode} onChange={(e)=>setDialCode(e.target.value)} className="p-2.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-700 w-36 shrink-0">
                  {countryCodes.map(c => (
                    <option key={c.code} value={c.code}>{c.label}</option>
                  ))}
                </select>
                <input
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e)=>{
                    const input = e.target;
                    const raw = input.value;
                    const start = input.selectionStart ?? raw.length;

                    // 커서 앞 숫자 개수
                    const digitsBefore = raw.slice(0, start).replace(/\D/g, '').length;

                    // 숫자만 추출 후 국가코드 규칙 적용 및 포맷팅
                    let digits = raw.replace(/\D/g, '');
                    if (dialCode === '+82') {
                      if (digits.startsWith('82')) digits = digits.slice(2);
                      if (!digits.startsWith('0')) digits = '0' + digits;
                      if (digits.length <= 3) {
                        // no hyphen
                      } else if (digits.length <= 7) {
                        digits = `${digits.slice(0,3)}-${digits.slice(3)}`;
                      } else {
                        digits = `${digits.slice(0,3)}-${digits.slice(3,7)}-${digits.slice(7,11)}`;
                      }
                    } else {
                      // 기타 국가: 숫자만 유지
                      // digits 이미 숫자만
                    }

                    const formatted = digits;

                    // 새 문자열에서 digitsBefore번째 숫자 뒤 인덱스 계산
                    let caretPos = formatted.length;
                    if (digitsBefore >= 0) {
                      let count = 0;
                      for (let i = 0; i < formatted.length; i++) {
                        if (/\d/.test(formatted[i])) count++;
                        if (count === digitsBefore) { caretPos = i + 1; break; }
                      }
                    }

                    setPhone(formatted);
                    // 렌더 이후 커서 복원
                    window.requestAnimationFrame(() => {
                      try { input.setSelectionRange(caretPos, caretPos); } catch (err) { void err; }
                    });
                  }}
                  className="flex-1 min-w-0 p-2.5 text-sm border border-gray-300 rounded-lg"
                  placeholder={dialCode === '+82' ? '예: 010-1234-5678' : '전화번호 입력'}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">국가 코드: {dialCode} / 남은 재전송: {Math.max(0, maxAttempts - attempts)}회</p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={requestCode}
                disabled={(requested && secondsLeft > 0) || attempts >= maxAttempts}
                className={`flex-1 rounded-xl p-3 font-semibold text-white ${ (requested && secondsLeft>0) || attempts>=maxAttempts ? 'bg-gray-300' : 'bg-blue-500 hover:bg-blue-600'}`}
              >
                { (requested && secondsLeft>0) ? `재요청 (${formatTime(secondsLeft)})` : (attempts>=maxAttempts ? '요청 제한됨' : '인증번호 요청') }
              </button>
              <button
                type="button"
                onClick={resendCode}
                disabled={secondsLeft > 0 || attempts >= maxAttempts}
                className={`px-4 py-3 rounded-xl font-medium ${(secondsLeft>0 || attempts>=maxAttempts)?'bg-gray-100 text-gray-400':'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}
                title={secondsLeft>0?`남은 시간 ${formatTime(secondsLeft)}`:(attempts>=maxAttempts?'제한됨':'인증번호 재전송')}
              >재전송</button>
            </div>
            {/* 원형 타이머 UI */}
            {requested && secondsLeft>0 && (
              <div className="flex items-center space-x-3">
                {(() => {
                  const total = 180;
                  const radius = 18;
                  const circ = 2 * Math.PI * radius;
                  const progress = (secondsLeft / total) * circ;
                  return (
                    <svg width="44" height="44" viewBox="0 0 44 44" className="text-blue-500">
                      <circle cx="22" cy="22" r={radius} stroke="#e5e7eb" strokeWidth="4" fill="none" />
                      <circle cx="22" cy="22" r={radius} stroke="currentColor" strokeWidth="4" fill="none" strokeDasharray={`${circ} ${circ}`} strokeDashoffset={`${circ - progress}`} transform="rotate(-90 22 22)" />
                      <text x="22" y="26" textAnchor="middle" fontSize="10" fill="#111827">{Math.floor(secondsLeft/60)}:{String(secondsLeft%60).padStart(2,'0')}</text>
                    </svg>
                  );
                })()}
                <div className="text-sm text-gray-600">인증 유효 시간</div>
              </div>
            )}
            <div>
              <label className="text-gray-700 text-sm font-medium mb-2">인증번호</label>
              <input
                type="text"
                inputMode="numeric"
                value={code}
                onChange={(e)=>{
                  const input = e.target;
                  const raw = input.value;
                  const start = input.selectionStart ?? raw.length;
                  const next = raw.replace(/\D/g, '').slice(0,6);
                  const digitsBefore = raw.slice(0, start).replace(/\D/g, '').length;
                  // next에서 digitsBefore번째 숫자 뒤 위치 찾기
                  let caretPos = next.length;
                  if (digitsBefore >= 0) {
                    let count = 0;
                    for (let i = 0; i < next.length; i++) {
                      if (/\d/.test(next[i])) count++;
                      if (count === digitsBefore) { caretPos = i + 1; break; }
                    }
                  }
                  setCode(next);
                  window.requestAnimationFrame(() => {
                    try { input.setSelectionRange(caretPos, caretPos); } catch (err) { void err; }
                  });
                }}
                className="w-full p-3 border border-gray-300 rounded-lg"
                placeholder="숫자 6자리"
              />
              <p className="text-xs text-gray-500 mt-1">유효 시간 내에 인증번호를 입력해 주세요.</p>
            </div>
            {error && (<div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm">{error}</div>)}
            {ok && (<div className="p-3 rounded-lg bg-green-50 text-green-700 text-sm">{ok}</div>)}
            <div className="flex space-x-2">
              {phoneNumber && (
                <button type="button" onClick={()=>{ setEditing(false); setError(''); setOk(''); }} className="flex-1 border border-gray-300 text-gray-700 rounded-xl p-4 font-semibold shadow-sm">취소</button>
              )}
              <button type="submit" className="flex-1 bg-blue-500 text-white rounded-xl p-4 font-semibold shadow-sm">확인</button>
            </div>
          </div>
        </form>
        <BottomNav />
      </div>
    );
  };

  const LoginPage = () => (
    <div className="min-h-screen bg-gradient-to-b from-blue-500 to-blue-600"><Header title="" showNotification={false} /><div className="p-6 pt-20"><div className="text-center mb-8"><div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-2xl mx-auto mb-4 flex items-center justify-center"><div className="text-2xl font-bold text-white">T</div></div><h1 className="text-3xl font-bold text-white mb-2">TilvOoil0IjJn</h1><p className="text-blue-100">안전한 디지털 자산 관리</p></div><div className="bg-white rounded-2xl p-6 shadow-xl"><div className="mb-6"><label className="text-gray-600 text-sm mb-2 flex items-center font-medium"><User className="w-4 h-4 mr-2" />사용자 이름</label><input type="text" value={username} onChange={e=>setUsername(e.target.value)} className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" placeholder="사용자 이름을 입력하세요" /></div><div className="mb-6"><label className="text-gray-600 text-sm mb-2 flex items-center font-medium"><Lock className="w-4 h-4 mr-2" />비밀번호</label><div className="relative"><input type={showPassword?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none pr-12" placeholder="비밀번호를 입력하세요" /><button aria-label={showPassword?'비밀번호 숨기기':'비밀번호 표시'} onClick={()=>setShowPassword(!showPassword)} className="absolute right-4 top-4 text-gray-400 hover:text-gray-600">{showPassword?<EyeOff className="w-5 h-5" />:<Eye className="w-5 h-5" />}</button></div></div><button onClick={()=>setCurrentPage('main')} className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all mb-4">로그인</button><div className="text-center"><p className="text-gray-600 text-sm">계정이 없나요? <button onClick={()=>setCurrentPage('register')} className="text-blue-500 ml-1 font-medium hover:text-blue-600">지금 등록하세요</button></p></div></div><div className="mt-6"><button onClick={()=>setShowLanguageModal(true)} className="w-full bg-white bg-opacity-20 backdrop-blur text-white rounded-xl p-4 flex items-center justify-center font-medium"><Globe className="w-5 h-5 mr-2" />언어 선택</button></div></div><LanguageBottomSheet /></div>
  );

  const ProfileBottomSheet = () => showProfileModal && (<><div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={()=>setShowProfileModal(false)} /><div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-sm bg-white rounded-t-3xl shadow-2xl z-50 animate-slide-up max-h-[70vh] overflow-hidden"><div className="p-6"><div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4" /><h3 className="text-xl font-semibold text-center mb-6">프로필 사진 변경</h3><div className="mb-6"><input type="file" id="avatar-upload" accept="image/*" className="hidden" onChange={e=>{if(e.target.files && e.target.files[0]){window.console.log('업로드된 파일:', e.target.files[0]); setShowProfileModal(false);}}} /><label htmlFor="avatar-upload" className="flex items-center justify-center w-full p-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-500 transition-colors cursor-pointer"><div className="text-center"><div className="w-12 h-12 bg-gray-100 rounded-full mx-auto mb-3 flex items-center justify-center"><svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg></div><p className="text-sm font-medium text-gray-600">사진 업로드</p><p className="text-xs text-gray-500">갤러리에서 선택</p></div></label></div><div className="grid grid-cols-5 gap-3 max-h-64 overflow-y-auto">{avatarImages.map((avatar,index)=>(<button key={index} onClick={()=>{setSelectedAvatar(index); setShowProfileModal(false);}} className={`relative w-12 h-12 rounded-full overflow-hidden border-2 transition-all ${selectedAvatar===index?'border-blue-500 ring-2 ring-blue-200':'border-gray-200 hover:border-gray-300'}`}><img src={avatar} alt={`Avatar ${index+1}`} className="w-full h-full object-cover" onError={(e:any)=>{e.target.style.display='none'; const colors=['from-pink-400 to-rose-500','from-blue-400 to-indigo-500','from-green-400 to-emerald-500','from-purple-400 to-violet-500','from-pink-400 to-fuchsia-500','from-indigo-400 to-purple-500','from-emerald-400 to-teal-500','from-orange-400 to-red-500','from-cyan-400 to-blue-500','from-rose-400 to-pink-500','from-violet-400 to-purple-500','from-teal-400 to-cyan-500','from-amber-400 to-orange-500','from-lime-400 to-green-500','from-sky-400 to-blue-500','from-fuchsia-400 to-pink-500','from-red-400 to-rose-500','from-gray-500 to-slate-600','from-zinc-500 to-gray-600','from-slate-500 to-gray-600','from-blue-400 to-purple-500','from-green-400 to-blue-500','from-yellow-400 to-red-500','from-pink-400 to-purple-500','from-purple-400 to-pink-500','from-indigo-400 to-blue-500','from-teal-400 to-green-500','from-orange-400 to-red-500','from-cyan-400 to-blue-500','from-rose-400 to-pink-500','from-violet-400 to-purple-500','from-emerald-400 to-teal-500','from-amber-400 to-orange-500','from-lime-400 to-green-500','from-sky-400 to-blue-500','from-fuchsia-400 to-purple-500','from-red-400 to-pink-500','from-gray-400 to-gray-600','from-slate-400 to-gray-500','from-zinc-400 to-gray-500']; const c=colors[index]||'from-blue-400 to-purple-500'; e.target.parentNode.innerHTML=`<div class=\"w-full h-full bg-gradient-to-br ${c} flex items-center justify-center text-white text-xs font-bold\">${index+1}</div>`; }} />{selectedAvatar===index && (<div className="absolute inset-0 bg-blue-500 bg-opacity-20 flex items-center justify-center"><Check className="w-4 h-4 text-blue-600" /></div>)}</button>))}</div></div></div></>);

  const NotificationBottomSheet = () => showNotificationModal && (<><div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={()=>setShowNotificationModal(false)} /><div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-sm bg-white rounded-t-3xl shadow-2xl z-50 animate-slide-up max-h-[80vh] overflow-hidden"><div className="p-6"><div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4" /><div className="flex items-center justify-between mb-6"><h3 className="text-xl font-semibold">알림</h3><button onClick={()=>{setShowNotificationModal(false);}} className="text-blue-500 text-sm font-medium">모두 읽음</button></div><div className="space-y-3 max-h-96 overflow-y-auto">{notifications.map(notification => (<div key={notification.id} className={`p-4 rounded-xl border transition-colors ${!notification.read?'bg-blue-50 border-blue-200':'bg-gray-50 border-gray-200'}`}><div className="flex items-start justify-between"><div className="flex-1"><div className="flex items-center space-x-2 mb-2"><div className={`w-2 h-2 rounded-full ${notification.type==='success'?'bg-green-500':notification.type==='warning'?'bg-yellow-500':notification.type==='earning'?'bg-purple-500':'bg-blue-500'}`}></div><h4 className="font-semibold text-gray-800">{notification.title}</h4>{!notification.read && (<div className="w-2 h-2 bg-red-500 rounded-full"></div>)}</div><p className="text-sm text-gray-600 mb-2">{notification.message}</p><div className="flex items-center justify-between"><span className="text-xs text-gray-400">{notification.time}</span><div className="flex items-center space-x-1">{notification.type==='success' && <Check className="w-4 h-4 text-green-500" />}{notification.type==='warning' && <AlertCircle className="w-4 h-4 text-yellow-500" />}{notification.type==='earning' && <TrendingUp className="w-4 h-4 text-purple-500" />}{notification.type==='info' && <Clock className="w-4 h-4 text-blue-500" />}</div></div></div></div></div>))}</div>{notifications.length===0 && (<div className="text-center py-8"><Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" /><p className="text-gray-500">새로운 알림이 없습니다</p></div>)}</div></div></>);

  const LanguageBottomSheet = () => showLanguageModal && (<><div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={()=>setShowLanguageModal(false)} /><div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-sm bg-white rounded-t-3xl shadow-2xl z-50 animate-slide-up"><div className="p-6"><div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6" /><h3 className="text-xl font-semibold text-center mb-6">언어 선택</h3><div className="space-y-2 max-h-96 overflow-y-auto">{languages.map(lang => (<button key={lang.code} onClick={()=>{setSelectedLanguage(lang.code); setShowLanguageModal(false);}} className="w-full p-4 text-left rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-between"><div className="flex items-center"><div className="mr-4">{lang.flag}</div><span className="text-lg font-medium text-gray-800">{lang.name}</span></div>{selectedLanguage===lang.code && (<Check className="w-6 h-6 text-blue-500" />)}</button>))}</div></div></div></>);

  const RegisterPage = () => (
    <div className="min-h-screen bg-gradient-to-b from-blue-500 to-blue-600"><div className="p-6 pt-12"><button aria-label="뒤로가기" onClick={()=>setCurrentPage('login')} className="text-white mb-6 p-2 hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors"><ChevronRight className="w-6 h-6 rotate-180" /></button><div className="text-center mb-8"><div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-2xl mx-auto mb-4 flex items-center justify-center"><div className="text-2xl font-bold text-white">T</div></div><h1 className="text-3xl font-bold text-white mb-2">TilvOoil0IjJn</h1><p className="text-blue-100">새 계정 만들기</p></div><div className="bg-white rounded-2xl p-6 shadow-xl"><div className="mb-6"><label className="text-gray-600 text-sm mb-2 flex items-center font-medium"><User className="w-4 h-4 mr-2" />사용자 이름</label><input type="text" value={username} onChange={e=>setUsername(e.target.value)} className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" placeholder="사용자 이름을 입력하세요" /></div><div className="mb-6"><label className="text-gray-600 text-sm mb-2 flex items-center font-medium"><Lock className="w-4 h-4 mr-2" />비밀번호</label><div className="relative"><input type={showPassword?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none pr-12" placeholder="비밀번호를 입력하세요" /><button aria-label={showPassword?'비밀번호 숨기기':'비밀번호 표시'} onClick={()=>setShowPassword(!showPassword)} className="absolute right-4 top-4 text-gray-400 hover:text-gray-600">{showPassword?<EyeOff className="w-5 h-5" />:<Eye className="w-5 h-5" />}</button></div></div><div className="mb-6"><label className="text-gray-600 text-sm mb-2 flex items-center font-medium"><Lock className="w-4 h-4 mr-2" />비밀번호 확인</label><div className="relative"><input type={showFundPassword?'text':'password'} value={fundPassword} onChange={e=>setFundPassword(e.target.value)} className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none pr-12" placeholder="비밀번호를 다시 입력하세요" /><button aria-label={showFundPassword?'비밀번호 숨기기':'비밀번호 표시'} onClick={()=>setShowFundPassword(!showFundPassword)} className="absolute right-4 top-4 text-gray-400 hover:text-gray-600">{showFundPassword?<EyeOff className="w-5 h-5" />:<Eye className="w-5 h-5" />}</button></div></div><button onClick={()=>setCurrentPage('main')} className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all mb-4">등록</button><div className="text-center"><p className="text-gray-600 text-sm">이미 계정이 있나요? <button onClick={()=>setCurrentPage('login')} className="text-blue-500 ml-1 font-medium hover:text-blue-600">지금 로그인</button></p></div></div></div></div>
  );

  const EmptyDataPage = ({ title, description = '데이터가 없습니다', actionText = '새로고침', onAction }) => (
    <div className="min-h-screen bg-gray-50 pb-20"><Header title={title} showBack /><div className="flex flex-col items-center justify-center h-96 p-8"><div className="w-24 h-24 bg-gray-100 rounded-2xl mb-6 flex items-center justify-center"><Menu className="w-12 h-12 text-gray-400" /></div><h3 className="text-lg font-medium text-gray-800 mb-2">데이터 없음</h3><p className="text-gray-500 text-center mb-6">{description}</p><button onClick={onAction} className="bg-blue-500 text-white px-6 py-3 rounded-xl font-medium">{actionText}</button></div><BottomNav /></div>
  );

  const renderPage = () => {
    switch (currentPage) {
      case 'login': return <LoginPage />;
      case 'register': return <RegisterPage />;
      case 'user': return <UserPage />;
      case 'financialManagement': return <FinancialManagementPage />;
      case 'myAssets': return <MyAssetsPage />;
      case 'withdrawHistory': return <WithdrawHistoryPage />;
      case 'financial': return <FinancialPage />;
      case 'wallet': return <WalletPage />;
      case 'settings': return <SettingsPage />;
      case 'paymentMethods': return <PaymentMethodsPage />;
  case 'changePassword': return <ChangePasswordPage />;
    case 'changeFundPassword': return <ChangeFundPasswordPage />;
      case 'phoneVerification': return <PhoneVerificationPage />;
      case 'depositHistory': return <EmptyDataPage title="충전 기록" description="아직 충전 기록이 없습니다. 첫 충전을 시작해보세요." actionText="충전하러 가기" onAction={()=>setCurrentPage('user')} />;
      case 'orders': return <EmptyDataPage title="내 주문" description="진행 중인 주문이 없습니다." actionText="새 주문 만들기" />;
      default: return <UserPage />;
    }
  };

  return <div className="max-w-sm mx-auto bg-white min-h-screen relative">{renderPage()}<NotificationBottomSheet /><style>{`
    @keyframes slide-up { from { transform: translateY(100%);} to { transform: translateY(0);} }
    .animate-slide-up { animation: slide-up 0.3s ease-out; }
  `}</style></div>;
};

export default CryptoAppLarge;