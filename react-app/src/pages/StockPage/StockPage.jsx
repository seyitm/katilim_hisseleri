import { Link, useNavigate, useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import Badge from '../../components/Badge/Badge'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'
import ProgressBar from '../../components/ProgressBar/ProgressBar'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../lib/api'

export default function StockPage() {
  const { ticker } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const [stock, setStock] = useState(null)
  const [articles, setArticles] = useState([])
  const [sidebarTicker, setSidebarTicker] = useState('')
  const [watchlistAdded, setWatchlistAdded] = useState(false)

  useEffect(() => {
    api.getStock(ticker).then(setStock).catch(() => navigate('/stocks', { replace: true }))
    api.getArticles().then(data => setArticles(data.slice(0, 2))).catch(() => {})
  }, [ticker, navigate])

  async function handleAddWatchlist() {
    if (!isAuthenticated) return navigate('/login?redirect=' + encodeURIComponent(`/stock/${ticker}`))
    try {
      await api.addToWatchlist(ticker)
      setWatchlistAdded(true)
    } catch {}
  }

  if (!stock) return <div className="flex flex-col min-h-screen"><Navbar /><div className="flex-1 flex items-center justify-center text-gray-400">Yükleniyor...</div><Footer /></div>

  function handleSidebarSearch(e) {
    e.preventDefault()
    const t = sidebarTicker.trim()
    if (t) navigate('/stock/' + t.toUpperCase())
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <div className="max-w-[1100px] mx-auto w-full px-4 md:px-10 py-6">
        <Breadcrumb items={[
          { label: <span className="material-symbols-outlined text-lg">home</span>, to: '/' },
          { label: 'Hisseler', to: '/stock/BIMAS' },
          { label: stock.ticker },
        ]} />

        {/* Stock Hero */}
        <div className="mt-6 mb-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
                  <span>{stock.name}</span>
                  <span className="text-gray-500 font-medium"> ({stock.ticker})</span>
                </h1>
                <Badge compliant={stock.compliant} />
              </div>
              <p className="text-sm text-gray-500 mt-1">{stock.meta}</p>
              <p className="text-xs text-gray-400 mt-1">{stock.audit}</p>
            </div>

            <div className="flex items-center gap-2">
              <button className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${watchlistAdded ? 'text-emerald-700 bg-emerald-50 border border-emerald-200' : 'text-gray-700 bg-white border border-gray-200 hover:border-gray-300 hover:bg-gray-50'}`} onClick={handleAddWatchlist} disabled={watchlistAdded}>
                <span className="material-symbols-outlined text-base">{watchlistAdded ? 'bookmark_added' : 'bookmark_add'}</span>
                {watchlistAdded ? 'Eklendi' : 'İzlemeye Al'}
              </button>
              <button className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors cursor-pointer" title="Metodoloji hakkında" onClick={() => alert('Metodoloji: BIST Katılım Endeksi kriterleri esas alınmaktadır.')}>
                <span className="material-symbols-outlined text-base">info</span>
              </button>
            </div>
          </div>
        </div>

        {/* Detail Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10">

          {/* Left */}
          <div className="flex flex-col gap-10">

            {/* Ratios */}
            <div>
              <div className="mb-5">
                <h3 className="text-lg font-bold text-gray-900 mb-1">Uygunluk Oranları</h3>
                <p className="text-sm text-gray-500">En güncel BIST Katılım Endeksi kuralları baz alınarak hesaplanmıştır.</p>
              </div>

              {stock.ratios && stock.ratios.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {stock.ratios.map((r, i) => (
                    <div key={i} className={`bg-white border border-gray-200 rounded-xl p-5${r.fullWidth ? ' col-span-full' : ''}`}>
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="text-sm font-semibold text-gray-900">{r.label}</div>
                          <div className="text-xs text-gray-500 mt-0.5">{r.sublabel}</div>
                        </div>
                        <div className="text-xl font-bold text-gray-900">{r.value}</div>
                      </div>
                      <div>
                        <ProgressBar targetWidth={r.barWidth} danger={!r.passed} />
                        <div className="flex items-center justify-between mt-2 text-xs">
                          <span className={`font-medium ${r.passed ? 'text-emerald-600' : 'text-red-500'}`}>{r.passed ? 'Geçti' : 'Geçemedi'}</span>
                          <span className="text-gray-400">{r.threshold}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">Bu hisse için detaylı oran verisi mevcut değil.</p>
              )}
            </div>

            {/* Why section */}
            {stock.why && (
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{stock.compliant ? 'Neden Katılım Endeksine Uygun?' : 'Neden Katılım Endeksine Uygun Değil?'}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{stock.why}</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="flex flex-col gap-6">

            {/* Report */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Rapor</h3>
              <div className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col gap-3.5">
                <p className="text-[13px] text-gray-500 leading-relaxed">Ç3 2023 dönemi için detaylı Şeriat uygunluk analiz raporunu indirin.</p>
                <button className="flex items-center justify-center gap-1.5 w-full px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => alert('Rapor indiriliyor...')}>
                  <span className="material-symbols-outlined text-base">download</span>
                  Tam Raporu İndir
                </button>
              </div>
            </div>

            {/* Similar Stocks */}
            {stock.similar && stock.similar.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Benzer Uygun Hisseler</h3>
                <div className="bg-white border border-gray-200 rounded-xl p-2">
                  {stock.similar.map(s => (
                    <Link key={s.ticker} to={`/stock/${s.ticker}`} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{s.ticker}</div>
                        <div className="text-xs text-gray-500">{s.name}</div>
                      </div>
                      <span className="material-symbols-outlined text-emerald-500 text-lg">check_circle</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Stock Lookup */}
            <div>
              <h3 className="text-sm font-semibold text-emerald-700 mb-3">Hisse Sorgula</h3>
              <div className="border border-emerald-200 rounded-xl p-4 bg-gradient-to-br from-green-50 to-emerald-50">
                <p className="text-[13px] text-emerald-800 mb-3.5 leading-relaxed">Elinizdeki hissenin katılım durumunu hemen öğrenin.</p>
                <form className="flex gap-2" onSubmit={handleSidebarSearch}>
                  <input
                    type="text"
                    placeholder="BIMAS, THYAO..."
                    value={sidebarTicker}
                    onChange={e => setSidebarTicker(e.target.value)}
                    className="flex-1 h-9 px-3 border border-emerald-200 rounded-lg text-[13px] outline-none bg-white/70 min-w-0"
                  />
                  <button type="submit" className="px-4 py-2 bg-emerald-500 text-white text-sm font-semibold rounded-lg hover:bg-emerald-600 transition-colors cursor-pointer">Sorgula</button>
                </form>
              </div>
            </div>

            {/* Related Articles */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">İlgili Makaleler</h3>
              <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col gap-1">
                {articles.map(a => (
                  <Link key={a.id} to={`/article/${a.slug}`} className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                    <span className="material-symbols-outlined text-emerald-500 shrink-0 mt-0.5 text-lg">article</span>
                    <span className="text-[13px] text-gray-700 leading-relaxed">{a.title}</span>
                  </Link>
                ))}
              </div>
            </div>

          </aside>
        </div>
      </div>

      <Footer />
    </div>
  )
}
