import { Link } from 'react-router-dom'
import { Instagram, Facebook, MessageCircle, MapPin, Phone, Heart } from 'lucide-react'

const WHATSAPP = '+201000178509'
const FACEBOOK = 'https://www.facebook.com/share/1NfJdE8b83/'
const INSTAGRAM = 'https://www.instagram.com/dknlst.hjwr'

export default function Footer() {
  return (
    <footer className="bg-rose-900 text-rose-100 pt-12 pb-6 mt-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          
          {/* Logo & About */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-rose-500 flex items-center justify-center shadow-lg">
                <span className="text-white text-2xl font-black">ه</span>
              </div>
              <div>
                <h2 className="text-2xl font-black text-white">دكان الست هاجر</h2>
                <p className="text-rose-300 text-sm">أزياء بناتي راقية ومميزة</p>
              </div>
            </div>
            <p className="text-rose-300 text-sm leading-relaxed mb-4">
              متجرك المفضل لأحدث صيحات الموضة البناتية. نقدم لك أجمل الملابس بأفضل الأسعار مع ضمان الجودة والتوصيل لكل مكان.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              <a href={FACEBOOK} target="_blank" rel="noopener noreferrer"
                 className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                <Facebook size={18} className="text-white" />
              </a>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer"
                 className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center hover:opacity-90 transition-opacity">
                <Instagram size={18} className="text-white" />
              </a>
              <a href={`https://wa.me/${WHATSAPP.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer"
                 className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-700 transition-colors">
                <MessageCircle size={18} className="text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-black text-white mb-4 text-lg">روابط سريعة</h3>
            <ul className="space-y-2">
              {[
                { to: '/', label: 'الرئيسية' },
                { to: '/shop', label: 'المتجر الكامل' },
                { to: '/shop?category=dresses', label: 'فساتين' },
                { to: '/shop?category=abayas', label: 'عبايات' },
                { to: '/shop?category=accessories', label: 'إكسسوارات' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-rose-300 hover:text-white transition-colors text-sm flex items-center gap-1">
                    <span className="text-rose-500">›</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-black text-white mb-4 text-lg">تواصلي معنا</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm text-rose-300">
                <Phone size={16} className="text-rose-400 mt-0.5 flex-shrink-0" />
                <a href={`https://wa.me/${WHATSAPP.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer"
                   className="hover:text-white transition-colors">
                  {WHATSAPP}
                </a>
              </div>
              <div className="flex items-start gap-3 text-sm text-rose-300">
                <Instagram size={16} className="text-rose-400 mt-0.5 flex-shrink-0" />
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer"
                   className="hover:text-white transition-colors">@dknlst.hjwr</a>
              </div>
              <div className="flex items-start gap-3 text-sm text-rose-300">
                <Facebook size={16} className="text-rose-400 mt-0.5 flex-shrink-0" />
                <a href={FACEBOOK} target="_blank" rel="noopener noreferrer"
                   className="hover:text-white transition-colors">صفحة الفيسبوك</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-rose-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-rose-400 text-sm">
            © 2025 دكان الست هاجر - جميع الحقوق محفوظة
          </p>
          <p className="text-rose-500 text-xs flex items-center gap-1">
            صُنع بكل <Heart size={12} className="text-rose-400 fill-rose-400" /> للست هاجر
          </p>
        </div>
      </div>
    </footer>
  )
}
