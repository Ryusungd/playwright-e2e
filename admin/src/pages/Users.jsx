import { useState } from 'react'
import { Search, Plus, Filter, ChevronLeft, ChevronRight, MoreVertical, Mail, Edit2, Trash2, X } from 'lucide-react'

const USERS = [
  { id: 1, name: '김민준', email: 'minjun@example.com', role: '관리자', status: '활성', joined: '2025-01-15', orders: 24, avatar: 'minjun' },
  { id: 2, name: '이서연', email: 'seoyeon@example.com', role: '사용자', status: '활성', joined: '2025-02-03', orders: 8, avatar: 'seoyeon' },
  { id: 3, name: '박지호', email: 'jiho@example.com', role: '에디터', status: '활성', joined: '2025-02-18', orders: 15, avatar: 'jiho' },
  { id: 4, name: '최수아', email: 'sua@example.com', role: '사용자', status: '비활성', joined: '2025-03-05', orders: 2, avatar: 'sua' },
  { id: 5, name: '정태양', email: 'taeyang@example.com', role: '사용자', status: '활성', joined: '2025-03-22', orders: 11, avatar: 'taeyang' },
  { id: 6, name: '한예린', email: 'yerin@example.com', role: '에디터', status: '정지', joined: '2025-04-01', orders: 0, avatar: 'yerin' },
  { id: 7, name: '오승재', email: 'seungjae@example.com', role: '사용자', status: '활성', joined: '2025-04-12', orders: 6, avatar: 'seungjae' },
  { id: 8, name: '윤하린', email: 'harin@example.com', role: '사용자', status: '활성', joined: '2025-04-28', orders: 3, avatar: 'harin' },
  { id: 9, name: '임도윤', email: 'doyun@example.com', role: '관리자', status: '활성', joined: '2025-05-01', orders: 41, avatar: 'doyun' },
  { id: 10, name: '강지우', email: 'jiwoo@example.com', role: '사용자', status: '비활성', joined: '2025-05-05', orders: 1, avatar: 'jiwoo' },
]

const roleStyle = {
  관리자: 'bg-purple-100 text-purple-700',
  에디터: 'bg-blue-100 text-blue-700',
  사용자: 'bg-gray-100 text-gray-700',
}

const statusStyle = {
  활성: 'bg-emerald-100 text-emerald-700',
  비활성: 'bg-gray-100 text-gray-600',
  정지: 'bg-red-100 text-red-700',
}

function AddUserModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900 text-lg">사용자 추가</h3>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100 transition-colors">
            <X size={18} className="text-gray-500" />
          </button>
        </div>
        <div className="px-6 py-5 space-y-4">
          {[
            { label: '이름', placeholder: '홍길동', type: 'text' },
            { label: '이메일', placeholder: 'user@example.com', type: 'email' },
            { label: '비밀번호', placeholder: '••••••••', type: 'password' },
          ].map(({ label, placeholder, type }) => (
            <div key={label}>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
              <input
                type={type}
                placeholder={placeholder}
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>
          ))}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">역할</label>
            <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all">
              <option>사용자</option>
              <option>에디터</option>
              <option>관리자</option>
            </select>
          </div>
        </div>
        <div className="px-6 py-4 border-t border-gray-100 flex gap-3 justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            취소
          </button>
          <button className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors">
            추가하기
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Users() {
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('전체')
  const [statusFilter, setStatusFilter] = useState('전체')
  const [showModal, setShowModal] = useState(false)
  const [openMenu, setOpenMenu] = useState(null)
  const [page, setPage] = useState(1)
  const perPage = 7

  const filtered = USERS.filter(u => {
    const matchSearch = u.name.includes(search) || u.email.includes(search)
    const matchRole = roleFilter === '전체' || u.role === roleFilter
    const matchStatus = statusFilter === '전체' || u.status === statusFilter
    return matchSearch && matchRole && matchStatus
  })

  const totalPages = Math.ceil(filtered.length / perPage)
  const paginated = filtered.slice((page - 1) * perPage, page * perPage)

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-3 flex-1 w-full sm:w-auto">
          {/* Search */}
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 flex-1 max-w-sm shadow-sm">
            <Search size={16} className="text-gray-400 flex-shrink-0" />
            <input
              type="text"
              placeholder="이름 또는 이메일 검색..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1) }}
              className="text-sm outline-none w-full text-gray-700 placeholder-gray-400"
            />
          </div>
          {/* Filters */}
          <div className="flex gap-2">
            <select
              value={roleFilter}
              onChange={e => { setRoleFilter(e.target.value); setPage(1) }}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 outline-none bg-white shadow-sm"
            >
              {['전체', '관리자', '에디터', '사용자'].map(r => <option key={r}>{r}</option>)}
            </select>
            <select
              value={statusFilter}
              onChange={e => { setStatusFilter(e.target.value); setPage(1) }}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 outline-none bg-white shadow-sm"
            >
              {['전체', '활성', '비활성', '정지'].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-sm flex-shrink-0"
        >
          <Plus size={16} />
          사용자 추가
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">사용자</th>
                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">역할</th>
                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">상태</th>
                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">가입일</th>
                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">주문</th>
                <th className="px-5 py-3.5 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">작업</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {paginated.map(user => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <img
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.avatar}`}
                        alt={user.name}
                        className="w-9 h-9 rounded-full bg-gray-100 flex-shrink-0"
                      />
                      <div>
                        <p className="font-medium text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${roleStyle[user.role]}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyle[user.status]}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-gray-500 whitespace-nowrap">{user.joined}</td>
                  <td className="px-5 py-3.5 text-gray-700 font-medium">{user.orders}건</td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="relative inline-block">
                      <button
                        onClick={() => setOpenMenu(openMenu === user.id ? null : user.id)}
                        className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <MoreVertical size={16} />
                      </button>
                      {openMenu === user.id && (
                        <div className="absolute right-0 top-8 w-40 bg-white rounded-xl shadow-lg border border-gray-200 z-20 overflow-hidden">
                          {[
                            { icon: Mail, label: '이메일 전송' },
                            { icon: Edit2, label: '편집' },
                            { icon: Trash2, label: '삭제', danger: true },
                          ].map(({ icon: Icon, label, danger }) => (
                            <button
                              key={label}
                              className={`w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors
                                ${danger ? 'text-red-600 hover:bg-red-50' : 'text-gray-700 hover:bg-gray-50'}`}
                            >
                              <Icon size={14} />
                              {label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-gray-400 text-sm">
                    검색 결과가 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-5 py-3.5 border-t border-gray-100 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            전체 <span className="font-medium text-gray-900">{filtered.length}</span>명 중{' '}
            <span className="font-medium text-gray-900">{(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)}</span>명 표시
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={16} className="text-gray-600" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors
                  ${p === page ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={16} className="text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Context menu backdrop */}
      {openMenu !== null && (
        <div className="fixed inset-0 z-10" onClick={() => setOpenMenu(null)} />
      )}

      {/* Add user modal */}
      {showModal && <AddUserModal onClose={() => setShowModal(false)} />}
    </div>
  )
}
