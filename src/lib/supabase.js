import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// ==========================================
// SQL لإنشاء قاعدة البيانات في Supabase
// ==========================================
/*
-- ===== تشغّل هذا الـ SQL في Supabase SQL Editor =====

-- تفعيل UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ===== جدول الفئات =====
CREATE TABLE categories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ===== جدول المنتجات =====
CREATE TABLE products (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  sale_price DECIMAL(10,2),
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  images TEXT[] DEFAULT '{}',
  sizes TEXT[] DEFAULT '{}',
  colors TEXT[] DEFAULT '{}',
  stock INT DEFAULT 0,
  is_featured BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ===== جدول الطلبات =====
CREATE TABLE orders (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  order_number TEXT UNIQUE NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_address TEXT,
  items JSONB NOT NULL DEFAULT '[]',
  total_amount DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending','confirmed','shipped','delivered','cancelled')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ===== جدول إعدادات المتجر =====
CREATE TABLE store_settings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  value TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ===== إدخال البيانات الافتراضية =====
INSERT INTO categories (name, name_ar, slug) VALUES
  ('Dresses', 'فساتين', 'dresses'),
  ('Tops', 'بلوزات وتيشيرتات', 'tops'),
  ('Pants', 'بنطلونات وجيبات', 'pants'),
  ('Abayas', 'عبايات', 'abayas'),
  ('Accessories', 'إكسسوارات', 'accessories');

INSERT INTO store_settings (key, value) VALUES
  ('hero_title', 'دكان الست هاجر'),
  ('hero_subtitle', 'أزياء بناتي راقية ومميزة'),
  ('whatsapp', '+201000178509'),
  ('facebook', 'https://www.facebook.com/share/1NfJdE8b83/'),
  ('instagram', 'https://www.instagram.com/dknlst.hjwr'),
  ('delivery_note', 'التوصيل داخل المحافظة 30 جنيه');

-- ===== Row Level Security =====
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE store_settings ENABLE ROW LEVEL SECURITY;

-- السماح للكل بالقراءة
CREATE POLICY "public_read_categories" ON categories FOR SELECT USING (true);
CREATE POLICY "public_read_products" ON products FOR SELECT USING (true);
CREATE POLICY "public_read_settings" ON store_settings FOR SELECT USING (true);

-- السماح للكل بإضافة طلبات
CREATE POLICY "public_insert_orders" ON orders FOR INSERT WITH CHECK (true);

-- السماح للأدمن فقط بالتعديل (authenticated)
CREATE POLICY "admin_all_categories" ON categories FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "admin_all_products" ON products FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "admin_all_orders" ON orders FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "admin_all_settings" ON store_settings FOR ALL USING (auth.role() = 'authenticated');

-- ===== Storage Bucket للصور =====
-- في Supabase Dashboard → Storage → New Bucket
-- اسم البكت: products
-- Public: true

*/

// Helper functions
export const generateOrderNumber = () => {
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 6).toUpperCase()
  return `HJR-${timestamp}-${random}`
}

export const formatPrice = (price) => {
  return new Intl.NumberFormat('ar-EG', {
    style: 'currency',
    currency: 'EGP',
    minimumFractionDigits: 0,
  }).format(price)
}
