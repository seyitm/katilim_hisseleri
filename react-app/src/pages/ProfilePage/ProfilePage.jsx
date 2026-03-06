import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'

export default function ProfilePage() {
  const { user, logout, updateProfile } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState(user?.name || '')
  const [saved, setSaved] = useState(false)

  function handleSave(e) {
    e.preventDefault()
    updateProfile({ name: name.trim() })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  function handleLogout() {
    logout()
    navigate('/')
  }

  const initial = (user?.name?.[0] || user?.email?.[0] || '?').toUpperCase()
  const memberDate = user?.createdAt ? new Date(user.createdAt).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long', day: 'numeric' }) : '—'

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <div className="max-w-[1100px] mx-auto w-full pt-6 px-4 md:px-10">
        <Breadcrumb items={[
          { label: <span className="material-symbols-outlined text-lg">home</span>, to: '/' },
          { label: 'Profilim' },
        ]} />
      </div>

      <main className="max-w-[600px] mx-auto w-full px-4 md:px-10 py-8 flex-1">
        {/* Profile Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 text-white text-xl font-bold">{initial}</div>
          <div>
            <h1 className="text-xl font-extrabold text-gray-900 tracking-tight">{user?.name || 'Kullanıcı'}</h1>
            <p className="text-sm text-gray-500">{user?.email}</p>
          </div>
        </div>

        {/* Account Info */}
        <section className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
          <h2 className="text-base font-bold text-gray-900 mb-4">Hesap Bilgileri</h2>
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label htmlFor="profile-name" className="block text-sm font-semibold text-gray-900 mb-1.5">Ad</label>
              <input
                id="profile-name"
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Adınız"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-gray-400 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.05)] transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-1.5">E-posta</label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm bg-gray-50 text-gray-500 cursor-not-allowed"
              />
              <p className="text-xs text-gray-400 mt-1">E-posta adresi değiştirilemez.</p>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-1.5">Üyelik Tarihi</label>
              <p className="text-sm text-gray-600">{memberDate}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm rounded-lg transition-colors cursor-pointer"
              >
                Kaydet
              </button>
              {saved && (
                <span className="text-sm text-emerald-600 font-medium flex items-center gap-1">
                  <span className="material-symbols-outlined text-lg">check</span>
                  Kaydedildi
                </span>
              )}
            </div>
          </form>
        </section>

        {/* Quick Links */}
        <section className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
          <h2 className="text-base font-bold text-gray-900 mb-4">Hızlı Erişim</h2>
          <div className="space-y-2">
            <a
              href="/watchlist"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <span className="material-symbols-outlined text-emerald-500">bookmark</span>
              <div>
                <div className="text-sm font-medium text-gray-900">Takip Listem</div>
                <div className="text-xs text-gray-500">Kayıtlı hisselerinizi görüntüleyin</div>
              </div>
              <span className="material-symbols-outlined text-gray-400 ml-auto text-lg">chevron_right</span>
            </a>
            <a
              href="/stocks"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <span className="material-symbols-outlined text-emerald-500">analytics</span>
              <div>
                <div className="text-sm font-medium text-gray-900">Hisseleri Keşfet</div>
                <div className="text-xs text-gray-500">Tüm hisseleri görüntüleyin ve arayın</div>
              </div>
              <span className="material-symbols-outlined text-gray-400 ml-auto text-lg">chevron_right</span>
            </a>
          </div>
        </section>

        {/* Danger Zone */}
        <section className="bg-white border border-red-200 rounded-xl p-6">
          <h2 className="text-base font-bold text-gray-900 mb-2">Hesap İşlemleri</h2>
          <p className="text-sm text-gray-500 mb-4">Oturumu kapatabilir veya hesabınızı silebilirsiniz.</p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleLogout}
              className="px-5 py-2.5 bg-gray-900 hover:bg-gray-700 text-white font-semibold text-sm rounded-lg transition-colors cursor-pointer"
            >
              Çıkış Yap
            </button>
            <button
              onClick={() => {
                if (window.confirm('Hesabınızı silmek istediğinize emin misiniz? Bu işlem geri alınamaz.')) {
                  logout()
                  localStorage.removeItem('katilim_watchlist')
                  navigate('/')
                }
              }}
              className="px-5 py-2.5 bg-white border border-red-200 text-red-600 hover:bg-red-50 font-semibold text-sm rounded-lg transition-colors cursor-pointer"
            >
              Hesabı Sil
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
