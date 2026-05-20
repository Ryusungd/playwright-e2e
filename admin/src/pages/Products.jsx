import { useState } from 'react'
import { Search, Plus, Grid, List, MoreVertical, TrendingUp, TrendingDown, X, Package } from 'lucide-react'

const PRODUCTS = [
  { id: 1, name: '스탠다드 플랜', category: '구독', price: 39000, stock: 999, status: '판매중', sales: 1240, trend: 'up', color: 'bg-blue-100', icon: '📦' },
  { id: 2, name: '프리미엄 플랜', category: '구독', price: 89000, stock: 999, status: '판매중', sales: 876, trend: 'up', color: 'bg-purple-100', icon: '⭐' },
  { id: 3, name: '엔터프라이즈', category: '구독', price: 290000, stock: 999, status: '판매중', sales: 124, trend: 'up', color: 'bg-indigo-100', icon: '🏢' },
  { id: 4, name: '무선 키보드', category: '하드웨어', price: 128000, stock: 45, status: '판매중', sales: 320, trend: 'down', color: 'bg-orange-100', icon: '⌨️' },
  { id: 5, name: 'USB-C 허브', category: '하드웨어', price: 52000, stock: 12, status: '품절', sales: 540, trend: 'up', color: 'bg-red-100', icon: '🔌' },
  { id: 6, name: '모니터 암', category: '하드웨어', price: 89000, stock: 28, status: '판매중', sales: 210, trend: 'down', color: 'bg-green-100', icon: '🖥️' },
  { id: 7, name: '클라우드 스토리지 100GB', category: '서비스', price: 9900, stock: 999, status: '판매중', sales: 2100, trend: 'up', color: 'bg-cyan-100', icon: '☁️' },
  { id: 8, name: '보안 패키지', category: '서비스', price: 19900, stock: 999, status: '준비중', sales: 0, trend: 'up', color: 'bg-yellow-100', icon: '🔐' },
]

const statusStyle = {
  판매중: 'bg-emerald-100 text-emerald-700',
  품절: 'bg-red-100 text-red-700',
  준비중: 'bg-amber-100 text-amber-700',
}

const categoryStyle = {
  구독: 'bg-purple-100 text-purple-700',
  하드웨어: 'bg-orange-100 text-orange-700',
  서비스: 'bg-blue-100 text-blue-700',
}

function AddProductModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900 text-lg">상품 추가</h3>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100"><X size={18} className="text-gray-500" /></button>
        </div>
        <div className="px-6 py-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: '상품명', placeholder: '상품 이름', span: 2, type: 'text' },
              { label: '가격', placeholder: '0', span: 1, type: 'number' },
              { label: '재고', placeholder: '0', span: 1, type: 'number' },
            ].map(({ label, placeholder, span, type }) => (
              <div key={label} className={span === 2 ? 'col-span-2' : ''}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
                <input
                  type={type}
                  placeholder={placeholder}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            ))}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">카테고리</label>
            <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
              <option>구독</option>
              <option>하드웨어</option>
              <option>서비스</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">설명</label>
            <textarea
              rows={3}
              placeholder="상품 설명을 입력하세요..."
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
            />
          </div>
        </div>
        <div className="px-6 py-4 border-t border-gray-100 flex gap-3 justify-end">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200">취소</button>
          <button className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">추가하기</button>
        </div>
      </div>
    </div>
  )
}

export default function Products() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('전체')
  const [viewMode, setViewMode] = useState('grid')
  const [showModal, setShowModal] = useState(false)
  const [openMenu, setOpenMenu] = useState(null)

  const filtered = PRODUCTS.filter(p => {
    const matchSearch = p.name.includes(search) || p.category.includes(search)
    const matchCat = category === '전체' || p.category === category
    return matchSearch && matchCat
  })

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-3 flex-1">
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 flex-1 max-w-sm shadow-sm">
            <Search size={16} className="text-gray-400 flex-shrink-0" />
            <input
              type="text"
              placeholder="상품명 검색..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="text-sm outline-none w-full text-gray-700 placeholder-gray-400"
            />
          </div>
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 outline-none bg-white shadow-sm"
          >
            {['전체', '구독', '하드웨어', '서비스'].map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2">
          {/* View toggle */}
          <div className="flex border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <Grid size={16} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <List size={16} />
            </button>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 shadow-sm"
          >
            <Plus size={16} />
            상품 추가
          </button>
        </div>
      </div>

      {/* Grid view */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {filtered.map(product => (
            <div key={product.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow group">
              {/* Image area */}
              <div className={`h-32 ${product.color} flex items-center justify-center relative`}>
                <span className="text-5xl">{product.icon}</span>
                <div className="absolute top-3 right-3">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${statusStyle[product.status]}`}>
                    {product.status}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-gray-900 text-sm truncate">{product.name}</h3>
                    <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium mt-1 ${categoryStyle[product.category]}`}>
                      {product.category}
                    </span>
                  </div>
                  <div className="relative flex-shrink-0">
                    <button
                      onClick={() => setOpenMenu(openMenu === product.id ? null : product.id)}
                      className="p-1 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                    >
                      <MoreVertical size={14} />
                    </button>
                    {openMenu === product.id && (
                      <div className="absolute right-0 top-7 w-32 bg-white rounded-xl shadow-lg border border-gray-200 z-20 overflow-hidden">
                        {['편집', '복제', '삭제'].map(item => (
                          <button key={item} className={`w-full text-left px-3 py-2 text-sm ${item === '삭제' ? 'text-red-600 hover:bg-red-50' : 'text-gray-700 hover:bg-gray-50'}`}>
                            {item}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <p className="text-base font-bold text-gray-900">₩{product.price.toLocaleString()}</p>
                  <div className="flex items-center gap-1">
                    {product.trend === 'up'
                      ? <TrendingUp size={14} className="text-emerald-500" />
                      : <TrendingDown size={14} className="text-red-400" />
                    }
                    <span className="text-xs text-gray-500">{product.sales}판매</span>
                  </div>
                </div>
                <div className="mt-2 text-xs text-gray-400">
                  재고: <span className={`font-medium ${product.stock < 20 ? 'text-red-600' : 'text-gray-700'}`}>{product.stock === 999 ? '무제한' : `${product.stock}개`}</span>
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full py-16 text-center text-gray-400">
              <Package size={36} className="mx-auto mb-3 opacity-40" />
              <p className="text-sm">검색 결과가 없습니다.</p>
            </div>
          )}
        </div>
      )}

      {/* List view */}
      {viewMode === 'list' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {['상품', '카테고리', '가격', '재고', '판매량', '상태', '작업'].map(h => (
                    <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map(product => (
                  <tr key={product.id} className="hover:bg-gray-50 transition-colors group">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg ${product.color} flex items-center justify-center text-xl flex-shrink-0`}>
                          {product.icon}
                        </div>
                        <span className="font-medium text-gray-900 whitespace-nowrap">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${categoryStyle[product.category]}`}>
                        {product.category}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-gray-900 whitespace-nowrap">₩{product.price.toLocaleString()}</td>
                    <td className={`px-5 py-3.5 font-medium whitespace-nowrap ${product.stock < 20 && product.stock !== 999 ? 'text-red-600' : 'text-gray-700'}`}>
                      {product.stock === 999 ? '무제한' : `${product.stock}개`}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1">
                        {product.trend === 'up'
                          ? <TrendingUp size={14} className="text-emerald-500" />
                          : <TrendingDown size={14} className="text-red-400" />
                        }
                        <span className="text-gray-700 font-medium">{product.sales}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyle[product.status]}`}>
                        {product.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {['편집', '삭제'].map(action => (
                          <button
                            key={action}
                            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors
                              ${action === '삭제' ? 'text-red-600 hover:bg-red-50' : 'text-gray-600 hover:bg-gray-100'}`}
                          >
                            {action}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {openMenu !== null && <div className="fixed inset-0 z-10" onClick={() => setOpenMenu(null)} />}
      {showModal && <AddProductModal onClose={() => setShowModal(false)} />}
    </div>
  )
}
