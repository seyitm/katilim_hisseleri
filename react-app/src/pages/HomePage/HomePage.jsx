import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import StockTable from '../../components/StockTable/StockTable'
import BlogCard from '../../components/BlogCard/BlogCard'
import NewsletterForm from '../../components/NewsletterForm/NewsletterForm'
import { api } from '../../lib/api'

const TABS = [
  { key: 'popular', label: 'En Popüler' },
  { key: 'bist30', label: 'BIST 30' },
  { key: 'bist100', label: 'BIST 100' },
]

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('popular')
  const [searchQuery, setSearchQuery] = useState('')
  const [heroInput, setHeroInput] = useState('')
  const navigate = useNavigate()

  const [stocks, setStocks] = useState([])
  const [stats, setStats] = useState(null)
  const [articles, setArticles] = useState([])

  useEffect(() => {
    api.getStockStats().then(setStats).catch(() => {})
    api.getArticles().then(data => setArticles(data.slice(0, 3))).catch(() => {})
  }, [])

  useEffect(() => {
    api.getStocks({ category: activeTab }).then(setStocks).catch(() => {})
  }, [activeTab])

  function handleHeroSearch(e) {
    e.preventDefault()
    const t = heroInput.trim()
    if (t) navigate('/stock/' + t.toUpperCase())
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="py-16 px-4 text-center max-w-[700px] mx-auto">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full mb-6">
          <span className="material-symbols-outlined text-sm">verified</span>
          Türkiye'nin Katılım Yatırım Platformu
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-4">
          Aradığınız hisse<br />
          <span className="text-emerald-600">katılım endeksinde</span> mi?
        </h1>

        <p className="text-base text-gray-500 max-w-[520px] mx-auto mb-8 leading-relaxed">
          Borsa İstanbul'daki şirketlerin katılım finans ilkelerine uygunluğunu hızlıca kontrol edin.
        </p>

        <form className="flex items-center bg-white border border-gray-200 rounded-xl shadow-sm max-w-[520px] mx-auto overflow-hidden" onSubmit={handleHeroSearch}>
          <div className="flex items-center justify-center pl-4 text-gray-400">
            <span className="material-symbols-outlined">search</span>
          </div>
          <input
            type="text"
            placeholder="Hisse arayın (Örn: BIMAS, THYAO, KCHOL)"
            autoComplete="off"
            autoCapitalize="characters"
            value={heroInput}
            onChange={e => setHeroInput(e.target.value)}
            className="flex-1 border-none outline-none bg-transparent text-sm text-gray-900 placeholder:text-gray-400 py-3 px-3"
          />
          <button type="submit" className="px-5 py-3 bg-emerald-500 text-white font-semibold text-sm hover:bg-emerald-600 transition-colors cursor-pointer">Ara</button>
        </form>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 max-w-[600px] mx-auto">
          <div className="text-center">
            <div className="text-xl font-bold text-gray-900">{stats?.totalStocks ?? '—'}</div>
            <div className="text-xs text-gray-500 mt-1">Taranan Hisse</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-gray-900">{stats?.compliantStocks ?? '—'}</div>
            <div className="text-xs text-gray-500 mt-1">Uygun Hisse</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-gray-900">{stats ? `%${stats.complianceRatio}` : '—'}</div>
            <div className="text-xs text-gray-500 mt-1">Uygunluk Oranı</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-gray-900">Günlük</div>
            <div className="text-xs text-gray-500 mt-1">Güncelleme Sıklığı</div>
          </div>
        </div>
      </section>

      {/* Stock Table Section */}
      <section className="max-w-[1100px] mx-auto w-full mt-10 px-4 md:px-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">Hisse Tarama</h2>
          <Link to="/stocks" className="flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
            Tüm hisseleri gör
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </Link>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="flex flex-col">
            <div className="flex flex-wrap items-center justify-between border-b border-gray-200">
              <div className="flex items-center overflow-x-auto flex-1 px-3 md:px-6">
                {TABS.map(tab => (
                  <button
                    key={tab.key}
                    className={`py-3.5 mr-5 text-sm font-medium border-b-2 whitespace-nowrap transition-all cursor-pointer ${
                      activeTab === tab.key
                        ? 'text-gray-900 font-semibold border-gray-900'
                        : 'text-gray-500 border-transparent hover:text-gray-900'
                    }`}
                    onClick={() => setActiveTab(tab.key)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <div className="shrink-0 mx-3 my-2">
                <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 h-[34px] focus-within:border-gray-400 focus-within:shadow-[0_0_0_3px_rgba(0,0,0,0.05)] transition-all">
                  <span className="material-symbols-outlined text-gray-400 text-[18px]">search</span>
                  <input
                    type="text"
                    placeholder="Hisse ara..."
                    className="w-40 border-none outline-none bg-transparent text-sm text-gray-900 placeholder:text-gray-400"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <StockTable stocks={stocks} filterQuery={searchQuery} />

            <div className="py-4 px-6 border-t border-gray-100 text-center">
              <Link to="/stocks" className="inline-flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
                Tüm hisseleri gör
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="max-w-[1100px] mx-auto w-full mt-10 px-4 md:px-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">En Yeni Makaleler</h2>
          <Link to="/blog" className="flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
            Tümünü gör
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map(article => (
            <BlogCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-[1100px] mx-auto w-full mt-10 mb-16 px-4 md:px-10">
        <div className="rounded-2xl shadow-sm p-12 text-center border border-emerald-200 bg-gradient-to-br from-green-50 to-emerald-50">
          <div className="text-[13px] font-semibold text-emerald-700 tracking-wide uppercase mb-3">
            Bültenimize Katılın
          </div>
          <h2 className="text-[26px] font-extrabold text-gray-900 tracking-tight mb-2.5">
            Katılım yatırımında güncel kalın
          </h2>
          <p className="text-[15px] text-gray-500 max-w-[460px] mx-auto mb-7 leading-relaxed">
            Haftalık endeks güncellemeleri, yeni analizler ve eğitim içerikleri doğrudan mailınıza gelsin.
          </p>
          <NewsletterForm inputStyle={{ maxWidth: '420px', margin: '0 auto' }} />
        </div>
      </section>

      <Footer />
    </div>
  )
}
