import { useEffect, useState } from 'react'
import { Save, Facebook, Instagram, MessageCircle, Store, Truck } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import AdminLayout from './AdminLayout'
import toast from 'react-hot-toast'

export default function AdminSettings() {
  const [settings, setSettings] = useState({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    const { data } = await supabase.from('store_settings').select('*')
    const map = {}
    ;(data || []).forEach(s => { map[s.key] = s.value })
    setSettings(map)
    setLoading(false)
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const upserts = Object.entries(settings).map(([key, value]) => ({ key, value }))
      await supabase.from('store_settings').upsert(upserts, { onConflict: 'key' })
      toast.success('تم حفظ الإعدادات ✅')
    } catch (err) {
      toast.error('حصل خطأ!')
    } finally {
      setSaving(false)
    }
  }

  const set = (key, value) => setSettings(prev => ({ ...prev, [key]: value }))

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-black text-rose-800">إعدادات المتجر</h2>
          <p className="text-rose-400 text-sm">عدلي بيانات المتجر والتواصل</p>
        </div>
        <button onClick={handleSave} disabled={saving} className="btn-primary flex items-center gap-2">
          <Save size={18} />
          {saving ? 'جاري الحفظ...' : 'حفظ الإعدادات'}
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><div className="spinner" /></div>
      ) : (
        <div className="space-y-6">
          {/* Store Info */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center">
                <Store size={20} className="text-rose-500" />
              </div>
              <h3 className="font-black text-rose-800">بيانات المتجر</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-bold text-rose-700 block mb-1">عنوان الصفحة الرئيسية</label>
                <input type="text" value={settings.hero_title || ''} onChange={e => set('hero_title', e.target.value)} className="input-field" />
              </div>
              <div>
                <label className="text-sm font-bold text-rose-700 block mb-1">وصف الصفحة الرئيسية</label>
                <input type="text" value={settings.hero_subtitle || ''} onChange={e => set('hero_subtitle', e.target.value)} className="input-field" />
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">
                <Instagram size={20} className="text-pink-500" />
              </div>
              <h3 className="font-black text-rose-800">التواصل الاجتماعي</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-bold text-rose-700 block mb-1 flex items-center gap-2">
                  <MessageCircle size={14} className="text-green-500" /> رقم الواتساب
                </label>
                <input type="text" value={settings.whatsapp || ''} onChange={e => set('whatsapp', e.target.value)}
                  placeholder="+201000000000" className="input-field font-mono" dir="ltr" />
              </div>
              <div>
                <label className="text-sm font-bold text-rose-700 block mb-1 flex items-center gap-2">
                  <Facebook size={14} className="text-blue-500" /> رابط الفيسبوك
                </label>
                <input type="url" value={settings.facebook || ''} onChange={e => set('facebook', e.target.value)}
                  placeholder="https://facebook.com/..." className="input-field font-mono text-sm" dir="ltr" />
              </div>
              <div>
                <label className="text-sm font-bold text-rose-700 block mb-1 flex items-center gap-2">
                  <Instagram size={14} className="text-pink-500" /> حساب الانستجرام
                </label>
                <input type="text" value={settings.instagram || ''} onChange={e => set('instagram', e.target.value)}
                  placeholder="https://instagram.com/..." className="input-field font-mono text-sm" dir="ltr" />
              </div>
            </div>
          </div>

          {/* Delivery */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                <Truck size={20} className="text-blue-500" />
              </div>
              <h3 className="font-black text-rose-800">إعدادات الشحن</h3>
            </div>
            <div>
              <label className="text-sm font-bold text-rose-700 block mb-1">ملاحظة التوصيل</label>
              <input type="text" value={settings.delivery_note || ''} onChange={e => set('delivery_note', e.target.value)}
                placeholder="التوصيل داخل المحافظة 30 جنيه" className="input-field" />
            </div>
          </div>

          {/* Save button bottom */}
          <div className="flex justify-end">
            <button onClick={handleSave} disabled={saving} className="btn-primary flex items-center gap-2 px-8">
              <Save size={18} />
              {saving ? 'جاري الحفظ...' : 'حفظ كل الإعدادات'}
            </button>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
