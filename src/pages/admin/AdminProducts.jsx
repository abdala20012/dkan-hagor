import { useEffect, useState } from 'react'
import { Plus, Edit2, Trash2, Search, Eye, EyeOff, Star, X, Upload, ImagePlus } from 'lucide-react'
import { supabase, formatPrice } from '../../lib/supabase'
import AdminLayout from './AdminLayout'
import toast from 'react-hot-toast'

const EMPTY_PRODUCT = {
  name: '', description: '', price: '', sale_price: '',
  category_id: '', sizes: '', colors: '', stock: 0,
  is_featured: false, is_active: true, images: []
}

export default function AdminProducts() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_PRODUCT)
  const [saving, setSaving] = useState(false)
  const [imageUrls, setImageUrls] = useState('')

  useEffect(() => {
    fetchAll()
  }, [])

  const fetchAll = async () => {
    const [{ data: prods }, { data: cats }] = await Promise.all([
      supabase.from('products').select('*, categories(name_ar)').order('created_at', { ascending: false }),
      supabase.from('categories').select('*').eq('is_active', true)
    ])
    setProducts(prods || [])
    setCategories(cats || [])
    setLoading(false)
  }

  const openAdd = () => {
    setEditing(null)
    setForm(EMPTY_PRODUCT)
    setImageUrls('')
    setShowModal(true)
  }

  const openEdit = (product) => {
    setEditing(product.id)
    setForm({
      name: product.name || '',
      description: product.description || '',
      price: product.price || '',
      sale_price: product.sale_price || '',
      category_id: product.category_id || '',
      sizes: (product.sizes || []).join(', '),
      colors: (product.colors || []).join(', '),
      stock: product.stock || 0,
      is_featured: product.is_featured || false,
      is_active: product.is_active !== false,
      images: product.images || [],
    })
    setImageUrls((product.images || []).join('\n'))
    setShowModal(true)
  }

  const handleSave = async () => {
    if (!form.name || !form.price) {
      toast.error('الاسم والسعر مطلوبين')
      return
    }
    setSaving(true)
    try {
      const images = imageUrls.split('\n').map(u => u.trim()).filter(Boolean)
      const payload = {
        name: form.name,
        description: form.description,
        price: parseFloat(form.price),
        sale_price: form.sale_price ? parseFloat(form.sale_price) : null,
        category_id: form.category_id || null,
        sizes: form.sizes.split(',').map(s => s.trim()).filter(Boolean),
        colors: form.colors.split(',').map(c => c.trim()).filter(Boolean),
        stock: parseInt(form.stock) || 0,
        is_featured: form.is_featured,
        is_active: form.is_active,
        images,
        updated_at: new Date().toISOString()
      }

      if (editing) {
        const { error } = await supabase.from('products').update(payload).eq('id', editing)
        if (error) throw error
        toast.success('تم تحديث المنتج ✅')
      } else {
        const { error } = await supabase.from('products').insert(payload)
        if (error) throw error
        toast.success('تم إضافة المنتج ✅')
      }
      setShowModal(false)
      fetchAll()
    } catch (err) {
      toast.error('حصل خطأ: ' + err.message)
    } finally {
      setSaving(false)
    }
  }

  const toggleActive = async (product) => {
    await supabase.from('products').update({ is_active: !product.is_active }).eq('id', product.id)
    setProducts(prev => prev.map(p => p.id === product.id ? { ...p, is_active: !p.is_active } : p))
  }

  const toggleFeatured = async (product) => {
    await supabase.from('products').update({ is_featured: !product.is_featured }).eq('id', product.id)
    setProducts(prev => prev.map(p => p.id === product.id ? { ...p, is_featured: !p.is_featured } : p))
  }

  const deleteProduct = async (id) => {
    if (!confirm('مؤكد إنك عايزة تمسحي المنتج ده؟')) return
    await supabase.from('products').delete().eq('id', id)
    setProducts(prev => prev.filter(p => p.id !== id))
    toast.success('تم الحذف')
  }

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <AdminLayout>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-black text-rose-800">المنتجات</h2>
          <p className="text-rose-400 text-sm">{products.length} منتج إجمالاً</p>
        </div>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2">
          <Plus size={18} /> إضافة منتج
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-rose-300" size={18} />
        <input
          type="text"
          placeholder="ابحثي عن منتج..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="input-field pr-10"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        {loading ? (
          <div className="flex justify-center py-12"><div className="spinner" /></div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 text-rose-400">
            <Package size={40} className="mx-auto mb-3 opacity-30" />
            <p>لا توجد منتجات</p>
            <button onClick={openAdd} className="btn-primary mt-3 text-sm">أضيفي منتج جديد</button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>الصورة</th>
                  <th>المنتج</th>
                  <th>الفئة</th>
                  <th>السعر</th>
                  <th>المخزون</th>
                  <th>الحالة</th>
                  <th>إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(product => (
                  <tr key={product.id}>
                    <td>
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-rose-50 flex items-center justify-center">
                        {product.images?.[0]
                          ? <img src={product.images[0]} alt="" className="w-full h-full object-cover" />
                          : <span className="text-rose-200 text-lg">👗</span>
                        }
                      </div>
                    </td>
                    <td>
                      <div className="font-bold text-rose-800 text-sm">{product.name}</div>
                      {product.is_featured && <span className="text-yellow-500 text-xs">⭐ مميز</span>}
                    </td>
                    <td className="text-xs">{product.categories?.name_ar || '-'}</td>
                    <td>
                      <div className="font-bold text-rose-600 text-sm">{formatPrice(product.sale_price || product.price)}</div>
                      {product.sale_price && <div className="text-xs text-gray-400 line-through">{formatPrice(product.price)}</div>}
                    </td>
                    <td>
                      <span className={`font-bold text-sm ${product.stock < 5 ? 'text-red-500' : 'text-green-600'}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td>
                      <span className={product.is_active ? 'status-delivered' : 'status-cancelled'}>
                        {product.is_active ? 'نشط' : 'مخفي'}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <button onClick={() => openEdit(product)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-blue-50 text-blue-500 hover:bg-blue-100 transition-colors">
                          <Edit2 size={14} />
                        </button>
                        <button onClick={() => toggleFeatured(product)} className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors ${product.is_featured ? 'bg-yellow-100 text-yellow-500' : 'bg-gray-50 text-gray-400 hover:bg-yellow-50'}`}>
                          <Star size={14} fill={product.is_featured ? 'currentColor' : 'none'} />
                        </button>
                        <button onClick={() => toggleActive(product)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-rose-50 text-rose-400 hover:bg-rose-100 transition-colors">
                          {product.is_active ? <Eye size={14} /> : <EyeOff size={14} />}
                        </button>
                        <button onClick={() => deleteProduct(product.id)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-red-50 text-red-400 hover:bg-red-100 transition-colors">
                          <Trash2 size={14} />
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

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center overflow-y-auto p-4" dir="rtl">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl my-4">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-rose-100">
              <h3 className="font-black text-rose-800 text-lg">
                {editing ? 'تعديل المنتج' : 'إضافة منتج جديد'}
              </h3>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-rose-50 text-rose-400">
                <X size={18} />
              </button>
            </div>

            <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Name */}
              <div className="md:col-span-2">
                <label className="text-sm font-bold text-rose-700 block mb-1">اسم المنتج *</label>
                <input type="text" placeholder="مثال: فستان صيفي زهري" value={form.name}
                  onChange={e => setForm({...form, name: e.target.value})} className="input-field" />
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="text-sm font-bold text-rose-700 block mb-1">الوصف</label>
                <textarea placeholder="وصف المنتج..." value={form.description}
                  onChange={e => setForm({...form, description: e.target.value})}
                  className="input-field resize-none" rows={3} />
              </div>

              {/* Price */}
              <div>
                <label className="text-sm font-bold text-rose-700 block mb-1">السعر الأصلي (جنيه) *</label>
                <input type="number" placeholder="200" value={form.price}
                  onChange={e => setForm({...form, price: e.target.value})} className="input-field" />
              </div>

              {/* Sale Price */}
              <div>
                <label className="text-sm font-bold text-rose-700 block mb-1">سعر الخصم (اختياري)</label>
                <input type="number" placeholder="150" value={form.sale_price}
                  onChange={e => setForm({...form, sale_price: e.target.value})} className="input-field" />
              </div>

              {/* Category */}
              <div>
                <label className="text-sm font-bold text-rose-700 block mb-1">الفئة</label>
                <select value={form.category_id} onChange={e => setForm({...form, category_id: e.target.value})} className="input-field">
                  <option value="">اختاري فئة</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name_ar}</option>)}
                </select>
              </div>

              {/* Stock */}
              <div>
                <label className="text-sm font-bold text-rose-700 block mb-1">الكمية المتاحة</label>
                <input type="number" placeholder="10" value={form.stock}
                  onChange={e => setForm({...form, stock: e.target.value})} className="input-field" />
              </div>

              {/* Sizes */}
              <div>
                <label className="text-sm font-bold text-rose-700 block mb-1">المقاسات (مفصولة بفاصلة)</label>
                <input type="text" placeholder="S, M, L, XL, XXL" value={form.sizes}
                  onChange={e => setForm({...form, sizes: e.target.value})} className="input-field" />
              </div>

              {/* Colors */}
              <div>
                <label className="text-sm font-bold text-rose-700 block mb-1">الألوان (مفصولة بفاصلة)</label>
                <input type="text" placeholder="أحمر, أبيض, أسود" value={form.colors}
                  onChange={e => setForm({...form, colors: e.target.value})} className="input-field" />
              </div>

              {/* Images */}
              <div className="md:col-span-2">
                <label className="text-sm font-bold text-rose-700 block mb-1">روابط الصور (سطر لكل رابط)</label>
                <textarea
                  placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg"
                  value={imageUrls}
                  onChange={e => setImageUrls(e.target.value)}
                  className="input-field resize-none text-xs" rows={3}
                />
                <p className="text-xs text-rose-300 mt-1">💡 ارفعي الصور على Supabase Storage أو أي موقع آخر وضعي الرابط هنا</p>
              </div>

              {/* Checkboxes */}
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.is_active} onChange={e => setForm({...form, is_active: e.target.checked})}
                    className="w-4 h-4 accent-rose-500" />
                  <span className="text-sm font-medium text-rose-700">منتج نشط</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.is_featured} onChange={e => setForm({...form, is_featured: e.target.checked})}
                    className="w-4 h-4 accent-yellow-500" />
                  <span className="text-sm font-medium text-rose-700">⭐ منتج مميز</span>
                </label>
              </div>
            </div>

            {/* Footer */}
            <div className="flex gap-3 p-4 border-t border-rose-100">
              <button onClick={handleSave} disabled={saving} className="btn-primary flex-1 flex items-center justify-center gap-2">
                {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : null}
                {editing ? 'حفظ التعديلات' : 'إضافة المنتج'}
              </button>
              <button onClick={() => setShowModal(false)} className="btn-outline px-6">إلغاء</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
