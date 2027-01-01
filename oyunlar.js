// =============================================================
// Oyun Dükkanı - OYUN LİSTESİ
// Yeni oyun eklemek için SADECE bu listeye bir satır blok ekle.
//   repo     : GitHub'daki depo adı (adres: enesozkayaa.github.io/<repo>/)
//   tarih    : Yayına çıktığı gün 'YYYY-AA-GG' (sıralama için)
//   ad       : Kartta görünen isim
//   aciklama : Kısa Türkçe açıklama
//   etiketler: Küçük rozetler (ör. '🤖 Bot var', '🌐 Online', '🎤 Sesli')
//   tur      : Filtre için tür ('kart', 'parti', 'strateji', 'aksiyon', 'kelime')
//   renk     : İkon yüklenemezse kapakta kullanılacak renk
//   emoji    : İkon yüklenemezse kapakta görünecek emoji
//   ikonSurum: (isteğe bağlı) oyunun simgesi değişince 1 artır, dükkan yenisini göstersin
//   kapak    : (isteğe bağlı) oyunun deposundaki geniş kapak resmi (16:10), kartın üstünü boydan boya doldurur
// İkon otomatik olarak <repo>/ikonlar/ikon-512.png adresinden alınır.
// Sonra sw.js'teki ONBELLEK numarasını 1 artır, commit + push yap.
// =============================================================

const OYUNLAR = [
  {
    repo: 'kumes-soygunu', tarih: '2026-12-18', ad: 'Kümes Soygunu', tur: 'aksiyon', renk: '#0e1a33', emoji: '🥚', ikonSurum: 2, kapak: 'ikonlar/kapak.jpg',
    aciklama: 'Köyde altın yumurta vurgunu! 4 sansar çiftçinin iki katlı evine pencereden, damdan, tünelden dalar, yumurtaları taş duvarın arkasındaki yuvaya kaçırır. Çiftçi evi tahtalar, tuzak kurar, tuz tüfeğiyle vurduğunu kafese atar. Görünmez sansar Gölge’ye ve bekçi köpeği Karabaş’a dikkat!',
    etiketler: ['🤖 Bot var', '🌐 Online 2–5', '🎤 Sesli', '🧊 3D'],
  },
  {
    repo: 'yasasin-baliklar', tarih: '2026-12-11', ad: 'Yaşasın Balıklar', tur: 'parti', renk: '#0b5a68', emoji: '🐠',
    aciklama: 'İçinde 5 canlı balık olan kocaman akvaryumu arkadaşlarınla elde taşı! Dar dükkân, yokuşlu sokaklar, sallanan vapur, kalabalık çarşı ve asansörü bozuk apartman… Suyu dökme, kedileri kovala, düşürürsen cam kırılır!',
    etiketler: ['🤖 Bot var', '🌐 Online 2–4', '🎤 Sesli', '🤝 Takım', '🧊 3D'],
  },
  {
    repo: 'alin-yazisi', tarih: '2026-12-07', ad: 'Alın Yazısı', tur: 'aksiyon', renk: '#1f4a38', emoji: '🏷️', ikonSurum: 2, kapak: 'ikonlar/kapak.jpg',
    aciklama: 'Okulda herkesin alnında 4 haneli bir numara var. Rakibinin numarasını gör, ezberle, yaz… ve elensin! 3 yanlışta sen gidersin. Duvara yapışıp saklanmak yok; sis, flaş, tuzak, dürbün ve fotoğraf makinesiyle kurnazlık yap.',
    etiketler: ['🤖 Bot var', '🌐 Online 2–10', '🎤 Sesli', '🧊 3D'],
  },
  {
    repo: 'saplak', tarih: '2026-11-27', ad: 'Şaplak', tur: 'parti', renk: '#a8241a', emoji: '🖐️', ikonSurum: 2, kapak: 'ikonlar/kapak.jpg',
    aciklama: 'Ofiste bilgisayarında çalış, para kazan… fırsat bulunca kalk, iş arkadaşının arkasına sessizce yaklaş ve ŞAAAP! Ama patron arkasını dönüp bakmasın! Şaplağı yiyen, anı ağır çekimde izleyip kimin vurduğunu tahmin eder. Gerçekçi ofis, gerçekçi iş arkadaşları!',
    etiketler: ['🌐 Sadece online 3–6', '🎤 Sesli', '🕵️ Kim vurdu?', '🧊 3D'],
  },
  {
    repo: 'firarun', tarih: '2026-11-22', ad: 'FiraRun', tur: 'aksiyon', renk: '#3a2210', emoji: '🏃', ikonSurum: 2, kapak: 'ikonlar/kapak.jpg',
    aciklama: 'Firavun’un piramidinden firar et! Geri dönen iki koridorda 20 tuzak: yuvarlanan kaya, yükselen lav, testereler, skarabe sürüsü, Nil’in timsahları, mumyalar… Firavun ortadaki camlı galeriden düğmelere basar. Işığa ulaşan zirveye çıkar ve gün doğarken Firavun’la düello eder!',
    etiketler: ['🤖 Bot var', '🌐 Online 2–10', '🎤 Sesli', '🧊 3D'],
  },
  {
    repo: 'yol-gecen-hani', tarih: '2026-11-21', ad: 'Yol Geçen Hanı', tur: 'aksiyon', renk: '#1a3a6a', emoji: '🏎️', ikonSurum: 4, kapak: 'ikonlar/kapak.jpg',
    aciklama: 'Pisti birlikte kur, sonra yarış! Her turda bir yol, bir tuzak kap; yolunu pistin ucuna ekle, tuzağını rakiplerine kur. Gerçekçi 3D arabalar çarptıkça ezilir, yıkım güllesi fırlatır, yağmurda yol kayar. Turun en büyük kazasını ağır çekimde izle!',
    etiketler: ['🤖 Bot var', '🌐 Online 2–6', '🎤 Sesli', '🧊 3D'],
  },
  {
    repo: 'saklan-kac', tarih: '2026-11-18', ad: 'SaklanKaç', tur: 'parti', renk: '#3a1a4a', emoji: '🧹', ikonSurum: 2, kapak: 'ikonlar/kapak.jpg',
    aciklama: 'Cadılı saklambaç, artık gerçek gibi! Büyücünün konağında cadılar süpürgeyle uçar, kavanozdan piyanoya her eşyanın kılığına girer. Aşçılar uçan halıdan domates fırlatır, cadı koklayan kedi salar. Vurulan eşya devrilir, cam kırılır; her turda saat ve hava değişir.',
    etiketler: ['🌐 Sadece online 2–10', '🎤 Takım içi ses', '🙈 Saklambaç', '🧊 3D'],
  },
  {
    repo: 'zarena-savaslari', tarih: '2026-11-18', ad: 'Zarena Savaşları', tur: 'aksiyon', renk: '#7a2a14', emoji: '🎲', ikonSurum: 2, kapak: 'ikonlar/kapak.jpg',
    aciklama: 'Zar at, en büyük atan ilk seçer: kılıç mı süpürge mi? Eşyalarını kuşan, kıyafeti olmayan donla dövüşür. Arenada son kalan ve en çok yere seren kazanır, alan daralır!',
    etiketler: ['🤖 Bot var', '🌐 Online 2–10', '🎤 Sesli', '🧊 3D'],
  },
  {
    repo: 'patlat-kaptan', tarih: '2026-11-15', ad: 'Patlat Kaptan!', tur: 'aksiyon', renk: '#1f6fb8', emoji: '💨', ikonSurum: 2,
    aciklama: 'Basılı tut, osur, prrrt! Teknenin kenarına tutun, osurarak itip havada dolana dolana yükselen nehirde zirveye tırman. Dönen kütüklerden ve taşlardan kaç, kenarda korkuluk yok!',
    etiketler: ['🌐 Sadece online 2–8', '🎤 Tekne içi ses', '🛶 Takım yarışı', '🧊 3D'],
  },

  {
    repo: 'hayalet-dongusu', tarih: '2026-11-14', ad: 'Hayalet Döngüsü', tur: 'aksiyon', renk: '#2a2440', emoji: '👻', ikonSurum: 2, kapak: 'ikonlar/kapak.jpg',
    aciklama: 'Zincir zırhlı cüceler taş kaleleri kuşatıyor. Her tur bir gün sürer; gün batınca zaman gerçekten geri sarılır ve geçmiş hâlin hayalet olup sana yardım eder. Köprüyü indir, kapıyı aç, bayrağı kap; hayaletlerin yolunu kesersen paradoks!',
    etiketler: ['🌐 Online 2–8 · 🧙 tek başına', '🎤 Takım sesi', '🔁 Zaman döngüsü', '🧊 3D'],
  },
  {
    repo: 'sahte-haydut', tarih: '2026-11-13', ad: 'Sahte Haydut', tur: 'parti', renk: '#3b2414', emoji: '🤠', ikonSurum: 2, kapak: 'ikonlar/kapak.jpg',
    aciklama: 'Vahşi Batı kasabasında kalabalığa karış. Haydutlar kasabalı gibi gezip gizlice soygun yapar, şerifler gerçek oyuncuları bulup vurur.',
    etiketler: ['🌐 Sadece online 2–10', '🎤 Sesli + 📻 telsiz', '🕵️ Gizli rol', '🧊 3D'],
  },
  {
    repo: 'kule-savaslari', tarih: '2026-11-12', ad: 'Kule Savaşları', tur: 'aksiyon', renk: '#1b2a44', emoji: '🏗️', ikonSurum: 2, kapak: 'ikonlar/kapak.jpg',
    aciklama: 'Boğaz manzarasında fizikli kule yarışı. Taşları vinçle indir, kuleni devirmeden yükselt; gülleyle rakibinin kulesini yık.',
    etiketler: ['🤖 Bot var', '🌐 Online 2–4', '🎤 Sesli', '🧊 3D'],
  },
  {
    repo: 'dur-be-patlama', tarih: '2026-11-11', ad: 'Dur Be Patlama!', tur: 'parti', renk: '#1a0f0a', emoji: '💣', ikonSurum: 2,
    aciklama: 'Kulaktan kulağa bomba çözme. Sondaki oyuncu bombayı görür, diğerleri kılavuzu okur. Herkes sadece yanındakini duyar!',
    etiketler: ['🌐 Sadece online 2–4', '🎤 Sesli', '🧊 3D'],
  },
  {
    repo: 'robo-turnuva', tarih: '2026-11-09', ad: 'Robo Turnuva', tur: 'aksiyon', renk: '#04030c', emoji: '🤖',
    aciklama: 'Uzayda robot mini oyunları: Görünmez Lazer, Karanlık Ev, Mayın Koridoru ve daha fazlası. Genel puan tablosu.',
    etiketler: ['🤖 Bot var', '🌐 Online', '🎮 10 mini oyun', '🧊 3D'],
  },
  {
    repo: 'yalancinin-mumu', tarih: '2026-11-05', ad: 'Yalancının Mumu', tur: 'kart', renk: '#2a170c', emoji: '🕯️', ikonSurum: 2, kapak: 'ikonlar/kapak.jpg',
    aciklama: 'Kovboy salonunda gerçek gibi hayvanlarla blöf. Kartını kapalı at, yalan söyleyeni yakala. Yakalanan altıpatlarla şansını dener; mumu en son yanan kazanır.',
    etiketler: ['🤖 Bot var', '🌐 Online 2–4', '🎤 Sesli', '🧊 3D'],
  },
  {
    repo: 'yalanci-zar', tarih: '2026-11-07', ad: 'Yalancı Zar', tur: 'kart', renk: '#2a170c', emoji: '🎲', ikonSurum: 2, kapak: 'ikonlar/kapak.jpg',
    aciklama: 'Gerçek gibi hayvanlar deri bardakta zar sallıyor. "En az X tane Y" de, ya artır ya "Yalancı!" diye bağır. Kaybeden parlayan zehir kadehini içer; ikincide mumu söner.',
    etiketler: ['🤖 Bot var', '🌐 Online 2–4', '🎤 Sesli', '🧊 3D'],
  },
  {
    repo: 'olumlu-yatzy', tarih: '2026-11-07', ad: 'Ölümlü Yatzy', tur: 'kart', renk: '#2a170c', emoji: '🎲', ikonSurum: 2, kapak: 'ikonlar/kapak.jpg',
    aciklama: 'Deri bardağı salla, zarları masaya savur, puanını kâğıdına yaz. Beşi aynı gelirse zarlar altına döner! En yüksek puanı alan, tabancayı kime doğrultacağını seçer.',
    etiketler: ['🤖 Bot var', '🌐 Online 2–4', '🎤 Sesli', '🧊 3D'],
  },
  {
    repo: 'papaz-kimde', tarih: '2026-11-07', ad: 'Papaz Kimde', tur: 'kart', renk: '#2a170c', emoji: '🃏', ikonSurum: 2, kapak: 'ikonlar/kapak.jpg',
    aciklama: 'Klasik papaz kaçırma, ama papaz kartın üstünde yaşıyor! Yanındakinin yüzüne bakıp uzattığı kartlardan birini çek, çiftleri at. Papazla kalanın yüzüne is damgası vurulur.',
    etiketler: ['🤖 Bot var', '🌐 Online 2–4', '🎤 Sesli', '🧊 3D'],
  },
  {
    repo: 'kaptirik', tarih: '2026-11-03', ad: 'Kaptirik', tur: 'kart', renk: '#0f3d2a', emoji: '🀄',
    aciklama: '51 Okey. Perlerini diz, 51 ile aç, işle ve bitir. Tek başına ya da eşli oynanır.',
    etiketler: ['🤖 Bot var', '🌐 Online 4 kişi', '🎤 Sesli', '🧊 3D'],
  },
  {
    repo: 'kod-adi-cizim', tarih: '2026-11-07', ad: 'Kod Adı Çizim', tur: 'kelime', renk: '#2a170c', emoji: '✏️',
    aciklama: 'Kırmızı ve mavi takım. Kaptan ipucunu çizerek ya da yazarak verir, takım doğru kelimeleri bulur. Ölümcül kelimeye dikkat!',
    etiketler: ['🌐 Sadece online (en az 4)', '🎤 Sesli', '👥 Takımlı'],
  },
  {
    repo: 'resim-avi', tarih: '2026-11-07', ad: 'Resim Avı', tur: 'parti', renk: '#1d1436', emoji: '🖼️',
    aciklama: 'Anlatıcı bir resim için bir söz söyler, herkes kendi kartından benzerini koyar. Doğru resmi bul, başkalarını kandır.',
    etiketler: ['🌐 Sadece online 3–8', '🎤 Sesli'],
  },
  {
    repo: 'ters-ses', tarih: '2026-11-01', ad: 'Ters Ses', tur: 'parti', renk: '#2a140c', emoji: '🔄', ikonSurum: 2, kapak: 'ikonlar/kapak.jpg',
    aciklama: 'Gece yarısı, yağmurlu bir ses stüdyosu. Ünlünün adı tersten çalınır: duyduğunu taklit et, kendi sesini tersten dinle, kim olduğunu bil.',
    etiketler: ['🌐 Sadece online 2–8', '🎙️ Mikrofonla', '🧊 3D'],
  },
  {
    repo: 'hain-tayfa', tarih: '2026-11-01', ad: 'Hain Tayfa', tur: 'strateji', renk: '#1c0f07', emoji: '🏴‍☠️', ikonSurum: 2, kapak: 'ikonlar/kapak.jpg',
    aciklama: 'Fırtınalı bir gece, kaptan kamarası. Haritada hazineye yol açın, ama aranızda gizli hain var: yolu tamamla ya da çaktırmadan boz.',
    etiketler: ['🌐 Online 2–6', '📱 Tek telefonda', '🕵️ Gizli rol', '🧊 3D'],
  },
  {
    repo: 'lanetli-vazolar', tarih: '2026-11-01', ad: 'Lanetli Vazolar', tur: 'strateji', renk: '#050307', emoji: '🏺', ikonSurum: 4, kapak: 'ikonlar/kapak.jpg',
    aciklama: '30 vazo, gizli yılanlar, tek çekiç. Yılanlarını sakla, rakibinin vazolarını kır. Gerçek gibi bir mahzende ani korkulara hazır ol!',
    etiketler: ['🌐 Online 2–4', '📱 Tek telefonda', '🧊 3D'],
  },
  {
    repo: 'harf-avcilari', tarih: '2026-10-31', ad: 'Harf Avcıları', tur: 'kelime', renk: '#1e2235', emoji: '🔤',
    aciklama: 'Zar at, tahtada ilerle, harf topla ve kelime kur. Sözlükte olmayan kelimeye masa karar verir.',
    etiketler: ['🌐 Online 2–6', '📱 Tek telefonda', '🧊 3D'],
  },
];
