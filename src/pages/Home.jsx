import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Star, Truck, Shield, RefreshCw, MessageCircle, Instagram, Facebook, ChevronLeft } from 'lucide-react'
import { supabase } from '../lib/supabase'
import ProductCard from '../components/ProductCard'

const WHATSAPP = '+201000178509'
const FACEBOOK = 'https://www.facebook.com/share/1NfJdE8b83/'
const INSTAGRAM = 'https://www.instagram.com/dknlst.hjwr'

const categories = [
  { slug: 'dresses', label: 'فساتين', emoji: '👗', color: 'from-rose-300 to-rose-500' },
  { slug: 'abayas', label: 'عبايات', emoji: '🧕', color: 'from-purple-300 to-purple-500' },
  { slug: 'tops', label: 'بلوزات', emoji: '👚', color: 'from-pink-300 to-pink-500' },
  { slug: 'pants', label: 'بنطلونات', emoji: '👖', color: 'from-indigo-300 to-indigo-500' },
  { slug: 'accessories', label: 'إكسسوارات', emoji: '💍', color: 'from-yellow-300 to-yellow-500' },
]

export default function Home() {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.title = 'دكان الست هاجر - أزياء بناتي راقية'
    fetchFeatured()
  }, [])

  const fetchFeatured = async () => {
    try {
      const { data } = await supabase
        .from('products')
        .select('*, categories(name_ar)')
        .eq('is_featured', true)
        .eq('is_active', true)
        .limit(8)
      setFeatured(data || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="floral-bg min-h-screen">
      {/* ===== HERO SECTION ===== */}
      <section className="hero-gradient relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-rose-200/30 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-yellow-200/30 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
          <div className="flex flex-col md:flex-row items-center gap-12">
            
            {/* Text */}
            <div className="flex-1 text-center md:text-right animate-slide-up">
              <span className="badge mb-4 text-base px-4 py-2">✨ أحدث صيحات الموضة</span>
              
              <h1 className="text-5xl md:text-7xl font-black text-rose-900 leading-tight mb-4">
                دكان
                <br />
                <span className="gradient-text">الست هاجر</span>
              </h1>
              
              <p className="text-rose-600 text-lg md:text-xl mb-8 max-w-lg mx-auto md:mx-0 font-light leading-relaxed">
                اكتشفي أجمل تشكيلات الملابس البناتية الراقية 
                <br />بأسعار مناسبة وجودة عالية 🌸
              </p>

              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link to="/shop" className="btn-primary text-lg px-8">
                  تسوقي دلوقتي 🛍️
                </Link>
                <a
                  href={`https://wa.me/${WHATSAPP.replace(/\D/g, '')}?text=${encodeURIComponent('أهلاً! عايزة أعرف أكتر 🌸')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline text-lg px-8"
                >
                  تواصلي معنا
                </a>
              </div>

              {/* Stats */}
              <div className="flex gap-6 mt-10 justify-center md:justify-start">
                {[
                  { num: '500+', label: 'منتج' },
                  { num: '1000+', label: 'عميلة سعيدة' },
                  { num: '4.9', label: 'تقييم ⭐' },
                ].map(stat => (
                  <div key={stat.label} className="text-center">
                    <div className="text-2xl font-black text-rose-700">{stat.num}</div>
                    <div className="text-xs text-rose-400 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Visual */}
            <div className="flex-1 flex justify-center">
              <div className="relative w-72 h-72 md:w-96 md:h-96">
                {/* Main circle */}
                <div className="w-full h-full rounded-full bg-gradient-to-br from-rose-200 to-rose-400 flex items-center justify-center shadow-2xl animate-float">
                  <div className="text-9xl md:text-[10rem]">👗</div>
                </div>
                {/* Floating badges */}
                <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl px-4 py-2 flex items-center gap-2">
                  <span className="text-xl">⭐</span>
                  <div>
                    <div className="text-xs font-black text-rose-800">جودة عالية</div>
                    <div className="text-xs text-rose-400">ضمان أصلي</div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl px-4 py-2 flex items-center gap-2">
                  <span className="text-xl">🚚</span>
                  <div>
                    <div className="text-xs font-black text-rose-800">توصيل سريع</div>
                    <div className="text-xs text-rose-400">لكل مكان</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: <Truck className="text-rose-500" size={28}/>, title: 'توصيل سريع', sub: 'لكل محافظات مصر' },
              { icon: <Shield className="text-rose-500" size={28}/>, title: 'ضمان الجودة', sub: 'منتجات أصلية 100%' },
              { icon: <RefreshCw className="text-rose-500" size={28}/>, title: 'إرجاع مجاني', sub: 'خلال 7 أيام' },
              { icon: <MessageCircle className="text-rose-500" size={28}/>, title: 'دعم 24/7', sub: 'واتساب وفيسبوك' },
            ].map(f => (
              <div key={f.title} className="flex flex-col items-center text-center p-4 rounded-2xl hover:bg-rose-50 transition-colors gap-3">
                <div className="w-14 h-14 rounded-full bg-rose-50 flex items-center justify-center">
                  {f.icon}
                </div>
                <div>
                  <div className="font-black text-rose-800 text-sm">{f.title}</div>
                  <div className="text-rose-400 text-xs">{f.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <h2 className="section-title">تسوقي حسب الفئة</h2>
        <p className="section-subtitle">اختاري من أحدث التشكيلات المميزة</p>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map(cat => (
            <Link
              key={cat.slug}
              to={`/shop?category=${cat.slug}`}
              className="group relative overflow-hidden rounded-2xl aspect-square flex flex-col items-center justify-center gap-3 shadow-md hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-80 group-hover:opacity-90 transition-opacity`} />
              <div className="relative text-5xl mb-1 group-hover:scale-110 transition-transform">{cat.emoji}</div>
              <div className="relative text-white font-black text-lg text-center">{cat.label}</div>
              <div className="relative flex items-center gap-1 text-white/80 text-xs">
                تسوقي الآن <ArrowLeft size={12} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-black text-rose-900">المنتجات المميزة ⭐</h2>
              <p className="text-rose-400 text-sm mt-1">الأكثر طلباً وتميزاً</p>
            </div>
            <Link to="/shop" className="btn-outline text-sm px-4 py-2 flex items-center gap-2">
              شوفي الكل <ChevronLeft size={16} />
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="spinner" />
            </div>
          ) : featured.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {featured.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-rose-400">
              <div className="text-6xl mb-4">🛍️</div>
              <p className="font-medium">ما فيش منتجات مميزة دلوقتي</p>
              <p className="text-sm mt-1">راجعي المتجر لاحقاً</p>
            </div>
          )}
        </div>
      </section>

      {/* ===== SOCIAL PROMO ===== */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-rose-500 to-rose-700 p-8 md:p-12 text-center text-white relative">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 right-4 text-8xl">🌸</div>
            <div className="absolute bottom-4 left-4 text-8xl">💝</div>
            <div className="absolute top-1/2 right-1/4 text-6xl">✨</div>
          </div>
          
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-black mb-3">تابعينا على السوشيال ميديا</h2>
            <p className="text-rose-200 text-lg mb-8">عشان تعرفي أحدث وصولاتنا وعروضنا الحصرية</p>
            
            <div className="flex justify-center gap-4 flex-wrap">
              <a href={FACEBOOK} target="_blank" rel="noopener noreferrer"
                 className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-bold transition-all hover:scale-105 shadow-lg">
                <Facebook size={22} /> تابعينا على فيسبوك
              </a>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer"
                 className="flex items-center gap-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 text-white px-6 py-3 rounded-full font-bold transition-all hover:scale-105 shadow-lg">
                <Instagram size={22} /> @dknlst.hjwr
              </a>
              <a href={`https://wa.me/${WHATSAPP.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer"
                 className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-bold transition-all hover:scale-105 shadow-lg">
                <MessageCircle size={22} /> واتساب
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
