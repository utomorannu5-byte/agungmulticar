document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // 2. Default Tanggal Hari Ini
  const dateInput = document.getElementById('dateInput');
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  const formattedToday = `${yyyy}-${mm}-${dd}`;
  dateInput.value = formattedToday;
  dateInput.min = formattedToday;

  // 3. Data Master 15 Rute dari Cianjur (Estimasi awal untuk review klien)
  const routeData = {
    jabodetabek: {
      name: 'Jabodetabek',
      duration: '± 2,5 - 4 Jam',
      regulerPrice: 175000,
      carterPrice: 750000,
      regulerAvailable: true,
      note: 'Via Puncak / Jonggol / Tol Jagorawi',
      image: 'assets/rute/jabodetabek.jpg'
    },
    subang: {
      name: 'Subang',
      duration: '± 3 - 3,5 Jam',
      regulerPrice: 175000,
      carterPrice: 725000,
      regulerAvailable: true,
      note: 'Via Purwakarta / Lembang',
      image: 'assets/rute/subang.jpg'
    },
    garut: {
      name: 'Garut',
      duration: '± 3,5 - 4 Jam',
      regulerPrice: 175000,
      carterPrice: 775000,
      regulerAvailable: true,
      note: 'Via Bandung / Nagreg',
      image: 'assets/rute/garut.jpg'
    },
    tasik: {
      name: 'Tasikmalaya',
      duration: '± 4,5 - 5,5 Jam',
      regulerPrice: 215000,
      carterPrice: 975000,
      regulerAvailable: true,
      note: 'Via Jalur Selatan / Limbangan',
      image: 'assets/rute/tasik.jpg'
    },
    indramayu: {
      name: 'Indramayu',
      duration: '± 4 - 5 Jam',
      regulerPrice: 225000,
      carterPrice: 1075000,
      regulerAvailable: true,
      note: 'Via Tol Cisumdawu / Cipali',
      image: 'assets/rute/indramayu.jpg'
    },
    banjar: {
      name: 'Banjar',
      duration: '± 5,5 - 6,5 Jam',
      regulerPrice: 250000,
      carterPrice: 1225000,
      regulerAvailable: true,
      note: 'Via Tasikmalaya – Ciamis',
      image: 'assets/rute/banjar.jpg'
    },
    cirebon: {
      name: 'Cirebon',
      duration: '± 4,5 - 5,5 Jam',
      regulerPrice: 250000,
      carterPrice: 1250000,
      regulerAvailable: true,
      note: 'Via Tol Cisumdawu / Cipali',
      image: 'assets/rute/cirebon.jpg'
    },
    pangandaran: {
      name: 'Pangandaran',
      duration: '± 7 - 8 Jam',
      regulerPrice: 300000,
      carterPrice: 1500000,
      regulerAvailable: true,
      note: 'Via Banjar – Kalipucang',
      image: 'assets/rute/pangandaran.jpg'
    },
    tegal: {
      name: 'Tegal',
      duration: '± 5,5 - 6,5 Jam',
      regulerPrice: 315000,
      carterPrice: 1675000,
      regulerAvailable: true,
      note: 'Via Tol Cipali – Pejagan',
      image: 'assets/rute/tegal.jpg'
    },
    cilacap: {
      name: 'Cilacap',
      duration: '± 7,5 - 8,5 Jam',
      regulerPrice: 340000,
      carterPrice: 1725000,
      regulerAvailable: true,
      note: 'Via Banjar – Majenang',
      image: 'assets/rute/cilacap.jpg'
    },
    banjarnegara: {
      name: 'Banjarnegara',
      duration: '± 8,5 - 9,5 Jam',
      regulerPrice: 360000,
      carterPrice: 1950000,
      regulerAvailable: true,
      note: 'Via Purwokerto / Purbalingga',
      image: 'assets/rute/banjarnegara.jpg'
    },
    semarang: {
      name: 'Semarang',
      duration: '± 7,5 - 8,5 Jam',
      regulerPrice: 430000,
      carterPrice: 2450000,
      regulerAvailable: true,
      note: 'Via Tol Trans Jawa',
      image: 'assets/rute/semarang.jpg'
    },
    jogja: {
      name: 'Jogja (Yogyakarta)',
      duration: '± 9 - 10,5 Jam',
      regulerPrice: 450000,
      carterPrice: 2650000,
      regulerAvailable: true,
      note: 'Via Tol Pejagan / Tol Solo',
      image: 'assets/rute/jogja.jpg'
    },
    surabaya: {
      name: 'Surabaya',
      duration: '± 11 - 13 Jam',
      regulerPrice: null,
      carterPrice: 4200000,
      regulerAvailable: false,
      note: 'Rekomendasi Carter Privat Full Tol Trans Jawa',
      image: 'assets/rute/surabaya.jpg'
    },
    bali: {
      name: 'Bali',
      duration: '± 18 - 22 Jam',
      regulerPrice: null,
      carterPrice: 6400000,
      regulerAvailable: false,
      note: 'Rekomendasi Carter Privat + Penyeberangan Ketapang–Gilimanuk',
      image: 'assets/rute/bali.jpg'
    }
  };

  // Elemen DOM
  const originInput = document.getElementById('originInput');
  const destinationSelect = document.getElementById('destinationSelect');
  const tripTypeSelect = document.getElementById('tripTypeSelect');
  const paxSelect = document.getElementById('paxSelect');
  const bookingForm = document.getElementById('bookingForm');
  const modeRegulerBtn = document.getElementById('modeRegulerBtn');
  const modeCarterBtn = document.getElementById('modeCarterBtn');
  const quoteResultPanel = document.getElementById('quoteResultPanel');

  const resModeBadge = document.getElementById('resModeBadge');
  const resArmadaBadge = document.getElementById('resArmadaBadge');
  const resDurationBadge = document.getElementById('resDurationBadge');
  const resRouteTitle = document.getElementById('resRouteTitle');
  const resSubInfo = document.getElementById('resSubInfo');
  const resNoteInfo = document.getElementById('resNoteInfo');
  const resTotalPrice = document.getElementById('resTotalPrice');
  const waBookingLink = document.getElementById('waBookingLink');

  const marqueeTrack = document.getElementById('marqueeTrack');
  const routeCardsGrid = document.getElementById('routeCardsGrid');

  let bookingMode = 'reguler'; // 'reguler' atau 'carter'
  const adminPhone = '6281389638499';

  function formatRupiah(num) {
    return 'Rp ' + num.toLocaleString('id-ID');
  }

  function formatIndoDate(dateStr) {
    if (!dateStr) return '-';
    const options = { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' };
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('id-ID', options);
  }

  function setBookingMode(mode) {
    bookingMode = mode;
    if (mode === 'reguler') {
      modeRegulerBtn.className = 'px-3 py-1.5 rounded-lg bg-navy-900 text-amber-400 shadow-sm transition';
      modeCarterBtn.className = 'px-3 py-1.5 rounded-lg text-slate-600 hover:text-navy-900 transition';
    } else {
      modeCarterBtn.className = 'px-3 py-1.5 rounded-lg bg-navy-900 text-amber-400 shadow-sm transition';
      modeRegulerBtn.className = 'px-3 py-1.5 rounded-lg text-slate-600 hover:text-navy-900 transition';
    }
    if (!quoteResultPanel.classList.contains('hidden')) {
      calculateQuote();
    }
  }

  modeRegulerBtn.addEventListener('click', () => setBookingMode('reguler'));
  modeCarterBtn.addEventListener('click', () => setBookingMode('carter'));

  function calculateQuote() {
    const destKey = destinationSelect.value;
    const route = routeData[destKey];
    const originText = originInput.value.trim() || 'Cianjur';
    const tripType = tripTypeSelect.value; // 'oneway' atau 'pp'
    const pax = parseInt(paxSelect.value, 10);
    const formattedDate = formatIndoDate(dateInput.value);

    const isPP = tripType === 'pp';
    const tripLabel = isPP ? 'Pulang - Pergi (PP)' : 'Sekali Jalan (Drop)';
    const multiplier = isPP ? 2 : 1;

    let effectiveMode = bookingMode;
    let autoSwitchedNote = '';

    // Jika pilih Surabaya/Bali di mode reguler, otomatis arahkan ke Carter 1 Unit MPV
    if (effectiveMode === 'reguler' && !route.regulerAvailable) {
      effectiveMode = 'carter';
      autoSwitchedNote = ' (Rute jarak jauh ini dilayani dengan skema Carter Privat 1 Unit MPV)';
    }

    const unitCount = pax >= 7 ? 2 : 1;
    let estimatedTotal = 0;
    let priceBreakdown = '';

    if (effectiveMode === 'reguler') {
      estimatedTotal = route.regulerPrice * pax * multiplier;
      priceBreakdown = `Estimasi ${formatRupiah(route.regulerPrice)}/org × ${pax} org${isPP ? ' (PP)' : ''}`;
      resModeBadge.textContent = 'Travel Reguler (Per Orang)';
    } else {
      estimatedTotal = route.carterPrice * unitCount * multiplier;
      priceBreakdown = `Estimasi Carter ${unitCount} Unit MPV${isPP ? ' (PP)' : ''}`;
      resModeBadge.textContent = 'Carter Privat (1 Unit MPV)';
    }

    const armadaLabel = unitCount > 1
      ? '2 Unit MPV (Avanza / Xenia)'
      : '1 Unit MPV Keluarga (Avanza / Xenia)';

    resRouteTitle.textContent = `${originText} → ${route.name}`;
    resSubInfo.textContent = `Tanggal: ${formattedDate} • ${tripLabel} • ${pax} Penumpang (${priceBreakdown})`;
    resDurationBadge.innerHTML = `<i class="fa-regular fa-clock text-amber-400 mr-1"></i> Estimasi: ${route.duration}`;
    resArmadaBadge.innerHTML = `<i class="fa-solid fa-car-side text-amber-400 mr-1"></i> ${armadaLabel}`;
    resNoteInfo.textContent = `${route.note}${autoSwitchedNote}.`;
    resTotalPrice.textContent = formatRupiah(estimatedTotal);

    const waMessage =
      `Halo Agung Multicar Cianjur, saya ingin cek jadwal & pesan perjalanan:\n` +
      `• Layanan: ${effectiveMode === 'reguler' ? 'Travel Reguler (Per Orang)' : 'Carter Privat (Unit MPV)'}\n` +
      `• Keberangkatan: ${originText}\n` +
      `• Tujuan: ${route.name}\n` +
      `• Jenis Perjalanan: ${tripLabel}\n` +
      `• Tanggal: ${formattedDate}\n` +
      `• Jumlah Penumpang: ${pax} Orang\n` +
      `• Estimasi Tarif di Web: ${formatRupiah(estimatedTotal)}\n\n` +
      `Mohon konfirmasi ketersediaan unit & tarif pastinya ya, terima kasih!`;

    waBookingLink.href = `https://wa.me/${adminPhone}?text=${encodeURIComponent(waMessage)}`;
    quoteResultPanel.classList.remove('hidden');
  }

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    calculateQuote();
  });

  // Realtime calculation saat input berubah (tanpa perlu klik submit)
  destinationSelect.addEventListener('change', calculateQuote);
  tripTypeSelect.addEventListener('change', calculateQuote);
  dateInput.addEventListener('change', calculateQuote);
  paxSelect.addEventListener('change', calculateQuote);

  // Fungsi helper saat user klik kota dari Marquee atau Kartu Rute
  function selectDestinationAndScroll(destKey) {
    destinationSelect.value = destKey;
    calculateQuote();
    const targetEl = document.getElementById('kalkulator-tarif');
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  // 4. Render Running Text (Marquee) 15 Kota Tujuan (2x set untuk infinite loop mulus)
  const routeKeys = Object.keys(routeData);

  // Populate destination dropdown dari routeData (single source of truth)
  // sehingga opsi dropdown selalu sinkron dengan data master rute
  function populateDestinationSelect() {
    destinationSelect.innerHTML = '';
    routeKeys.forEach((key) => {
      const item = routeData[key];
      const option = document.createElement('option');
      option.value = key;
      option.textContent = item.name;
      destinationSelect.appendChild(option);
    });
  }
  populateDestinationSelect();

  function buildMarqueeSet() {
    return routeKeys.map((key) => {
      const item = routeData[key];
      return `
        <button type="button" data-dest="${key}"
                class="marquee-city-btn group inline-flex items-center gap-2.5 bg-white/5 hover:bg-amber-400 text-slate-200 hover:text-navy-950 border border-amber-400/25 hover:border-amber-400 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer shrink-0">
          <i class="fa-solid fa-location-dot text-amber-400 group-hover:text-navy-950 transition"></i>
          <span>Cianjur – ${item.name}</span>
          <span class="text-[11px] opacity-75 group-hover:opacity-100">(${item.duration})</span>
        </button>
      `;
    }).join('');
  }

  marqueeTrack.innerHTML = buildMarqueeSet() + buildMarqueeSet();

  marqueeTrack.addEventListener('click', (e) => {
    const btn = e.target.closest('.marquee-city-btn');
    if (btn) {
      selectDestinationAndScroll(btn.getAttribute('data-dest'));
    }
  });

  // 5. Render 15 Kartu Daftar Rute & Estimasi Tarif
  routeCardsGrid.innerHTML = routeKeys.map((key) => {
    const item = routeData[key];
    const priceLabel = item.regulerAvailable
      ? `Mulai ${formatRupiah(item.regulerPrice)}/org`
      : `Carter Mulai ${formatRupiah(item.carterPrice)}`;

    return `
      <article class="group relative overflow-hidden rounded-2xl border border-slate-200 bg-navy-900 shadow-sm transition hover:border-amber-400/70 hover:shadow-xl">
        <img src="${item.image}" alt="Pemandangan ${item.name}" loading="lazy" decoding="async"
             onerror="this.remove()"
             class="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105">
        <div class="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/10"></div>
        <div class="relative flex aspect-[4/3] min-h-[250px] flex-col justify-end p-5">
          <span class="absolute left-5 top-4 rounded-lg bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
            <i class="fa-regular fa-clock mr-1 text-amber-400"></i>${item.duration}
          </span>
          <div class="flex items-start justify-between gap-2">
            <h3 class="text-base font-extrabold leading-tight text-white">Cianjur – ${item.name}</h3>
          </div>
          <p class="mt-1 text-xs text-slate-300">${item.note}</p>
          <div class="mt-3 flex items-center justify-between gap-2 border-t border-white/15 pt-3">
            <div>
              <span class="block text-[11px] text-slate-400">Estimasi Tarif</span>
              <span class="text-sm font-extrabold text-amber-400">${priceLabel}</span>
            </div>
            <button type="button" data-dest="${key}"
                    class="select-route-card-btn bg-amber-400 hover:bg-navy-900 text-navy-950 hover:text-amber-400 text-xs font-bold px-3.5 py-2 rounded-xl transition">
              Pilih Rute
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  routeCardsGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.select-route-card-btn');
    if (btn) {
      selectDestinationAndScroll(btn.getAttribute('data-dest'));
    }
  });
});
