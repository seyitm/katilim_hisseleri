import { useState } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'

export default function LoginPage() {
  const { isAuthenticated, requestMagicLink } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const redirect = searchParams.get('redirect') || '/'

  const [email, setEmail] = useState('')
  const [step, setStep] = useState(1)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState(null)

  if (isAuthenticated) {
    navigate(redirect, { replace: true })
    return null
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!email.trim()) return
    setSending(true)
    setError(null)
    try {
      await requestMagicLink(email.trim())
      setStep(2)
    } catch (err) {
      setError(err.message || 'Bir hata oluştu')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-[440px] bg-white border border-gray-200 rounded-2xl p-8">
          {step === 1 ? (
            <>
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-50 mb-4">
                  <span className="material-symbols-outlined text-emerald-500 text-2xl">person</span>
                </div>
                <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight mb-2">Giriş Yap</h1>
                <p className="text-sm text-gray-500">E-posta adresinizi girerek hesabınıza giriş yapın veya yeni hesap oluşturun.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-1.5">E-posta Adresi</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="ornek@email.com"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-gray-400 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.05)] transition-all"
                    autoFocus
                  />
                </div>
                {error && <p className="text-sm text-red-500">{error}</p>}
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white font-semibold text-sm rounded-lg transition-colors cursor-pointer"
                >
                  {sending ? 'Gönderiliyor...' : 'Giriş Bağlantısı Gönder'}
                </button>
              </form>

              <p className="text-xs text-gray-400 text-center mt-6 leading-relaxed">
                Giriş yaparak <Link to="/privacy" className="text-emerald-600 hover:underline">Gizlilik Politikası</Link>'nı kabul etmiş olursunuz.
              </p>
            </>
          ) : (
            <div className="text-center py-4">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-emerald-50 mb-5">
                <span className="material-symbols-outlined text-emerald-500 text-3xl">mail</span>
              </div>
              <h2 className="text-xl font-extrabold text-gray-900 mb-2">E-postanızı Kontrol Edin</h2>
              <p className="text-sm text-gray-500 mb-6">
                <strong className="text-gray-700">{email}</strong> adresine giriş bağlantısı gönderdik. E-postanızdaki bağlantıya tıklayarak giriş yapabilirsiniz.
              </p>
              <div className="bg-gray-50 rounded-lg p-4 text-xs text-gray-500 mb-6 leading-relaxed">
                E-posta birkaç dakika içinde gelmezse spam klasörünüzü kontrol edin.
              </div>
              <button
                onClick={() => setStep(1)}
                className="text-sm text-emerald-600 font-medium hover:text-emerald-700 transition-colors cursor-pointer"
              >
                ← Farklı e-posta kullan
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
