import { useNavigate } from 'react-router-dom'
import Badge from '../Badge/Badge'

export default function StockTable({ stocks, filterQuery = '' }) {
  const navigate = useNavigate()
  const q = filterQuery.toLowerCase()
  const filtered = stocks.filter(s =>
    !q || s.ticker.toLowerCase().includes(q) || s.name.toLowerCase().includes(q)
  )

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse table-fixed">
        <colgroup>
          <col className="w-[56%] sm:w-[53%]" />
          <col className="w-[22%] sm:w-[23%]" />
          <col className="w-[22%] sm:w-[24%]" />
        </colgroup>
        <thead>
          <tr>
            <th className="px-3 sm:px-6 py-3 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-[0.7px] bg-white border-b border-gray-100 whitespace-nowrap">Şirket</th>
            <th className="px-3 sm:px-6 py-3 text-center text-[11px] font-semibold text-gray-400 uppercase tracking-[0.7px] bg-white border-b border-gray-100 whitespace-nowrap">Hisse</th>
            <th className="px-3 sm:px-6 py-3 text-right text-[11px] font-semibold text-gray-400 uppercase tracking-[0.7px] bg-white border-b border-gray-100 whitespace-nowrap">Durum</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(s => (
            <tr
              key={s.ticker}
              onClick={() => navigate('/stock/' + s.ticker)}
              className="border-b border-gray-50 last:border-0 hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <td className="px-3 sm:px-6 py-3 sm:py-4 align-middle overflow-hidden">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-sm font-bold text-gray-500 shrink-0">
                    {s.ticker[0]}
                  </div>
                  <span className="font-medium text-sm text-gray-900 truncate">{s.name}</span>
                </div>
              </td>
              <td className="px-3 sm:px-6 py-3 sm:py-4 align-middle text-center">
                <span className="bg-gray-100 text-gray-500 rounded px-2 py-0.5 text-xs font-semibold tracking-wide">
                  {s.ticker}
                </span>
              </td>
              <td className="px-3 sm:px-6 py-3 sm:py-4 align-middle text-right">
                <Badge compliant={s.compliant} />
              </td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr>
              <td colSpan={3} className="text-center py-6 text-gray-400">
                Sonuç bulunamadı.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
