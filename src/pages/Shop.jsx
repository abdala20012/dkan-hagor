import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import { supabase } from '../lib/supabase'
import ProductCard from '../components/ProductCard'

const SORT_OPTIONS = [
  { value: 'created_at-desc', label: 'الأحدث أولاً' },
  { value: 'price-asc', label: 'السعر: من الأقل' },
  { value: 'price-desc', label: 'السعر: من الأعلى' },
  { value: 'name-asc', label: 'الاسم: أ-ي' },
]

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [sort, setSort] = useState('created_at-desc')
  const [priceRange, setPriceRange] = useState([0, 5000])

  const selectedCategory = searchParams.get('category') || 'all'

  useEffect(() => {
    document.title = 'المتجر - دكان الست هاجر'
    fetchCategories()
  }, [])

  useEffect(() => {
    fetchProducts()
  }, [selectedCategory, sort, search])

  const fetchCategories = async () => {
    const { data } = await supabase.from('categories').select('*').eq('is_active', true).order('sort_order')
    setCategories(data || [])
  }

  const fetchProducts = async () => {
    setLoading(true)
    try {
      let query = supabase
        .from('products')
        .select('*, categories(name_ar, slug)')
        .eq('is_active', true)

      if (selectedCategory && selectedCategory !== 'all') {
        const { data: cat } = await supabase.from('categories').select('id').eq('slug', selectedCategory).single()
        if (cat) query = query.eq('category_id', cat.id)
      }

      if (search) query = query.ilike('name', `%${search}%`)

      const [sortField, sortDir] = sort.split('-')
      query = query.order(sortField, { ascending: sortDir === 'asc' })

      const { data } = await query
      setProducts(data || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const setCategory = (slug) => {
    if (slug === 'all') {
      searchParams.delete('category')
    } else {
      searchParams.set('category', slug)
    }
    setSearchParams(searchParams)
  }

  return (
    <div className="floral-bg min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-rose-500 to-rose-600 text-white py-10 text-center">
        <h1 className="text-4xl font-black mb-2">🛍️ المتجر الكامل</h1>
        <p className="text-rose-200">اكتشفي أحدث تشكيلاتنا من الملابس البناتية الراقية</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search & Sort Bar */}
        <div className="flex flex-wrap gap-3 mb-6 items-center">
          {/* Search */}
          <div className="flex-1 min-w-[200px] relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-rose-300" size={18} />
            <input
              type="text"
              placeholder="ابحثي عن منتج..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input-field pr-10"
            />
          </div>

          {/* Sort */}
          <div className="relative">
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="input-field appearance-none pr-4 pl-8 min-w-[160px] cursor-pointer"
            >
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown className="absolute left-2 top-1/2 -translate-y-1/2 text-rose-400 pointer-events-none" size={16} />
          </div>

          <span className="text-rose-400 text-sm font-medium">
            {loading ? '...' : `${products.length} منتج`}
          </span>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-hide">
          <button
            onClick={() => setCategory('all')}
            className={`category-pill whitespace-nowrap flex-shrink-0 ${selectedCategory === 'all' ? 'active' : ''}`}
          >
            كل المنتجات
          </button>
          {categories.map(cat => (
            <button
              key={cat.slug}
              onClick={() => setCategory(cat.slug)}
              className={`category-pill whitespace-nowrap flex-shrink-0 ${selectedCategory === cat.slug ? 'active' : ''}`}
            >
              {cat.name_ar}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="text-center">
              <div className="spinner mx-auto mb-4" />
              <p className="text-rose-400 font-medium">بنجيبلك المنتجات... 🌸</p>
            </div>
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-black text-rose-700 mb-2">مش لاقياش!</h3>
            <p className="text-rose-400">جربي تبحثي بكلمة تانية أو اختاري فئة مختلفة</p>
            <button
              onClick={() => { setSearch(''); setCategory('all') }}
              className="btn-primary mt-4"
            >
              عرض كل المنتجات
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
