import { MessageCircle } from 'lucide-react'

const WHATSAPP = '+201000178509'

export default function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP.replace(/\D/g, '')}?text=${encodeURIComponent('أهلاً! عايزة أعرف أكتر عن المنتجات 🌸')}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      title="تواصلي معنا على واتساب"
    >
      <div className="w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110 cursor-pointer">
        <MessageCircle className="text-white" size={28} fill="white" />
      </div>
      <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-ping opacity-75" />
      <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full" />
    </a>
  )
}
