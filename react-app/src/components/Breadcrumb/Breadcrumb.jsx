import { Link } from 'react-router-dom'

export default function Breadcrumb({ items }) {
  return (
    <nav className="flex items-center gap-1.5 text-sm text-gray-400 flex-wrap mb-6">
      {items.map((item, i) => (
        <span key={i} className="contents">
          {i > 0 && <span className="material-symbols-outlined text-gray-300 text-base">chevron_right</span>}
          {item.to ? (
            <Link to={item.to} className="text-gray-500 hover:text-gray-900 transition-colors">{item.label}</Link>
          ) : (
            <span className="text-gray-900 font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}
