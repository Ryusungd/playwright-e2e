import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts'
import { Users, TrendingUp, ShoppingCart, Activity, ArrowUpRight, ArrowDownRight } from 'lucide-react'

const stats = [
  {
    title: '총 사용자',
    value: '24,521',
    change: '+12.5%',
    trend: 'up',
    icon: Users,
    color: 'bg-blue-500',
    bg: 'bg-blue-50',
    text: 'text-blue-600',
  },
  {
    title: '월 매출',
    value: '₩48,392,000',
    change: '+8.2%',
    trend: 'up',
    icon: TrendingUp,
    color: 'bg-emerald-500',
    bg: 'bg-emerald-50',
    text: 'text-emerald-600',
  },
  {
    title: '신규 주문',
    value: '1,429',
    change: '-3.1%',
    trend: 'down',
    icon: ShoppingCart,
    color: 'bg-orange-500',
    bg: 'bg-orange-50',
    text: 'text-orange-600',
  },
  {
    title: '활성 세션',
    value: '892',
    change: '+5.7%',
    trend: 'up',
    icon: Activity,
    color: 'bg-purple-500',
    bg: 'bg-purple-50',
    text: 'text-purple-600',
  },
]

const revenueData = [
  { date: '5/1', revenue: 4200, users: 32 },
  { date: '5/2', revenue: 5800, users: 47 },
  { date: '5/3', revenue: 3900, users: 28 },
  { date: '5/4', revenue: 7200, users: 63 },
  { date: '5/5', revenue: 6100, users: 55 },
  { date: '5/6', revenue: 8400, users: 74 },
  { date: '5/7', revenue: 7600, users: 68 },
]

const recentOrders = [
  { id: '#4521', customer: '김민준', product: '프리미엄 플랜', amount: '₩89,000', status: '완료', date: '2026-05-07' },
  { id: '#4520', customer: '이서연', product: '스탠다드 플랜', amount: '₩39,000', status: '처리중', date: '2026-05-07' },
  { id: '#4519', customer: '박지호', product: '엔터프라이즈', amount: '₩290,000', status: '완료', date: '2026-05-06' },
  { id: '#4518', customer: '최수아', product: '프리미엄 플랜', amount: '₩89,000', status: '취소', date: '2026-05-06' },
  { id: '#4517', customer: '정태양', product: '스탠다드 플랜', amount: '₩39,000', status: '완료', date: '2026-05-05' },
]

const statusStyle = {
  완료: 'bg-emerald-100 text-emerald-700',
  처리중: 'bg-blue-100 text-blue-700',
  취소: 'bg-red-100 text-red-700',
}

const formatRevenue = (v) => `₩${(v * 1000).toLocaleString()}`

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map(({ title, value, change, trend, icon: Icon, color, bg, text }) => (
          <div key={title} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-start gap-4">
            <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center flex-shrink-0`}>
              <Icon size={22} className={text} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-gray-500 truncate">{title}</p>
              <p className="text-xl font-bold text-gray-900 mt-0.5 truncate">{value}</p>
              <div className="flex items-center gap-1 mt-1">
                {trend === 'up'
                  ? <ArrowUpRight size={14} className="text-emerald-500" />
                  : <ArrowDownRight size={14} className="text-red-500" />
                }
                <span className={`text-xs font-semibold ${trend === 'up' ? 'text-emerald-600' : 'text-red-600'}`}>
                  {change}
                </span>
                <span className="text-xs text-gray-400">지난달 대비</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Revenue area chart */}
        <div className="xl:col-span-2 bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-semibold text-gray-900">매출 추이</h2>
              <p className="text-xs text-gray-400 mt-0.5">최근 7일</p>
            </div>
            <select className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 text-gray-600 outline-none">
              <option>7일</option>
              <option>30일</option>
              <option>90일</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₩${v}K`} />
              <Tooltip
                contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                formatter={(v) => [`₩${(v * 1000).toLocaleString()}`, '매출']}
              />
              <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} fill="url(#revGrad)" dot={false} activeDot={{ r: 5, fill: '#6366f1' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* User bar chart */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="mb-5">
            <h2 className="font-semibold text-gray-900">신규 가입자</h2>
            <p className="text-xs text-gray-400 mt-0.5">최근 7일</p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
                formatter={(v) => [v, '신규 가입']}
              />
              <Bar dataKey="users" fill="#818cf8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent orders table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 flex items-center justify-between border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">최근 주문</h2>
          <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
            모두 보기
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                {['주문번호', '고객', '상품', '금액', '상태', '날짜'].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentOrders.map(order => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3.5 font-mono text-gray-600 whitespace-nowrap">{order.id}</td>
                  <td className="px-5 py-3.5 font-medium text-gray-900 whitespace-nowrap">{order.customer}</td>
                  <td className="px-5 py-3.5 text-gray-600 whitespace-nowrap">{order.product}</td>
                  <td className="px-5 py-3.5 font-semibold text-gray-900 whitespace-nowrap">{order.amount}</td>
                  <td className="px-5 py-3.5 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyle[order.status]}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-gray-500 whitespace-nowrap">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
