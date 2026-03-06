import { useEffect, useState } from 'react'
import { useSearchParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'

export default function AuthVerifyPage() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  const { verifyAndLogin } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!token) {
      setError('Geçersiz bağlantı')
      return
    }

    verifyAndLogin(token)
      .then(() => navigate('/', { replace: true }))
      .catch(err => setError(err.message || 'Bağlantı geçersiz veya süresi dolmuş'))
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-[440px] text-center">
          {error ? (
            <>
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-red-50 mb-5">
                <span className="material-symbols-outlined text-red-500 text-3xl">error</span>
              </div>
              <h1 className="text-xl font-extrabold text-gray-900 mb-2">Giriş Başarısız</h1>
              <p className="text-sm text-gray-500 mb-6">{error}</p>
              <Link to="/login" className="text-sm text-emerald-600 font-medium hover:text-emerald-700 transition-colors">
                ← Tekrar dene
              </Link>
            </>
          ) : (
            <>
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-emerald-50 mb-5">
                <span className="material-symbols-outlined text-emerald-500 text-3xl animate-spin">progress_activity</span>
              </div>
              <h1 className="text-xl font-extrabold text-gray-900 mb-2">Giriş yapılıyor...</h1>
              <p className="text-sm text-gray-500">Lütfen bekleyin.</p>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
