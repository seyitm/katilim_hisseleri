const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// ── Stock Data (from frontend) ─────────────────────────

const STOCKS_BY_CATEGORY = {
  popular: [
    { ticker: 'BIMAS', name: 'BİM Birleşik Mağazalar A.Ş.', compliant: true, sector: 'Perakende • Süpermarket', meta: 'Borsa İstanbul • Perakende • Süpermarket', audit: 'Son denetim: Ç3 2023 (10 Nisan 2024)' },
    { ticker: 'THYAO', name: 'Türk Hava Yolları A.O.', compliant: true, sector: 'Havacılık • Ulaştırma', meta: 'Borsa İstanbul • Havacılık • Ulaştırma', audit: 'Son denetim: Ç3 2023 (12 Mayıs 2024)' },
    { ticker: 'ASELS', name: 'Aselsan Elektronik Sanayi A.Ş.', compliant: false, sector: 'Savunma Sanayi • Teknoloji', meta: 'Borsa İstanbul • Savunma Sanayi • Teknoloji', audit: 'Son denetim: Ç3 2023 (8 Nisan 2024)' },
    { ticker: 'EREGL', name: 'Ereğli Demir ve Çelik Fabrikaları', compliant: true, sector: 'Demir-Çelik • Sanayi', meta: 'Borsa İstanbul • Demir-Çelik • Sanayi', audit: 'Son denetim: Ç3 2023 (15 Nisan 2024)' },
    { ticker: 'KCHOL', name: 'Koç Holding A.Ş.', compliant: true, sector: 'Dayanıklı Tüketim • Holding', meta: 'Borsa İstanbul • Dayanıklı Tüketim • Holding', audit: 'Son denetim: Ç3 2023 Finansalları (14 Mayıs 2024)' },
    { ticker: 'SAHOL', name: 'Sabancı Holding A.Ş.', compliant: false, sector: 'Finans • Holding', meta: 'Borsa İstanbul • Finans • Holding', audit: 'Son denetim: Ç3 2023 (20 Nisan 2024)' },
  ],
  bist30: [
    { ticker: 'AKBNK', name: 'Akbank T.A.Ş.', compliant: false, sector: 'Bankacılık', meta: 'Borsa İstanbul • Bankacılık', audit: 'Son denetim: Ç3 2023 (10 Nisan 2024)' },
    { ticker: 'ARCLK', name: 'Arçelik A.Ş.', compliant: true, sector: 'Beyaz Eşya • Teknoloji', meta: 'Borsa İstanbul • Beyaz Eşya • Teknoloji', audit: 'Son denetim: Ç3 2023 (5 Mayıs 2024)' },
    { ticker: 'BIMAS', name: 'BİM Birleşik Mağazalar A.Ş.', compliant: true, sector: 'Perakende • Süpermarket', meta: 'Borsa İstanbul • Perakende • Süpermarket', audit: 'Son denetim: Ç3 2023 (10 Nisan 2024)' },
    { ticker: 'FROTO', name: 'Ford Otomotiv Sanayi A.Ş.', compliant: true, sector: 'Otomotiv • Üretim', meta: 'Borsa İstanbul • Otomotiv • Üretim', audit: 'Son denetim: Ç3 2023 (18 Nisan 2024)' },
    { ticker: 'GARAN', name: 'Türkiye Garanti Bankası A.Ş.', compliant: false, sector: 'Bankacılık', meta: 'Borsa İstanbul • Bankacılık', audit: 'Son denetim: Ç3 2023 (22 Nisan 2024)' },
  ],
  bist100: [
    { ticker: 'ALARK', name: 'Alarko Holding A.Ş.', compliant: true, sector: 'Holding • Enerji', meta: 'Borsa İstanbul • Holding • Enerji', audit: 'Son denetim: Ç3 2023 (11 Nisan 2024)' },
    { ticker: 'CCOLA', name: 'Coca-Cola İçecek A.Ş.', compliant: true, sector: 'İçecek • Tüketim', meta: 'Borsa İstanbul • İçecek • Tüketim', audit: 'Son denetim: Ç3 2023 (9 Nisan 2024)' },
    { ticker: 'EREGL', name: 'Ereğli Demir ve Çelik Fabrikaları', compliant: true, sector: 'Demir-Çelik • Sanayi', meta: 'Borsa İstanbul • Demir-Çelik • Sanayi', audit: 'Son denetim: Ç3 2023 (15 Nisan 2024)' },
    { ticker: 'MGROS', name: 'Migros Ticaret A.Ş.', compliant: true, sector: 'Perakende • Süpermarket', meta: 'Borsa İstanbul • Perakende • Süpermarket', audit: 'Son denetim: Ç3 2023 (13 Nisan 2024)' },
    { ticker: 'TUPRS', name: 'Tüpraş-Türkiye Petrol Rafinerileri', compliant: false, sector: 'Enerji • Rafineri', meta: 'Borsa İstanbul • Enerji • Rafineri', audit: 'Son denetim: Ç3 2023 (16 Nisan 2024)' },
  ],
};

const STOCK_DETAILS = {
  BIMAS: {
    ratios: [
      { label: 'Faizli Borç Oranı', sublabel: 'Toplam Borç / Piyasa Değeri', value: '%18.2', barWidth: '55%', passed: true, threshold: 'Eşik: < %33' },
      { label: 'Faiz Geliri Oranı', sublabel: 'Faiz Geliri / Toplam Gelir', value: '%1.4', barWidth: '28%', passed: true, threshold: 'Eşik: < %5' },
      { label: 'Uygunsuz Faaliyet Geliri', sublabel: 'İzin Verilmeyen Faaliyetlerden Gelir / Toplam Gelir', value: '%0.3', barWidth: '6%', passed: true, threshold: 'Eşik: < %5', fullWidth: true },
    ],
    why: 'BİM, ağırlıklı olarak gıda perakendeciliği sektöründe faaliyet göstermektedir. İzin verilen sektörlerde faaliyet göstermesi ve düşük faizli borç oranı, şirketin Katılım Endeksi kriterlerini rahatlıkla karşılamasını sağlamaktadır.',
    similar: ['MGROS', 'ARCLK', 'FROTO', 'EREGL', 'THYAO'],
  },
  THYAO: {
    ratios: [
      { label: 'Faizli Borç Oranı', sublabel: 'Toplam Borç / Piyasa Değeri', value: '%28.1', barWidth: '85%', passed: true, threshold: 'Eşik: < %33' },
      { label: 'Faiz Geliri Oranı', sublabel: 'Faiz Geliri / Toplam Gelir', value: '%3.1', barWidth: '62%', passed: true, threshold: 'Eşik: < %5' },
      { label: 'Uygunsuz Faaliyet Geliri', sublabel: 'İzin Verilmeyen Faaliyetlerden Gelir / Toplam Gelir', value: '%1.8', barWidth: '36%', passed: true, threshold: 'Eşik: < %5', fullWidth: true },
    ],
    why: 'Türk Hava Yolları, temel olarak havacılık sektöründe faaliyet göstermektedir. Her ne kadar ikram hizmetlerinde alkol satışı gerçekleşse de bu gelirin toplam gelire oranı izin verilen %5 eşiğinin altında kalmaktadır.',
    similar: ['BIMAS', 'ARCLK', 'FROTO', 'EREGL', 'KCHOL'],
  },
  ASELS: {
    ratios: [
      { label: 'Faizli Borç Oranı', sublabel: 'Toplam Borç / Piyasa Değeri', value: '%14.3', barWidth: '43%', passed: true, threshold: 'Eşik: < %33' },
      { label: 'Faiz Geliri Oranı', sublabel: 'Faiz Geliri / Toplam Gelir', value: '%2.2', barWidth: '44%', passed: true, threshold: 'Eşik: < %5' },
      { label: 'Uygunsuz Faaliyet Geliri', sublabel: 'Savunma Sanayi Geliri / Toplam Gelir', value: '%92.0', barWidth: '100%', passed: false, threshold: 'Eşik: Sektör Dışı', fullWidth: true },
    ],
    why: 'Aselsan, savunma elektroniği ve askeri sistemler üretimi ile savunma sanayisi sektöründe faaliyet göstermektedir. BIST Katılım Endeksi Danışma Kurulu, bu sektörü izin verilmeyen faaliyetler arasında değerlendirdiğinden şirket endekse dahil edilememektedir.',
    similar: ['BIMAS', 'THYAO', 'FROTO', 'EREGL', 'ARCLK'],
  },
  EREGL: {
    ratios: [
      { label: 'Faizli Borç Oranı', sublabel: 'Toplam Borç / Piyasa Değeri', value: '%12.7', barWidth: '38%', passed: true, threshold: 'Eşik: < %33' },
      { label: 'Faiz Geliri Oranı', sublabel: 'Faiz Geliri / Toplam Gelir', value: '%1.9', barWidth: '38%', passed: true, threshold: 'Eşik: < %5' },
      { label: 'Uygunsuz Faaliyet Geliri', sublabel: 'İzin Verilmeyen Faaliyetlerden Gelir / Toplam Gelir', value: '%0.5', barWidth: '10%', passed: true, threshold: 'Eşik: < %5', fullWidth: true },
    ],
    why: 'Ereğli Demir ve Çelik, demir-çelik üretimi sektöründe faaliyet göstermekte olup izin verilen endüstriyel üretim kategorisinde yer almaktadır. Finansal oranları tüm Katılım Endeksi kriterlerini karşılamaktadır.',
    similar: ['BIMAS', 'THYAO', 'FROTO', 'ARCLK', 'KCHOL'],
  },
  KCHOL: {
    ratios: [
      { label: 'Faizli Borç Oranı', sublabel: 'Toplam Borç / Piyasa Değeri', value: '%24.5', barWidth: '74%', passed: true, threshold: 'Eşik: < %33' },
      { label: 'Faiz Geliri Oranı', sublabel: 'Faiz Geliri / Toplam Gelir', value: '%4.2', barWidth: '84%', passed: true, threshold: 'Eşik: < %5' },
      { label: 'Uygunsuz Faaliyet Geliri', sublabel: 'İzin Verilmeyen Faaliyetlerden Gelir / Toplam Gelir', value: '%1.1', barWidth: '22%', passed: true, threshold: 'Eşik: < %5', fullWidth: true },
    ],
    why: 'Koç Holding ağırlıklı olarak otomotiv, dayanıklı tüketim ve enerji gibi izin verilen sektörlerde faaliyet göstermektedir. Finans sektöründe iştirakleri (Yapı Kredi) bulunmakla birlikte, konsolide uygunsuz gelir oranı Katılım Finans İlkeleri\'nin belirlediği %5 eşiğinin altında kalmaktadır.',
    similar: ['THYAO', 'BIMAS', 'ARCLK', 'FROTO', 'EREGL'],
  },
  SAHOL: {
    ratios: [
      { label: 'Faizli Borç Oranı', sublabel: 'Toplam Borç / Piyasa Değeri', value: '%38.7', barWidth: '100%', passed: false, threshold: 'Eşik: < %33' },
      { label: 'Faiz Geliri Oranı', sublabel: 'Faiz Geliri / Toplam Gelir', value: '%18.4', barWidth: '100%', passed: false, threshold: 'Eşik: < %5' },
      { label: 'Uygunsuz Faaliyet Geliri', sublabel: 'İzin Verilmeyen Faaliyetlerden Gelir / Toplam Gelir', value: '%22.1', barWidth: '100%', passed: false, threshold: 'Eşik: < %5', fullWidth: true },
    ],
    why: 'Sabancı Holding, konsolide mali tablolarında ağırlıklı payı olan Akbank gibi konvansiyonel bankacılık iştirakleri nedeniyle Katılım Endeksi kriterlerini karşılayamamaktadır. Faiz geliri ve faizli borç oranları belirlenen eşiklerin üzerindedir.',
    similar: ['BIMAS', 'THYAO', 'FROTO', 'EREGL', 'KCHOL'],
  },
  ARCLK: {
    ratios: [
      { label: 'Faizli Borç Oranı', sublabel: 'Toplam Borç / Piyasa Değeri', value: '%21.3', barWidth: '64%', passed: true, threshold: 'Eşik: < %33' },
      { label: 'Faiz Geliri Oranı', sublabel: 'Faiz Geliri / Toplam Gelir', value: '%2.7', barWidth: '54%', passed: true, threshold: 'Eşik: < %5' },
      { label: 'Uygunsuz Faaliyet Geliri', sublabel: 'İzin Verilmeyen Faaliyetlerden Gelir / Toplam Gelir', value: '%0.8', barWidth: '16%', passed: true, threshold: 'Eşik: < %5', fullWidth: true },
    ],
    why: 'Arçelik, beyaz eşya ve ev elektroniği üretimi ile izin verilen üretim sektöründe faaliyet göstermektedir. Faizli borç ve faiz geliri oranları makul seviyelerde seyretmektedir.',
    similar: ['BIMAS', 'FROTO', 'EREGL', 'THYAO', 'KCHOL'],
  },
  FROTO: {
    ratios: [
      { label: 'Faizli Borç Oranı', sublabel: 'Toplam Borç / Piyasa Değeri', value: '%15.8', barWidth: '48%', passed: true, threshold: 'Eşik: < %33' },
      { label: 'Faiz Geliri Oranı', sublabel: 'Faiz Geliri / Toplam Gelir', value: '%1.6', barWidth: '32%', passed: true, threshold: 'Eşik: < %5' },
      { label: 'Uygunsuz Faaliyet Geliri', sublabel: 'İzin Verilmeyen Faaliyetlerden Gelir / Toplam Gelir', value: '%0.4', barWidth: '8%', passed: true, threshold: 'Eşik: < %5', fullWidth: true },
    ],
    why: 'Ford Otomotiv, araç üretimi ve satışı ile izin verilen otomotiv sektöründe faaliyet göstermektedir. Düşük borç oranı ve minimum faiz geliriyle tüm Katılım Endeksi kriterlerini karşılamaktadır.',
    similar: ['ARCLK', 'BIMAS', 'EREGL', 'THYAO', 'KCHOL'],
  },
};

// ── Article Data (from frontend) ───────────────────────

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/ş/g, 's').replace(/ç/g, 'c').replace(/ğ/g, 'g')
    .replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ı/g, 'i')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const ARTICLES = [
  {
    title: 'Tüpraş Katılım Endeksine Uygun mu?',
    category: 'Analiz',
    categoryKey: 'analysis',
    readTime: '5 dk okuma',
    views: 1200,
    excerpt: 'Tüpraş\'ın finansallarına ve son çeyrek raporlarına göre Katılım Endeksi uyumluluğuna detaylı bir bakış.',
    imgSrc: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&auto=format&fit=crop&q=60',
    imgGradient: 'linear-gradient(135deg,#dbeafe,#bfdbfe)',
    publishedAt: new Date('2023-10-12'),
    body: [
      { type: 'p', content: 'Tüpraş (TUPRS), Türkiye\'nin en büyük rafineri şirketi olarak BIST\'te yoğun işlem gören hisseler arasında yer almaktadır.' },
      { type: 'h2', content: 'Faaliyet Alanı Değerlendirmesi' },
      { type: 'p', content: 'Tüpraş\'ın ana faaliyet alanı ham petrolün işlenmesi ve petrol ürünleri üretimidir. Bu faaliyet alanı, katılım endeksinin yasaklı sektörler listesinde yer almamaktadır.' },
      { type: 'h2', content: 'Finansal Oran Analizi' },
      { type: 'h3', content: 'Faizli Borç Oranı' },
      { type: 'p', content: 'Toplam faizli borcu piyasa değerine oranla %28 civarındadır. Bu oran, %33 eşiğinin altındadır.' },
      { type: 'h3', content: 'Faiz Geliri Oranı' },
      { type: 'p', content: 'Faiz gelirleri toplam gelirine oranla yaklaşık %3.2 seviyesindedir. %5 eşiğinin altındadır.' },
      { type: 'h3', content: 'Uygunsuz Faaliyet Geliri' },
      { type: 'p', content: 'Uygunsuz faaliyet gelir oranı %1.8 olarak hesaplanmıştır.' },
      { type: 'callout', content: 'Sonuç: Tüpraş tüm finansal oran kriterlerini karşılamaktadır.' },
      { type: 'h2', content: 'Arındırma Notu' },
      { type: 'p', content: 'Uygunsuz gelir oranı sıfır olmadığı için %1.8 oranında arındırma yapılması tavsiye edilir.' },
    ],
  },
  {
    title: 'Katılım Endeksi Kriterlerini Anlamak',
    category: 'Rehber',
    categoryKey: 'guide',
    readTime: '8 dk okuma',
    views: 2800,
    excerpt: 'Bir hissenin Katılım Endeksi\'ne uyumlu olup olmadığını belirleyen finansal oranlar ve faaliyet kriterleri.',
    imgSrc: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&auto=format&fit=crop&q=60',
    imgGradient: 'linear-gradient(135deg,#d1fae5,#a7f3d0)',
    publishedAt: new Date('2023-10-05'),
    body: [
      { type: 'p', content: 'Katılım endeksi, İslami finans ilkelerine uygun şirketleri bir araya getiren özel bir borsa endeksidir.' },
      { type: 'h2', content: 'Faaliyet Alanı Kontrolü' },
      { type: 'p', content: 'İlk aşamada şirketin ana iş kolu incelenir. Konvansiyonel bankacılık, sigortacılık, alkol, tütün, kumar gibi sektörlerdeki şirketler doğrudan elenir.' },
      { type: 'h2', content: 'Finansal Oran Kriterleri' },
      { type: 'list', items: ['Faizli Borç / Piyasa Değeri ≤ %33', 'Faiz Geliri / Toplam Gelir ≤ %5', 'Uygunsuz Faaliyet Geliri / Toplam Gelir ≤ %5'] },
      { type: 'h2', content: 'Neden Bu Eşikler?' },
      { type: 'p', content: 'Bu eşik değerleri, uluslararası İslami finans kuruluşları tarafından belirlenen standartlara dayanmaktadır.' },
      { type: 'callout', content: 'Önemli: Bizim platformumuz BIST Katılım Endeksi Danışma Kurulu kriterlerini esas alır.' },
      { type: 'h2', content: 'Dönemsel Güncelleme' },
      { type: 'p', content: 'Şirketlerin mali tabloları değiştikçe uygunluk durumları da değişebilir.' },
    ],
  },
  {
    title: 'Helal Hisselere Nasıl Yatırım Yapılır?',
    category: 'Başlangıç',
    categoryKey: 'beginner',
    readTime: '10 dk okuma',
    views: 4100,
    excerpt: 'Türkiye\'de aracı kurum hesabı açma ve helal hisse seçimi için kapsamlı başlangıç rehberi.',
    imgSrc: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&auto=format&fit=crop&q=60',
    imgGradient: 'linear-gradient(135deg,#fef3c7,#fde68a)',
    publishedAt: new Date('2023-09-28'),
    body: [
      { type: 'p', content: 'Helal yatırım yapmak isteyen ancak nereden başlayacağını bilmeyen yatırımcılar için adım adım bir rehber.' },
      { type: 'h2', content: '1. Aracı Kurum Seçimi' },
      { type: 'p', content: 'Türkiye\'de birçok aracı kurum katılım hesabı sunmaktadır.' },
      { type: 'h2', content: '2. Hesap Açma' },
      { type: 'p', content: 'Çoğu aracı kurumda hesap açma işlemi online yapılabilir.' },
      { type: 'h2', content: '3. Uygun Hisse Seçimi' },
      { type: 'list', items: ['Katılım Hisseleri gibi platformlardan güncel uygunluk listelerini kontrol edin', 'BIST Katılım 30 veya Katılım 50 endekslerindeki şirketleri inceleyin', 'Her hissenin finansal oranlarını detaylı olarak gözden geçirin'] },
      { type: 'h2', content: '4. Emir Verme' },
      { type: 'p', content: 'Aracı kurumunuzun mobil uygulaması veya web platformu üzerinden "Al" emri vererek hisse satın alabilirsiniz.' },
      { type: 'h2', content: '5. Arındırma ve Takip' },
      { type: 'p', content: 'Temettü aldığınızda uygunsuz gelir oranı kadar arındırma yapmanız tavsiye edilir.' },
      { type: 'callout', content: 'Hatırlatma: Bu yazı yalnızca bilgilendirme amaçlıdır ve yatırım tavsiyesi niteliği taşımaz.' },
    ],
  },
  {
    title: 'Türkiye\'de İslami Finansın Geleceği',
    category: 'Piyasa',
    categoryKey: 'market',
    readTime: '6 dk okuma',
    views: 980,
    excerpt: 'Türkiye\'de katılım bankacılığı ve İslami yatırım araçlarının hızlı büyümesi, yeni düzenlemeler ve potansiyel.',
    imgSrc: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&auto=format&fit=crop&q=60',
    imgGradient: 'linear-gradient(135deg,#ede9fe,#ddd6fe)',
    publishedAt: new Date('2023-09-15'),
    body: [
      { type: 'p', content: 'Türkiye\'de İslami finans sektörü son yıllarda kayda değer bir büyüme göstermektedir.' },
      { type: 'h2', content: 'Katılım Bankacılığının Büyümesi' },
      { type: 'p', content: 'Devlet destekli katılım bankaları sektörün büyümesinde önemli rol oynamaktadır.' },
      { type: 'h2', content: 'Yeni Düzenlemeler' },
      { type: 'p', content: 'BDDK ve SPK\'nın katılım finansa yönelik düzenlemeleri sektörü daha güvenilir hâle getirmektedir.' },
      { type: 'h2', content: 'Yatırım Araçlarındaki Çeşitlilik' },
      { type: 'list', items: ['Katılım endeks fonları (ETF)', 'Kira sertifikaları (sukuk)', 'Katılım emeklilik fonları', 'Altın hesapları', 'Gayrimenkul yatırım fonları'] },
      { type: 'h2', content: 'Gelecek Beklentileri' },
      { type: 'p', content: 'Uzmanlar, Türkiye\'nin küresel İslami finans merkezlerinden biri olma potansiyeline sahip olduğunu belirtiyor.' },
      { type: 'callout', content: 'Türkiye\'nin 2030 hedefleri arasında katılım bankacılığının toplam sektör payını %15\'e çıkarmak yer almaktadır.' },
    ],
  },
  {
    title: 'Arındırma Hesaplama: Adım Adım Örnek',
    category: 'Rehber',
    categoryKey: 'guide',
    readTime: '7 dk okuma',
    views: 1700,
    excerpt: 'Uygunsuz gelirler için arındırma miktarı nasıl hesaplanır? Gerçek şirket verileriyle açıklamalı örnek.',
    imgSrc: '',
    imgGradient: 'linear-gradient(135deg,#fce7f3,#fbcfe8)',
    publishedAt: new Date('2023-09-02'),
    body: [
      { type: 'p', content: 'Katılım endeksine uygun hisselerde bile küçük oranlarda uygunsuz gelir bulunabilir.' },
      { type: 'h2', content: 'Arındırma Nedir?' },
      { type: 'p', content: 'Arındırma, yatırımcının temettüden uygunsuz gelir oranına karşılık gelen miktarı hayır kurumlarına bağışlamasıdır.' },
      { type: 'h2', content: 'Hesaplama Formülü' },
      { type: 'callout', content: 'Arındırma = Temettü Geliri × (Uygunsuz Gelir / Toplam Gelir)' },
      { type: 'h2', content: 'Adım Adım Örnek' },
      { type: 'h3', content: 'Adım 1: Verileri Toplayın' },
      { type: 'list', items: ['Şirket: XYZ A.Ş.', 'Aldığınız temettü: 5.000 TL', 'Şirketin toplam geliri: 800 milyon TL', 'Şirketin uygunsuz geliri: 16 milyon TL'] },
      { type: 'h3', content: 'Adım 2: Uygunsuz Gelir Oranını Hesaplayın' },
      { type: 'p', content: 'Uygunsuz Gelir Oranı = 16.000.000 / 800.000.000 = %2' },
      { type: 'h3', content: 'Adım 3: Arındırma Miktarını Hesaplayın' },
      { type: 'p', content: 'Arındırma = 5.000 TL × 0.02 = 100 TL' },
      { type: 'h2', content: 'Önemli Notlar' },
      { type: 'list', items: ['Arındırma oranı her dönem değişebilir', 'Arındırma dini bir tavsiye olup yasal zorunluluk değildir', 'Bağışlanacak tutar zekât yerine geçmez'] },
    ],
  },
  {
    title: 'BIST Katılım 30\'a Ne Değişti? 2024 Revizyonu',
    category: 'Analiz',
    categoryKey: 'analysis',
    readTime: '4 dk okuma',
    views: 3200,
    excerpt: 'Bu çeyrek endekse giren ve çıkan şirketler, değişen eşik değerleri ve bunların yatırımcılara etkisi.',
    imgSrc: '',
    imgGradient: 'linear-gradient(135deg,#e0f2fe,#bae6fd)',
    publishedAt: new Date('2023-08-20'),
    body: [
      { type: 'p', content: 'BIST Katılım 30 Endeksi, her çeyrek dönemde gözden geçirilerek güncellenmektedir.' },
      { type: 'h2', content: 'Endekse Yeni Giren Şirketler' },
      { type: 'p', content: 'Bu dönemde finansal oranları iyileşen 3 şirket endekse dahil edildi.' },
      { type: 'h2', content: 'Endeksten Çıkan Şirketler' },
      { type: 'p', content: 'Artan faiz oranları nedeniyle bazı şirketlerin faizli borç oranı %33 eşiğini aştı.' },
      { type: 'h2', content: 'Değişen Eşik Tartışmaları' },
      { type: 'p', content: 'Danışma Kurulu eşik değerlerin revize edilip edilmeyeceğini tartışmaktadır.' },
      { type: 'callout', content: 'Yatırımcılar için öneri: Portföyünüzdeki hisselerin güncel uygunluk durumunu düzenli olarak kontrol edin.' },
      { type: 'h2', content: 'Yatırımcıya Etkisi' },
      { type: 'p', content: 'Endeksten çıkan hisseler otomatik olarak "haram" olmaz; ancak finansal oranları artık eşiği aştığı için dikkatli değerlendirme gerektirir.' },
    ],
  },
];

// ── Seed Logic ─────────────────────────────────────────

async function main() {
  console.log('Seeding database...');

  // Clean existing data
  await prisma.stockSimilar.deleteMany();
  await prisma.stockCategory.deleteMany();
  await prisma.stockRatio.deleteMany();
  await prisma.watchlist.deleteMany();
  await prisma.article.deleteMany();
  await prisma.newsletterSubscription.deleteMany();
  await prisma.session.deleteMany();
  await prisma.magicLink.deleteMany();
  await prisma.user.deleteMany();
  await prisma.stock.deleteMany();

  // 1. Collect unique stocks
  const stockMap = new Map();
  for (const [category, stocks] of Object.entries(STOCKS_BY_CATEGORY)) {
    for (const s of stocks) {
      if (!stockMap.has(s.ticker)) {
        stockMap.set(s.ticker, { ...s, categories: [category] });
      } else {
        stockMap.get(s.ticker).categories.push(category);
      }
    }
  }

  // 2. Create stocks
  const createdStocks = {};
  for (const [ticker, data] of stockMap) {
    const detail = STOCK_DETAILS[ticker];
    const stock = await prisma.stock.create({
      data: {
        ticker,
        name: data.name,
        compliant: data.compliant,
        sector: data.sector,
        meta: data.meta,
        audit: data.audit,
        why: detail?.why || null,
      },
    });
    createdStocks[ticker] = stock;
    console.log(`  Stock: ${ticker}`);

    // Create categories
    for (const category of data.categories) {
      await prisma.stockCategory.create({
        data: { stockId: stock.id, category },
      });
    }

    // Create ratios
    if (detail?.ratios) {
      for (const ratio of detail.ratios) {
        await prisma.stockRatio.create({
          data: {
            stockId: stock.id,
            label: ratio.label,
            sublabel: ratio.sublabel,
            value: ratio.value,
            barWidth: ratio.barWidth,
            passed: ratio.passed,
            threshold: ratio.threshold,
            fullWidth: ratio.fullWidth || false,
          },
        });
      }
    }
  }

  // 3. Create similar stock relations
  for (const [ticker, detail] of Object.entries(STOCK_DETAILS)) {
    if (!detail.similar) continue;
    const stock = createdStocks[ticker];
    if (!stock) continue;

    for (const similarTicker of detail.similar) {
      const similarStock = createdStocks[similarTicker];
      if (!similarStock) continue;

      await prisma.stockSimilar.upsert({
        where: {
          stockId_similarStockId: {
            stockId: stock.id,
            similarStockId: similarStock.id,
          },
        },
        update: {},
        create: {
          stockId: stock.id,
          similarStockId: similarStock.id,
        },
      });
    }
  }

  // 4. Create articles
  for (const article of ARTICLES) {
    const slug = slugify(article.title);
    await prisma.article.create({
      data: {
        title: article.title,
        slug,
        categoryKey: article.categoryKey,
        category: article.category,
        excerpt: article.excerpt,
        body: article.body,
        imgSrc: article.imgSrc || '',
        imgGradient: article.imgGradient || '',
        readTime: article.readTime,
        views: article.views,
        publishedAt: article.publishedAt,
      },
    });
    console.log(`  Article: ${slug}`);
  }

  console.log('Seed complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
