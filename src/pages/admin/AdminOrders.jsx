import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, MessageCircle, ChevronDown, X, Package, Eye } from 'lucide-react'
import { supabase, formatPrice } from '../../lib/supabase'
import AdminLayout from './AdminLayout'
import toast from 'react-hot-toast'

const STATUS_MAP = {
  pending: { label: 'قيد الانتظار', color: 'status-pending', badge: '⏳' },
  confirmed: { label: 'مؤكد', color: 'status-confirmed', badge: '✓' },
  shipped: { label: 'جاري الشحن', color: 'status-confirmed', badge: '🚚' },
  delivered: { label: 'تم التوصيل', color: 'status-delivered', badge: '✅' },
  cancelled: { label: 'ملغي', color: 'status-cancelled', badge: '✗' },
}

const STATUSES = Object.entries(STATUS_MAP).map(([value, info]) => ({ value, ...info }))

export default function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [searchParams] = useSearchParams()

  useEffect(() => {
    setStatusFilter(searchParams.get('status') || '')
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    setLoading(true)
    const { data } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })
    setOrders(data || [])
    setLoading(false)
  }

  const updateStatus = async (orderId, newStatus) => {
    await supabase.from('orders').update({ status: newStatus, updated_at: new Date().toISOString() }).eq('id', orderId)
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o))
    if (selectedOrder?.id === orderId) setSelectedOrder(prev => ({ ...prev, status: newStatus }))
    toast.success('تم تحديث حالة الطلب ✅')
  }

  const sendWhatsAppUpdate = (order) => {
    const status = STATUS_MAP[order.status]?.label || order.status
    const msg = `مرحباً ${order.customer_name} 😊\n\nطلبك رقم: *${order.order_number}*\nالحالة: *${status}*\n\nشكراً لتسوقك من دكان الست هاجر 🌸`
    window.open(`https://wa.me/${order.customer_phone.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`, '_blank')
  }

  const filtered = orders.filter(o => {
    const matchSearch = !search || o.customer_name?.toLowerCase().includes(search.toLowerCase()) || o.order_number?.toLowerCase().includes(search.toLowerCase()) || o.customer_phone?.includes(search)
    const matchStatus = !statusFilter || o.status === statusFilter
    return matchSearch && matchStatus
  })

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-black text-rose-800">الطلبات</h2>
          <p className="text-rose-400 text-sm">{filtered.length} طلب</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-rose-300" size={18} />
          <input type="text" placeholder="ابحثي بالاسم أو رقم الطلب..." value={search}
            onChange={e => setSearch(e.target.value)} className="input-field pr-10" />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="input-field min-w-[150px]">
          <option value="">كل الحالات</option>
          {STATUSES.map(s => <option key={s.value} value={s.value}>{s.badge} {s.label}</option>)}
        </select>
      </div>

      {/* Status tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
        <button onClick={() => setStatusFilter('')}
          className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${!statusFilter ? 'bg-rose-500 text-white' : 'bg-white text-rose-600 border border-rose-200'}`}>
          الكل ({orders.length})
        </button>
        {STATUSES.map(s => {
          const count = orders.filter(o => o.status === s.value).length
          return (
            <button key={s.value} onClick={() => setStatusFilter(s.value)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${statusFilter === s.value ? 'bg-rose-500 text-white' : 'bg-white text-rose-600 border border-rose-200'}`}>
              {s.badge} {s.label} ({count})
            </button>
          )
        })}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        {loading ? (
          <div className="flex justify-center py-12"><div className="spinner" /></div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 text-rose-400">
            <Package size={40} className="mx-auto mb-3 opacity-30" />
            <p>لا توجد طلبات</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>رقم الطلب</th>
                  <th>العميلة</th>
                  <th>التليفون</th>
                  <th>المجموع</th>
                  <th>الحالة</th>
                  <th>التاريخ</th>
                  <th>إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(order => (
                  <tr key={order.id}>
                    <td className="font-bold text-rose-600 text-xs">{order.order_number}</td>
                    <td className="font-medium">{order.customer_name}</td>
                    <td className="text-xs text-gray-500">{order.customer_phone}</td>
                    <td className="font-black text-rose-700">{formatPrice(order.total_amount)}</td>
                    <td>
                      <select
                        value={order.status}
                        onChange={e => updateStatus(order.id, e.target.value)}
                        className="text-xs border border-rose-200 rounded-lg px-2 py-1 bg-white cursor-pointer"
                      >
                        {STATUSES.map(s => <option key={s.value} value={s.value}>{s.badge} {s.label}</option>)}
                      </select>
                    </td>
                    <td className="text-xs text-gray-400">
                      {new Date(order.created_at).toLocaleDateString('ar-EG', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </td>
                    <td>
                      <div className="flex gap-1">
                        <button onClick={() => setSelectedOrder(order)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg bg-blue-50 text-blue-500 hover:bg-blue-100 transition-colors">
                          <Eye size={14} />
                        </button>
                        <button onClick={() => sendWhatsAppUpdate(order)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg bg-green-50 text-green-500 hover:bg-green-100 transition-colors">
                          <MessageCircle size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" dir="rtl">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-rose-100">
              <div>
                <h3 className="font-black text-rose-800">تفاصيل الطلب</h3>
                <p className="text-xs text-rose-400">{selectedOrder.order_number}</p>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-rose-50 text-rose-400">
                <X size={18} />
              </button>
            </div>

            <div className="p-4 space-y-4">
              {/* Customer Info */}
              <div className="bg-rose-50 rounded-xl p-4">
                <h4 className="font-bold text-rose-700 mb-2 text-sm">بيانات العميلة</h4>
                <p className="text-sm"><span className="font-bold">الاسم:</span> {selectedOrder.customer_name}</p>
                <p className="text-sm"><span className="font-bold">التليفون:</span> {selectedOrder.customer_phone}</p>
                {selectedOrder.customer_address && (
                  <p className="text-sm"><span className="font-bold">العنوان:</span> {selectedOrder.customer_address}</p>
                )}
              </div>

              {/* Items */}
              <div>
                <h4 className="font-bold text-rose-700 mb-2 text-sm">المنتجات المطلوبة</h4>
                <div className="space-y-2">
                  {(selectedOrder.items || []).map((item, i) => (
                    <div key={i} className="flex justify-between items-center bg-gray-50 rounded-xl p-3">
                      <div>
                        <p className="font-bold text-rose-800 text-sm">{item.name}</p>
                        <p className="text-xs text-rose-400">
                          {item.size && `مقاس: ${item.size}`} {item.color && `• لون: ${item.color}`} • كمية: {item.quantity}
                        </p>
                      </div>
                      <p className="font-black text-rose-600 text-sm">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between items-center mt-3 pt-3 border-t border-rose-100">
                  <span className="font-black text-rose-800">الإجمالي</span>
                  <span className="font-black text-rose-600 text-lg">{formatPrice(selectedOrder.total_amount)}</span>
                </div>
              </div>

              {selectedOrder.notes && (
                <div className="bg-yellow-50 rounded-xl p-3">
                  <p className="text-sm text-yellow-700"><strong>ملاحظات:</strong> {selectedOrder.notes}</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3">
                <button onClick={() => sendWhatsAppUpdate(selectedOrder)}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2">
                  <MessageCircle size={16} /> تواصل بواتساب
                </button>
                <div className="flex-1">
                  <select
                    value={selectedOrder.status}
                    onChange={e => updateStatus(selectedOrder.id, e.target.value)}
                    className="w-full input-field text-sm cursor-pointer"
                  >
                    {STATUSES.map(s => <option key={s.value} value={s.value}>{s.badge} {s.label}</option>)}
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
