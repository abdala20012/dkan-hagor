import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowRight, ShoppingBag, Heart, Share2, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react'
import { supabase, formatPrice } from '../lib/supabase'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'
import toast from 'react-hot-toast'

const WHATSAPP = '+201000178509'

export default function ProductDetail() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState(null)
  const [selectedColor, setSelectedColor] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [liked, setLiked] = useState(false)

  useEffect(() => {
    fetchProduct()
    window.scrollTo(0, 0)
  }, [id])

  const fetchProduct = async () => {
    setLoading(true)
    const { data } = await supabase
      .from('products')
      .select('*, categories(name_ar, slug)')
      .eq('id', id)
      .single()

    if (data) {
      setProduct(data)
      document.title = `${data.name} - دكان الست هاجر`
      setSelectedSize(data.sizes?.[0] || null)
      setSelectedColor(data.colors?.[0] || null)
      // Fetch related
      if (data.category_id) {
        const { data: rel } = await supabase
          .from('products')
          .select('*, categories(name_ar)')
          .eq('category_id', data.category_id)
          .eq('is_active', true)
          .neq('id', id)
          .limit(4)
        setRelated(rel || [])
      }
    }
    setLoading(false)
  }

  const handleAddToCart = () => {
    if (!product) return
    addToCart(product, selectedSize, selectedColor, quantity)
    toast.success('تم الإضافة للسلة! 🛍️', { className: 'custom-toast' })
  }

  const handleWhatsApp = () => {
    const msg = `أهلاً! عايزة أطلب:\n\n🛍️ *${product.name}*\nالسعر: ${formatPrice(product.sale_price || product.price)}\n${selectedSize ? `المقاس: ${selectedSize}\n` : ''}${selectedColor ? `اللون: ${selectedColor}\n` : ''}الكمية: ${quantity}\n\nأرجو الرد 🌸`
    window.open(`https://wa.me/${WHATSAPP.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`, '_blank')
  }

  if (loading) return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="spinner" />
    </div>
  )

  if (!product) return (
    <div className="text-center py-20">
      <div className="text-6xl mb-4">😔</div>
      <h2 className="text-2xl font-black text-rose-700 mb-2">المنتج مش موجود</h2>
      <Link to="/shop" className="btn-primary mt-4">الرجوع للمتجر</Link>
    </div>
  )

  return (
    <div className="floral-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-rose-400 mb-6">
          <Link to="/" className="hover:text-rose-600">الرئيسية</Link>
          <ChevronLeft size={14} />
          <Link to="/shop" className="hover:text-rose-600">المتجر</Link>
          {product.categories && (
            <>
              <ChevronLeft size={14} />
              <Link to={`/shop?category=${product.categories.slug}`} className="hover:text-rose-600">
                {product.categories.name_ar}
              </Link>
            </>
          )}
          <ChevronLeft size={14} />
          <span className="text-rose-700 font-medium truncate max-w-[150px]">{product.name}</span>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white rounded-3xl shadow-lg overflow-hidden">
          {/* Images */}
          <div className="p-6">
            {/* Main Image */}
            <div className="aspect-square rounded-2xl overflow-hidden bg-rose-50 mb-4 relative group">
              {product.images?.[selectedImage] ? (
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-8xl text-rose-200">👗</div>
              )}
              {product.sale_price && (
                <div className="absolute top-4 right-4">
                  <span className="badge-sale text-sm">
                    خصم {Math.round(((product.price - product.sale_price) / product.price) * 100)}%
                  </span>
                </div>
              )}
            </div>
            {/* Thumbnails */}
            {product.images?.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                      selectedImage === i ? 'border-rose-500 scale-105' : 'border-transparent hover:border-rose-300'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="p-6 lg:p-8 flex flex-col gap-5">
            <div>
              {product.categories && (
                <Link to={`/shop?category=${product.categories.slug}`} className="badge mb-2 inline-block">
                  {product.categories.name_ar}
                </Link>
              )}
              <h1 className="text-2xl md:text-3xl font-black text-rose-900 mb-2">{product.name}</h1>
              {product.description && (
                <p className="text-rose-600 text-sm leading-relaxed">{product.description}</p>
              )}
            </div>

            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="text-3xl font-black text-rose-600">
                {formatPrice(product.sale_price || product.price)}
              </span>
              {product.sale_price && (
                <span className="text-lg text-gray-400 line-through">{formatPrice(product.price)}</span>
              )}
            </div>

            {/* Sizes */}
            {product.sizes?.length > 0 && (
              <div>
                <p className="font-bold text-rose-800 mb-2 text-sm">المقاس</p>
                <div className="flex gap-2 flex-wrap">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-xl border-2 font-bold text-sm transition-all ${
                        selectedSize === size
                          ? 'bg-rose-500 border-rose-500 text-white'
                          : 'border-rose-200 text-rose-600 hover:border-rose-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Colors */}
            {product.colors?.length > 0 && (
              <div>
                <p className="font-bold text-rose-800 mb-2 text-sm">اللون</p>
                <div className="flex gap-2 flex-wrap">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 rounded-xl border-2 font-bold text-sm transition-all ${
                        selectedColor === color
                          ? 'bg-rose-500 border-rose-500 text-white'
                          : 'border-rose-200 text-rose-600 hover:border-rose-400'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <p className="font-bold text-rose-800 mb-2 text-sm">الكمية</p>
              <div className="flex items-center gap-3">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-9 h-9 rounded-full bg-rose-100 text-rose-600 font-black hover:bg-rose-200 transition-colors text-lg">
                  -
                </button>
                <span className="w-10 text-center font-black text-rose-800 text-lg">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)}
                  className="w-9 h-9 rounded-full bg-rose-100 text-rose-600 font-black hover:bg-rose-200 transition-colors text-lg">
                  +
                </button>
                {product.stock > 0 && (
                  <span className="text-xs text-rose-400 mr-2">متاح: {product.stock} قطعة</span>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 pt-2">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="btn-primary w-full flex items-center justify-center gap-2 text-lg py-4"
              >
                <ShoppingBag size={20} />
                {product.stock === 0 ? 'نفذ المخزون' : 'أضيفي للسلة'}
              </button>
              <button
                onClick={handleWhatsApp}
                className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-full font-black text-base flex items-center justify-center gap-2 transition-all hover:shadow-lg"
              >
                <MessageCircle size={20} />
                اطلبي عبر واتساب مباشرة
              </button>
            </div>

            {/* Stock status */}
            <div className={`text-sm font-bold ${product.stock > 5 ? 'text-green-600' : product.stock > 0 ? 'text-orange-500' : 'text-red-500'}`}>
              {product.stock > 5 ? '✓ متاح في المخزون' : product.stock > 0 ? `⚠️ باقي ${product.stock} قطع فقط!` : '✗ نفذ المخزون'}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="section-title">منتجات مشابهة</h2>
            <p className="section-subtitle">يمكن يعجبك برضو</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
