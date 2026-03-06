import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto py-10 px-4 md:px-10">
      <div className="max-w-[1100px] mx-auto flex items-center justify-between gap-6 flex-wrap">
        <div className="flex items-center gap-2.5">
          <svg width="24" height="24" viewBox="0 0 48 48" fill="#10b981" xmlns="http://www.w3.org/2000/svg">
            <path d="M42.1739 20.1739L27.8261 5.82609C29.1366 7.13663 28.3989 10.1876 26.2002 13.7654C24.8538 15.9564 22.9595 18.3449 20.6522 20.6522C18.3449 22.9595 15.9564 24.8538 13.7654 26.2002C10.1876 28.3989 7.13663 29.1366 5.82609 27.8261L20.1739 42.1739C21.4845 43.4845 24.5355 42.7467 28.1133 40.548C30.3042 39.2016 32.6927 37.3073 35 35C37.3073 32.6927 39.2016 30.3042 40.548 28.1133C42.7467 24.5355 43.4845 21.4845 42.1739 20.1739Z" />
          </svg>
          <span className="text-[15px] font-bold text-gray-900">Katılım Hisseleri</span>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link to="/blog" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Blog</Link>
          <Link to="/methodology" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Metodoloji</Link>
          <Link to="/about" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Hakkımızda</Link>
          <Link to="/contact" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">İletişim</Link>
          <Link to="/privacy" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Gizlilik</Link>
        </div>

        <p className="w-full text-xs text-gray-400 mt-4 pt-4 border-t border-gray-100 text-center">
          © 2024 Katılım Hisseleri. Tüm hakları saklıdır. Bu site yatırım tavsiyesi vermemektedir.
        </p>
      </div>
    </footer>
  )
}
