import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'

const SECTIONS = [
  { id: 'nedir', label: 'Katılım Endeksi Nedir?' },
  { id: 'faaliyet', label: 'Faaliyet Alanı Kriteri' },
  { id: 'finansal', label: 'Finansal Oran Kriterleri' },
  { id: 'faizli-borc', label: 'Faizli Borç Oranı', indent: true },
  { id: 'faiz-geliri', label: 'Faiz Geliri Oranı', indent: true },
  { id: 'uygunsuz-gelir', label: 'Uygunsuz Faaliyet Geliri', indent: true },
  { id: 'degerlendirme', label: 'Değerlendirme Süreci' },
  { id: 'arindirma', label: 'Arındırma' },
  { id: 'sss', label: 'Sıkça Sorulan Sorular' },
]

function RatioCard({ title, threshold, description, example }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 mb-4">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-base font-semibold text-gray-900">{title}</h4>
        <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">Eşik: {threshold}</span>
      </div>
      <p className="text-[15px] text-gray-700 leading-relaxed mb-3">{description}</p>
      <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-600">
        <strong>Örnek:</strong> {example}
      </div>
    </div>
  )
}

export default function MethodologyPage() {
  const [activeSection, setActiveSection] = useState('nedir')

  useEffect(() => {
    function onScroll() {
      for (const s of [...SECTIONS].reverse()) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(s.id)
          return
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <div className="max-w-[1100px] mx-auto w-full pt-6 px-4 md:px-10">
        <Breadcrumb items={[
          { label: <span className="material-symbols-outlined text-lg">home</span>, to: '/' },
          { label: 'Metodoloji' },
        ]} />
      </div>

      <div className="max-w-[1100px] mx-auto w-full grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-10 px-4 md:px-10 py-8">
        {/* Main Content */}
        <main>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">Metodoloji</h1>
          <p className="text-base text-gray-500 mb-10 leading-relaxed">
            Hisselerin katılım endeksine uygunluğunu değerlendirirken kullandığımız kriterler ve süreç.
          </p>

          {/* Katılım Endeksi Nedir */}
          <section id="nedir" className="mb-10 scroll-mt-20">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Katılım Endeksi Nedir?</h2>
            <p className="text-[15px] text-gray-700 leading-relaxed mb-4">
              Katılım Endeksi, Borsa İstanbul'da işlem gören ve İslami finans prensiplerine uygun şirketleri bir araya getiren bir endekstir. Bu endekse dahil olmak için şirketlerin hem faaliyet alanı hem de finansal yapı açısından belirli kriterleri karşılaması gerekir.
            </p>
            <p className="text-[15px] text-gray-700 leading-relaxed">
              Endeks, bağımsız bir Danışma Kurulu tarafından belirlenen kriterlere göre düzenli olarak güncellenir. BIST Katılım 30 ve BIST Katılım 50 endeksleri bu kapsamda en bilinen örneklerdir.
            </p>
          </section>

          {/* Faaliyet Alanı Kriteri */}
          <section id="faaliyet" className="mb-10 scroll-mt-20">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Faaliyet Alanı Kriteri</h2>
            <p className="text-[15px] text-gray-700 leading-relaxed mb-4">
              Değerlendirmenin ilk adımı şirketin ana faaliyet alanının incelenmesidir. Aşağıdaki sektörlerde faaliyet gösteren şirketler doğrudan endeks dışında kalır:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              {[
                { icon: 'account_balance', text: 'Konvansiyonel bankacılık ve sigortacılık' },
                { icon: 'local_bar', text: 'Alkollü içecek üretimi ve satışı' },
                { icon: 'smoking_rooms', text: 'Tütün ve tütün ürünleri' },
                { icon: 'casino', text: 'Kumar ve şans oyunları' },
                { icon: 'nightlife', text: 'Yetişkin eğlence endüstrisi' },
                { icon: 'gavel', text: 'Danışma Kurulu kararıyla belirlenen diğer alanlar' },
              ].map(item => (
                <div key={item.icon} className="flex items-start gap-2.5 bg-red-50 border border-red-100 rounded-lg p-3">
                  <span className="material-symbols-outlined text-red-400 text-lg shrink-0 mt-0.5">{item.icon}</span>
                  <span className="text-sm text-gray-700">{item.text}</span>
                </div>
              ))}
            </div>
            <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded-r-lg text-sm leading-relaxed text-gray-700">
              <strong>Not:</strong> Karma faaliyetlere sahip şirketlerde, uygunsuz gelir oranı %5'in altında kaldığı sürece şirket değerlendirmeye devam eder.
            </div>
          </section>

          {/* Finansal Oran Kriterleri */}
          <section id="finansal" className="mb-10 scroll-mt-20">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Finansal Oran Kriterleri</h2>
            <p className="text-[15px] text-gray-700 leading-relaxed mb-6">
              Faaliyet alanı uygun bulunan şirketler üç temel finansal oran üzerinden değerlendirilir. Her üç oranın da belirlenen eşik değerinin altında olması gerekir.
            </p>

            <div id="faizli-borc" className="scroll-mt-20">
              <RatioCard
                title="1. Faizli Borç Oranı"
                threshold="%33"
                description="Şirketin toplam faizli borçlarının piyasa değerine (market cap) oranını ölçer. Bu oran şirketin ne kadar faize dayalı borçlanma yaptığını gösterir."
                example="Piyasa değeri 10 milyar TL, toplam faizli borç 2.5 milyar TL olan bir şirketin faizli borç oranı %25'tir. Bu oran %33 eşiğinin altında olduğu için bu kriter geçilir."
              />
            </div>

            <div id="faiz-geliri" className="scroll-mt-20">
              <RatioCard
                title="2. Faiz Geliri Oranı"
                threshold="%5"
                description="Şirketin faiz gelirlerinin (mevduat faizi, tahvil getirisi vb.) toplam gelirine oranını ölçer. Bu oran şirketin gelirinin ne kadarının faiz kaynaklı olduğunu gösterir."
                example="Toplam geliri 500 milyon TL, faiz geliri 20 milyon TL olan bir şirketin faiz geliri oranı %4'tür. Eşiğin altında olduğu için bu kriter de geçilir."
              />
            </div>

            <div id="uygunsuz-gelir" className="scroll-mt-20">
              <RatioCard
                title="3. Uygunsuz Faaliyet Geliri"
                threshold="%5"
                description="Katılım ilkelerine uygun olmayan faaliyetlerden elde edilen gelirin toplam gelire oranıdır. Alkol satışı, kumar gelirleri gibi uygunsuz kaynakları kapsar."
                example="Toplam geliri 1 milyar TL olan bir market zincirinin alkol satışından 30 milyon TL gelir elde etmesi halinde oran %3'tür. Eşiğin altında kalarak kriteri geçer."
              />
            </div>
          </section>

          {/* Değerlendirme Süreci */}
          <section id="degerlendirme" className="mb-10 scroll-mt-20">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Değerlendirme Süreci</h2>
            <div className="space-y-4">
              {[
                { step: '1', title: 'Veri Toplama', desc: 'KAP üzerinden yayınlanan en güncel mali tablo verileri toplanır.' },
                { step: '2', title: 'Faaliyet Alanı Kontrolü', desc: 'Şirketin ana iş kolu belirlenir ve yasaklı sektör kontrolü yapılır.' },
                { step: '3', title: 'Finansal Oranlar Hesaplanır', desc: 'Üç temel oran (faizli borç, faiz geliri, uygunsuz gelir) hesaplanır.' },
                { step: '4', title: 'Eşik Değer Karşılaştırması', desc: 'Hesaplanan oranlar belirlenen eşik değerlerle karşılaştırılır.' },
                { step: '5', title: 'Sonuç Yayınlanır', desc: 'Tüm kriterleri geçen şirketler "Uygun", geçemeyenler "Uygun Değil" olarak işaretlenir.' },
              ].map(item => (
                <div key={item.step} className="flex gap-4 items-start">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-500 text-white text-sm font-bold shrink-0">{item.step}</span>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">{item.title}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Arındırma */}
          <section id="arindirma" className="mb-10 scroll-mt-20">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Arındırma (Temizlik)</h2>
            <p className="text-[15px] text-gray-700 leading-relaxed mb-4">
              Endekse uygun şirketlerde dahi çok küçük oranlarda uygunsuz gelir bulunabilir. Bu durumda yatırımcının elde ettiği temettüden, uygunsuz gelir oranı kadar bir miktarı hayır kurumlarına bağışlaması tavsiye edilir. Buna "arındırma" denir.
            </p>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Hesaplama Formülü</h4>
              <div className="bg-white border border-gray-200 rounded-lg p-4 text-center font-mono text-sm text-gray-700">
                Arındırma = Temettü × (Uygunsuz Gelir / Toplam Gelir)
              </div>
              <p className="text-[13px] text-gray-500 mt-3 leading-relaxed">
                Örneğin 10.000 TL temettü aldınız ve şirketin uygunsuz gelir oranı %2 ise 200 TL hayır kurumuna bağışlamanız önerilir.
              </p>
            </div>
          </section>

          {/* SSS */}
          <section id="sss" className="mb-10 scroll-mt-20">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Sıkça Sorulan Sorular</h2>
            <div className="space-y-4">
              {[
                { q: 'Katılım endeksine uygun hisseler garanti mi?', a: 'Hayır. Uygunluk yalnızca İslami finans kriterlerine göre bir değerlendirmedir. Yatırım riski her zaman mevcuttur ve bu site yatırım tavsiyesi vermez.' },
                { q: 'Veriler ne sıklıkla güncelleniyor?', a: 'Şirketlerin mali tablolarını yayınladığı periyotlarda (genellikle çeyreklik) veriler güncellenir.' },
                { q: 'Bir hisse daha önceki dönemde uygunken neden uygunsuz olabilir?', a: 'Finansal oranlar dönemden döneme değişebilir. Bir şirketin borçlanması artarsa veya uygunsuz geliri yükselirse eşik aşılabilir.' },
                { q: 'Arındırma zorunlu mu?', a: 'Arındırma dini bir tavsiyedir, yasal bir zorunluluk değildir. Ancak katılım finans prensiplerine uymak isteyen yatırımcılar için önemle tavsiye edilir.' },
              ].map((item, i) => (
                <div key={i} className="bg-white border border-gray-200 rounded-xl p-5">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">{item.q}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </section>
        </main>

        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col gap-6">
          <div className="sticky top-20">
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">İçindekiler</h3>
              {SECTIONS.map(s => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className={`block text-sm py-1.5 transition-colors ${s.indent ? 'pl-4' : ''} ${activeSection === s.id ? 'text-emerald-600 font-medium' : 'text-gray-600 hover:text-emerald-600'}`}
                >
                  {s.label}
                </a>
              ))}
            </div>

            <div className="border border-emerald-200 rounded-xl p-5 bg-gradient-to-br from-green-50 to-emerald-50 mt-6">
              <h3 className="text-sm font-semibold text-emerald-700 mb-2">Hisse Sorgula</h3>
              <p className="text-[13px] text-emerald-800 mb-3 leading-relaxed">Herhangi bir hissenin uygunluk durumunu kontrol edin.</p>
              <Link to="/stocks" className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold rounded-lg transition-colors">
                <span className="material-symbols-outlined text-lg">search</span>
                Hisselere Git
              </Link>
            </div>
          </div>
        </aside>
      </div>

      <Footer />
    </div>
  )
}
