import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Package, ShoppingCart, TrendingUp, Clock, CheckCircle, XCircle, ChevronLeft } from 'lucide-react'
import { supabase, formatPrice } from '../../lib/supabase'
import AdminLayout from './AdminLayout'

const STATUS_MAP = {
  pending: { label: 'قيد الانتظار', color: 'status-pending' },
  confirmed: { label: 'مؤكد', color: 'status-confirmed' },
  shipped: { label: 'جاري الشحن', color: 'status-confirmed' },
  delivered: { label: 'تم التوصيل', color: 'status-delivered' },
  cancelled: { label: 'ملغي', color: 'status-cancelled' },
}

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    products: 0, orders: 0, revenue: 0, pending: 0, delivered: 0, cancelled: 0
  })
  const [recentOrders, setRecentOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    const [
      { count: products },
      { count: orders },
      { data: ordersData },
      { count: pending },
      { count: delivered },
      { count: cancelled },
      { data: recent },
    ] = await Promise.all([
      supabase.from('products').select('*', { count: 'exact', head: true }).eq('is_active', true),
      supabase.from('orders').select('*', { count: 'exact', head: true }),
      supabase.from('orders').select('total_amount').eq('status', 'delivered'),
      supabase.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
      supabase.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'delivered'),
      supabase.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'cancelled'),
      supabase.from('orders').select('*').order('created_at', { ascending: false }).limit(5),
    ])

    const revenue = (ordersData || []).reduce((sum, o) => sum + Number(o.total_amount), 0)
    setStats({ products, orders, revenue, pending, delivered, cancelled })
    setRecentOrders(recent || [])
    setLoading(false)
  }

  const statsCards = [
    { icon: Package, label: 'المنتجات النشطة', value: stats.products, color: 'from-rose-400 to-rose-600', suffix: 'منتج' },
    { icon: ShoppingCart, label: 'إجمالي الطلبات', value: stats.orders, color: 'from-purple-400 to-purple-600', suffix: 'طلب' },
    { icon: TrendingUp, label: 'إجمالي المبيعات', value: formatPrice(stats.revenue), color: 'from-green-400 to-green-600', suffix: '' },
    { icon: Clock, label: 'طلبات قيد الانتظار', value: stats.pending, color: 'from-yellow-400 to-yellow-600', suffix: 'طلب', link: '/admin/orders?status=pending' },
  ]

  return (
    <AdminLayout>
      {/* Welcome */}
      <div className="bg-gradient-to-r from-rose-500 to-rose-600 rounded-2xl p-6 text-white mb-6">
        <h2 className="text-2xl font-black mb-1">أهلاً يا هاجر! 👋</h2>
        <p className="text-rose-200">إليك ملخص متجرك اليوم</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {statsCards.map(card => {
          const Icon = card.icon
          return (
            <div key={card.label} className={`stats-card ${card.link ? 'cursor-pointer hover:shadow-lg transition-shadow' : ''}`}
                 onClick={() => card.link && (window.location.href = card.link)}>
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-3 shadow-md`}>
                <Icon size={22} className="text-white" />
              </div>
              <div className="text-2xl font-black text-rose-900 mb-1">{loading ? '-' : card.value}</div>
              <div className="text-xs text-rose-400 font-medium">{card.label}</div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-rose-50">
            <h3 className="font-black text-rose-800">آخر الطلبات</h3>
            <Link to="/admin/orders" className="text-rose-500 text-sm hover:text-rose-700 flex items-center gap-1">
              عرض الكل <ChevronLeft size={14} />
            </Link>
          </div>
          {loading ? (
            <div className="flex justify-center py-8"><div className="spinner" /></div>
          ) : recentOrders.length === 0 ? (
            <div className="text-center py-8 text-rose-300">
              <ShoppingCart size={32} className="mx-auto mb-2" />
              <p>لا توجد طلبات بعد</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>رقم الطلب</th>
                    <th>الاسم</th>
                    <th>الإجمالي</th>
                    <th>الحالة</th>
                    <th>التاريخ</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map(order => (
                    <tr key={order.id}>
                      <td className="font-bold text-rose-600 text-xs">{order.order_number}</td>
                      <td>{order.customer_name}</td>
                      <td className="font-bold">{formatPrice(order.total_amount)}</td>
                      <td>
                        <span className={STATUS_MAP[order.status]?.color || 'badge'}>
                          {STATUS_MAP[order.status]?.label || order.status}
                        </span>
                      </td>
                      <td className="text-gray-400">
                        {new Date(order.created_at).toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-md p-4">
          <h3 className="font-black text-rose-800 mb-4">إجراءات سريعة</h3>
          <div className="space-y-2">
            <Link to="/admin/products" className="flex items-center gap-3 p-3 rounded-xl hover:bg-rose-50 transition-colors">
              <div className="w-9 h-9 rounded-lg bg-rose-100 flex items-center justify-center">
                <Package size={16} className="text-rose-500" />
              </div>
              <div>
                <div className="font-bold text-rose-800 text-sm">إضافة منتج جديد</div>
                <div className="text-xs text-rose-400">أضيفي منتجات للمتجر</div>
              </div>
            </Link>
            <Link to="/admin/orders?status=pending" className="flex items-center gap-3 p-3 rounded-xl hover:bg-yellow-50 transition-colors">
              <div className="w-9 h-9 rounded-lg bg-yellow-100 flex items-center justify-center">
                <Clock size={16} className="text-yellow-600" />
              </div>
              <div>
                <div className="font-bold text-rose-800 text-sm">الطلبات المعلقة</div>
                <div className="text-xs text-rose-400">{stats.pending} طلب ينتظر</div>
              </div>
            </Link>
            <Link to="/admin/categories" className="flex items-center gap-3 p-3 rounded-xl hover:bg-purple-50 transition-colors">
              <div className="w-9 h-9 rounded-lg bg-purple-100 flex items-center justify-center">
                <CheckCircle size={16} className="text-purple-500" />
              </div>
              <div>
                <div className="font-bold text-rose-800 text-sm">إدارة الفئات</div>
                <div className="text-xs text-rose-400">أضيفي أو عدلي الفئات</div>
              </div>
            </Link>
          </div>

          {/* Orders Status */}
          <div className="mt-6 pt-4 border-t border-rose-50">
            <h4 className="font-bold text-rose-700 text-sm mb-3">إحصاء الطلبات</h4>
            <div className="space-y-2">
              {[
                { label: 'تم التوصيل', val: stats.delivered, color: 'bg-green-500' },
                { label: 'منتظر', val: stats.pending, color: 'bg-yellow-500' },
                { label: 'ملغي', val: stats.cancelled, color: 'bg-red-500' },
              ].map(s => (
                <div key={s.label} className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${s.color}`} />
                  <span className="text-xs text-rose-600 flex-1">{s.label}</span>
                  <span className="text-xs font-black text-rose-800">{s.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
