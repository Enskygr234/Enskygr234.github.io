// ─────────────────────────────────────────────────────────────
//  OYUNLAR SİTESİ AYARLARI — yeni oyun / haber eklemek için sadece burayı düzenle.
//
//  Google Drive linki nasıl eklenir:
//   1) Kurulum dosyasını Drive'a yükle → sağ tık → Paylaş →
//      "Bağlantıya sahip olan herkes" → Bağlantıyı kopyala.
//   2) Linki aşağıda ilgili oyunun  drive: ""  kısmına yapıştır.
//      (drive boş kalırsa buton "Yakında" yazar.)
//  files: sitedeki parçalı kurulum klasörü (manifest.json + part00, part01...).
//         Doluysa indirme doğrudan siteden yapılır, drive gerekmez.
// ─────────────────────────────────────────────────────────────

window.STUDIO = {
  name: "Enskygr234 Oyunları",
  tagline: "Kış gecelerinde geçen, Türkçe, bağımsız oyunlar.",
  discord: "",   // Discord davet linkin varsa buraya yaz, ör. "https://discord.gg/abcd"
  counterNamespace: "enskygr234-oyunlar",
};

window.GAMES = [
  {
    id: "son-nobet",
    title: "Son Nöbet",
    tagline: "Kule yarın sabah kapatılıyor. Bu gece, son nöbet senin.",
    genre: "Hikâye · Gerilim · Birinci şahıs",
    players: "Tek kişilik",
    version: "2.0",
    size: "326 MB",
    released: "2026-12-11",
    platform: "Windows 10/11 (64 bit)",
    drive: "",
    files: "dosyalar/son-nobet/",
    file: "SonNobet_Kurulum_2.0.exe",
    poster: "media/sn_poster.jpg",
    hero: "media/sn5.jpg",
    trailers: [
      { title: "Tanıtım", src: "media/sn_tanitim.mp4" },
      { title: "Fragman 2", src: "media/sn_fragman2.mp4" },
    ],
    shots: ["media/sn5.jpg", "media/sn2.jpg", "media/sn4.jpg", "media/sn7.jpg", "media/sn6.jpg", "media/sn8.jpg"],
    about: [
      "14 Aralık gecesi, Kartal Tepesi Yangın Gözetleme Kulesi. Kırk yıllık kule sabah kapatılacak ve son nöbeti sen tutuyorsun. Kırk yıl önce baban da bu basamakları çıkmıştı.",
      "Telsizde Merkez'den Nermin var. Kuzey sırtından inen üç dağcıdan haber alınamıyor, tipi sabaha kadar sürecek. Sobayı yak, jeneratörü çalıştır, dürbünle ormanı tara. Gece ilerledikçe kanala kimsenin kullanmadığı bir ses giriyor.",
      "İki farklı son var. Işığı yanık mı tutacaksın, yoksa ormandaki feneri mi takip edeceksin?",
    ],
    features: [
      "Poly Haven'ın gerçek dokularıyla karlı köknar ormanı, tipi ve sis",
      "Seslendirilmiş telsiz konuşmaları ve kendi müziği",
      "El feneri, dürbün, yön bulucu ve ışıldak",
      "İki son, yaklaşık 30-40 dakika",
    ],
    controls: "WASD yürü · Shift koş · E etkileşim · F fener · Sağ tık dürbün · Boşluk diyaloğu geç",
    requirements: "Windows 10/11 64 bit · OpenGL 3.3 destekleyen her ekran kartında açılır (Vulkan destekli kartta daha güzel görünür) · 1 GB boş alan",
  },
  {
    id: "soguk-gece",
    title: "Soğuk Gece",
    tagline: "Birlikte sabaha çıkın. Ateşi yanık tutun.",
    genre: "Hayatta kalma · Co-op · Online",
    players: "1-8 kişi (online)",
    version: "1.0",
    size: "325 MB",
    released: "2026-12-11",
    platform: "Windows 10/11 (64 bit)",
    drive: "",
    files: "dosyalar/soguk-gece/",
    file: "SogukGece_Kurulum_1.0.exe",
    poster: "media/sg1.jpg",
    hero: "media/sg1.jpg",
    trailers: [],
    shots: ["media/sg1.jpg", "media/sg2.jpg", "media/sg3.jpg", "media/sg4.jpg"],
    about: [
      "Karlı ormanda, eski yangın kulesinin dibinde kamp kurdunuz. Gündüzler kısa, geceler uzun ve soğuk.",
      "Ağaç kesip odun toplayın, kamp ateşini yanık tutun. Böğürtlen ve konserve bulun, sandıkları açın. Gece kurtlar gelir. Ateşe yaklaşmazlar ama ateş sönerse...",
      "Biri sunucuyu açar, diğerleri IP ile katılır. Düşen arkadaşınızı ayağa kaldırın. Kaç gece dayanabileceksiniz?",
    ],
    features: [
      "8 kişiye kadar online co-op (IP ile ya da Radmin VPN ile)",
      "Isı, tokluk, can ve fener pili",
      "Gece-gündüz döngüsü, her gece daha çok kurt",
      "Yere düşen arkadaşı kaldırma",
    ],
    controls: "WASD yürü · Shift koş · Sol tık balta · E etkileşim · R ye · F fener · Tab oyuncular",
    requirements: "Windows 10/11 64 bit · OpenGL 3.3 destekleyen ekran kartı (Vulkan varsa daha güzel görünür) · İnternet ya da yerel ağ",
  },
];

// Haberler: en yenisi en üstte.
window.NEWS = [
  {
    date: "2026-12-14",
    title: "Eski ekran kartlarında da açılıyor",
    game: "son-nobet",
    body: "Son Nöbet ve Soğuk Gece artık Vulkan desteklemeyen eski ekran kartlarında da açılıyor. Oyunlar artık OpenGL ile açılıyor. Güçlü ekran kartın varsa Başlat menüsündeki \"yüksek grafik - Vulkan\" kısayoluyla daha güzel görüntü alabilirsin.",
  },
  {
    date: "2026-12-11",
    title: "Soğuk Gece çıktı!",
    game: "soguk-gece",
    body: "Yeni online hayatta kalma oyunumuz Soğuk Gece yayında. 8 kişiye kadar arkadaşlarınla karlı ormanda kamp kur, ateşi yanık tut, kurtlardan korun.",
  },
  {
    date: "2026-12-11",
    title: "Son Nöbet 2.0: yeni motor, yeni grafikler",
    game: "son-nobet",
    body: "Son Nöbet baştan Godot motoruna taşındı. Gerçek dokular, karlı köknar ormanı, ışıldak huzmesi, el feneri, elleri ve bacakları görünen karakter. Eski işlemcilerde açılmama sorunu da giderildi.",
  },
  {
    date: "2026-12-10",
    title: "Son Nöbet yayında",
    game: "son-nobet",
    body: "İlk hikâye oyunumuz Son Nöbet'in ilk sürümü yayınlandı. Kule yarın sabah kapatılıyor, son nöbet senin.",
  },
];
