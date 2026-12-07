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
  const formattedToday = yyyy + '-' + mm + '-' + dd;
  dateInput.value = formattedToday;
  dateInput.min = formattedToday;

  // Elemen DOM
  const originInput = document.getElementById('originInput');
  const destinationSelect = document.getElementById('destinationSelect');
  const tripTypeSelect = document.getElementById('tripTypeSelect');
  const paxSelect = document.getElementById('paxSelect');
  const bookingForm = document.getElementById('bookingForm');
  const modeRegulerBtn = document.getElementById('modeRegulerBtn');
  const modeCarterBtn = document.getElementById('modeCarterBtn');
  const modeDoorBtn = document.getElementById('modeDoorBtn');

  const originField = document.getElementById('originField');
  const destinationField = document.getElementById('destinationField');
  const tripTypeField = document.getElementById('tripTypeField');
  const doorToDoorFields = document.getElementById('doorToDoorFields');
  const doorOriginCity = document.getElementById('doorOriginCity');
  const doorPickupAddress = document.getElementById('doorPickupAddress');
  const doorDestinationCity = document.getElementById('doorDestinationCity');
  const doorDropAddress = document.getElementById('doorDropAddress');

  const submitBtnLabel = document.getElementById('submitBtnLabel');
  const submitBtnIcon = document.getElementById('submitBtnIcon');
  const submitNote = document.getElementById('submitNote');

  const marqueeTrack = document.getElementById('marqueeTrack');
  const routeCardsGrid = document.getElementById('routeCardsGrid');

  let bookingMode = 'reguler'; // 'reguler', 'carter', atau 'door'
  const adminPhone = '6281389638499';

  const routeData = {
    jabodetabek: { name: 'Jabodetabek', duration: '± 2,5 - 4 Jam', note: 'Via Puncak / Jonggol / Tol Jagorawi', image: 'assets/rute/jabodetabek.jpg' },
    subang: { name: 'Subang', duration: '± 3 - 3,5 Jam', note: 'Via Purwakarta / Lembang', image: 'assets/rute/subang.jpg' },
    garut: { name: 'Garut', duration: '± 3,5 - 4 Jam', note: 'Via Bandung / Nagreg', image: 'assets/rute/garut.jpg' },
    tasik: { name: 'Tasikmalaya', duration: '± 4,5 - 5,5 Jam', note: 'Via Jalur Selatan / Limbangan', image: 'assets/rute/tasik.jpg' },
    indramayu: { name: 'Indramayu', duration: '± 4 - 5 Jam', note: 'Via Tol Cisumdawu / Cipali', image: 'assets/rute/indramayu.jpg' },
    banjar: { name: 'Banjar', duration: '± 5,5 - 6,5 Jam', note: 'Via Tasikmalaya – Ciamis', image: 'assets/rute/banjar.jpg' },
    cirebon: { name: 'Cirebon', duration: '± 4,5 - 5,5 Jam', note: 'Via Tol Cisumdawu / Cipali', image: 'assets/rute/cirebon.jpg' },
    pangandaran: { name: 'Pangandaran', duration: '± 7 - 8 Jam', note: 'Via Banjar – Kalipucang', image: 'assets/rute/pangandaran.jpg' },
    tegal: { name: 'Tegal', duration: '± 5,5 - 6,5 Jam', note: 'Via Tol Cipali – Pejagan', image: 'assets/rute/tegal.jpg' },
    cilacap: { name: 'Cilacap', duration: '± 7,5 - 8,5 Jam', note: 'Via Banjar – Majenang', image: 'assets/rute/cilacap.jpg' },
    banjarnegara: { name: 'Banjarnegara', duration: '± 8,5 - 9,5 Jam', note: 'Via Purwokerto / Purbalingga', image: 'assets/rute/banjarnegara.jpg' },
    semarang: { name: 'Semarang', duration: '± 7,5 - 8,5 Jam', note: 'Via Tol Trans Jawa', image: 'assets/rute/semarang.jpg' },
    jogja: { name: 'Jogja (Yogyakarta)', duration: '± 9 - 10,5 Jam', note: 'Via Tol Pejagan / Tol Solo', image: 'assets/rute/jogja.jpg' },
    surabaya: { name: 'Surabaya', duration: '± 11 - 13 Jam', note: 'Rekomendasi Carter Privat Full Tol Trans Jawa', image: 'assets/rute/surabaya.jpg' },
    bali: { name: 'Bali', duration: '± 18 - 22 Jam', note: 'Rekomendasi Carter Privat + Penyeberangan Ketapang–Gilimanuk', image: 'assets/rute/bali.jpg' }
  };

  function formatIndoDate(dateStr) {
    if (!dateStr) return '-';
    const options = { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' };
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('id-ID', options);
  }

  const ACTIVE_MODE_CLASS = 'px-3 py-1.5 rounded-lg bg-navy-900 text-amber-400 shadow-sm transition';
  const INACTIVE_MODE_CLASS = 'px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-navy-900 transition shadow-sm';

  const DOOR_ACTIVE_MODE_CLASS = 'px-3 py-1.5 rounded-lg bg-emerald-600 text-white shadow-sm transition flex items-center gap-1';
  const DOOR_INACTIVE_MODE_CLASS = 'px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 hover:text-emerald-900 hover:border-emerald-300 transition-colors flex items-center gap-1 shadow-sm';

  function updateModeButtons() {
    modeRegulerBtn.className = INACTIVE_MODE_CLASS;
    modeCarterBtn.className = INACTIVE_MODE_CLASS;
    modeDoorBtn.className = DOOR_INACTIVE_MODE_CLASS;

    if (bookingMode === 'reguler') {
      modeRegulerBtn.className = ACTIVE_MODE_CLASS;
    } else if (bookingMode === 'carter') {
      modeCarterBtn.className = ACTIVE_MODE_CLASS;
    } else if (bookingMode === 'door') {
      modeDoorBtn.className = DOOR_ACTIVE_MODE_CLASS;
    }
  }

  function toggleFormForMode() {
    const isDoor = bookingMode === 'door';
    doorToDoorFields.classList.toggle('hidden', !isDoor);
    originField.classList.toggle('hidden', isDoor);
    destinationField.classList.toggle('hidden', isDoor);
    tripTypeField.classList.toggle('hidden', isDoor);
  }

  function setBookingMode(mode) {
    bookingMode = mode;
    updateModeButtons();
    toggleFormForMode();
  }

  modeRegulerBtn.addEventListener('click', () => setBookingMode('reguler'));
  modeCarterBtn.addEventListener('click', () => setBookingMode('carter'));
  modeDoorBtn.addEventListener('click', () => setBookingMode('door'));

  // Pastikan tampilan awal konsisten dengan mode default.
  updateModeButtons();
  toggleFormForMode();

  // Fungsi untuk membangun pesan WhatsApp dari data form
  function buildWaMessage() {
    const originText = originInput.value.trim() || 'Cianjur';
    const destinationText = destinationSelect.value ? destinationSelect.options[destinationSelect.selectedIndex].text : '-';
    const tripType = tripTypeSelect.value;
    const pax = paxSelect.value;
    const formattedDate = formatIndoDate(dateInput.value);

    const tripLabel = tripType === 'pp' ? 'Pulang - Pergi (PP)' : 'Sekali Jalan (Drop)';
    const modeLabel = bookingMode === 'door' ? 'Door-to-Door (Custom)' : (bookingMode === 'carter' ? 'Carter (1 Mobil MPV)' : 'Travel (Per Orang)');

    let message = 'Halo Agung Multicar Cianjur, saya ingin memesan perjalanan:\n';
    message += '• Layanan: ' + modeLabel + '\n';
    message += '• Keberangkatan: ' + originText + '\n';

    if (bookingMode === 'door') {
      message += '• Kota Asal: ' + doorOriginCity.value.trim() + '\n';
      message += '• Alamat Penjemputan: ' + doorPickupAddress.value.trim() + '\n';
      message += '• Kota Tujuan: ' + doorDestinationCity.value.trim() + '\n';
      message += '• Alamat Pengantaran: ' + doorDropAddress.value.trim() + '\n';
    } else {
      message += '• Tujuan: ' + destinationText + '\n';
      message += '• Jenis Perjalanan: ' + tripLabel + '\n';
    }

    message += '• Tanggal: ' + formattedDate + '\n';
    message += '• Jumlah Penumpang: ' + pax + ' Orang\n\n';
    message += 'Mohon konfirmasi ketersediaan unit dan tarifnya ya, terima kasih!';

    return message;
  }

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validasi door-to-door fields jika mode door aktif
    if (bookingMode === 'door') {
      const missing = [
        [doorOriginCity.value.trim(), doorOriginCity, 'Kota asal'],
        [doorPickupAddress.value.trim(), doorPickupAddress, 'Alamat penjemputan'],
        [doorDestinationCity.value.trim(), doorDestinationCity, 'Kota tujuan'],
        [doorDropAddress.value.trim(), doorDropAddress, 'Alamat pengantaran'],
      ].find(([value]) => !value);

      if (missing) {
        alert('Mohon lengkapi ' + missing[2] + ' untuk layanan Door-to-Door.');
        missing[1].focus();
        return;
      }
    }

    const waMessage = buildWaMessage();
    const waUrl = 'https://wa.me/' + adminPhone + '?text=' + encodeURIComponent(waMessage);
    window.open(waUrl, '_blank');
  });

  // Fungsi helper saat user klik kota dari Marquee atau Kartu Rute
  function selectDestinationAndScroll(destKey) {
    if (bookingMode === 'door') {
      bookingMode = 'reguler';
      updateModeButtons();
      toggleFormForMode();
    }
    destinationSelect.value = destKey;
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
      return '<button type="button" data-dest="' + key + '" class="marquee-city-btn group inline-flex items-center gap-2.5 bg-white/5 hover:bg-amber-400 text-slate-200 hover:text-navy-950 border border-amber-400/25 hover:border-amber-400 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer shrink-0"><i class="fa-solid fa-location-dot text-amber-400 group-hover:text-navy-950 transition"></i><span>Cianjur – ' + item.name + '</span><span class="text-[11px] opacity-75 group-hover:opacity-100">(' + item.duration + ')</span></button>';
    }).join('');
  }

  marqueeTrack.innerHTML = buildMarqueeSet() + buildMarqueeSet();

  marqueeTrack.addEventListener('click', (e) => {
    const btn = e.target.closest('.marquee-city-btn');
    if (btn) {
      selectDestinationAndScroll(btn.getAttribute('data-dest'));
    }
  });

  // 5. Render 15 Kartu Daftar Rute
  routeCardsGrid.innerHTML = routeKeys.map((key) => {
    const item = routeData[key];


    return '<article class="group relative overflow-hidden rounded-2xl border border-slate-200 shadow-sm transition hover:shadow-xl" style="background-image: url(\'' + item.image + '\')"><div class="absolute inset-0 bg-cover bg-center"></div><div class="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-transparent"></div><div class="relative z-10 flex aspect-[4/3] min-h-[250px] flex-col justify-end p-5"><span class="absolute left-5 top-4 rounded-lg bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm"><i class="fa-regular fa-clock mr-1 text-amber-400"></i>' + item.duration + '</span><div class="flex items-start justify-between gap-2"><h3 class="text-base font-extrabold leading-tight text-white">Cianjur – ' + item.name + '</h3></div><p class="mt-1 text-xs text-slate-300">' + item.note + '</p><button type="button" data-dest="' + key + '" class="z-10 mt-3 w-full bg-amber-400 hover:bg-navy-900 text-navy-950 hover:text-amber-400 text-xs font-bold px-3.5 py-2 rounded-xl transition">Pilih Rute</button></div></article>';
    return '<article class="group relative overflow-hidden rounded-2xl border border-slate-200 shadow-sm transition hover:shadow-xl"><div class="absolute inset-0 bg-[url(\"' + item.image + '\")] bg-cover bg-center"></div><div class="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-transparent"></div><div class="relative flex aspect-[4/3] min-h-[250px] flex-col justify-end p-5"><span class="absolute left-5 top-4 rounded-lg bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm"><i class="fa-regular fa-clock mr-1 text-amber-400"></i>' + item.duration + '</span><div class="flex items-start justify-between gap-2"><h3 class="text-base font-extrabold leading-tight text-white">Cianjur – ' + item.name + '</h3></div><p class="mt-1 text-xs text-slate-300">' + item.note + '</p><button type="button" data-dest="' + key + '" class="mt-3 w-full bg-amber-400 hover:bg-navy-900 text-navy-950 hover:text-amber-400 text-xs font-bold px-3.5 py-2 rounded-xl transition">Pilih Rute</button></div></article>';
  }).join('');

  routeCardsGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.select-route-card-btn');
    if (btn) {
      selectDestinationAndScroll(btn.getAttribute('data-dest'));
    }
  });
});
