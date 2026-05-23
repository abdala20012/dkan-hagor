import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Package, ShoppingCart, Tag, Settings,
  LogOut, Menu, X, ExternalLink, ChevronDown
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

const navItems = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'لوحة التحكم' },
  { to: '/admin/products', icon: Package, label: 'المنتجات' },
  { to: '/admin/orders', icon: ShoppingCart, label: 'الطلبات' },
  { to: '/admin/categories', icon: Tag, label: 'الفئات' },
  { to: '/admin/settings', icon: Settings, label: 'الإعدادات' },
]

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { user, signOut } = useAuth()

  const handleSignOut = async () => {
    await signOut()
    navigate('/admin/login')
    toast.success('تم تسجيل الخروج')
  }

  const currentPage = navItems.find(n => n.to === location.pathname)?.label || 'الإدارة'

  return (
    <div className="flex h-screen bg-rose-50 overflow-hidden" dir="rtl">
      {/* Sidebar Overlay (mobile) */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 right-0 z-40 w-64 bg-white border-l border-rose-100 flex flex-col transition-transform duration-300 ${
        sidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
      }`}>
        {/* Logo */}
        <div className="p-4 border-b border-rose-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-400 to-rose-600 flex items-center justify-center">
              <span className="text-white text-lg font-black">ه</span>
            </div>
            <div>
              <div className="font-black text-rose-800 text-sm leading-tight">دكان الست هاجر</div>
              <div className="text-xs text-rose-400">لوحة التحكم</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 overflow-y-auto">
          <div className="space-y-1">
            {navItems.map(item => {
              const Icon = item.icon
              const isActive = location.pathname === item.to
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  className={`admin-nav-item ${isActive ? 'active' : ''}`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-rose-100">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="admin-nav-item"
            >
              <ExternalLink size={18} />
              <span>عرض المتجر</span>
            </a>
          </div>
        </nav>

        {/* User */}
        <div className="p-3 border-t border-rose-100">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-9 h-9 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 font-black text-sm flex-shrink-0">
              {user?.email?.[0]?.toUpperCase() || 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-rose-800 truncate">{user?.email || 'admin'}</div>
              <div className="text-xs text-rose-400">أدمن</div>
            </div>
            <button onClick={handleSignOut} className="text-rose-400 hover:text-red-500 transition-colors" title="خروج">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-rose-100 px-4 py-3 flex items-center justify-between gap-3 flex-shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg bg-rose-50 text-rose-600"
            >
              <Menu size={18} />
            </button>
            <div>
              <h1 className="font-black text-rose-800 text-lg">{currentPage}</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden md:block text-xs text-rose-400 bg-rose-50 px-3 py-1 rounded-full">
              {new Date().toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' })}
            </span>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          {children}
        </div>
      </main>
    </div>
  )
}
