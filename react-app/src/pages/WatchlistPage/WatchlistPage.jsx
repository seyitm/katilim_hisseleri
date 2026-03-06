import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'
import Badge from '../../components/Badge/Badge'
import { api } from '../../lib/api'

export default function WatchlistPage() {
  const [watchlist, setWatchlist] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    api.getWatchlist()
      .then(setWatchlist)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  async function removeItem(ticker) {
    try {
      await api.removeFromWatchlist(ticker)
      setWatchlist(prev => prev.filter(w => w.ticker !== ticker))
    } catch {}
  }

  const filtered = watchlist.filter(w =>
    !search || w.ticker.toLowerCase().includes(search.toLowerCase()) || w.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <div className="max-w-[1100px] mx-auto w-full pt-6 px-4 md:px-10">
        <Breadcrumb items={[
          { label: <span className="material-symbols-outlined text-lg">home</span>, to: '/' },
          { label: 'Takip Listem' },
        ]} />
      </div>

      <main className="max-w-[1100px] mx-auto w-full px-4 md:px-10 py-8 flex-1">
        <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Takip Listem</h1>
            <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">{watchlist.length} hisse</span>
          </div>
          {watchlist.length > 0 && (
            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 h-9 focus-within:border-gray-400 focus-within:shadow-[0_0_0_3px_rgba(0,0,0,0.05)] transition-all">
              <span className="material-symbols-outlined text-gray-400 text-[18px]">search</span>
              <input
                type="text"
                placeholder="Liste içinde ara..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-44 border-none outline-none bg-transparent text-sm text-gray-900 placeholder:text-gray-400"
              />
            </div>
          )}
        </div>

        {watchlist.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-5">
              <span className="material-symbols-outlined text-gray-400 text-3xl">bookmark_border</span>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Henüz hisse eklemediniz</h2>
            <p className="text-sm text-gray-500 mb-6 max-w-[360px]">İlgilendiğiniz hisseleri takip listenize ekleyerek kolayca takip edebilirsiniz.</p>
            <Link to="/stocks" className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm rounded-lg transition-colors">
              <span className="material-symbols-outlined text-lg">search</span>
              Hisseleri Keşfet
            </Link>
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left px-4 sm:px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Hisse</th>
                  <th className="text-left px-4 sm:px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide hidden sm:table-cell">Sektör</th>
                  <th className="text-center px-4 sm:px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Durum</th>
                  <th className="text-right px-4 sm:px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide w-20"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(item => (
                  <tr
                    key={item.ticker}
                    className="border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => navigate(`/stock/${item.ticker}`)}
                  >
                    <td className="px-4 sm:px-6 py-3.5">
                      <div className="font-semibold text-sm text-gray-900">{item.ticker}</div>
                      <div className="text-xs text-gray-500 truncate max-w-[200px]">{item.name}</div>
                    </td>
                    <td className="px-4 sm:px-6 py-3.5 text-sm text-gray-500 hidden sm:table-cell">{item.sector || '—'}</td>
                    <td className="px-4 sm:px-6 py-3.5 text-center">
                      <Badge compliant={item.compliant} />
                    </td>
                    <td className="px-4 sm:px-6 py-3.5 text-right">
                      <button
                        onClick={e => { e.stopPropagation(); removeItem(item.ticker) }}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                        title="Listeden kaldır"
                      >
                        <span className="material-symbols-outlined text-lg">delete</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && search && (
              <div className="py-10 text-center text-sm text-gray-500">
                "{search}" ile eşleşen hisse bulunamadı.
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
