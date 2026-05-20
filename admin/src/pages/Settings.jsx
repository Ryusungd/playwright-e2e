import { useState } from 'react'
import { Camera, Save, Shield, Bell, Globe, CreditCard, Key, ChevronRight } from 'lucide-react'

function Toggle({ enabled, onChange }) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors flex-shrink-0
        ${enabled ? 'bg-indigo-600' : 'bg-gray-300'}`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform
          ${enabled ? 'translate-x-4' : 'translate-x-0.5'}`}
      />
    </button>
  )
}

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile')
  const [saved, setSaved] = useState(false)

  const [profile, setProfile] = useState({
    name: '관리자',
    email: 'admin@example.com',
    phone: '010-1234-5678',
    bio: '안녕하세요, 시스템 관리자입니다.',
    timezone: 'Asia/Seoul',
    language: 'ko',
  })

  const [notifs, setNotifs] = useState({
    newUser: true,
    newOrder: true,
    systemAlert: true,
    newsletter: false,
    weeklySummary: true,
    securityAlert: true,
  })

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const tabs = [
    { id: 'profile', label: '프로필', icon: Globe },
    { id: 'notifications', label: '알림', icon: Bell },
    { id: 'security', label: '보안', icon: Shield },
    { id: 'billing', label: '청구', icon: CreditCard },
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Tabs */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-1 flex gap-1">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all flex-1 justify-center
              ${activeTab === id
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-gray-600 hover:bg-gray-50'
              }`}
          >
            <Icon size={15} />
            {label}
          </button>
        ))}
      </div>

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="space-y-5">
          {/* Avatar card */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-semibold text-gray-900 mb-5">프로필 사진</h2>
            <div className="flex items-center gap-6">
              <div className="relative flex-shrink-0">
                <img
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin"
                  alt="profile"
                  className="w-20 h-20 rounded-full bg-gray-100 ring-4 ring-indigo-50"
                />
                <button className="absolute bottom-0 right-0 w-7 h-7 bg-indigo-600 rounded-full flex items-center justify-center shadow-md hover:bg-indigo-700 transition-colors">
                  <Camera size={13} className="text-white" />
                </button>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">프로필 이미지 업로드</p>
                <p className="text-xs text-gray-500 mt-1">PNG, JPG 최대 5MB</p>
                <div className="flex gap-2 mt-3">
                  <button className="px-3 py-1.5 text-xs font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">
                    사진 변경
                  </button>
                  <button className="px-3 py-1.5 text-xs font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200">
                    삭제
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Profile form */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-semibold text-gray-900 mb-5">기본 정보</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: '이름', key: 'name', type: 'text' },
                { label: '이메일', key: 'email', type: 'email' },
                { label: '전화번호', key: 'phone', type: 'tel' },
              ].map(({ label, key, type }) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
                  <input
                    type={type}
                    value={profile[key]}
                    onChange={e => setProfile({ ...profile, [key]: e.target.value })}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">언어</label>
                <select
                  value={profile.language}
                  onChange={e => setProfile({ ...profile, language: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="ko">한국어</option>
                  <option value="en">English</option>
                  <option value="ja">日本語</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">소개</label>
                <textarea
                  rows={3}
                  value={profile.bio}
                  onChange={e => setProfile({ ...profile, bio: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                />
              </div>
            </div>
            <div className="flex items-center gap-3 justify-end mt-5 pt-5 border-t border-gray-100">
              {saved && (
                <span className="text-sm text-emerald-600 font-medium">저장되었습니다 ✓</span>
              )}
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
              >
                <Save size={15} />
                저장
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === 'notifications' && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900">알림 설정</h2>
            <p className="text-sm text-gray-500 mt-0.5">어떤 알림을 받을지 설정하세요.</p>
          </div>
          <div className="divide-y divide-gray-100">
            {[
              { key: 'newUser', label: '신규 사용자 가입', desc: '새로운 사용자가 가입했을 때 알림' },
              { key: 'newOrder', label: '신규 주문', desc: '새로운 주문이 들어왔을 때 알림' },
              { key: 'systemAlert', label: '시스템 알림', desc: '서버 장애, 오류 발생 시 알림' },
              { key: 'securityAlert', label: '보안 알림', desc: '의심스러운 로그인 시도 감지 시 알림' },
              { key: 'weeklySummary', label: '주간 요약 리포트', desc: '매주 월요일 요약 보고서 이메일 수신' },
              { key: 'newsletter', label: '뉴스레터', desc: '제품 업데이트 및 마케팅 정보 수신' },
            ].map(({ key, label, desc }) => (
              <div key={key} className="px-6 py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-900">{label}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
                </div>
                <Toggle
                  enabled={notifs[key]}
                  onChange={v => setNotifs({ ...notifs, [key]: v })}
                />
              </div>
            ))}
          </div>
          <div className="px-6 py-4 border-t border-gray-100 flex justify-end">
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700"
            >
              <Save size={15} />
              {saved ? '저장됨 ✓' : '저장'}
            </button>
          </div>
        </div>
      )}

      {/* Security Tab */}
      {activeTab === 'security' && (
        <div className="space-y-5">
          {/* Change password */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-5">
              <Key size={18} className="text-indigo-600" />
              <h2 className="font-semibold text-gray-900">비밀번호 변경</h2>
            </div>
            <div className="space-y-4">
              {['현재 비밀번호', '새 비밀번호', '새 비밀번호 확인'].map(label => (
                <div key={label}>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent max-w-sm"
                  />
                </div>
              ))}
            </div>
            <button className="mt-4 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700">
              비밀번호 변경
            </button>
          </div>

          {/* 2FA */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield size={18} className="text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">2단계 인증 (2FA)</h3>
                  <p className="text-sm text-gray-500 mt-0.5">계정 보안을 강화하세요</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-red-600 bg-red-50 px-2 py-1 rounded-full">미설정</span>
                <button className="flex items-center gap-1 px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50">
                  설정하기
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Sessions */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900">활성 세션</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {[
                { device: 'macOS Chrome', location: '서울, 대한민국', time: '현재 세션', current: true },
                { device: 'iPhone Safari', location: '서울, 대한민국', time: '2시간 전', current: false },
                { device: 'Windows Chrome', location: '부산, 대한민국', time: '1일 전', current: false },
              ].map(({ device, location, time, current }) => (
                <div key={device} className="px-6 py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center text-lg flex-shrink-0">
                      {device.includes('iPhone') ? '📱' : '💻'}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-gray-900">{device}</p>
                        {current && (
                          <span className="text-xs text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded-full font-medium">현재</span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500">{location} · {time}</p>
                    </div>
                  </div>
                  {!current && (
                    <button className="text-sm text-red-600 hover:text-red-700 font-medium">종료</button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Billing Tab */}
      {activeTab === 'billing' && (
        <div className="space-y-5">
          {/* Current plan */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl p-6 text-white shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-indigo-200 text-sm font-medium">현재 플랜</p>
                <h2 className="text-2xl font-bold mt-1">Enterprise</h2>
                <p className="text-indigo-200 text-sm mt-1">₩290,000 / 월 · 2026년 6월 7일 갱신</p>
              </div>
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center text-3xl">
                🏢
              </div>
            </div>
            <button className="mt-4 px-4 py-2 bg-white/20 hover:bg-white/30 text-white text-sm font-medium rounded-lg transition-colors">
              플랜 변경
            </button>
          </div>

          {/* Payment method */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-semibold text-gray-900 mb-4">결제 수단</h2>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-7 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">VISA</div>
                <div>
                  <p className="text-sm font-medium text-gray-900">•••• •••• •••• 4242</p>
                  <p className="text-xs text-gray-500">만료 12/27</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="text-sm text-indigo-600 hover:underline font-medium">변경</button>
                <button className="text-sm text-red-600 hover:underline font-medium">삭제</button>
              </div>
            </div>
            <button className="mt-3 flex items-center gap-2 text-sm text-indigo-600 font-medium hover:text-indigo-700">
              <span className="text-lg leading-none">+</span>
              결제 수단 추가
            </button>
          </div>

          {/* Invoice history */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-semibold text-gray-900">청구 내역</h2>
              <button className="text-sm text-indigo-600 font-medium hover:text-indigo-700">모두 보기</button>
            </div>
            <div className="divide-y divide-gray-100">
              {[
                { date: '2026-05-01', amount: '₩290,000', status: '완료', invoice: 'INV-2026-05' },
                { date: '2026-04-01', amount: '₩290,000', status: '완료', invoice: 'INV-2026-04' },
                { date: '2026-03-01', amount: '₩290,000', status: '완료', invoice: 'INV-2026-03' },
              ].map(row => (
                <div key={row.invoice} className="px-6 py-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{row.invoice}</p>
                      <p className="text-xs text-gray-500">{row.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-semibold text-gray-900">{row.amount}</span>
                    <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">{row.status}</span>
                    <button className="text-xs text-indigo-600 hover:underline">PDF</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
