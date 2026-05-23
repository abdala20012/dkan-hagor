import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, Heart, Star, Eye } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../lib/supabase'

export default function ProductCard({ product }) {
  const [liked, setLiked] = useState(false)
  const [addedAnim, setAddedAnim] = useState(false)
  const { addToCart } = useCart()

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product)
    setAddedAnim(true)
    setTimeout(() => setAddedAnim(false), 1500)
  }

  const discountPercent = product.sale_price
    ? Math.round(((product.price - product.sale_price) / product.price) * 100)
    : null

  return (
    <Link to={`/product/${product.id}`} className="group card block">
      {/* Image Container */}
      <div className="relative overflow-hidden bg-rose-50 aspect-[3/4]">
        {product.images?.[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-rose-200">
            <span className="text-6xl mb-2">👗</span>
            <span className="text-sm">لا توجد صورة</span>
          </div>
        )}

        {/* Product Overlay */}
        <div className="product-overlay" />

        {/* Badges */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          {discountPercent && (
            <span className="badge-sale">خصم {discountPercent}%</span>
          )}
          {product.is_featured && (
            <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full">
              ⭐ مميز
            </span>
          )}
          {product.stock === 0 && (
            <span className="bg-gray-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              نفذ المخزون
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={(e) => { e.preventDefault(); setLiked(!liked) }}
            className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all ${
              liked ? 'bg-red-500 text-white' : 'bg-white text-rose-400 hover:text-red-500'
            }`}
          >
            <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
          </button>
          <Link
            to={`/product/${product.id}`}
            className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-md text-rose-500 hover:bg-rose-500 hover:text-white transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            <Eye size={16} />
          </Link>
        </div>

        {/* Add to Cart - Bottom */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`w-full py-3 font-black text-sm flex items-center justify-center gap-2 transition-all ${
              addedAnim
                ? 'bg-green-500 text-white'
                : product.stock === 0
                ? 'bg-gray-400 text-white cursor-not-allowed'
                : 'bg-rose-500 text-white hover:bg-rose-600'
            }`}
          >
            <ShoppingBag size={16} />
            {addedAnim ? '✓ تم الإضافة!' : product.stock === 0 ? 'نفذ المخزون' : 'أضيفي للسلة'}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-rose-400 font-medium mb-1">
          {product.categories?.name_ar || product.category_name || ''}
        </p>
        <h3 className="font-bold text-rose-900 text-sm mb-2 line-clamp-2 leading-snug">
          {product.name}
        </h3>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="price-tag">
            {formatPrice(product.sale_price || product.price)}
          </span>
          {product.sale_price && (
            <span className="price-old">{formatPrice(product.price)}</span>
          )}
        </div>

        {/* Sizes Preview */}
        {product.sizes?.length > 0 && (
          <div className="flex gap-1 mt-2 flex-wrap">
            {product.sizes.slice(0, 4).map(size => (
              <span key={size} className="text-xs border border-rose-200 text-rose-500 px-2 py-0.5 rounded-md">
                {size}
              </span>
            ))}
            {product.sizes.length > 4 && (
              <span className="text-xs text-rose-400">+{product.sizes.length - 4}</span>
            )}
          </div>
        )}
      </div>
    </Link>
  )
}
