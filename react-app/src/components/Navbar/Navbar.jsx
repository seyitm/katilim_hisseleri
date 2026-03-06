import { useState, useRef, useEffect } from 'react'
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const LogoSvg = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M42.1739 20.1739L27.8261 5.82609C29.1366 7.13663 28.3989 10.1876 26.2002 13.7654C24.8538 15.9564 22.9595 18.3449 20.6522 20.6522C18.3449 22.9595 15.9564 24.8538 13.7654 26.2002C10.1876 28.3989 7.13663 29.1366 5.82609 27.8261L20.1739 42.1739C21.4845 43.4845 24.5355 42.7467 28.1133 40.548C30.3042 39.2016 32.6927 37.3073 35 35C37.3073 32.6927 39.2016 30.3042 40.548 28.1133C42.7467 24.5355 43.4845 21.4845 42.1739 20.1739Z" />
    <path d="M7.24189 26.4066C7.31369 26.4411 7.64204 26.5637 8.52504 26.3738C9.59462 26.1438 11.0343 25.5311 12.7183 24.4963C14.7583 23.2426 17.0256 21.4503 19.238 19.238C21.4503 17.0256 23.2426 14.7583 24.4963 12.7183C25.5311 11.0343 26.1438 9.59463 26.3738 8.52504C26.5637 7.64204 26.4411 7.31369 26.4066 7.24189C26.345 7.21246 26.143 7.14535 25.6664 7.1918C24.9745 7.25925 23.9954 7.5498 22.7699 8.14278C20.3369 9.32007 17.3369 11.4915 14.4142 14.4142C11.4915 17.3369 9.32007 20.3369 8.14278 22.7699C7.5498 23.9954 7.25925 24.9745 7.1918 25.6664C7.14534 26.143 7.21246 26.345 7.24189 26.4066Z" />
  </svg>
)

const navLink = ({ isActive }) =>
  `text-sm font-medium transition-colors ${isActive ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()
  const { user, isAuthenticated, logout } = useAuth()
  const onStockPage = location.pathname.startsWith('/stock') || location.pathname === '/stocks'

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handleSearch(e) {
    e.preventDefault()
    const t = search.trim()
    if (t) {
      setMobileOpen(false)
      navigate('/stock/' + t.toUpperCase())
    }
  }

  function close() { setMobileOpen(false) }

  return (
    <>
      <header
        className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 h-16 flex items-center justify-between gap-8 px-4 md:px-10"
      >
        <Link to="/" className="flex items-center gap-2.5 shrink-0 text-emerald-500" onClick={close}>
          <LogoSvg size={28} />
          <span className="text-[17px] font-bold text-gray-900 tracking-tight">Katılım Hisseleri</span>
        </Link>

        <ul className="hidden md:flex items-center gap-7 list-none">
          <li><NavLink to="/" className={navLink} end>Ana Sayfa</NavLink></li>
          <li>
            <Link
              to="/stocks"
              className={`text-sm font-medium transition-colors ${onStockPage ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
            >
              Hisseler
            </Link>
          </li>
          <li><NavLink to="/blog" className={navLink}>Blog</NavLink></li>
          <li><NavLink to="/about" className={navLink}>Hakkımızda</NavLink></li>
        </ul>

        <div className="hidden md:flex items-center gap-4 shrink-0">
          <form
            className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 h-9 focus-within:border-gray-400 focus-within:shadow-[0_0_0_3px_rgba(0,0,0,0.05)] transition-all"
            onSubmit={handleSearch}
          >
            <span className="material-symbols-outlined text-gray-400 text-[18px]">search</span>
            <input
              type="text"
              placeholder="Hisse ara..."
              className="w-44 border-none outline-none bg-transparent text-sm text-gray-900 placeholder:text-gray-400"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </form>
          {isAuthenticated ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(v => !v)}
                className="inline-flex items-center justify-center w-[34px] h-[34px] rounded-full bg-emerald-500 text-white text-sm font-bold cursor-pointer hover:bg-emerald-600 transition-colors"
              >
                {(user?.name?.[0] || user?.email?.[0] || '?').toUpperCase()}
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-50">
                  <div className="px-4 py-2.5 border-b border-gray-100">
                    <div className="text-sm font-semibold text-gray-900 truncate">{user?.name || 'Kullanıcı'}</div>
                    <div className="text-xs text-gray-500 truncate">{user?.email}</div>
                  </div>
                  <Link to="/profile" onClick={() => setDropdownOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                    <span className="material-symbols-outlined text-lg text-gray-400">person</span> Profilim
                  </Link>
                  <Link to="/watchlist" onClick={() => setDropdownOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                    <span className="material-symbols-outlined text-lg text-gray-400">bookmark</span> Takip Listem
                  </Link>
                  <button
                    onClick={() => { setDropdownOpen(false); logout(); navigate('/') }}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors w-full cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-lg">logout</span> Çıkış Yap
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="inline-flex items-center justify-center h-[34px] px-3.5 text-sm font-medium bg-gray-900 text-white rounded-md hover:bg-gray-700 transition-colors">
              Giriş Yap
            </Link>
          )}
        </div>

        <button
          className="md:hidden flex items-center justify-center w-9 h-9 rounded-md border border-gray-200 bg-white cursor-pointer shrink-0"
          onClick={() => setMobileOpen(v => !v)}
          aria-label="Menü"
          aria-expanded={mobileOpen}
        >
          <span className="material-symbols-outlined text-gray-700">{mobileOpen ? 'close' : 'menu'}</span>
        </button>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 top-16 z-40 bg-black/20" onClick={close} />
      )}

      {mobileOpen && (
        <nav className="fixed top-16 left-0 right-0 z-50 bg-white border-b border-gray-200 px-5 pb-5 pt-2 flex flex-col gap-0 shadow-lg">
          <NavLink
            to="/"
            className={({ isActive }) => `block py-3 px-1 text-[15px] font-medium border-b border-gray-100 transition-colors ${isActive ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
            end
            onClick={close}
          >
            Ana Sayfa
          </NavLink>
          <Link
            to="/stocks"
            className={`block py-3 px-1 text-[15px] font-medium border-b border-gray-100 transition-colors ${onStockPage ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
            onClick={close}
          >
            Hisseler
          </Link>
          <NavLink
            to="/blog"
            className={({ isActive }) => `block py-3 px-1 text-[15px] font-medium border-b border-gray-100 transition-colors ${isActive ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
            onClick={close}
          >
            Blog
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => `block py-3 px-1 text-[15px] font-medium border-b border-gray-100 transition-colors ${isActive ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
            onClick={close}
          >
            Hakkımızda
          </NavLink>
          {isAuthenticated ? (
            <>
              <Link to="/watchlist" className="block py-3 px-1 text-[15px] font-medium border-b border-gray-100 text-gray-500 hover:text-gray-900 transition-colors" onClick={close}>Takip Listem</Link>
              <Link to="/profile" className="block py-3 px-1 text-[15px] font-medium border-b border-gray-100 text-gray-500 hover:text-gray-900 transition-colors" onClick={close}>Profilim</Link>
              <button onClick={() => { close(); logout(); navigate('/') }} className="block w-full text-left py-3 px-1 text-[15px] font-medium text-red-600 hover:text-red-700 transition-colors cursor-pointer">Çıkış Yap</button>
            </>
          ) : (
            <Link to="/login" className="block py-3 px-1 text-[15px] font-medium text-emerald-600 hover:text-emerald-700 transition-colors" onClick={close}>Giriş Yap</Link>
          )}
          <form
            className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 h-10 mt-3 focus-within:border-gray-400 transition-all"
            onSubmit={handleSearch}
          >
            <span className="material-symbols-outlined text-gray-400 text-[18px]">search</span>
            <input
              type="text"
              placeholder="Hisse arayın..."
              className="flex-1 border-none outline-none bg-transparent text-sm text-gray-900 placeholder:text-gray-400"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </form>
        </nav>
      )}
    </>
  )
}
