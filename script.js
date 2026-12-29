(function () {
  const WA_NUMBER = '6281200000000'; // ganti dengan nomor WA resmi Sutan Raja

  // Demo notice dismiss
  const demoBar = document.getElementById('demoBar');
  const closeDemoBar = document.getElementById('closeDemoBar');
  if (closeDemoBar && demoBar) {
    closeDemoBar.addEventListener('click', () => {
      demoBar.style.display = 'none';
    });
  }

  // Hero slider
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const heroTitle = document.getElementById('heroTitle');
  const heroCaption = document.getElementById('heroCaption');
  const heroCounter = document.getElementById('heroCounter');
  const heroPrev = document.getElementById('heroPrev');
  const heroNext = document.getElementById('heroNext');
  let activeIndex = 0;
  let sliderTimer;

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === activeIndex);
    });
    const current = slides[activeIndex];
    if (heroTitle && current.dataset.title) {
      const words = current.dataset.title.split(' ');
      if (words.length >= 3) {
        heroTitle.innerHTML = `${words.slice(0, 2).join(' ')}<br />${words.slice(2).join(' ')}`;
      } else {
        heroTitle.textContent = current.dataset.title;
      }
    }
    if (heroCaption && current.dataset.caption) {
      heroCaption.textContent = current.dataset.caption;
    }
    if (heroCounter) {
      heroCounter.textContent = `${activeIndex + 1} / ${slides.length}`;
    }
  }

  function resetAutoSlide() {
    clearInterval(sliderTimer);
    sliderTimer = setInterval(() => showSlide(activeIndex + 1), 6500);
  }

  if (slides.length > 0) {
    heroPrev?.addEventListener('click', () => {
      showSlide(activeIndex - 1);
      resetAutoSlide();
    });
    heroNext?.addEventListener('click', () => {
      showSlide(activeIndex + 1);
      resetAutoSlide();
    });
    resetAutoSlide();
  }

  // Subtle parallax for philosophy gallery images
  const floatImgs = Array.from(document.querySelectorAll('.float-img'));
  const philosophySection = document.getElementById('suasana');

  if (floatImgs.length && philosophySection) {
    window.addEventListener(
      'scroll',
      () => {
        const rect = philosophySection.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const offset = (rect.top - window.innerHeight * 0.5) * 0.35;
        floatImgs.forEach((img) => {
          const speed = Number(img.dataset.speed || 0.04);
          img.style.transform = `translate3d(0, ${offset * speed * 10}px, 0)`;
        });
      },
      { passive: true }
    );
  }

  // Booking calculator
  const roomSelect = document.getElementById('roomSelect');
  const checkIn = document.getElementById('checkIn');
  const checkOut = document.getElementById('checkOut');
  const roomCount = document.getElementById('roomCount');
  const guestCount = document.getElementById('guestCount');
  const guestName = document.getElementById('guestName');
  const notes = document.getElementById('notes');
  const bookingForm = document.getElementById('bookingForm');

  const sumRoom = document.getElementById('sumRoom');
  const sumNights = document.getElementById('sumNights');
  const sumRooms = document.getElementById('sumRooms');
  const sumTotal = document.getElementById('sumTotal');
  const sumSaving = document.getElementById('sumSaving');

  function formatDateInput(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function formatIDR(amount) {
    return 'Rp ' + Math.round(amount).toLocaleString('id-ID');
  }

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const nextDay = new Date(tomorrow);
  nextDay.setDate(tomorrow.getDate() + 1);

  checkIn.min = formatDateInput(today);
  checkIn.value = formatDateInput(tomorrow);
  checkOut.min = formatDateInput(nextDay);
  checkOut.value = formatDateInput(nextDay);

  function calcNights() {
    const start = new Date(checkIn.value);
    const end = new Date(checkOut.value);
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }

  function updateSummary() {
    const selectedOption = roomSelect.options[roomSelect.selectedIndex];
    const roomName = selectedOption.value;
    const price = Number(selectedOption.dataset.price || 350000);
    const nights = calcNights();
    const rooms = Math.max(1, Number(roomCount.value || 1));
    const total = price * nights * rooms;
    const otaEstimate = total / 0.85;
    const saving = otaEstimate - total;

    sumRoom.textContent = roomName;
    sumNights.textContent = `${nights} malam`;
    sumRooms.textContent = `${rooms} kamar`;
    sumTotal.textContent = formatIDR(total);
    sumSaving.textContent = `Estimasi hemat ±${formatIDR(saving)} dibanding tarif OTA (ilustrasi 15%)`;
  }

  checkIn.addEventListener('change', () => {
    const start = new Date(checkIn.value);
    const minOut = new Date(start);
    minOut.setDate(start.getDate() + 1);
    checkOut.min = formatDateInput(minOut);
    if (new Date(checkOut.value) <= start) {
      checkOut.value = formatDateInput(minOut);
    }
    updateSummary();
  });

  [roomSelect, checkOut, roomCount, guestCount].forEach((el) => {
    el.addEventListener('change', updateSummary);
    el.addEventListener('input', updateSummary);
  });

  // Mosaic tile clicks pre-select room & scroll to booking form
  document.querySelectorAll('.select-room').forEach((tile) => {
    const handler = () => {
      roomSelect.value = tile.dataset.room;
      updateSummary();
      document.getElementById('reservasi')?.scrollIntoView({ behavior: 'smooth' });
    };
    tile.addEventListener('click', handler);
    tile.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handler();
      }
    });
  });

  document.querySelectorAll('.scroll-to-section').forEach((tile) => {
    const handler = () => {
      const target = document.getElementById(tile.dataset.target);
      target?.scrollIntoView({ behavior: 'smooth' });
    };
    tile.addEventListener('click', handler);
    tile.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handler();
      }
    });
  });

  // Submit -> open pre-filled WhatsApp
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const selectedOption = roomSelect.options[roomSelect.selectedIndex];
    const roomName = selectedOption.value;
    const price = Number(selectedOption.dataset.price || 350000);
    const nights = calcNights();
    const rooms = Math.max(1, Number(roomCount.value || 1));
    const guests = Math.max(1, Number(guestCount.value || 1));
    const total = price * nights * rooms;
    const name = (guestName.value || '').trim();
    const note = (notes.value || '').trim();

    const lines = [
      'Halo Sutan Raja Guest House Cirebon,',
      'Saya ingin melakukan reservasi kamar langsung via website:',
      '',
      `Nama: ${name}`,
      `Tipe Kamar: ${roomName}`,
      `Jumlah Kamar: ${rooms}`,
      `Jumlah Tamu: ${guests} orang`,
      `Check-in: ${checkIn.value}`,
      `Check-out: ${checkOut.value} (${nights} malam)`,
      `Estimasi Total (demo): ${formatIDR(total)}`,
    ];
    if (note) {
      lines.push(`Catatan: ${note}`);
    }
    lines.push('', 'Mohon konfirmasi ketersediaan kamar ya. Terima kasih!');

    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener');
  });

  updateSummary();
})();
