import { X, Trash2, Plus, Minus, ShoppingBag, MessageCircle } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../lib/supabase'

const WHATSAPP = '+201000178509'

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart()

  const sendWhatsApp = () => {
    if (cart.length === 0) return
    
    let message = '🛍️ *طلب جديد من دكان الست هاجر*\n\n'
    cart.forEach((item, i) => {
      message += `${i + 1}. ${item.name}\n`
      if (item.size) message += `   المقاس: ${item.size}\n`
      if (item.color) message += `   اللون: ${item.color}\n`
      message += `   الكمية: ${item.quantity}\n`
      message += `   السعر: ${formatPrice(item.price * item.quantity)}\n\n`
    })
    message += `━━━━━━━━━━━━━━━\n`
    message += `💰 *الإجمالي: ${formatPrice(cartTotal)}*\n\n`
    message += `📍 أرجو إرسال عنوان التوصيل\n`
    message += `شكراً لتسوقك معنا! 🌸`

    const url = `https://wa.me/${WHATSAPP.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  if (!isCartOpen) return null

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <div className="cart-drawer z-50">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-rose-100 bg-gradient-to-r from-rose-50 to-blush">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-rose-500" size={22} />
            <h2 className="font-black text-rose-800 text-lg">سلة التسوق</h2>
            {cart.length > 0 && (
              <span className="bg-rose-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                {cart.length}
              </span>
            )}
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-rose-100 text-rose-600 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 gap-3 flex flex-col">
          {cart.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-4 py-12 text-center">
              <div className="w-20 h-20 rounded-full bg-rose-50 flex items-center justify-center">
                <ShoppingBag className="text-rose-300" size={32} />
              </div>
              <p className="text-rose-400 font-medium">سلتك فاضية دلوقتي!</p>
              <p className="text-rose-300 text-sm">ابدأي التسوق واملي سلتك 🛍️</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="btn-primary text-sm"
              >
                تسوقي دلوقتي
              </button>
            </div>
          ) : (
            cart.map((item, i) => (
              <div key={i} className="flex gap-3 bg-rose-50/50 rounded-xl p-3">
                {/* Image */}
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-rose-100 flex-shrink-0">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-rose-300 text-2xl">👗</div>
                  )}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-rose-800 text-sm truncate">{item.name}</p>
                  {item.size && <p className="text-rose-400 text-xs">المقاس: {item.size}</p>}
                  {item.color && <p className="text-rose-400 text-xs">اللون: {item.color}</p>}
                  <p className="text-rose-600 font-black text-sm mt-1">{formatPrice(item.price)}</p>
                </div>

                {/* Controls */}
                <div className="flex flex-col items-end gap-2">
                  <button
                    onClick={() => removeFromCart(item.id, item.size, item.color)}
                    className="text-red-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)}
                      className="w-6 h-6 rounded-full bg-rose-200 text-rose-700 flex items-center justify-center hover:bg-rose-300 transition-colors"
                    >
                      <Minus size={10} />
                    </button>
                    <span className="w-6 text-center text-sm font-bold text-rose-800">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}
                      className="w-6 h-6 rounded-full bg-rose-200 text-rose-700 flex items-center justify-center hover:bg-rose-300 transition-colors"
                    >
                      <Plus size={10} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-4 border-t border-rose-100 bg-white">
            <div className="flex justify-between items-center mb-4">
              <span className="text-rose-600 font-bold">الإجمالي</span>
              <span className="text-rose-800 font-black text-xl">{formatPrice(cartTotal)}</span>
            </div>
            <button
              onClick={sendWhatsApp}
              className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-black text-base flex items-center justify-center gap-2 transition-all hover:shadow-lg"
            >
              <MessageCircle size={20} />
              اطلبي عبر واتساب
            </button>
            <button
              onClick={clearCart}
              className="w-full mt-2 text-rose-400 text-sm hover:text-rose-600 transition-colors"
            >
              مسح السلة
            </button>
          </div>
        )}
      </div>
    </>
  )
}
