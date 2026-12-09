/**
 * AMC Trans — Interactive Logic
 * Versi refactor: routeData tanpa tarif, section #daftar-rute baru
 */
document.addEventListener('DOMContentLoaded', () => {
  // ============================
  // 1. MASTER DATA RUTE (15 Kota)
  // key = value untuk dropdown & nama file gambar di assets/rute/
  // ============================
  const routeData = {
    jabodetabek: { name: 'Jabodetabek (Jakarta)', image: 'assets/rute/jabodetabek.jpg' },
    subang: { name: 'Subang', image: 'assets/rute/subang.jpg' },
    garut: { name: 'Garut', image: 'assets/rute/garut.jpg' },
    tasik: { name: 'Tasikmalaya', image: 'assets/rute/tasik.jpg' },
    indramayu: { name: 'Indramayu', image: 'assets/rute/indramayu.jpg' },
    banjar: { name: 'Banjar', image: 'assets/rute/banjar.jpg' },
    cirebon: { name: 'Cirebon', image: 'assets/rute/cirebon.jpg' },
    pangandaran: { name: 'Pangandaran', image: 'assets/rute/pangandaran.jpg' },
    tegal: { name: 'Tegal', image: 'assets/rute/tegal.jpg' },
    cilacap: { name: 'Cilacap', image: 'assets/rute/cilacap.jpg' },
    banjarnegara: { name: 'Banjarnegara', image: 'assets/rute/banjarnegara.jpg' },
    semarang: { name: 'Semarang', image: 'assets/rute/semarang.jpg' },
    jogja: { name: 'Yogyakarta', image: 'assets/rute/jogja.jpg' },
    surabaya: { name: 'Surabaya', image: 'assets/rute/surabaya.jpg' },
    bali: { name: 'Bali', image: 'assets/rute/bali.jpg' },
  };

  // Urutan tampil (marquee & kartu) — bisa diubah tanpa mengubah object di atas
  const routeOrder = [
    'jabodetabek', 'subang', 'garut', 'tasik', 'indramayu',
    'banjar', 'cirebon', 'pangandaran', 'tegal', 'cilacap',
    'banjarnegara', 'semarang', 'jogja', 'surabaya', 'bali'
  ];

  // ============================
  // 2. ELEMEN DOM UTAMA
  // ============================
  const destinationSelect = document.getElementById('destinationSelect');
  const routeCardsGrid = document.getElementById('routeCardsGrid');
  const marqueeTrack = document.getElementById('marqueeTrack');
  const bookingForm = document.getElementById('bookingForm');
  const kalkulatorSection = document.getElementById('kalkulator-tarif');

  // ============================
  // 3. POPULATE DROPDOWN TUJUAN
  // ============================
  function populateDestinationSelect() {
    if (!destinationSelect) return;
    // Kosongkan dulu
    destinationSelect.innerHTML = '';
    // Option placeholder
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = '-- Pilih Kota Tujuan --';
    placeholder.disabled = true;
    placeholder.selected = true;
    destinationSelect.appendChild(placeholder);

    routeOrder.forEach(key => {
      const item = routeData[key];
      if (!item) return;
      const opt = document.createElement('option');
      opt.value = key;
      opt.textContent = item.name;
      destinationSelect.appendChild(opt);
    });
  }

  // ============================
  // 4. RENDER KARTU RUTE (Section #daftar-rute)
  // ============================
  function renderRouteCards() {
    if (!routeCardsGrid) return;
    routeCardsGrid.innerHTML = '';

    routeOrder.forEach(key => {
      const item = routeData[key];
      if (!item) return;

      const card = document.createElement('article');
      card.className = 'relative group rounded-2xl overflow-hidden bg-navy-900 border border-amber-500/20 shadow-lg';
      card.innerHTML = `
        <!-- Foto Background -->
        <img src="${item.image}"
             alt="${item.name}"
             class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
             onerror="this.remove(); this.parentElement.classList.add('bg-navy-900');">
        <!-- Gradasi Overlay -->
        <div class="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/10"></div>
        <!-- Konten -->
        <div class="relative p-5 h-full flex flex-col justify-end">
          <h3 class="text-lg sm:text-xl font-extrabold text-white drop-shadow-lg">${item.name}</h3>
          <p class="text-xs text-amber-300/90 mt-1 drop-shadow">Rute Tujuan • Reguler maupun Door-to-Door</p>
          <button type="button"
                  data-route-key="${key}"
                  class="mt-4 w-full sm:w-auto bg-amber-400 hover:bg-amber-300 text-navy-950 font-bold text-sm py-2.5 px-5 rounded-xl shadow-md hover:shadow-lg transition flex items-center justify-center gap-2"
                  aria-label="Pilih rute ke ${item.name}">
            <i class="fa-solid fa-arrow-right"></i>
            <span>Pilih Rute</span>
          </button>
        </div>
      `;
      routeCardsGrid.appendChild(card);
    });

    // Event delegation untuk tombol "Pilih Rute"
    routeCardsGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-route-key]');
      if (!btn) return;
      const key = btn.dataset.routeKey;
      selectDestinationAndScroll(key);
    });
  }

  // ============================
  // 5. RENDER MARQUEE (Section #rute-marquee)
  // ============================
  function buildMarqueeSet() {
    const frag = document.createDocumentFragment();
    routeOrder.forEach(key => {
      const item = routeData[key];
      if (!item) return;
      const el = document.createElement('div');
      el.className = 'flex items-center gap-2 px-4 py-2 bg-navy-900/50 border border-amber-500/20 rounded-full text-white text-sm font-medium whitespace-nowrap cursor-pointer hover:bg-amber-500/10 hover:border-amber-400/40 transition';
      el.dataset.routeKey = key;
      el.innerHTML = `
        <i class="fa-solid fa-location-dot text-amber-400"></i>
        <span>${item.name}</span>
      `;
      frag.appendChild(el);
    });
    return frag;
  }

  function renderMarquee() {
    if (!marqueeTrack) return;
    marqueeTrack.innerHTML = '';
    // Duplikasi 2x untuk seamless loop
    marqueeTrack.appendChild(buildMarqueeSet());
    marqueeTrack.appendChild(buildMarqueeSet());

    // Klik item marquee -> pilih rute
    marqueeTrack.addEventListener('click', (e) => {
      const item = e.target.closest('[data-route-key]');
      if (!item) return;
      const key = item.dataset.routeKey;
      selectDestinationAndScroll(key);
    });
  }

  // ============================
  // 6. PILIH RUTE & SCROLL KE KALKULATOR
  // ============================
  function selectDestinationAndScroll(key) {
    // Set dropdown
    if (destinationSelect) {
      destinationSelect.value = key;
      // Trigger change event kalau ada listener lain
      destinationSelect.dispatchEvent(new Event('change', { bubbles: true }));
    }
    // Scroll ke kalkulator
    if (kalkulatorSection) {
      kalkulatorSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Focus ke dropdown biar user tau
      setTimeout(() => destinationSelect?.focus(), 500);
    }
  }

  // ============================
  // 7. DEFAULT TANGGAL (HARI INI)
  // ============================
  function setDefaultDate() {
    const dateInput = document.getElementById('dateInput');
    if (!dateInput) return;
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.value = `${yyyy}-${mm}-${dd}`;
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  // ============================
  // 7B. KUOTA KOPER GRATIS (1 PER PENUMPANG)
  // ============================
  function updateLuggageQuota() {
    const paxSelect = document.getElementById('paxSelect');
    const hint = document.getElementById('luggageQuotaHint');
    if (!paxSelect || !hint) return;
    const pax = paxSelect.value;
    const quotaLabel = pax === '7' ? '7+' : pax;
    hint.innerHTML = `<i class="fa-solid fa-circle-info text-amber-500 mr-1"></i>Kuota gratis: ${quotaLabel} koper (${quotaLabel} penumpang).`;
  }

  function initLuggageQuota() {
    const paxSelect = document.getElementById('paxSelect');
    if (!paxSelect) return;
    paxSelect.addEventListener('change', updateLuggageQuota);
    updateLuggageQuota();
  }

  // ============================
  // 8. MOBILE MENU TOGGLE
  // ============================
  function initMobileMenu() {
    const btn = document.getElementById('mobileMenuBtn');
    const menu = document.getElementById('mobileMenu');
    if (!btn || !menu) return;
    btn.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('hidden');
      btn.setAttribute('aria-label', isOpen ? 'Buka Menu' : 'Tutup Menu');
      btn.innerHTML = isOpen
        ? '<i class="fa-solid fa-bars text-xl"></i>'
        : '<i class="fa-solid fa-xmark text-xl"></i>';
    });
    // Tutup menu saat klik link
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      menu.classList.add('hidden');
      btn.innerHTML = '<i class="fa-solid fa-bars text-xl"></i>';
      btn.setAttribute('aria-label', 'Buka Menu');
    }));
  }

  // ============================
  // 9. MODE TOGGLE (Travel / Carter / Door-to-Door)
  // ============================
  function initModeToggle() {
    const modeRegulerBtn = document.getElementById('modeRegulerBtn');
    const modeCarterBtn = document.getElementById('modeCarterBtn');
    const modeDoorBtn = document.getElementById('modeDoorBtn');
    const originField = document.getElementById('originField');
    const destinationField = document.getElementById('destinationField');
    const tripTypeField = document.getElementById('tripTypeField');
    const doorToDoorFields = document.getElementById('doorToDoorFields');
    const submitBtnIcon = document.getElementById('submitBtnIcon');
    const submitBtnLabel = document.getElementById('submitBtnLabel');
    const submitNote = document.getElementById('submitNote');

    if (!modeRegulerBtn || !modeCarterBtn || !modeDoorBtn) return;

    let currentMode = 'reguler'; // 'reguler' | 'carter' | 'door'

    function setMode(mode) {
      currentMode = mode;
      // Reset style tombol
      [modeRegulerBtn, modeCarterBtn, modeDoorBtn].forEach(b => {
        b.classList.remove('bg-navy-900', 'text-amber-400', 'shadow-sm',
                           'bg-emerald-50', 'text-emerald-800', 'border-emerald-500',
                           'hover:bg-emerald-100', 'hover:border-emerald-300');
        b.classList.add('border', 'border-slate-200', 'bg-white', 'text-slate-600');
      });
      // Sembunyikan semua field khusus
      originField?.classList.remove('hidden');
      destinationField?.classList.remove('hidden');
      tripTypeField?.classList.remove('hidden');
      doorToDoorFields?.classList.add('hidden');

      if (mode === 'reguler') {
        modeRegulerBtn.classList.remove('border-slate-200', 'bg-white', 'text-slate-600');
        modeRegulerBtn.classList.add('bg-navy-900', 'text-amber-400', 'shadow-sm');
        if (submitBtnIcon) submitBtnIcon.className = 'fa-brands fa-whatsapp';
        submitBtnLabel && (submitBtnLabel.textContent = 'Kirim Booking via WhatsApp');
        submitNote && (submitNote.innerHTML = '<i class="fa-solid fa-circle-info text-amber-500 mr-1"></i>Isi data perjalanan; admin akan konfirmasi ketersediaan dan tarif via WhatsApp.');
      } else if (mode === 'carter') {
        modeCarterBtn.classList.remove('border-slate-200', 'bg-white', 'text-slate-600');
        modeCarterBtn.classList.add('bg-navy-900', 'text-amber-400', 'shadow-sm');
        if (submitBtnIcon) submitBtnIcon.className = 'fa-brands fa-whatsapp';
        submitBtnLabel && (submitBtnLabel.textContent = 'Kirim Booking via WhatsApp');
        submitNote && (submitNote.innerHTML = '<i class="fa-solid fa-circle-info text-amber-500 mr-1"></i>Isi data perjalanan; admin akan konfirmasi ketersediaan dan tarif via WhatsApp.');
      } else if (mode === 'door') {
        modeDoorBtn.classList.remove('border-slate-200', 'bg-white', 'text-slate-600');
        modeDoorBtn.classList.add('bg-emerald-50', 'text-emerald-800', 'border-emerald-500');
        // Sembunyikan field standar
        originField?.classList.add('hidden');
        destinationField?.classList.add('hidden');
        tripTypeField?.classList.add('hidden');
        doorToDoorFields?.classList.remove('hidden');
        if (submitBtnIcon) submitBtnIcon.className = 'fa-solid fa-paper-plane';
        submitBtnLabel && (submitBtnLabel.textContent = 'Minta Penawaran via WhatsApp');
        submitNote && (submitNote.innerHTML = '<i class="fa-solid fa-circle-info text-emerald-500 mr-1"></i>Admin akan menghubungi Anda untuk konfirmasi ketersediaan & estimasi biaya.');
      }
    }

    modeRegulerBtn.addEventListener('click', () => setMode('reguler'));
    modeCarterBtn.addEventListener('click', () => setMode('carter'));
    modeDoorBtn.addEventListener('click', () => setMode('door'));

    // Inisialisasi default
    setMode('reguler');
  }

  // ============================
  // 10. FORM SUBMIT HANDLER
  // ============================
  function getLuggageInfo() {
    const countEl = document.getElementById('luggageCount');
    const noteEl = document.getElementById('luggageNote');
    const count = countEl ? parseInt(countEl.value, 10) : 1;
    const note = noteEl ? noteEl.value.trim() : '';
    const countLabel = count >= 10
      ? '10+ koper'
      : count === 1
        ? '1 koper (gratis)'
        : `${count} koper`;
    return note ? `${countLabel}, ${note}` : countLabel;
  }

  function initFormSubmit() {
    if (!bookingForm) return;

    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const mode = document.getElementById('modeRegulerBtn').classList.contains('bg-navy-900') ? 'reguler'
                    : document.getElementById('modeCarterBtn').classList.contains('bg-navy-900') ? 'carter'
                    : 'door';

      if (mode === 'door') {
        submitDoorToDoor();
      } else {
        submitRegulerCarter(mode);
      }
    });
  }

  function submitRegulerCarter(mode) {
    const destination = document.getElementById('destinationSelect').value;
    const tripType = document.getElementById('tripTypeSelect').value;
    const date = document.getElementById('dateInput').value;
    const pax = document.getElementById('paxSelect').value;

    if (!destination) {
      alert('Silakan pilih kota tujuan terlebih dahulu.');
      document.getElementById('destinationSelect').focus();
      return;
    }
    if (!date) {
      alert('Silakan pilih tanggal keberangkatan.');
      document.getElementById('dateInput').focus();
      return;
    }

    const routeName = routeData[destination]?.name || destination;
    const tripLabel = tripType === 'pp' ? 'Pulang-Pergi (PP)' : 'Sekali Jalan (Drop)';
    const paxLabel = pax === '7' ? '7+ Orang (2 MPV)' : `${pax} Orang`;
    const luggage = getLuggageInfo();

    const msg = `Halo Admin AMC Trans,\n\n` +
      `Saya ingin booking:${mode === 'reguler' ? `\n- Layanan: Travel Reguler (Per Orang)` : `\n- Layanan: Carter MPV (1 Mobil)`}\n` +
      `- Rute: Cianjur → ${routeName}\n` +
      `- Jenis: ${tripLabel}\n` +
      `- Tanggal: ${formatDateID(date)}\n` +
      `- Penumpang: ${paxLabel}\n` +
      `- Bawaan: ${luggage}\n\n` +
      `Mohon info jadwal tersedia, estimasi tarif, dan prosedur pembayaran. Terima kasih.`;

    window.open(`https://wa.me/6281389638499?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  }

  function submitDoorToDoor() {
    const originCity = document.getElementById('doorOriginCity').value.trim();
    const destCity = document.getElementById('doorDestinationCity').value.trim();
    const pickupAddr = document.getElementById('doorPickupAddress').value.trim();
    const dropAddr = document.getElementById('doorDropAddress').value.trim();
    const date = document.getElementById('dateInput').value;
    const pax = document.getElementById('paxSelect').value;

    // Validasi manual (bukan required HTML karena field tersembunyi)
    if (!originCity) { alert('Isi Kota Asal'); document.getElementById('doorOriginCity').focus(); return; }
    if (!destCity) { alert('Isi Kota Tujuan'); document.getElementById('doorDestinationCity').focus(); return; }
    if (!pickupAddr) { alert('Isi Alamat Penjemputan'); document.getElementById('doorPickupAddress').focus(); return; }
    if (!dropAddr) { alert('Isi Alamat Pengantaran'); document.getElementById('doorDropAddress').focus(); return; }
    if (!date) { alert('Isi Tanggal'); document.getElementById('dateInput').focus(); return; }

    const paxLabel = pax === '7' ? '7+ Orang (2 MPV)' : `${pax} Orang`;
    const luggage = getLuggageInfo();

    const msg = `Halo Admin AMC Trans,\n\n` +
      `Saya ingin memesan layanan **Door-to-Door (Antar-Jemput Khusus)**:\n` +
      `- Kota Asal: ${originCity}\n` +
      `- Alamat Jemput: ${pickupAddr}\n` +
      `- Kota Tujuan: ${destCity}\n` +
      `- Alamat Antar: ${dropAddr}\n` +
      `- Tanggal: ${formatDateID(date)}\n` +
      `- Penumpang: ${paxLabel}\n` +
      `- Bawaan: ${luggage}\n\n` +
      `Mohon info ketersediaan armada, estimasi biaya, dan cara pembayaran. Terima kasih.`;

    window.open(`https://wa.me/6281389638499?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  }

  function formatDateID(iso) {
    const d = new Date(iso + 'T00:00:00');
    const hari = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'][d.getDay()];
    const bulan = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'][d.getMonth()];
    return `${hari}, ${d.getDate()} ${bulan} ${d.getFullYear()}`;
  }

  // ============================
  // 11. INIT SEMUA
  // ============================
  populateDestinationSelect();
  renderRouteCards();
  renderMarquee();
  setDefaultDate();
  initLuggageQuota();
  initMobileMenu();
  initModeToggle();
  initFormSubmit();
});