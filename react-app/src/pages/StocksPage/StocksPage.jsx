import { useState, useEffect } from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import StockTable from '../../components/StockTable/StockTable'
import { api } from '../../lib/api'

const TABS = [
  { key: 'popular', label: 'En Popüler' },
  { key: 'bist30', label: 'BIST 30' },
  { key: 'bist100', label: 'BIST 100' },
]

export default function StocksPage() {
  const [activeTab, setActiveTab] = useState('popular')
  const [searchQuery, setSearchQuery] = useState('')
  const [stocks, setStocks] = useState([])

  useEffect(() => {
    api.getStocks({ category: activeTab }).then(setStocks).catch(() => {})
  }, [activeTab])

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <div className="max-w-[1100px] mx-auto w-full mt-10 mb-14 px-4 md:px-10">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-[28px] font-bold text-gray-900 tracking-tight">Hisse Tarama</h1>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center border-b border-gray-200">
            {/* Tabs */}
            <div className="flex w-full sm:w-auto sm:flex-1 overflow-x-auto border-b border-gray-100 sm:border-0 px-3 md:px-6">
              {TABS.map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`py-3.5 mr-5 text-sm font-medium border-b-2 whitespace-nowrap transition-all cursor-pointer ${
                    activeTab === tab.key
                      ? 'text-gray-900 font-semibold border-gray-900'
                      : 'text-gray-500 border-transparent hover:text-gray-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            {/* Search */}
            <div className="flex-1 sm:flex-none mx-3 my-2 sm:my-0 sm:mr-3">
              <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 h-9 focus-within:border-gray-400 focus-within:shadow-[0_0_0_3px_rgba(0,0,0,0.05)] transition-all">
                <span className="material-symbols-outlined text-gray-400 text-[18px]">search</span>
                <input
                  type="text"
                  placeholder="Hisse ara..."
                  className="w-full sm:w-44 border-none outline-none bg-transparent text-sm text-gray-900 placeholder:text-gray-400"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>

          <StockTable stocks={stocks} filterQuery={searchQuery} />
        </div>
      </div>

      <div className="flex-1" />
      <Footer />
    </div>
  )
}
