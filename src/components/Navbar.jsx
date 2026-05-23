import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ShoppingBag, Menu, X, Search, Heart, Instagram, Facebook } from 'lucide-react'
import { useCart } from '../context/CartContext'
import CartDrawer from './CartDrawer'

const WHATSAPP = '+201000178509'
const FACEBOOK = 'https://www.facebook.com/share/1NfJdE8b83/'
const INSTAGRAM = 'https://www.instagram.com/dknlst.hjwr'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { cartCount, setIsCartOpen } = useCart()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => setIsMenuOpen(false), [location])

  const navLinks = [
    { to: '/', label: 'الرئيسية' },
    { to: '/shop', label: 'المتجر' },
    { to: '/shop?category=dresses', label: 'فساتين' },
    { to: '/shop?category=abayas', label: 'عبايات' },
    { to: '/shop?category=accessories', label: 'إكسسوارات' },
  ]

  return (
    <>
      {/* Top Bar */}
      <div className="bg-rose-500 text-white text-center py-2 text-sm font-medium">
        🌸 شحن مجاني للطلبات فوق 500 جنيه &nbsp;|&nbsp; واتساب: {WHATSAPP}
      </div>

      {/* Main Navbar */}
      <nav className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-rose-100' 
          : 'bg-white border-b border-rose-100'
      }`}>
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-rose-600 flex items-center justify-center shadow-md">
                <span className="text-white text-lg font-black">ه</span>
              </div>
              <div>
                <div className="text-xl font-black text-rose-800 leading-tight" style={{fontFamily: 'Tajawal, sans-serif'}}>
                  دكان الست هاجر
                </div>
                <div className="text-xs text-rose-400 font-light -mt-0.5">أزياء بناتي راقية</div>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                    location.pathname === link.to
                      ? 'bg-rose-500 text-white'
                      : 'text-rose-700 hover:bg-rose-50 hover:text-rose-900'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Social Icons */}
              <div className="hidden md:flex items-center gap-2">
                <a href={FACEBOOK} target="_blank" rel="noopener noreferrer"
                   className="w-8 h-8 flex items-center justify-center rounded-full text-blue-600 hover:bg-blue-50 transition-colors">
                  <Facebook size={18} />
                </a>
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer"
                   className="w-8 h-8 flex items-center justify-center rounded-full text-pink-600 hover:bg-pink-50 transition-colors">
                  <Instagram size={18} />
                </a>
              </div>

              {/* Cart */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative w-10 h-10 flex items-center justify-center rounded-full bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors"
              >
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center font-bold animate-bounce">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-rose-50 text-rose-700"
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-rose-100 bg-white">
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="px-4 py-3 rounded-xl text-rose-700 font-bold hover:bg-rose-50 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex items-center gap-4 px-4 pt-3 border-t border-rose-100 mt-2">
                <a href={FACEBOOK} target="_blank" rel="noopener noreferrer"
                   className="flex items-center gap-2 text-blue-600 font-medium text-sm">
                  <Facebook size={16} /> فيسبوك
                </a>
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer"
                   className="flex items-center gap-2 text-pink-600 font-medium text-sm">
                  <Instagram size={16} /> انستجرام
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      <CartDrawer />
    </>
  )
}
