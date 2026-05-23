# 🌸 دكان الست هاجر - متجر إلكتروني

متجر ملابس بناتي راقي مبني بـ React + Vite + Supabase

---

## 🚀 خطوات التشغيل

### 1. إنشاء مشروع Supabase

1. اذهبي على [supabase.com](https://supabase.com) وعملي حساب
2. اضغطي **New Project**
3. اختاري اسم المشروع (مثلاً: `dukan-el-set-hagr`)
4. اكتبي كلمة مرور قوية وحفظيها
5. اختاري المنطقة: **Europe (Frankfurt)** أو الأقرب

### 2. إعداد قاعدة البيانات

1. في Supabase → اضغطي **SQL Editor**
2. انسخي الـ SQL الموجود في ملف `src/lib/supabase.js`
3. شغليه (Run)

### 3. إنشاء أدمن

1. في Supabase → **Authentication → Users → Invite User**
2. ادخلي إيميلك وكلمة مرور قوية
3. أو: في SQL Editor شغلي:
```sql
-- ده بيتشغل تلقائياً، بس لو محتاجة تضيفي يدوياً:
-- اذهبي لـ Authentication → Users → Add User
```

### 4. إعداد ملف البيئة

```bash
# انسخي ملف الـ .env.example وسميه .env
cp .env.example .env
```

بعدين في Supabase → **Settings → API** - هتلاقي:
- **Project URL** → حطيها في `VITE_SUPABASE_URL`
- **anon public** key → حطيها في `VITE_SUPABASE_ANON_KEY`

```env
VITE_SUPABASE_URL=https://xxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 5. تشغيل المشروع

```bash
# تثبيت الحزم
npm install

# تشغيل محلياً
npm run dev

# بناء للنشر
npm run build
```

---

## 📁 هيكل المشروع

```
src/
├── lib/
│   └── supabase.js          # إعداد Supabase + SQL
├── context/
│   ├── CartContext.jsx       # إدارة السلة
│   └── AuthContext.jsx       # إدارة الدخول
├── components/
│   ├── Navbar.jsx            # شريط التنقل
│   ├── Footer.jsx            # الفوتر
│   ├── CartDrawer.jsx        # درج السلة
│   ├── ProductCard.jsx       # كارت المنتج
│   ├── WhatsAppFloat.jsx     # زر الواتساب العائم
│   └── ProtectedRoute.jsx    # حماية صفحات الأدمن
├── pages/
│   ├── Home.jsx              # الصفحة الرئيسية
│   ├── Shop.jsx              # صفحة المتجر
│   ├── ProductDetail.jsx     # تفاصيل المنتج
│   └── admin/
│       ├── AdminLogin.jsx    # تسجيل دخول الأدمن
│       ├── AdminLayout.jsx   # تصميم لوحة التحكم
│       ├── AdminDashboard.jsx # لوحة التحكم الرئيسية
│       ├── AdminProducts.jsx  # إدارة المنتجات
│       ├── AdminOrders.jsx    # إدارة الطلبات
│       ├── AdminCategories.jsx # إدارة الفئات
│       └── AdminSettings.jsx  # إعدادات المتجر
└── App.jsx                   # الراوتر الرئيسي
```

---

## 🔗 الروابط المهمة

| الصفحة | الرابط |
|--------|--------|
| المتجر | `http://localhost:5173` |
| لوحة التحكم | `http://localhost:5173/admin` |
| تسجيل الدخول | `http://localhost:5173/admin/login` |

---

## 🌸 التواصل الاجتماعي

- **واتساب:** +20 100 017 8509
- **فيسبوك:** https://www.facebook.com/share/1NfJdE8b83/
- **انستجرام:** https://www.instagram.com/dknlst.hjwr

---

## 📸 رفع الصور

في Supabase → **Storage → New Bucket**:
- الاسم: `products`
- Public: ✅ تفعيلي
- ارفعي الصور وانسخي الرابط في صفحة المنتج

---

## 🚢 النشر على Vercel/Netlify

```bash
# Vercel
npm install -g vercel
vercel

# Netlify
npm install -g netlify-cli
netlify deploy --build
```

لا تنسي تضيفي environment variables في إعدادات المنصة!
