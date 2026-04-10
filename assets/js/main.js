/* ===================================
   BIBIL EVENT ORGANIZER - Main JS
   =================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ===== PRELOADER =====
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 600);
  });

  // ===== CURSOR GLOW =====
  const cursorGlow = document.querySelector('.cursor-glow');
  if (cursorGlow) {
    document.addEventListener('mousemove', (e) => {
      cursorGlow.style.left = e.clientX + 'px';
      cursorGlow.style.top = e.clientY + 'px';
    });
  }

  // ===== NAVBAR SCROLL =====
  const navbar = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ===== SMOOTH SCROLL FOR NAV LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
        // Close mobile menu
        const navCollapse = document.querySelector('.navbar-collapse');
        if (navCollapse && navCollapse.classList.contains('show')) {
          navCollapse.classList.remove('show');
        }
      }
    });
  });

  // ===== PARTICLES =====
  const particlesContainer = document.querySelector('.hero-particles');
  if (particlesContainer) {
    for (let i = 0; i < 25; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      const size = Math.random() * 4 + 1;
      const x = Math.random() * 100;
      const duration = Math.random() * 15 + 10;
      const delay = Math.random() * 10;
      particle.style.cssText = `
        width: ${size}px; height: ${size}px;
        left: ${x}%; opacity: 0;
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
        box-shadow: 0 0 ${size * 3}px rgba(0,180,255,0.8);
      `;
      particlesContainer.appendChild(particle);
    }
  }

  // ===== ANIMATE ON SCROLL =====
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px'
  };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);
  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

  // ===== COUNTER ANIMATION =====
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        entry.target.classList.add('counted');
        const target = parseInt(entry.target.dataset.target || '0');
        const suffix = entry.target.dataset.suffix || '';
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          entry.target.textContent = Math.floor(current).toLocaleString() + suffix;
        }, 16);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

  // ===== PORTFOLIO FILTER =====
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const filter = this.dataset.filter;
      portfolioItems.forEach(item => {
        if (filter === 'all' || item.dataset.cat === filter) {
          item.style.opacity = '1';
          item.style.transform = 'scale(1)';
          item.style.display = '';
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.9)';
          setTimeout(() => {
            if (item.style.opacity === '0') item.style.display = 'none';
          }, 350);
        }
      });
    });
  });

  // ===== BACK TO TOP =====
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ===== FORM VALIDATION (CPMK-4) =====
  const form = document.getElementById('registrationForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      let isValid = true;

      // 1. Validasi Nama (Tidak Boleh Kosong)
      const nameInput = document.getElementById('formRegName');
      const errName = document.getElementById('err-formRegName');
      if (nameInput.value.trim() === '') {
        errName.classList.remove('d-none');
        isValid = false;
      } else {
        errName.classList.add('d-none');
      }

      // 2. Validasi Email (Format Valid)
      const emailInput = document.getElementById('formRegEmail');
      const errEmail = document.getElementById('err-formRegEmail');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        errEmail.classList.remove('d-none');
        isValid = false;
      } else {
        errEmail.classList.add('d-none');
      }

      // 3. Validasi Tiket / Number (Positif > 0)
      const ticketInput = document.getElementById('formRegTickets');
      const errTicket = document.getElementById('err-formRegTickets');
      if (ticketInput.value === '' || Number(ticketInput.value) <= 0) {
        errTicket.classList.remove('d-none');
        isValid = false;
      } else {
        errTicket.classList.add('d-none');
      }

      // 4. Validasi Select Event
      const eventInput = document.getElementById('formRegEvent');
      const errEvent = document.getElementById('err-formRegEvent');
      if (eventInput.value === '') {
        errEvent.classList.remove('d-none');
        isValid = false;
      } else {
        errEvent.classList.add('d-none');
      }

      // 5. Validasi Checkbox
      const termInput = document.getElementById('formRegTerms');
      const errTerm = document.getElementById('err-formRegTerms');
      if (!termInput.checked) {
        errTerm.classList.remove('d-none');
        isValid = false;
      } else {
        errTerm.classList.add('d-none');
      }

      // Eksekusi Submit Jika Valid
      if (isValid) {
        const btn = this.querySelector('[type="submit"]');
        const origText = btn.innerHTML;
        btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Memproses...';
        btn.disabled = true;

        setTimeout(() => {
          btn.innerHTML = origText;
          btn.disabled = false;
          form.reset();
          document.getElementById('formSuccessMessage').classList.remove('d-none');
          setTimeout(() => document.getElementById('formSuccessMessage').classList.add('d-none'), 5000);
        }, 1500);
      }
    });

    // Menghilangkan pesan error saat user mengetik
    ['formRegName', 'formRegEmail', 'formRegTickets'].forEach(id => {
      document.getElementById(id).addEventListener('input', () => {
        document.getElementById(`err-${id}`).classList.add('d-none');
      });
    });
    document.getElementById('formRegEvent').addEventListener('change', () => document.getElementById('err-formRegEvent').classList.add('d-none'));
    document.getElementById('formRegTerms').addEventListener('change', () => document.getElementById('err-formRegTerms').classList.add('d-none'));
  }

  // ===== DYNAMIC DOM LIST (CPMK-5) =====
  // 1. Data array of object (Minimal 4 item)
  let eventsData = [
    { id: 1, name: "Medan Music Festival 2026" },
    { id: 2, name: "Seminar Teknologi & AI" },
    { id: 3, name: "Workshop Content Creator" },
    { id: 4, name: "Bazaar Kuliner Nusantara" }
  ];

  const dynamicEventList = document.getElementById('dynamicEventList');
  const btnAddEvent = document.getElementById('btnAddEvent');
  const inputNewEvent = document.getElementById('newEventName');

  // 2. Fungsi merender list ke HTML
  const renderEventList = () => {
    if (!dynamicEventList) return;
    dynamicEventList.innerHTML = '';
    
    if(eventsData.length === 0){
        dynamicEventList.innerHTML = '<li class="list-group-item text-center text-muted bg-transparent border-secondary py-3">Tidak ada acara yang tersedia saat ini.</li>';
        return;
    }

    eventsData.forEach(event => {
      const li = document.createElement('li');
      li.className = 'list-group-item d-flex justify-content-between align-items-center bg-transparent text-white border-secondary p-3';
      li.innerHTML = `
        <span class="d-flex align-items-center gap-3">
          <div style="width:10px;height:10px;border-radius:50%;background:var(--electric-blue);box-shadow:0 0 10px var(--electric-blue);"></div>
          <span style="font-weight: 500;">${event.name}</span>
        </span>
        <button class="btn btn-sm btn-outline-danger btn-delete-event d-flex align-items-center gap-1" data-id="${event.id}">
          <i class="bi bi-trash"></i> <span class="d-none d-sm-inline">Hapus</span>
        </button>
      `;
      dynamicEventList.appendChild(li);
    });

    // 4. Attach event listener untuk hapus item (tanpa reload)
    document.querySelectorAll('.btn-delete-event').forEach(btn => {
      btn.addEventListener('click', function() {
        const idToDelete = parseInt(this.getAttribute('data-id'));
        eventsData = eventsData.filter(evt => evt.id !== idToDelete);
        renderEventList(); // Re-render DOM
      });
    });
  };

  // Render awal DOM
  renderEventList();

  // 3. Tambah Item Data Baru (tanpa reload)
  if (btnAddEvent && inputNewEvent) {
    btnAddEvent.addEventListener('click', () => {
      const val = inputNewEvent.value.trim();
      if (val !== '') {
        const newId = eventsData.length > 0 ? Math.max(...eventsData.map(e => e.id)) + 1 : 1;
        eventsData.push({ id: newId, name: val });
        inputNewEvent.value = '';
        renderEventList(); // Re-render DOM
      }
    });

    // Support enter key
    inputNewEvent.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') btnAddEvent.click();
    });
  }

  // ===== ACTIVE NAV ON SCROLL =====
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  const highlightNav = () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === `#${id}`) {
            link.style.color = 'var(--electric-blue)';
          }
        });
      }
    });
  };
  window.addEventListener('scroll', highlightNav);

});
