import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <div className="max-w-[1100px] mx-auto w-full pt-6 px-4 md:px-10">
        <Breadcrumb items={[
          { label: <span className="material-symbols-outlined text-lg">home</span>, to: '/' },
          { label: 'Gizlilik Politikası' },
        ]} />
      </div>

      <main className="max-w-[800px] mx-auto w-full px-4 md:px-10 py-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">Gizlilik Politikası</h1>
        <p className="text-base text-gray-500 mb-10 leading-relaxed">Son güncelleme: Mart 2026</p>

        <div className="text-[15px] text-gray-700 leading-relaxed space-y-8">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">1. Giriş</h2>
            <p>
              Katılım Hisseleri ("Biz", "Platform") olarak kişisel verilerinizin korunmasına büyük önem veriyoruz. Bu Gizlilik Politikası, sitemizi kullandığınızda hangi verileri topladığımızı, bunları nasıl kullandığımızı ve haklarınızı açıklamaktadır.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">2. Toplanan Veriler</h2>
            <p className="mb-3">Aşağıdaki kişisel verileri toplayabiliriz:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong>Hesap bilgileri:</strong> Kayıt sırasında verdiğiniz e-posta adresi ve (isteğe bağlı) adınız.</li>
              <li><strong>Kullanım verileri:</strong> Ziyaret ettiğiniz sayfalar, tıklama verileri, oturum süresi.</li>
              <li><strong>Çerez verileri:</strong> Oturum yönetimi için kullanılan teknik çerezler.</li>
              <li><strong>İletişim verileri:</strong> İletişim formundan gönderdiğiniz bilgiler (ad, e-posta, mesaj).</li>
              <li><strong>Newsletter:</strong> Bülten aboneliği için verdiğiniz e-posta adresi.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">3. Verilerin Kullanım Amaçları</h2>
            <p className="mb-3">Topladığımız verileri aşağıdaki amaçlarla kullanıyoruz:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Hesap oluşturma ve oturum yönetimi</li>
              <li>Kişiselleştirilmiş deneyim sunma (takip listesi, tercihler)</li>
              <li>Newsletter gönderimi</li>
              <li>İletişim taleplerine yanıt verme</li>
              <li>Platform iyileştirme ve analiz</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">4. Çerezler</h2>
            <p>
              Sitemizde yalnızca oturum yönetimi için zorunlu teknik çerezler kullanılmaktadır. Bu çerezler, giriş yaptığınızda oturumunuzun sürdürülmesini sağlar. Reklam veya üçüncü taraf takip çerezleri kullanılmamaktadır.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">5. Üçüncü Taraf Paylaşımı</h2>
            <p>
              Kişisel verilerinizi üçüncü taraflarla satmıyor veya pazarlama amacıyla paylaşmıyoruz. Veriler yalnızca hizmet sağlayıcılarımız (hosting, e-posta altyapısı) tarafından teknik zorunluluk kapsamında işlenebilir. Bu sağlayıcılar KVKK ve GDPR uyumlu çalışmaktadır.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">6. Veri Güvenliği</h2>
            <p>
              Verilerinizi korumak için endüstri standardı güvenlik önlemleri (HTTPS, şifrelenmiş veri tabanı, güvenli oturum yönetimi) kullanıyoruz. Ancak internet üzerinden hiçbir veri iletimi %100 güvenli değildir.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">7. Haklarınız</h2>
            <p className="mb-3">KVKK kapsamında aşağıdaki haklara sahipsiniz:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme</li>
              <li>Verilerinize erişim ve düzeltme talep etme</li>
              <li>Verilerinizin silinmesini isteme</li>
              <li>Veri işlemenin kısıtlanmasını talep etme</li>
              <li>Newsletter aboneliğinizi istediğiniz zaman iptal etme</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">8. Politika Değişiklikleri</h2>
            <p>
              Bu gizlilik politikasını zaman zaman güncelleyebiliriz. Önemli değişiklikler olması halinde sitemiz üzerinden bildirim yapılacaktır. Güncel versiyonun tarihi sayfanın başında belirtilmektedir.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">9. İletişim</h2>
            <p>
              Gizlilik politikamız hakkında sorularınız için <a href="/contact" className="text-emerald-600 hover:text-emerald-700 transition-colors underline">iletişim sayfamız</a> üzerinden bize ulaşabilirsiniz.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
