import { useState, useEffect } from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import BlogCard from '../../components/BlogCard/BlogCard'
import NewsletterForm from '../../components/NewsletterForm/NewsletterForm'
import { api } from '../../lib/api'

const FILTERS = [
  { key: 'all', label: 'Tümü' },
  { key: 'guide', label: 'Rehberler' },
  { key: 'analysis', label: 'Analizler' },
  { key: 'beginner', label: 'Başlangıç' },
  { key: 'market', label: 'Piyasa' },
]

export default function BlogPage() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [articles, setArticles] = useState([])

  useEffect(() => {
    api.getArticles().then(setArticles).catch(() => {})
  }, [])

  const filtered = articles
    .filter(a => activeFilter === 'all' || a.categoryKey === activeFilter)
    .filter(a => !searchQuery || a.title.toLowerCase().includes(searchQuery.toLowerCase()) || a.excerpt.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Hero */}
      <div className="pt-12 pb-8 text-center max-w-[700px] mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-3">Blog & Kaynaklar</h1>
        <p className="text-base text-gray-500 leading-relaxed">Katılım Endeksi ve İslami yatırım hakkında doğru bilgiye buradan ulaşın. Rehberler, analizler ve piyasa yorumları.</p>
      </div>

      {/* Toolbar */}
      <div className="max-w-[1100px] mx-auto w-full flex flex-wrap items-center justify-between gap-4 mb-6 px-4 md:px-10">
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 h-9 flex-1 max-w-[320px] focus-within:border-gray-400 focus-within:shadow-[0_0_0_3px_rgba(0,0,0,0.05)] transition-all">
          <span className="material-symbols-outlined text-gray-400 text-[18px]">search</span>
          <input
            type="text"
            placeholder="Makale ara..."
            className="w-full border-none outline-none bg-transparent text-sm text-gray-900 placeholder:text-gray-400"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {FILTERS.map(f => (
            <button
              key={f.key}
              className={`px-3 py-1.5 text-sm rounded-lg border transition-colors cursor-pointer ${
                activeFilter === f.key
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:text-gray-900'
              }`}
              onClick={() => setActiveFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Blog Grid */}
      <div className="max-w-[1100px] mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 px-4 md:px-10">
        {filtered.map(article => (
          <BlogCard key={article.id} article={article} />
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full text-center text-gray-400 py-12">
            Sonuç bulunamadı.
          </p>
        )}
      </div>

      {/* Newsletter */}
      <div className="max-w-[1100px] mx-auto w-full mb-16 px-4 md:px-10">
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 md:p-12 flex flex-col items-center gap-6 text-center">
          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-emerald-500/10">
            <span className="material-symbols-outlined text-emerald-500 text-2xl">mail</span>
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">İslami finans dünyasından haberdar olun</h2>
            <p className="text-sm text-gray-500 leading-relaxed">Haftalık endeks güncellemeleri, yeni analizler ve eğitim içerikleri doğrudan mailınıza gelsin.</p>
          </div>
          <div className="flex flex-col items-center gap-3 w-full max-w-[420px]">
            <NewsletterForm inputStyle={{ width: '100%' }} />
            <p className="text-[11px] text-gray-400">Gizliliğinize saygı duyuyoruz. İstediğiniz zaman aboneliğinizi iptal edebilirsiniz.</p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
