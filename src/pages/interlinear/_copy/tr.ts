import type { Copy } from '.';

const copy: Copy = {
  title: 'Interlinear - iPhone ve iPad’de Safari için iki dilli web çevirisi',
  description:
    'İki dil, tek sayfada. Interlinear, web sayfalarını çeviren ve çeviriyi orijinalin hemen yanında gösteren, iPhone ve iPad için bir Safari genişletmesidir. 16 dilin her çifti arasında çalışır. Dört görünümle okuyun, orijinali dinleyin. Çeviri cihazınızda yapılır ve sayfa metni asla gönderilmez.',
  badge: 'App Store’dan indirin',
  nav: { views: 'Görünümler', pricing: 'Fiyatlar', support: 'Destek', lang: 'Dil' },
  headline: ['İki dil,', 'tek sayfada.'],
  tagline: ['16 dilin her çifti,', 'cihazınızda çevrilir.'],
  what: 'iPhone ve iPad için bir Safari genişletmesi',
  free: 'İndirmesi ücretsizdir. Uygulama içi satın alma sunar.',
  video: { open: 'Videoyu izleyin', note: '50 saniye, sessiz, İngilizce', label: 'Interlinear tanıtım videosu', close: 'Kapat' },
  qr: { alt: 'App Store’daki Interlinear sayfasının QR kodu', text: ['iPhone veya iPad kamerasıyla tarayın,', 'App Store açılsın'] },
  views: {
    title: 'Okumanın dört yolu.',
    text: ['Orijinal yerinde kalır,', 'çevirisi hemen yanında durur.'],
    label: 'Dört görünümün örnekleri',
    alt: (view, pair) => `iPhone’da Safari: menüde “${view}” seçili ve sayfa çevrilmiş (${pair})`,
    items: [
      { name: 'Satır', desc: 'Her satırın çevirisi hemen altında', pair: 'İspanyolca → Türkçe' },
      { name: 'Kelime', desc: 'Kelimelerin üstünde küçük çeviriler', pair: 'İngilizce → Türkçe' },
      { name: 'Paragraf', desc: 'Çeviri her paragrafın ardından', pair: 'Japonca → Türkçe' },
      { name: 'Tümü', desc: 'Vaktiniz az mı? Yalnızca çeviri', pair: 'Fransızca → Türkçe' },
    ],
  },
  voice: {
    title: 'Orijinali dinleyin.',
    text: 'Bir metin seçip hoparlöre dokunun; cihazınızın sesiyle okunur. Okunan kelime vurgulanır.',
    alt: 'Türkçe çevirisiyle birlikte İngilizce bir metin: okunan her İngilizce kelime sırayla vurgulanıyor',
  },
  safe: {
    title: ['Gizlilik', 'baştan düşünüldü.'],
    text: 'Çeviri iPhone’unuzda veya iPad’inizde yapılır. Okuduğunuz metin ve çevirisi geliştiriciye veya başka birine asla gönderilmez ve saklanmaz. Uygulama, geliştirilmesi için sizi tanımlamayan kullanım istatistikleri ve çökme raporları gönderir. İstatistikleri istediğiniz zaman kapatabilirsiniz.',
    items: [
      { title: ['Hesap gerekmez'], desc: ['Kayıt yok,', 'giriş yok'] },
      { title: ['Reklam yok'], desc: ['Ne uygulamada', 'ne genişletmede'] },
      { title: ['Metin asla', 'gönderilmez'], desc: ['Tüm çeviri', 'cihazınızda yapılır'] },
      { title: ['Üretken YZ', 'olmadan çeviri'], desc: ['Apple’ın yerleşik', 'çevirisini kullanır'] },
    ],
  },
  pricing: {
    title: 'Fiyatlar',
    plans: [
      { name: 'Ücretsiz', terms: ['İlk 7 gün sınırsız', 'Sonra her gün 1 sayfa'] },
      { name: 'Pro Aylık', terms: ['Sayfa sınırı yok', 'Her ay yenilenir'] },
      { name: 'Pro Yıllık', terms: ['Sayfa sınırı yok', 'Her yıl yenilenir'] },
      { name: 'Pro Ömür Boyu', terms: ['Sayfa sınırı yok', 'Tek seferlik ödeme'] },
    ],
    maker: ['Interlinear’ı', 'Japonya’da bağımsız bir geliştirici yapıyor.', 'Reklam göstermez,', 'Pro sayesinde gelişmeye devam eder.'],
    terms: [
      '7 gün, çevirdiğiniz ilk sayfayla başlar. Bir plan seçmediğiniz sürece ücret alınmaz.',
      'Görünümler ve kontroller tüm planlarda aynıdır. Pro sayfa sınırını kaldırır ve altın çerçeveli bir uygulama simgesi ekler.',
      'Aylık ve Yıllık, iptal edene kadar otomatik olarak yenilenir. İptal etmek için iPhone veya iPad’de Ayarlar’ı açın, adınıza, ardından Abonelikler’e dokunun. Ömür Boyu’nu satın almak mevcut aboneliği iptal etmez.',
      'Fiyatlar ülkeye veya bölgeye göre değişir. Satın almadan önce App Store’daki fiyatı kontrol edin.',
    ],
  },
  footer: {
    requires: 'iPhone (iOS 26.4 veya sonrası) ve iPad’de (iPadOS 26.4 veya sonrası) Safari ile çalışır',
    label: 'İlgili sayfalar',
    privacy: 'Gizlilik Politikası (İngilizce)',
    history: 'Sürüm geçmişi',
    notes: [
      'Diller: İngilizce, Japonca, Korece, Çince (Basitleştirilmiş), Çince (Geleneksel), İspanyolca, Portekizce (Brezilya), Fransızca, Almanca, İtalyanca, Rusça, Türkçe, Lehçe, Vietnamca, Endonezce ve Tayca. Kelime görünümü bazı dil çiftlerinde kullanılabilir. Uygulama Çin anakarasında sunulmamaktadır.',
      'Gösterilen sayfalar bu site için yazılmış örneklerdir. Çeviriler, Interlinear’ın gerçekte ürettiği çevirilerdir. Çevirilerin arkasındaki açık sarı ve sesli okuma örneğindeki renk, daha kolay görülmeleri için eklenmiştir.',
      'Apple, iPhone, iPad, Safari ve App Store, Apple Inc. şirketinin ticari markalarıdır.',
    ],
  },
};
export default copy;
