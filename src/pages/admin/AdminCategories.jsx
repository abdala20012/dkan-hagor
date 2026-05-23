import { useEffect, useState } from 'react'
import { Plus, Edit2, Trash2, GripVertical, X } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import AdminLayout from './AdminLayout'
import toast from 'react-hot-toast'

const EMPTY_CAT = { name: '', name_ar: '', slug: '', is_active: true, sort_order: 0 }

export default function AdminCategories() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_CAT)
  const [saving, setSaving] = useState(false)

  useEffect(() => { fetchCategories() }, [])

  const fetchCategories = async () => {
    const { data } = await supabase.from('categories').select('*').order('sort_order')
    setCategories(data || [])
    setLoading(false)
  }

  const openAdd = () => {
    setEditing(null)
    setForm(EMPTY_CAT)
    setShowModal(true)
  }

  const openEdit = (cat) => {
    setEditing(cat.id)
    setForm({ name: cat.name, name_ar: cat.name_ar, slug: cat.slug, is_active: cat.is_active, sort_order: cat.sort_order })
    setShowModal(true)
  }

  const handleSave = async () => {
    if (!form.name_ar || !form.slug) { toast.error('الاسم والـ Slug مطلوبين'); return }
    setSaving(true)
    try {
      const payload = { ...form }
      if (editing) {
        await supabase.from('categories').update(payload).eq('id', editing)
        toast.success('تم تحديث الفئة ✅')
      } else {
        await supabase.from('categories').insert({ ...payload, name: form.name || form.name_ar })
        toast.success('تم إضافة الفئة ✅')
      }
      setShowModal(false)
      fetchCategories()
    } catch (err) {
      toast.error('حصل خطأ: ' + err.message)
    } finally {
      setSaving(false)
    }
  }

  const deleteCategory = async (id) => {
    if (!confirm('مؤكد إنك عايزة تمسحي الفئة دي؟ المنتجات الموجودة فيها مش هتتمسح.')) return
    await supabase.from('categories').delete().eq('id', id)
    setCategories(prev => prev.filter(c => c.id !== id))
    toast.success('تم الحذف')
  }

  const toggleActive = async (cat) => {
    await supabase.from('categories').update({ is_active: !cat.is_active }).eq('id', cat.id)
    setCategories(prev => prev.map(c => c.id === cat.id ? { ...c, is_active: !c.is_active } : c))
  }

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-black text-rose-800">الفئات</h2>
          <p className="text-rose-400 text-sm">{categories.length} فئة</p>
        </div>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2">
          <Plus size={18} /> إضافة فئة
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        {loading ? (
          <div className="flex justify-center py-12"><div className="spinner" /></div>
        ) : categories.length === 0 ? (
          <div className="text-center py-12 text-rose-400">
            <p>لا توجد فئات</p>
            <button onClick={openAdd} className="btn-primary mt-3 text-sm">إضافة فئة</button>
          </div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>#</th>
                <th>الاسم بالعربي</th>
                <th>Slug</th>
                <th>الترتيب</th>
                <th>الحالة</th>
                <th>إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat, i) => (
                <tr key={cat.id}>
                  <td className="text-gray-400">{i + 1}</td>
                  <td className="font-bold text-rose-800">{cat.name_ar}</td>
                  <td className="text-xs text-gray-500 font-mono">{cat.slug}</td>
                  <td className="text-gray-500">{cat.sort_order}</td>
                  <td>
                    <span className={cat.is_active ? 'status-delivered' : 'status-cancelled'}>
                      {cat.is_active ? 'نشطة' : 'مخفية'}
                    </span>
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(cat)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-blue-50 text-blue-500 hover:bg-blue-100">
                        <Edit2 size={14} />
                      </button>
                      <button onClick={() => toggleActive(cat)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-rose-50 text-rose-400 hover:bg-rose-100">
                        {cat.is_active ? '👁️' : '🙈'}
                      </button>
                      <button onClick={() => deleteCategory(cat.id)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-red-50 text-red-400 hover:bg-red-100">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" dir="rtl">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between p-4 border-b border-rose-100">
              <h3 className="font-black text-rose-800">{editing ? 'تعديل الفئة' : 'إضافة فئة جديدة'}</h3>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-rose-50 text-rose-400">
                <X size={18} />
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="text-sm font-bold text-rose-700 block mb-1">الاسم بالعربي *</label>
                <input type="text" placeholder="مثال: فساتين" value={form.name_ar}
                  onChange={e => {
                    const slug = e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-أ-ي]/g, '')
                    setForm({...form, name_ar: e.target.value, name: e.target.value, slug: form.slug || slug})
                  }}
                  className="input-field" />
              </div>
              <div>
                <label className="text-sm font-bold text-rose-700 block mb-1">Slug (رابط الفئة) *</label>
                <input type="text" placeholder="dresses" value={form.slug}
                  onChange={e => setForm({...form, slug: e.target.value.toLowerCase()})}
                  className="input-field font-mono text-sm" dir="ltr" />
                <p className="text-xs text-rose-300 mt-1">حروف إنجليزية وأرقام وشرطة فقط</p>
              </div>
              <div>
                <label className="text-sm font-bold text-rose-700 block mb-1">الترتيب</label>
                <input type="number" placeholder="0" value={form.sort_order}
                  onChange={e => setForm({...form, sort_order: parseInt(e.target.value) || 0})}
                  className="input-field" />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.is_active} onChange={e => setForm({...form, is_active: e.target.checked})}
                  className="w-4 h-4 accent-rose-500" />
                <span className="text-sm font-medium text-rose-700">فئة نشطة</span>
              </label>
            </div>
            <div className="flex gap-3 p-4 border-t border-rose-100">
              <button onClick={handleSave} disabled={saving} className="btn-primary flex-1">
                {saving ? '...' : editing ? 'حفظ' : 'إضافة'}
              </button>
              <button onClick={() => setShowModal(false)} className="btn-outline px-6">إلغاء</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
