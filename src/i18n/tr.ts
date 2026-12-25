import type { Copy } from './en';

// DRAFT translation of en.ts. Needs review by a founder before launch.
export const tr: Copy = {
  meta: {
    title: 'Crest Physics | Hızlı tahmin. Çözücüyle doğrulanmış.',
    description:
      'Yüksek doğruluklu simülasyonlarla eğitilmiş sinirsel modeller. Tasarımları hızla keşfedin, önemli kararları zaten güvendiğiniz çözücüyle doğrulayın.',
  },
  skip: 'İçeriğe geç',
  langLabel: 'Dil',
  nav: { label: 'Ana menü', approach: 'Yaklaşım', evidence: 'Kanıt', security: 'Güvenlik', about: 'Hakkımızda', cta: 'Bir mühendisle görüşün' },
  hero: {
    eyebrow: 'Hızlandırılmış mühendislik simülasyonu',
    title: ['Hızlı tahmin.', 'Çözücüyle doğrulanmış.'],
    body: 'Yüksek doğruluklu simülasyonlarla eğitilmiş sinirsel modeller geliştiriyoruz. Mühendislik ekipleri tasarımları düşünce hızında keşfediyor, önemli kararları ise zaten güvendikleri çözücüyle doğruluyor.',
    primary: 'Gizli olmayan modelinizle pilot başlatın',
    secondary: 'Doğrulama notunu indirin',
  },
  figure: {
    alt: 'Üçgen ağla kaplı L biçimli bir parçanın çizimi. Tahmin edilen alan iç köşede en güçlüdür ve uzaklaştıkça zayıflar.',
    label: 'Şekil',
    caption: '01 · Ağ örülmüş parça üzerinde alan',
    mesh: 'Ağ',
    field: 'Tahmin edilen alan',
    statusLabel: 'Durum',
    status: 'Temsili',
  },
  evidence: {
    title: 'Kanıt',
    lead: 'Her modelin nerede çalıştığını ve nerede çalışmadığını yayımlıyoruz.',
    items: [
      { label: 'İlk doğrulama', value: '~0,2 dB', body: 'Kendi tam dalga çözücümüzün Austin kıyaslamasına (VV) göre sonucu. Bu bir çözücü sonucudur, model sonucu değildir.' },
      { label: 'Model performansı', value: '[SONUÇ]', body: 'Eğitimde görülmemiş tasarımlardaki hata dağılımı; sürüm ve tarihle, başarısız durumlar dahil.' },
      { label: 'Hız', value: '[ÖLÇÜM]', body: 'Aynı problemde referans çözücüye göre ölçülür; donanım ve problem boyutu belirtilir.' },
    ],
  },
  approach: {
    title: 'Her tasarım değişikliği, bir gece daha simülasyon demek.',
    body: 'Yüksek doğruluklu çözücüler hassastır, ancak her tarama saatler sürer. Bu yüzden ekipler gerekenden daha az varyant dener. Aynı fiziği her seferinde sıfırdan çözmek yerine, çözümlerden öğrenen modeller geliştiriyoruz.',
    steps: [
      { title: 'Geometri ve ağ', body: 'Modelinizi zaten kullandığınız formatta getirirsiniz. Mevcut simülasyon iş akışınız olduğu gibi kalır.' },
      { title: 'Sinirsel tahmin', body: 'Alanlar ve ilgilenilen büyüklükler, tek oturumda yüzlerce tasarım varyantı için tahmin edilir.' },
      { title: 'Çözücüyle doğrulama', body: 'Karar verdiğiniz durumları tam çözücüyle doğrularsınız. Çözücünüzün yerini almıyoruz. Bekleyişi ortadan kaldırıyoruz.' },
    ],
  },
  timeline: {
    title: 'Mühendisliğin bugün geldiği nokta: fiziği öğrenen simülasyon.',
    body: 'Her hesaplama aracı, bir öncekinin sınırına ulaştığı yerde doğdu. Crest Physics, bu çizginin bugün bulunduğu yerde çalışıyor: doğruluğunu klasik çözücülere karşı kanıtlayan ve hızını tasarım döngüsüne taşıyan modeller.',
    items: [
      { when: "1620'ler", what: 'Sürgülü hesap cetveli' },
      { when: "1940'lar", what: 'Elektronik bilgisayarlar' },
      { when: "1960'lar", what: 'Sonlu elemanlar' },
      { when: 'Bugün', what: 'Fiziği öğrenen çözücüler' },
    ],
  },
  security: {
    eyebrow: 'Güvenlik ve kurulum',
    title: 'Verileriniz tesisinizde kalır.',
    body: 'Savunma ve sanayi programlarında verinin nerede durduğu, yanıtın ne kadar hızlı geldiğinden önce gelir. Bugün ne yaptığımızı ve neyin henüz yolda olduğunu açıkça söylüyoruz.',
    rows: [
      { term: 'Kurulum', detail: 'Kurum içi ve dış ağlardan yalıtılmış çalışma. [DURUM]' },
      { term: 'Pilot çalışma', detail: 'Gizli olmayan veya kamuya açık geometrilerle başlar.' },
      { term: 'Yerli altyapı', detail: 'Kendi çözücülerimiz ve kendi modellerimiz; yabancı lisanslara bağımlılık yok.' },
      { term: 'Sertifikalar', detail: 'ISO 9001 ve tesis güvenlik belgesi süreçleri. [DURUM]' },
      { term: 'Bilinen sınırlar', detail: 'Her modelin nerede çalıştığını ve nerede çalışmadığını yayımlıyoruz.' },
    ],
  },
  physics: {
    title: 'Tek yöntem. Birçok fizik.',
    items: [
      { stage: 'İlk ürün', title: 'Elektromanyetik', body: 'Savunma platformları için radar kesit alanı ve yüzey akımları.' },
      { stage: 'Geliştiriliyor', title: 'Diğer elektromanyetik problemler', body: 'Aynı çözücü, veri ve sinirsel model yaklaşımı. [KAPSAM]' },
      { stage: 'Vizyon', title: 'Yapısal, termal, akışkan', body: 'Tüm mühendislik simülasyonlarında aynı hız ve aynı doğrulama disiplini.' },
    ],
  },
  team: {
    eyebrow: 'Ekip',
    title: 'Doğrudan bir mühendisle konuşursunuz.',
    body: 'Küçük bir ekibiz. Modeli geliştiren kişi her toplantıda yer alır.',
    people: [
      { name: 'Koray [SOYADI]', role: 'Kurucu · [UNVAN]', bio: '[Hesaplamalı fizik ve makine öğrenmesi geçmişi, yayınlar]' },
      { name: 'Gökhan Dükger', role: 'Kurucu · [UNVAN]', bio: '[Uzmanlık ve geçmiş]' },
    ],
  },
  contact: {
    title: 'Kendi modelinizde görelim.',
    body: 'Gizli olmayan bir modelle başlayan, kapsamı ve süresi baştan kararlaştırılan bir pilot öneriyoruz.',
    primary: 'Teknik görüşme planlayın',
    secondary: 'Doğrulama notu (PDF)',
    pending: 'Henüz mevcut değil',
    points: [
      'Pilotlar gizli olmayan veya kamuya açık geometrilerle başlar',
      'Kapsam ve süre baştan kararlaştırılır',
      'Doğrudan bir mühendisle konuşursunuz',
    ],
  },
  form: {
    firstName: 'Ad',
    lastName: 'Soyad',
    email: 'E-posta adresi',
    phone: 'Telefon numarası',
    website: 'Şirket web sitesi',
    message: 'Mesaj',
    warning: 'Lütfen gizli veya ihracat kontrolüne tabi bilgi paylaşmayın.',
    send: 'Gönder',
    sending: 'Gönderiliyor…',
    success: 'Teşekkürler. Mesajınız gönderildi.',
    error: 'Mesajınız gönderilemedi. Lütfen tekrar deneyin.',
    unavailable: 'Bu form henüz etkin değil.',
  },
  footer: {
    company: '© 2026 [Şirket adı] Ltd.',
    legal: '[Teknopark adresi] · MERSİS [NO] · KEP [ADRES]',
    contact: 'İletişim',
  },
};
