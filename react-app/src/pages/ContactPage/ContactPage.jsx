import { useState } from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'

const SUBJECTS = [
  { value: '', label: 'Konu seçiniz' },
  { value: 'genel', label: 'Genel Soru' },
  { value: 'oneri', label: 'Öneri' },
  { value: 'hata', label: 'Hata Bildirimi' },
  { value: 'isbirligi', label: 'İş Birliği' },
]

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <div className="max-w-[1100px] mx-auto w-full pt-6 px-4 md:px-10">
        <Breadcrumb items={[
          { label: <span className="material-symbols-outlined text-lg">home</span>, to: '/' },
          { label: 'İletişim' },
        ]} />
      </div>

      <main className="max-w-[1100px] mx-auto w-full px-4 md:px-10 py-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">İletişim</h1>
        <p className="text-base text-gray-500 mb-10 leading-relaxed">Soru, öneri veya geri bildirimleriniz için bize ulaşabilirsiniz.</p>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_340px] gap-10">
          {/* Form */}
          <div>
            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center">
                <span className="material-symbols-outlined text-emerald-500 text-4xl mb-3">check_circle</span>
                <h2 className="text-xl font-bold text-gray-900 mb-2">Mesajınız Gönderildi</h2>
                <p className="text-sm text-gray-500 mb-5">En kısa sürede size dönüş yapacağız.</p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }) }}
                  className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm rounded-lg transition-colors cursor-pointer"
                >
                  Yeni Mesaj Gönder
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-1.5">Ad Soyad</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Adınızı girin"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-gray-400 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.05)] transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-1.5">E-posta</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="ornek@email.com"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-gray-400 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.05)] transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-gray-900 mb-1.5">Konu</label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-gray-400 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.05)] transition-all bg-white cursor-pointer"
                  >
                    {SUBJECTS.map(s => <option key={s.value} value={s.value} disabled={!s.value}>{s.label}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-1.5">Mesaj</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Mesajınızı yazın..."
                    rows={5}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-gray-400 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.05)] transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm rounded-lg transition-colors cursor-pointer"
                >
                  Gönder
                </button>
              </form>
            )}
          </div>

          {/* Info Cards */}
          <div className="flex flex-col gap-4">
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <span className="material-symbols-outlined text-emerald-500 text-2xl mb-2 block">mail</span>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">E-posta</h3>
              <p className="text-sm text-gray-500">info@katilimhisseleri.com</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <span className="material-symbols-outlined text-emerald-500 text-2xl mb-2 block">schedule</span>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">Yanıt Süresi</h3>
              <p className="text-sm text-gray-500">Genellikle 1-2 iş günü içinde dönüş yapıyoruz.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <span className="material-symbols-outlined text-emerald-500 text-2xl mb-2 block">help</span>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">Sıkça Sorulanlar</h3>
              <p className="text-sm text-gray-500 mb-2">Sorunuzun cevabı metodoloji sayfamızda olabilir.</p>
              <a href="/methodology" className="text-sm text-emerald-600 font-medium hover:text-emerald-700 transition-colors">Metodoloji →</a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
