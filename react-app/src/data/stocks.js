export const STOCKS = {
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
}

export const STOCK_DETAILS = {
  BIMAS: {
    ticker: 'BIMAS', name: 'BİM Birleşik Mağazalar A.Ş.', compliant: true,
    meta: 'Borsa İstanbul • Perakende • Süpermarket',
    audit: 'Son denetim: Ç3 2023 (10 Nisan 2024)',
    ratios: [
      { label: 'Faizli Borç Oranı', sublabel: 'Toplam Borç / Piyasa Değeri', value: '%18.2', barWidth: '55%', passed: true, threshold: 'Eşik: < %33' },
      { label: 'Faiz Geliri Oranı', sublabel: 'Faiz Geliri / Toplam Gelir', value: '%1.4', barWidth: '28%', passed: true, threshold: 'Eşik: < %5' },
      { label: 'Uygunsuz Faaliyet Geliri', sublabel: 'İzin Verilmeyen Faaliyetlerden Gelir / Toplam Gelir', value: '%0.3', barWidth: '6%', passed: true, threshold: 'Eşik: < %5', fullWidth: true },
    ],
    why: 'BİM, ağırlıklı olarak gıda perakendeciliği sektöründe faaliyet göstermektedir. İzin verilen sektörlerde faaliyet göstermesi ve düşük faizli borç oranı, şirketin Katılım Endeksi kriterlerini rahatlıkla karşılamasını sağlamaktadır.',
    similar: [
      { ticker: 'MGROS', name: 'Migros Ticaret' },
      { ticker: 'ARCLK', name: 'Arçelik A.Ş.' },
      { ticker: 'FROTO', name: 'Ford Otomotiv' },
      { ticker: 'EREGL', name: 'Ereğli Demir-Çelik' },
      { ticker: 'THYAO', name: 'Türk Hava Yolları' },
    ],
  },
  THYAO: {
    ticker: 'THYAO', name: 'Türk Hava Yolları A.O.', compliant: true,
    meta: 'Borsa İstanbul • Havacılık • Ulaştırma',
    audit: 'Son denetim: Ç3 2023 (12 Mayıs 2024)',
    ratios: [
      { label: 'Faizli Borç Oranı', sublabel: 'Toplam Borç / Piyasa Değeri', value: '%28.1', barWidth: '85%', passed: true, threshold: 'Eşik: < %33' },
      { label: 'Faiz Geliri Oranı', sublabel: 'Faiz Geliri / Toplam Gelir', value: '%3.1', barWidth: '62%', passed: true, threshold: 'Eşik: < %5' },
      { label: 'Uygunsuz Faaliyet Geliri', sublabel: 'İzin Verilmeyen Faaliyetlerden Gelir / Toplam Gelir', value: '%1.8', barWidth: '36%', passed: true, threshold: 'Eşik: < %5', fullWidth: true },
    ],
    why: 'Türk Hava Yolları, temel olarak havacılık sektöründe faaliyet göstermektedir. Her ne kadar ikram hizmetlerinde alkol satışı gerçekleşse de bu gelirin toplam gelire oranı izin verilen %5 eşiğinin altında kalmaktadır.',
    similar: [
      { ticker: 'BIMAS', name: 'BİM Birleşik Mağazalar' },
      { ticker: 'ARCLK', name: 'Arçelik A.Ş.' },
      { ticker: 'FROTO', name: 'Ford Otomotiv' },
      { ticker: 'EREGL', name: 'Ereğli Demir-Çelik' },
      { ticker: 'KCHOL', name: 'Koç Holding' },
    ],
  },
  ASELS: {
    ticker: 'ASELS', name: 'Aselsan Elektronik Sanayi A.Ş.', compliant: false,
    meta: 'Borsa İstanbul • Savunma Sanayi • Teknoloji',
    audit: 'Son denetim: Ç3 2023 (8 Nisan 2024)',
    ratios: [
      { label: 'Faizli Borç Oranı', sublabel: 'Toplam Borç / Piyasa Değeri', value: '%14.3', barWidth: '43%', passed: true, threshold: 'Eşik: < %33' },
      { label: 'Faiz Geliri Oranı', sublabel: 'Faiz Geliri / Toplam Gelir', value: '%2.2', barWidth: '44%', passed: true, threshold: 'Eşik: < %5' },
      { label: 'Uygunsuz Faaliyet Geliri', sublabel: 'Savunma Sanayi Geliri / Toplam Gelir', value: '%92.0', barWidth: '100%', passed: false, threshold: 'Eşik: Sektör Dışı', fullWidth: true },
    ],
    why: 'Aselsan, savunma elektroniği ve askeri sistemler üretimi ile savunma sanayisi sektöründe faaliyet göstermektedir. BIST Katılım Endeksi Danışma Kurulu, bu sektörü izin verilmeyen faaliyetler arasında değerlendirdiğinden şirket endekse dahil edilememektedir.',
    similar: [
      { ticker: 'BIMAS', name: 'BİM Birleşik Mağazalar' },
      { ticker: 'THYAO', name: 'Türk Hava Yolları' },
      { ticker: 'FROTO', name: 'Ford Otomotiv' },
      { ticker: 'EREGL', name: 'Ereğli Demir-Çelik' },
      { ticker: 'ARCLK', name: 'Arçelik A.Ş.' },
    ],
  },
  EREGL: {
    ticker: 'EREGL', name: 'Ereğli Demir ve Çelik Fabrikaları', compliant: true,
    meta: 'Borsa İstanbul • Demir-Çelik • Sanayi',
    audit: 'Son denetim: Ç3 2023 (15 Nisan 2024)',
    ratios: [
      { label: 'Faizli Borç Oranı', sublabel: 'Toplam Borç / Piyasa Değeri', value: '%12.7', barWidth: '38%', passed: true, threshold: 'Eşik: < %33' },
      { label: 'Faiz Geliri Oranı', sublabel: 'Faiz Geliri / Toplam Gelir', value: '%1.9', barWidth: '38%', passed: true, threshold: 'Eşik: < %5' },
      { label: 'Uygunsuz Faaliyet Geliri', sublabel: 'İzin Verilmeyen Faaliyetlerden Gelir / Toplam Gelir', value: '%0.5', barWidth: '10%', passed: true, threshold: 'Eşik: < %5', fullWidth: true },
    ],
    why: 'Ereğli Demir ve Çelik, demir-çelik üretimi sektöründe faaliyet göstermekte olup izin verilen endüstriyel üretim kategorisinde yer almaktadır. Finansal oranları tüm Katılım Endeksi kriterlerini karşılamaktadır.',
    similar: [
      { ticker: 'BIMAS', name: 'BİM Birleşik Mağazalar' },
      { ticker: 'THYAO', name: 'Türk Hava Yolları' },
      { ticker: 'FROTO', name: 'Ford Otomotiv' },
      { ticker: 'ARCLK', name: 'Arçelik A.Ş.' },
      { ticker: 'KCHOL', name: 'Koç Holding' },
    ],
  },
  KCHOL: {
    ticker: 'KCHOL', name: 'Koç Holding A.Ş.', compliant: true,
    meta: 'Borsa İstanbul • Dayanıklı Tüketim • Holding',
    audit: 'Son denetim: Ç3 2023 Finansalları (14 Mayıs 2024)',
    ratios: [
      { label: 'Faizli Borç Oranı', sublabel: 'Toplam Borç / Piyasa Değeri', value: '%24.5', barWidth: '74%', passed: true, threshold: 'Eşik: < %33' },
      { label: 'Faiz Geliri Oranı', sublabel: 'Faiz Geliri / Toplam Gelir', value: '%4.2', barWidth: '84%', passed: true, threshold: 'Eşik: < %5' },
      { label: 'Uygunsuz Faaliyet Geliri', sublabel: 'İzin Verilmeyen Faaliyetlerden Gelir / Toplam Gelir', value: '%1.1', barWidth: '22%', passed: true, threshold: 'Eşik: < %5', fullWidth: true },
    ],
    why: 'Koç Holding ağırlıklı olarak otomotiv, dayanıklı tüketim ve enerji gibi izin verilen sektörlerde faaliyet göstermektedir. Finans sektöründe iştirakleri (Yapı Kredi) bulunmakla birlikte, konsolide uygunsuz gelir oranı Katılım Finans İlkeleri\'nin belirlediği %5 eşiğinin altında kalmaktadır.',
    similar: [
      { ticker: 'THYAO', name: 'Türk Hava Yolları' },
      { ticker: 'BIMAS', name: 'BİM Birleşik Mağazalar' },
      { ticker: 'ARCLK', name: 'Arçelik A.Ş.' },
      { ticker: 'FROTO', name: 'Ford Otomotiv' },
      { ticker: 'EREGL', name: 'Ereğli Demir-Çelik' },
    ],
  },
  SAHOL: {
    ticker: 'SAHOL', name: 'Sabancı Holding A.Ş.', compliant: false,
    meta: 'Borsa İstanbul • Finans • Holding',
    audit: 'Son denetim: Ç3 2023 (20 Nisan 2024)',
    ratios: [
      { label: 'Faizli Borç Oranı', sublabel: 'Toplam Borç / Piyasa Değeri', value: '%38.7', barWidth: '100%', passed: false, threshold: 'Eşik: < %33' },
      { label: 'Faiz Geliri Oranı', sublabel: 'Faiz Geliri / Toplam Gelir', value: '%18.4', barWidth: '100%', passed: false, threshold: 'Eşik: < %5' },
      { label: 'Uygunsuz Faaliyet Geliri', sublabel: 'İzin Verilmeyen Faaliyetlerden Gelir / Toplam Gelir', value: '%22.1', barWidth: '100%', passed: false, threshold: 'Eşik: < %5', fullWidth: true },
    ],
    why: 'Sabancı Holding, konsolide mali tablolarında ağırlıklı payı olan Akbank gibi konvansiyonel bankacılık iştirakleri nedeniyle Katılım Endeksi kriterlerini karşılayamamaktadır. Faiz geliri ve faizli borç oranları belirlenen eşiklerin üzerindedir.',
    similar: [
      { ticker: 'BIMAS', name: 'BİM Birleşik Mağazalar' },
      { ticker: 'THYAO', name: 'Türk Hava Yolları' },
      { ticker: 'FROTO', name: 'Ford Otomotiv' },
      { ticker: 'EREGL', name: 'Ereğli Demir-Çelik' },
      { ticker: 'KCHOL', name: 'Koç Holding' },
    ],
  },
  ARCLK: {
    ticker: 'ARCLK', name: 'Arçelik A.Ş.', compliant: true,
    meta: 'Borsa İstanbul • Beyaz Eşya • Teknoloji',
    audit: 'Son denetim: Ç3 2023 (5 Mayıs 2024)',
    ratios: [
      { label: 'Faizli Borç Oranı', sublabel: 'Toplam Borç / Piyasa Değeri', value: '%21.3', barWidth: '64%', passed: true, threshold: 'Eşik: < %33' },
      { label: 'Faiz Geliri Oranı', sublabel: 'Faiz Geliri / Toplam Gelir', value: '%2.7', barWidth: '54%', passed: true, threshold: 'Eşik: < %5' },
      { label: 'Uygunsuz Faaliyet Geliri', sublabel: 'İzin Verilmeyen Faaliyetlerden Gelir / Toplam Gelir', value: '%0.8', barWidth: '16%', passed: true, threshold: 'Eşik: < %5', fullWidth: true },
    ],
    why: 'Arçelik, beyaz eşya ve ev elektroniği üretimi ile izin verilen üretim sektöründe faaliyet göstermektedir. Faizli borç ve faiz geliri oranları makul seviyelerde seyretmektedir.',
    similar: [
      { ticker: 'BIMAS', name: 'BİM Birleşik Mağazalar' },
      { ticker: 'FROTO', name: 'Ford Otomotiv' },
      { ticker: 'EREGL', name: 'Ereğli Demir-Çelik' },
      { ticker: 'THYAO', name: 'Türk Hava Yolları' },
      { ticker: 'KCHOL', name: 'Koç Holding' },
    ],
  },
  FROTO: {
    ticker: 'FROTO', name: 'Ford Otomotiv Sanayi A.Ş.', compliant: true,
    meta: 'Borsa İstanbul • Otomotiv • Üretim',
    audit: 'Son denetim: Ç3 2023 (18 Nisan 2024)',
    ratios: [
      { label: 'Faizli Borç Oranı', sublabel: 'Toplam Borç / Piyasa Değeri', value: '%15.8', barWidth: '48%', passed: true, threshold: 'Eşik: < %33' },
      { label: 'Faiz Geliri Oranı', sublabel: 'Faiz Geliri / Toplam Gelir', value: '%1.6', barWidth: '32%', passed: true, threshold: 'Eşik: < %5' },
      { label: 'Uygunsuz Faaliyet Geliri', sublabel: 'İzin Verilmeyen Faaliyetlerden Gelir / Toplam Gelir', value: '%0.4', barWidth: '8%', passed: true, threshold: 'Eşik: < %5', fullWidth: true },
    ],
    why: 'Ford Otomotiv, araç üretimi ve satışı ile izin verilen otomotiv sektöründe faaliyet göstermektedir. Düşük borç oranı ve minimum faiz geliriyle tüm Katılım Endeksi kriterlerini karşılamaktadır.',
    similar: [
      { ticker: 'ARCLK', name: 'Arçelik A.Ş.' },
      { ticker: 'BIMAS', name: 'BİM Birleşik Mağazalar' },
      { ticker: 'EREGL', name: 'Ereğli Demir-Çelik' },
      { ticker: 'THYAO', name: 'Türk Hava Yolları' },
      { ticker: 'KCHOL', name: 'Koç Holding' },
    ],
  },
}

export function findStock(ticker) {
  const t = ticker?.toUpperCase()
  if (STOCK_DETAILS[t]) return STOCK_DETAILS[t]
  // fallback: search all arrays
  for (const list of Object.values(STOCKS)) {
    const s = list.find(x => x.ticker === t)
    if (s) return { ...s, ratios: [], similar: [], why: '' }
  }
  return STOCK_DETAILS['KCHOL']
}
