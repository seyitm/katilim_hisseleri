import { Link } from 'react-router-dom'
import { formatDate } from '../../lib/api'

export default function BlogCard({ article }) {
  return (
    <Link
      to={`/article/${article.slug}`}
      className="group bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
    >
      <div
        className="aspect-video overflow-hidden bg-gray-100"
        style={!article.imgSrc ? { background: article.imgGradient } : {}}
      >
        {article.imgSrc ? (
          <img
            src={article.imgSrc}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
            onError={e => {
              e.target.style.display = 'none'
              e.target.parentElement.style.background = article.imgGradient
            }}
          />
        ) : null}
      </div>
      <div className="p-5 flex flex-col gap-2.5 flex-1">
        <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-bold tracking-wide uppercase bg-emerald-500/10 text-emerald-700">
          {article.category}
        </span>
        <h3 className="text-base font-semibold leading-snug text-gray-900 group-hover:text-emerald-700 transition-colors">
          {article.title}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">{article.excerpt}</p>
        <div className="text-xs text-gray-400 flex items-center gap-2 mt-auto pt-2">
          <span>{article.publishedAt ? formatDate(article.publishedAt) : article.date}</span>
          <span>•</span>
          <span>{article.readTime}</span>
        </div>
      </div>
    </Link>
  )
}
