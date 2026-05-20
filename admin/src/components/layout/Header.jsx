import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Search, Bell, Sun, Moon, ChevronDown } from 'lucide-react'

const pageNames = {
  '/dashboard': '대시보드',
  '/users': '사용자 관리',
  '/products': '상품 관리',
  '/settings': '설정',
}

export default function Header() {
  const location = useLocation()
  const [darkMode, setDarkMode] = useState(false)
  const [showNotif, setShowNotif] = useState(false)
  const [showProfile, setShowProfile] = useState(false)

  const notifications = [
    { id: 1, msg: '새 사용자 가입: 김민준', time: '방금 전', unread: true },
    { id: 2, msg: '주문 #4521 배송 완료', time: '5분 전', unread: true },
    { id: 3, msg: '서버 CPU 사용량 85%', time: '12분 전', unread: false },
    { id: 4, msg: '월별 매출 목표 달성!', time: '1시간 전', unread: false },
  ]
  const unreadCount = notifications.filter(n => n.unread).length

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center px-6 gap-4 relative">
      {/* Page title */}
      <div className="flex-1">
        <h1 className="text-lg font-semibold text-gray-900">
          {pageNames[location.pathname] ?? '페이지'}
        </h1>
      </div>

      {/* Search */}
      <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2 w-64">
        <Search size={16} className="text-gray-400 flex-shrink-0" />
        <input
          type="text"
          placeholder="검색..."
          className="bg-transparent text-sm outline-none w-full text-gray-700 placeholder-gray-400"
        />
      </div>

      {/* Dark mode toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
      >
        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      {/* Notifications */}
      <div className="relative">
        <button
          onClick={() => { setShowNotif(!showNotif); setShowProfile(false) }}
          className="relative p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
        >
          <Bell size={18} />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>

        {showNotif && (
          <div className="absolute right-0 top-12 w-80 bg-white rounded-xl shadow-lg border border-gray-200 z-50 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
              <span className="font-semibold text-sm text-gray-900">알림</span>
              <button className="text-xs text-indigo-600 hover:underline">모두 읽음</button>
            </div>
            <div className="max-h-64 overflow-y-auto">
              {notifications.map(n => (
                <div
                  key={n.id}
                  className={`px-4 py-3 flex gap-3 hover:bg-gray-50 transition-colors ${n.unread ? 'bg-indigo-50/50' : ''}`}
                >
                  {n.unread && <span className="w-2 h-2 mt-1.5 bg-indigo-500 rounded-full flex-shrink-0" />}
                  {!n.unread && <span className="w-2 h-2 mt-1.5 flex-shrink-0" />}
                  <div className="min-w-0">
                    <p className="text-sm text-gray-800 truncate">{n.msg}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-4 py-2.5 border-t border-gray-100">
              <button className="text-xs text-gray-500 hover:text-gray-700 w-full text-center">
                모든 알림 보기
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Profile */}
      <div className="relative">
        <button
          onClick={() => { setShowProfile(!showProfile); setShowNotif(false) }}
          className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-gray-100 transition-colors"
        >
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin"
            alt="admin"
            className="w-8 h-8 rounded-full bg-gray-200"
          />
          <span className="hidden sm:block text-sm font-medium text-gray-700">관리자</span>
          <ChevronDown size={14} className="text-gray-400" />
        </button>

        {showProfile && (
          <div className="absolute right-0 top-12 w-48 bg-white rounded-xl shadow-lg border border-gray-200 z-50 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100">
              <p className="text-sm font-semibold text-gray-900">관리자</p>
              <p className="text-xs text-gray-500">admin@example.com</p>
            </div>
            <div className="py-1">
              {['내 프로필', '계정 설정', '도움말'].map(item => (
                <button key={item} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                  {item}
                </button>
              ))}
            </div>
            <div className="py-1 border-t border-gray-100">
              <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                로그아웃
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Backdrop for dropdowns */}
      {(showNotif || showProfile) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => { setShowNotif(false); setShowProfile(false) }}
        />
      )}
    </header>
  )
}
