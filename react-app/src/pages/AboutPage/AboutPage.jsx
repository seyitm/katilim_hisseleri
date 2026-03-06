import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <div className="max-w-[1100px] mx-auto w-full pt-6 px-4 md:px-10">
        <Breadcrumb items={[
          { label: <span className="material-symbols-outlined text-lg">home</span>, to: '/' },
          { label: 'Hakkımızda' },
        ]} />
      </div>

      <main className="max-w-[800px] mx-auto w-full px-4 md:px-10 py-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">Hakkımızda</h1>
        <p className="text-base text-gray-500 mb-10 leading-relaxed">Katılım finansa uygun yatırım yapmak isteyen yatırımcılara güvenilir ve şeffaf bilgi sunuyoruz.</p>

        {/* Biz Kimiz */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Biz Kimiz?</h2>
          <p className="text-[15px] text-gray-700 leading-relaxed mb-4">
            Katılım Hisseleri, Borsa İstanbul'da işlem gören şirketleri İslami finans kriterlerine göre değerlendiren bağımsız bir platformdur. Amacımız, bireysel yatırımcılara finansal oran analizlerini anlaşılır ve erişilebilir bir şekilde sunmaktır.
          </p>
          <p className="text-[15px] text-gray-700 leading-relaxed">
            Platformumuz herhangi bir yatırım tavsiyesi vermez; yalnızca kamuya açık finansal verileri derleme, sınıflandırma ve katılım endeksi kriterlerine göre değerlendirme hizmeti sunar.
          </p>
        </section>

        {/* Misyon */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Misyonumuz</h2>
          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded-r-lg text-sm leading-relaxed text-gray-700">
            Katılım finansa uygun yatırım sürecini herkes için anlaşılır, güvenilir ve erişilebilir hâle getirmek. Her yatırımcının bilinçli kararlar verebilmesi için doğru bilgiye ulaşmasını sağlamak.
          </div>
        </section>

        {/* Neler Yapıyoruz */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Neler Yapıyoruz?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { icon: 'analytics', title: 'Hisse Analizi', desc: 'BIST şirketlerini 3 temel finansal oran üzerinden değerlendiriyoruz.' },
              { icon: 'verified', title: 'Uygunluk Taraması', desc: 'Yüzlerce hisseyi düzenli aralıklarla katılım kriterlerine göre tarayoruz.' },
              { icon: 'school', title: 'Eğitim İçerikleri', desc: 'Katılım finans, arındırma ve hisse seçimi konularında rehberler hazırlıyoruz.' },
              { icon: 'bookmark', title: 'Kişisel Takip', desc: 'Üyelerimiz ilgilendikleri hisseleri takip listesine ekleyebilir.' },
            ].map(item => (
              <div key={item.icon} className="bg-white border border-gray-200 rounded-xl p-5">
                <span className="material-symbols-outlined text-emerald-500 text-2xl mb-2 block">{item.icon}</span>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-[13px] text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Veri Kaynakları */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Veri Kaynakları</h2>
          <p className="text-[15px] text-gray-700 leading-relaxed mb-3">
            Analizlerimizde kullandığımız veriler aşağıdaki kamuya açık kaynaklardan elde edilmektedir:
          </p>
          <ul className="list-disc pl-5 text-[15px] text-gray-700 space-y-1.5 leading-relaxed">
            <li>Kamuyu Aydınlatma Platformu (KAP) mali tabloları</li>
            <li>Borsa İstanbul (BIST) resmi endeks verileri</li>
            <li>Katılım Endeksi Danışma Kurulu açıklamaları</li>
            <li>Şirketlerin yıllık faaliyet raporları</li>
          </ul>
        </section>

        {/* CTA */}
        <section className="rounded-2xl p-8 md:p-12 text-center border border-emerald-200 bg-gradient-to-br from-green-50 to-emerald-50">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Sorularınız mı var?</h2>
          <p className="text-sm text-gray-500 mb-5 max-w-[400px] mx-auto">Her türlü soru, öneri ve geri bildiriminiz için bize ulaşabilirsiniz.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm rounded-lg transition-colors">
            <span className="material-symbols-outlined text-lg">mail</span>
            İletişime Geç
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  )
}
