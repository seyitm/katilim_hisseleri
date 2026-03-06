import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'
import { api, formatDate, formatViews } from '../../lib/api'

export default function ArticlePage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [article, setArticle] = useState(null)
  const [relatedArticles, setRelatedArticles] = useState([])
  const [sidebarTicker, setSidebarTicker] = useState('')

  useEffect(() => {
    api.getArticle(slug).then(setArticle).catch(() => navigate('/blog', { replace: true }))
    api.getArticles().then(data => setRelatedArticles(data.filter(a => a.slug !== slug).slice(0, 3))).catch(() => {})
  }, [slug, navigate])

  if (!article) return <div className="flex flex-col min-h-screen"><Navbar /><div className="flex-1 flex items-center justify-center text-gray-400">Yükleniyor...</div><Footer /></div>

  const shortTitle = article.title.length > 40 ? article.title.substring(0, 40) + '…' : article.title

  function handleSidebarSearch(e) {
    e.preventDefault()
    const t = sidebarTicker.trim()
    if (t) navigate('/stock/' + t.toUpperCase())
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <div className="max-w-[1100px] mx-auto w-full pt-6 px-4 md:px-10">
        <Breadcrumb items={[
          { label: <span className="material-symbols-outlined text-lg">home</span>, to: '/' },
          { label: 'Blog', to: '/blog' },
          { label: shortTitle },
        ]} />
      </div>

      <div className="max-w-[1100px] mx-auto w-full grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10 px-4 md:px-10 py-8">
        {/* Main */}
        <main>
          <div className="mb-8">
            <span className="inline-block text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full mb-4">{article.category}</span>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-4">{article.title}</h1>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>{article.publishedAt ? formatDate(article.publishedAt) : article.date}</span>
              <span>•</span>
              <span>{article.readTime}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">visibility</span>
                {typeof article.views === 'number' ? formatViews(article.views) : article.views}
              </span>
            </div>
          </div>

          {(article.imgSrc || article.imgGradient) && (
            <div className="w-full aspect-video rounded-xl overflow-hidden mb-8 bg-gray-100">
              {article.imgSrc ? (
                <img
                  src={article.imgSrc}
                  alt="Makale kapak görseli"
                  className="w-full h-full object-cover"
                  onError={e => {
                    e.target.style.display = 'none'
                    e.target.parentElement.style.background = article.imgGradient
                  }}
                />
              ) : (
                <div className="w-full h-full" style={{ background: article.imgGradient }} />
              )}
            </div>
          )}

          <div className="text-[15px] text-gray-700 leading-relaxed">
            {article.body ? article.body.map((block, i) => {
              switch (block.type) {
                case 'h2': return <h2 key={i} className="text-xl font-bold text-gray-900 mt-8 mb-3">{block.content}</h2>
                case 'h3': return <h3 key={i} className="text-lg font-semibold text-gray-900 mt-6 mb-2">{block.content}</h3>
                case 'p': return <p key={i} className="mb-4">{block.content}</p>
                case 'callout': return (
                  <div key={i} className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded-r-lg my-6 text-sm leading-relaxed">
                    <strong>{block.content.includes(':') ? block.content.split(':')[0] + ':' : ''}</strong> {block.content.includes(':') ? block.content.split(':').slice(1).join(':') : block.content}
                  </div>
                )
                case 'list': return (
                  <ul key={i} className="list-disc pl-5 mb-4 space-y-1">
                    {block.items.map((item, j) => <li key={j}>{item}</li>)}
                  </ul>
                )
                default: return <p key={i} className="mb-4">{block.content}</p>
              }
            }) : (
              <>
                <p className="mb-4">Bu makalenin içeriği yakında eklenecektir.</p>
                <p>Daha fazla bilgi için <Link to="/blog" className="text-emerald-700 underline">blog sayfamızı</Link> ziyaret edebilirsiniz.</p>
              </>
            )}
          </div>
        </main>

        {/* Sidebar */}
        <aside className="flex flex-col gap-6">

          {/* TOC */}
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">İçindekiler</h3>
            {article.body ? article.body.filter(b => b.type === 'h2' || b.type === 'h3').map((b, i) => (
              <span key={i} className={`block text-sm py-1.5 ${b.type === 'h3' ? 'pl-4 text-gray-600' : i === 0 ? 'text-emerald-600 font-medium' : 'text-gray-600'} hover:text-emerald-600 transition-colors`}>
                {b.content}
              </span>
            )) : (
              <span className="text-sm text-gray-500">İçerik yükleniyor...</span>
            )}
          </div>

          {/* Related Articles */}
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">İlgili Makaleler</h3>
            {relatedArticles.map(a => (
              <Link key={a.id} to={`/article/${a.slug}`} className="flex gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                <span className="material-symbols-outlined text-emerald-500 shrink-0 mt-0.5 text-lg">article</span>
                <div>
                  <div className="text-sm font-medium text-gray-900">{a.title}</div>
                  <div className="text-xs text-gray-500">{a.readTime}</div>
                </div>
              </Link>
            ))}
          </div>

          {/* Hisse CTA */}
          <div className="border border-emerald-200 rounded-xl p-5 bg-gradient-to-br from-green-50 to-emerald-50">
            <h3 className="text-sm font-semibold text-emerald-700 mb-2">Hisse Sorgula</h3>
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

        </aside>
      </div>

      <Footer />
    </div>
  )
}
