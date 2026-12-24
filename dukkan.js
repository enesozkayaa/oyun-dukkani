// =============================================================
// Oyun Dükkanı - kartları oyunlar.js listesinden çizer.
// Burayı değiştirmene gerek yok; yeni oyun için oyunlar.js'i düzenle.
// =============================================================

(function () {
  const KOK = 'https://enesozkayaa.github.io/';
  const vitrin = document.getElementById('vitrin');
  const filtreler = document.getElementById('filtreler');

  const FILTRELER = [
    { id: 'hepsi', ad: '✨ Hepsi', uyar: () => true },
    { id: 'bot', ad: '🤖 Botla oynanır', uyar: o => o.etiketler.some(e => e.includes('Bot')) },
    { id: 'sesli', ad: '🎤 Sesli', uyar: o => o.etiketler.some(e => e.includes('Sesli')) },
    { id: 'kart', ad: '🃏 Kart & zar', uyar: o => o.tur === 'kart' },
    { id: 'parti', ad: '🎉 Parti', uyar: o => o.tur === 'parti' },
    { id: 'kelime', ad: '🔤 Kelime', uyar: o => o.tur === 'kelime' },
    { id: 'strateji', ad: '🧠 Strateji', uyar: o => o.tur === 'strateji' },
    { id: 'aksiyon', ad: '⚡ Aksiyon', uyar: o => o.tur === 'aksiyon' },
  ];

  const el = (etiket, sinif, yazi) => {
    const d = document.createElement(etiket);
    if (sinif) d.className = sinif;
    if (yazi != null) d.textContent = yazi;
    return d;
  };

  // Oyun yeni sekmede açılsın, dükkan sekmesi açık kalsın
  const yeniSekme = a => { a.target = '_blank'; a.rel = 'noopener'; return a; };

  function kartYap(o) {
    const adres = KOK + o.repo + '/';
    const kart = el('article', 'kart');
    kart.style.setProperty('--renk', o.renk || '#333');

    // Kapak: oyunun kendi ikonu; yüklenemezse renkli zemin + emoji
    const kapak = el('a', 'kapak');
    kapak.href = adres;
    yeniSekme(kapak);
    kapak.setAttribute('aria-label', o.ad + ' oyununu aç');
    const yedek = el('span', 'yedek', o.emoji || '🎮');
    const resim = new Image();
    resim.alt = '';
    resim.loading = 'lazy';
    // ikonSurum: oyunun simgesi değişince oyunlar.js'te 1 artır, tarayıcı eskisini göstermesin
    const surum = o.ikonSurum ? '?v=' + o.ikonSurum : '', kare = () => { resim.className = ''; resim.onerror = () => resim.remove(); resim.src = adres + 'ikonlar/ikon-512.png' + surum; };
    // kapak: kartın üstünü boydan boya dolduran geniş resim; yüklenemezse kare simge gösterilir
    if (o.kapak) { resim.className = 'genis'; resim.onerror = kare; resim.src = adres + o.kapak + surum; } else kare();
    kapak.append(yedek, resim);

    const govde = el('div', 'govde');
    govde.append(el('h2', null, o.ad), el('p', 'aciklama', o.aciklama));
    const rozetler = el('div', 'rozetler');
    o.etiketler.forEach(e => rozetler.append(el('span', 'rozet', e)));
    govde.append(rozetler);

    const oyna = el('a', 'oyna', '▶ Oyna');
    oyna.href = adres;
    yeniSekme(oyna);
    govde.append(oyna);

    kart.append(kapak, govde);
    return kart;
  }

  // ---- Arama + sıralama ----
  const arama = document.getElementById('arama');
  const siralama = document.getElementById('siralama');
  const sayac = document.getElementById('sayac');
  let filtre = 'hepsi';

  // Türkçe harfleri sadeleştir: "saplak" yazınca "Şaplak" da bulunsun
  const sade = y => (y || '').toLocaleLowerCase('tr')
    .replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const metin = o => sade([o.ad, o.aciklama, o.etiketler.join(' ')].join(' '));
  const sira = new Map(OYUNLAR.map((o, i) => [o, i]));  // listedeki yer (eşit tarihte yeni eklenen önde)

  const SIRALAR = {
    yeni: (a, b) => (b.tarih || '').localeCompare(a.tarih || '') || sira.get(a) - sira.get(b),
    eski: (a, b) => (a.tarih || '').localeCompare(b.tarih || '') || sira.get(b) - sira.get(a),
    az: (a, b) => a.ad.localeCompare(b.ad, 'tr'),
    za: (a, b) => b.ad.localeCompare(a.ad, 'tr'),
  };

  function goster() {
    const f = FILTRELER.find(x => x.id === filtre) || FILTRELER[0];
    const kelimeler = sade(arama.value).split(/\s+/).filter(Boolean);
    // Önce isimde geçenler, sonra sadece açıklamada geçenler
    const bulunan = OYUNLAR.filter(f.uyar).filter(o => { const m = metin(o); return kelimeler.every(k => m.includes(k)); });
    const sirala = SIRALAR[siralama.value] || SIRALAR.yeni;
    bulunan.sort((a, b) => {
      if (kelimeler.length) {
        const ia = kelimeler.every(k => sade(a.ad).includes(k)), ib = kelimeler.every(k => sade(b.ad).includes(k));
        if (ia !== ib) return ia ? -1 : 1;
      }
      return sirala(a, b);
    });
    vitrin.replaceChildren(...bulunan.map(kartYap));
    if (!bulunan.length) {
      const bos = el('p', 'bos', '🔍 Aradığın oyun bulunamadı. ');
      const temizle = el('button', null, 'Aramayı temizle');
      temizle.onclick = () => { arama.value = ''; filtre = 'hepsi'; goster(); arama.focus(); };
      bos.append(temizle);
      vitrin.append(bos);
    }
    sayac.textContent = kelimeler.length || f.id !== 'hepsi' ? bulunan.length + ' / ' + OYUNLAR.length + ' oyun' : OYUNLAR.length + ' oyun';
    arama.parentElement.classList.toggle('dolu', !!arama.value);
    filtreler.querySelectorAll('button').forEach(b => b.classList.toggle('secili', b.dataset.id === f.id));
    try { localStorage.setItem('dukkanFiltre', f.id); localStorage.setItem('dukkanSira', siralama.value); } catch (e) { /* önemli değil */ }
  }

  FILTRELER.forEach(f => {
    if (f.id !== 'hepsi' && !OYUNLAR.some(f.uyar)) return; // boş filtreyi gösterme
    const b = el('button', null, f.ad);
    b.dataset.id = f.id;
    b.onclick = () => { filtre = f.id; goster(); };
    filtreler.append(b);
  });

  arama.addEventListener('input', goster);
  arama.addEventListener('keydown', e => { if (e.key === 'Escape') { arama.value = ''; goster(); } if (e.key === 'Enter') arama.blur(); });
  document.getElementById('aramaSil').onclick = () => { arama.value = ''; goster(); arama.focus(); };
  siralama.addEventListener('change', goster);

  try {
    filtre = localStorage.getItem('dukkanFiltre') || 'hepsi';
    const s = localStorage.getItem('dukkanSira');
    if (s && SIRALAR[s]) siralama.value = s;
  } catch (e) { /* önemli değil */ }
  goster();
})();
