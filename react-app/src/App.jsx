import { Routes, Route, Navigate } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import HomePage from './pages/HomePage/HomePage'
import StockPage from './pages/StockPage/StockPage'
import StocksPage from './pages/StocksPage/StocksPage'
import BlogPage from './pages/BlogPage/BlogPage'
import ArticlePage from './pages/ArticlePage/ArticlePage'
import AboutPage from './pages/AboutPage/AboutPage'
import MethodologyPage from './pages/MethodologyPage/MethodologyPage'
import ContactPage from './pages/ContactPage/ContactPage'
import PrivacyPage from './pages/PrivacyPage/PrivacyPage'
import LoginPage from './pages/LoginPage/LoginPage'
import AuthVerifyPage from './pages/AuthVerifyPage/AuthVerifyPage'
import WatchlistPage from './pages/WatchlistPage/WatchlistPage'
import ProfilePage from './pages/ProfilePage/ProfilePage'

export default function App() {
  return (
    <AuthProvider>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/stocks" element={<StocksPage />} />
        <Route path="/stock/:ticker" element={<StockPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/article/:slug" element={<ArticlePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/methodology" element={<MethodologyPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/auth/verify" element={<AuthVerifyPage />} />
        <Route path="/watchlist" element={<ProtectedRoute><WatchlistPage /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  )
}
