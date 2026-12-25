/**
 * Global School Rahuri - Main Interactive Script
 * Pure Vanilla JS (ES6+)
 */

(function () {
  'use strict';

  /**
   * Optional Backend Integration Endpoints
   * Set these URLs when connecting a backend / Formspree / email API.
   * Keep as null until an actual backend endpoint is configured so the form
   * does not display a misleading "submitted" confirmation.
   */
  const FORM_CONFIG = {
    admissionEndpoint: null,
    contactEndpoint: null,
    schoolPhoneDisplay: '+91 75880 94794',
    schoolPhoneHref: 'tel:+917588094794'
  };

  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initScrollUI();
    initAOS();
    initTestimonialsSwiper();
    initAnimatedCounters();
    initGalleryFilterAndLightbox();
    initActivityFilter();
    initNewsModal();
    initEnquiryForm('admissionEnquiryForm', FORM_CONFIG.admissionEndpoint, 'Admission Enquiry');
    initEnquiryForm('contactEnquiryForm', FORM_CONFIG.contactEndpoint, 'Contact Enquiry');
    initPlayfulBackgrounds();
    initSectionTitleAccents();
    initFloatingQuickWidgets();
    initCardSpotlightAndTilt();
    initClickSparkles();
    initCurrentYear();
  });

  /* 1. Page Preloader */
  function initPreloader() {
    const preloader = document.getElementById('page-preloader');
    if (!preloader) return;

    const hidePreloader = () => preloader.classList.add('loaded');
    window.addEventListener('load', hidePreloader);
    // Fallback so slow external assets never block page visibility
    setTimeout(hidePreloader, 1200);
  }

  /* 2. Sticky Navbar, Scroll Progress & Back-to-Top */
  function initScrollUI() {
    const navbar = document.querySelector('.site-navbar');
    const progressBar = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('backToTop');

    const updateOnScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

      if (navbar) {
        navbar.classList.toggle('scrolled', scrollTop > 30);
      }

      if (progressBar && docHeight > 0) {
        const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
        progressBar.style.width = `${pct.toFixed(1)}%`;
      }

      if (backToTop) {
        backToTop.classList.toggle('visible', scrollTop > 360);
      }
    };

    window.addEventListener('scroll', updateOnScroll, { passive: true });
    updateOnScroll();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Close mobile navbar after clicking a link
    const navCollapse = document.getElementById('mainNavMenu');
    if (navCollapse && window.bootstrap) {
      navCollapse.querySelectorAll('.nav-link, .btn-admission').forEach((link) => {
        link.addEventListener('click', () => {
          if (navCollapse.classList.contains('show')) {
            const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse);
            bsCollapse.hide();
          }
        });
      });
    }
  }

  /* 3. AOS Scroll Animations */
  function initAOS() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 700,
        easing: 'ease-out-cubic',
        once: true,
        offset: 60
      });
    }
  }

  /* 4. Testimonials Swiper Slider */
  function initTestimonialsSwiper() {
    const swiperEl = document.querySelector('.testimonial-swiper');
    if (!swiperEl || typeof Swiper === 'undefined') return;

    new Swiper(swiperEl, {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: false,
      grabCursor: true,
      autoplay: {
        delay: 4500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
      },
      pagination: {
        el: '.testimonial-pagination',
        clickable: true
      },
      navigation: {
        nextEl: '.testimonial-next',
        prevEl: '.testimonial-prev'
      },
      breakpoints: {
        768: { slidesPerView: 2 },
        1200: { slidesPerView: 3 }
      }
    });
  }

  /* 5. Animated Counters (only animates verified positive numbers) */
  function initAnimatedCounters() {
    const counters = document.querySelectorAll('[data-counter-target]');
    if (!counters.length) return;

    const animateValue = (el) => {
      const raw = el.getAttribute('data-counter-target');
      const target = Number.parseInt(raw, 10);
      const suffix = el.getAttribute('data-counter-suffix') || '';

      if (Number.isNaN(target) || target <= 0) {
        return; // Keep editable placeholder intact when school metrics are not yet confirmed
      }

      const duration = 1400;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);
        el.textContent = `${current}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = `${target}${suffix}`;
        }
      };

      requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateValue(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.35 }
      );
      counters.forEach((counter) => observer.observe(counter));
    } else {
      counters.forEach(animateValue);
    }
  }

  /* 6. Gallery Category Filter + Custom Lightbox */
  function initGalleryFilterAndLightbox() {
    const filterButtons = document.querySelectorAll('.gallery-filter-btn');
    const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

    if (filterButtons.length && galleryItems.length) {
      filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const filter = btn.getAttribute('data-filter');
          filterButtons.forEach((b) => {
            b.classList.remove('active');
            b.setAttribute('aria-pressed', 'false');
          });
          btn.classList.add('active');
          btn.setAttribute('aria-pressed', 'true');

          galleryItems.forEach((item) => {
            const cat = item.getAttribute('data-category');
            const matches = filter === 'all' || cat === filter;
            item.classList.toggle('is-hidden', !matches);
          });
        });
      });
    }

    const lightboxEl = document.getElementById('galleryLightbox');
    if (!lightboxEl || !galleryItems.length || typeof bootstrap === 'undefined') return;

    const bsModal = new bootstrap.Modal(lightboxEl);
    const lbImg = document.getElementById('lightboxImage');
    const lbTitle = document.getElementById('lightboxTitle');
    const lbCategory = document.getElementById('lightboxCategory');
    const lbPrev = document.getElementById('lightboxPrev');
    const lbNext = document.getElementById('lightboxNext');

    let currentIndex = 0;

    const getVisibleItems = () =>
      galleryItems.filter((item) => !item.classList.contains('is-hidden'));

    const showItemAt = (index) => {
      const visible = getVisibleItems();
      if (!visible.length) return;
      currentIndex = (index + visible.length) % visible.length;
      const item = visible[currentIndex];
      const img = item.querySelector('img');
      if (lbImg && img) {
        lbImg.src = img.src;
        lbImg.alt = img.alt;
      }
      if (lbTitle) {
        lbTitle.textContent = item.getAttribute('data-title') || (img ? img.alt : 'School Gallery');
      }
      if (lbCategory) {
        lbCategory.textContent = item.getAttribute('data-category-label') || 'Campus Life';
      }
    };

    galleryItems.forEach((item) => {
      item.addEventListener('click', () => {
        const visible = getVisibleItems();
        const idx = visible.indexOf(item);
        showItemAt(idx >= 0 ? idx : 0);
        bsModal.show();
      });

      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          item.click();
        }
      });
    });

    if (lbPrev) lbPrev.addEventListener('click', () => showItemAt(currentIndex - 1));
    if (lbNext) lbNext.addEventListener('click', () => showItemAt(currentIndex + 1));

    document.addEventListener('keydown', (e) => {
      if (!lightboxEl.classList.contains('show')) return;
      if (e.key === 'ArrowLeft') showItemAt(currentIndex - 1);
      if (e.key === 'ArrowRight') showItemAt(currentIndex + 1);
    });
  }

  /* 7. Activities Category Filter (activities.html) */
  function initActivityFilter() {
    const filterButtons = document.querySelectorAll('.activity-filter-btn');
    const activityCols = document.querySelectorAll('.activity-filter-item');
    if (!filterButtons.length || !activityCols.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        activityCols.forEach((col) => {
          const cat = col.getAttribute('data-category');
          col.classList.toggle('d-none', filter !== 'all' && cat !== filter);
        });
      });
    });
  }

  /* 8. News & Circulars Read More Modal */
  function initNewsModal() {
    const modalEl = document.getElementById('newsDetailModal');
    if (!modalEl) return;

    modalEl.addEventListener('show.bs.modal', (event) => {
      const trigger = event.relatedTarget;
      if (!trigger) return;

      const title = trigger.getAttribute('data-news-title') || 'School Announcement';
      const date = trigger.getAttribute('data-news-date') || '';
      const category = trigger.getAttribute('data-news-category') || 'Circular';
      const body = trigger.getAttribute('data-news-body') || '';

      const titleEl = modalEl.querySelector('#newsModalTitle');
      const dateEl = modalEl.querySelector('#newsModalDate');
      const catEl = modalEl.querySelector('#newsModalCategory');
      const bodyEl = modalEl.querySelector('#newsModalBody');

      if (titleEl) titleEl.textContent = title;
      if (dateEl) dateEl.textContent = date;
      if (catEl) catEl.textContent = category;
      if (bodyEl) bodyEl.textContent = body;
    });
  }

  /* 9. Admission & Contact Enquiry Form Validation */
  function initEnquiryForm(formId, endpointUrl, formLabel) {
    const form = document.getElementById(formId);
    if (!form) return;

    const alertBox = form.querySelector('.form-status-alert');
    const mobileInput = form.querySelector('input[type="tel"]');
    const emailInput = form.querySelector('input[type="email"]');

    const clearCustomValidity = (input) => {
      if (!input) return;
      input.addEventListener('input', () => {
        input.setCustomValidity('');
      });
    };

    clearCustomValidity(mobileInput);
    clearCustomValidity(emailInput);

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      hideAlert(alertBox);

      // Validate 10-digit Indian mobile number (allowing optional +91 / spaces)
      if (mobileInput) {
        const cleanedMobile = mobileInput.value.replace(/[\s\-+]/g, '').replace(/^91(?=\d{10}$)/, '');
        if (!/^[6-9]\d{9}$/.test(cleanedMobile)) {
          mobileInput.setCustomValidity('Please enter a valid 10-digit Indian mobile number.');
        } else {
          mobileInput.setCustomValidity('');
        }
      }

      // Validate email format strictly
      if (emailInput && emailInput.value.trim() !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailRegex.test(emailInput.value.trim())) {
          emailInput.setCustomValidity('Please enter a valid email address.');
        } else {
          emailInput.setCustomValidity('');
        }
      }

      form.classList.add('was-validated');

      if (!form.checkValidity()) {
        showAlert(
          alertBox,
          'danger',
          '<i class="bi bi-exclamation-triangle-fill me-2"></i><strong>Please check the highlighted fields.</strong> All required details, a valid 10-digit mobile number, and a valid email address are needed.'
        );
        return;
      }

      // If no backend endpoint is configured, DO NOT display a fake success submission
      if (!endpointUrl) {
        showAlert(
          alertBox,
          'warning',
          `<div class="d-flex flex-column gap-2">
            <div><i class="bi bi-info-circle-fill me-2"></i><strong>${formLabel} validated — backend not yet connected.</strong> Online form submission is currently in preview mode until the school connects an email/backend endpoint.</div>
            <div>Please contact the school office directly at <a href="${FORM_CONFIG.schoolPhoneHref}" class="fw-bold text-decoration-underline">${FORM_CONFIG.schoolPhoneDisplay}</a> or visit Global School Rahuri, Kale Akhada Road.</div>
          </div>`
        );
        return;
      }

      // Future-ready backend POST integration
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Sending...';
      }

      try {
        const payload = Object.fromEntries(new FormData(form).entries());
        const response = await fetch(endpointUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          throw new Error(`Server returned status ${response.status}`);
        }

        showAlert(
          alertBox,
          'success',
          `<i class="bi bi-check-circle-fill me-2"></i><strong>${formLabel} received!</strong> Thank you for contacting Global School Rahuri. Our school office will get in touch with you shortly.`
        );
        form.reset();
        form.classList.remove('was-validated');
      } catch (err) {
        showAlert(
          alertBox,
          'danger',
          `<i class="bi bi-x-circle-fill me-2"></i><strong>Unable to send online right now.</strong> Please call <a href="${FORM_CONFIG.schoolPhoneHref}" class="fw-bold text-decoration-underline">${FORM_CONFIG.schoolPhoneDisplay}</a> for assistance.`
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }
      }
    });
  }

  function showAlert(el, type, html) {
    if (!el) return;
    el.className = `form-status-alert alert alert-${type} mt-3`;
    el.innerHTML = html;
    el.classList.remove('d-none');
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function hideAlert(el) {
    if (!el) return;
    el.classList.add('d-none');
    el.innerHTML = '';
  }

  /* 10. Dynamic Year in Footer */
  function initCurrentYear() {
    document.querySelectorAll('.current-year').forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  }

  /* 11. Playful Children & School Background Animations (Canvas + Floating Doodles + Banner Waves) */
  function initPlayfulBackgrounds() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Add curved wave divider to inner page banners
    document.querySelectorAll('.page-banner').forEach((banner) => {
      if (!banner.querySelector('.banner-wave')) {
        const wave = document.createElement('div');
        wave.className = 'banner-wave';
        wave.setAttribute('aria-hidden', 'true');
        wave.innerHTML = `
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
            <path fill="rgba(255, 202, 85, 0.35)" d="M0,34 C380,68 1060,2 1440,36 L1440,60 L0,60 Z"></path>
            <path fill="#FFFFFF" d="M0,42 C340,68 1100,14 1440,44 L1440,60 L0,60 Z"></path>
          </svg>
        `;
        banner.appendChild(wave);
      }
    });

    // Inject floating school/children doodles (paper planes, stars, books, palette, globe, rocket)
    const paperPlaneSvg =
      '<svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>';
    const starSvg =
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.6 6.4L21 9.3l-4.9 4.4 1.4 6.5L12 16.8l-5.5 3.4 1.4-6.5L3 9.3l6.4-.9z"/></svg>';

    const darkSectionDoodles = [
      { html: paperPlaneSvg, style: 'top: 14%; animation-delay: 0s;', cls: 'gs-doodle--yellow anim-plane' },
      { html: paperPlaneSvg, style: 'top: 66%; animation-delay: 8.5s;', cls: 'gs-doodle--dark anim-plane' },
      { html: starSvg, style: 'top: 14%; left: 7%; animation-delay: 0.4s;', cls: 'gs-doodle--yellow anim-twinkle' },
      { html: starSvg, style: 'top: 26%; right: 12%; animation-delay: 1.6s;', cls: 'gs-doodle--dark anim-twinkle' },
      { html: '<span class="gs-geo-ring"></span>', style: 'top: 22%; left: 26%; animation-delay: 0s;', cls: 'gs-doodle--dark anim-spin' },
      { html: '<span class="gs-geo-arc"></span>', style: 'bottom: 24%; right: 32%; animation-delay: 1.2s;', cls: 'gs-doodle--yellow anim-drift' },
      { html: '<i class="bi bi-book-half fs-2"></i>', style: 'bottom: 24%; left: 5%; animation-delay: 0.8s;', cls: 'gs-doodle--dark anim-bob' },
      { html: '<i class="bi bi-palette-fill fs-2"></i>', style: 'top: 18%; left: 46%; animation-delay: 1.2s;', cls: 'gs-doodle--dark anim-drift' },
      { html: '<i class="bi bi-globe-central-south-asia fs-2"></i>', style: 'bottom: 22%; right: 6%; animation-delay: 0.3s;', cls: 'gs-doodle--dark anim-spin' },
      { html: '<i class="bi bi-rocket-takeoff-fill fs-3"></i>', style: 'top: 52%; left: 16%; animation-delay: 2.1s;', cls: 'gs-doodle--yellow anim-drift' },
      { html: '<i class="bi bi-music-note-beamed fs-3"></i>', style: 'bottom: 30%; right: 24%; animation-delay: 1.5s;', cls: 'gs-doodle--yellow anim-bob' }
    ];

    const lightSectionDoodles = [
      { html: paperPlaneSvg, style: 'top: 12%; animation-delay: 3s;', cls: 'gs-doodle--light-blue anim-plane' },
      { html: starSvg, style: 'top: 14%; right: 6%; animation-delay: 0.7s;', cls: 'gs-doodle--light-yellow anim-twinkle' },
      { html: '<span class="gs-geo-ring"></span>', style: 'bottom: 16%; right: 16%; animation-delay: 0.5s;', cls: 'gs-doodle--light-blue anim-spin' },
      { html: '<span class="gs-geo-arc"></span>', style: 'top: 18%; left: 15%; animation-delay: 1.4s;', cls: 'gs-doodle--light-yellow anim-drift' },
      { html: '<i class="bi bi-pencil-fill fs-3"></i>', style: 'top: 20%; left: 4%; animation-delay: 0.5s;', cls: 'gs-doodle--light-blue anim-drift' },
      { html: '<i class="bi bi-lightbulb-fill fs-3"></i>', style: 'bottom: 14%; right: 5%; animation-delay: 1.1s;', cls: 'gs-doodle--light-yellow anim-bob' },
      { html: '<i class="bi bi-journal-bookmark-fill fs-3"></i>', style: 'bottom: 18%; left: 6%; animation-delay: 1.9s;', cls: 'gs-doodle--light-navy anim-bob' },
      { html: '<i class="bi bi-stars fs-2"></i>', style: 'top: 48%; right: 3%; animation-delay: 2.4s;', cls: 'gs-doodle--light-blue anim-twinkle' }
    ];

    const mountDoodles = (container, items) => {
      if (container.querySelector('.gs-doodle-layer')) return;
      const layer = document.createElement('div');
      layer.className = 'gs-doodle-layer';
      layer.setAttribute('aria-hidden', 'true');
      items.forEach((item) => {
        const span = document.createElement('span');
        span.className = `gs-doodle ${item.cls}`;
        span.setAttribute('style', item.style);
        span.innerHTML = item.html;
        layer.appendChild(span);
      });
      container.appendChild(layer);
    };

    document.querySelectorAll('.hero-section, .page-banner, .stats-section').forEach((sec) => {
      mountDoodles(sec, darkSectionDoodles);
      if (!prefersReducedMotion) {
        attachSparkleCanvas(sec);
      }
    });

    document.querySelectorAll('.section-bg-light, .section-bg-sky').forEach((sec) => {
      mountDoodles(sec, lightSectionDoodles);
    });
  }

  function attachSparkleCanvas(container) {
    const canvas = document.createElement('canvas');
    canvas.className = 'gs-bg-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = null;
    let isVisible = true;
    const pointer = { x: -9999, y: -9999 };

    const palette = [
      'rgba(255, 202, 85, 0.58)',  // Warm Yellow
      'rgba(234, 244, 255, 0.48)', // Sky Blue
      'rgba(147, 197, 253, 0.5)',  // Soft Royal
      'rgba(244, 114, 182, 0.36)', // Playful Pastel Pink
      'rgba(52, 211, 153, 0.35)',  // Mint Green
      'rgba(255, 255, 255, 0.42)'  // White Sparkle
    ];

    const kinds = ['star', 'glossy-bubble', 'confetti-tri', 'ring', 'bubble'];
    const particles = Array.from({ length: 34 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 4 + Math.random() * 9,
      speedY: 0.16 + Math.random() * 0.4,
      drift: (Math.random() - 0.5) * 0.3,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.025,
      color: palette[i % palette.length],
      kind: kinds[i % kinds.length]
    }));

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    container.addEventListener(
      'mousemove',
      (e) => {
        const rect = container.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
      },
      { passive: true }
    );

    container.addEventListener(
      'mouseleave',
      () => {
        pointer.x = -9999;
        pointer.y = -9999;
      },
      { passive: true }
    );

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0].isIntersecting;
          if (isVisible && !rafId) {
            rafId = requestAnimationFrame(render);
          }
        },
        { threshold: 0.05 }
      );
      obs.observe(container);
    }

    const drawFourPointStar = (cx, cy, outerR) => {
      const innerR = outerR * 0.42;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI) / 4;
        const radius = i % 2 === 0 ? outerR : innerR;
        const px = cx + Math.cos(angle) * radius;
        const py = cy + Math.sin(angle) * radius;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    };

    function render(time) {
      if (!isVisible) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const renderedPts = [];

      particles.forEach((p) => {
        let px = p.x * width + Math.sin(time * 0.001 + p.phase) * 16;
        let py = p.y * height;

        // Gentle mouse repulsion for interactive playfulness
        const dx = px - pointer.x;
        const dy = py - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 120 && dist > 1) {
          const push = (120 - dist) * 0.2;
          px += (dx / dist) * push;
          py += (dy / dist) * push;
        }

        renderedPts.push({ x: px, y: py, dist });

        ctx.fillStyle = p.color;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.6;
        p.rot += p.rotSpeed;

        if (p.kind === 'star') {
          drawFourPointStar(px, py, p.r * 0.95);
        } else if (p.kind === 'glossy-bubble') {
          ctx.beginPath();
          ctx.arc(px, py, p.r * 1.15, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
          ctx.beginPath();
          ctx.arc(px - p.r * 0.35, py - p.r * 0.35, Math.max(1.4, p.r * 0.22), 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'confetti-tri') {
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(p.rot);
          ctx.beginPath();
          ctx.moveTo(0, -p.r * 0.8);
          ctx.lineTo(p.r * 0.75, p.r * 0.65);
          ctx.lineTo(-p.r * 0.75, p.r * 0.65);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        } else if (p.kind === 'ring') {
          ctx.beginPath();
          ctx.arc(px, py, p.r, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(px, py, p.r * 0.72, 0, Math.PI * 2);
          ctx.fill();
        }

        // Float upward softly
        p.y -= p.speedY / Math.max(height, 400);
        p.x += p.drift / Math.max(width, 600);
        if (p.y < -0.05) p.y = 1.05;
        if (p.x < -0.05) p.x = 1.05;
        if (p.x > 1.05) p.x = -0.05;
      });

      // Soft constellation links near cursor
      if (pointer.x > 0) {
        for (let i = 0; i < renderedPts.length; i++) {
          if (renderedPts[i].dist > 170) continue;
          for (let j = i + 1; j < renderedPts.length; j++) {
            const d = Math.hypot(renderedPts[i].x - renderedPts[j].x, renderedPts[i].y - renderedPts[j].y);
            if (d < 95) {
              ctx.strokeStyle = `rgba(255, 202, 85, ${(1 - d / 95) * 0.25})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(renderedPts[i].x, renderedPts[i].y);
              ctx.lineTo(renderedPts[j].x, renderedPts[j].y);
              ctx.stroke();
            }
          }
        }
      }

      rafId = requestAnimationFrame(render);
    }

    rafId = requestAnimationFrame(render);
  }

  /* 11b. Animated Section Title Underline Accents on Scroll */
  function initSectionTitleAccents() {
    const titles = document.querySelectorAll('.section-title');
    if (!titles.length) return;

    titles.forEach((t) => t.classList.add('has-accent'));

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      titles.forEach((t) => obs.observe(t));
    } else {
      titles.forEach((t) => t.classList.add('in-view'));
    }
  }

  /* 12. Interactive Card Spotlight Glow & Gentle 3D Tilt */
  function initCardSpotlightAndTilt() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const cards = document.querySelectorAll('.edu-card, .news-card');
    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);

        const rotateY = ((x / rect.width) - 0.5) * 5;
        const rotateX = ((0.5 - y / rect.height)) * 5;
        card.style.transform = `translateY(-6px) perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* 13. Small Scrolled-Fixed Girl & Boy Mascots, Vertical Admission Tab, WhatsApp & Call Dock */
  function initFloatingQuickWidgets() {
    const isHomePage =
      window.location.pathname.endsWith('index.html') ||
      window.location.pathname.endsWith('/') ||
      window.location.pathname === '';
    const admissionHref = isHomePage ? '#admission-enquiry' : 'index.html#admission-enquiry';

    // Fixed Bottom-Left Girl & Bottom-Right Boy Cartoon Students
    if (!document.querySelector('.fixed-mascot-left')) {
      const girlEl = document.createElement('div');
      girlEl.className = 'fixed-mascot fixed-mascot-left';
      girlEl.setAttribute('aria-hidden', 'true');
      girlEl.innerHTML = `
        <div class="fixed-mascot-halo"></div>
        <img src="images/girl-student.svg" alt="" class="fixed-mascot-img">
      `;
      document.body.appendChild(girlEl);
    }

    if (!document.querySelector('.fixed-mascot-right')) {
      const boyEl = document.createElement('div');
      boyEl.className = 'fixed-mascot fixed-mascot-right';
      boyEl.setAttribute('aria-hidden', 'true');
      boyEl.innerHTML = `
        <div class="fixed-mascot-halo yellow"></div>
        <img src="images/boy-student.svg" alt="" class="fixed-mascot-img">
      `;
      document.body.appendChild(boyEl);
    }

    // Attractive Vertical Admission Enquiry Button (Right Edge)
    if (!document.querySelector('.vertical-admission-tab')) {
      const admTab = document.createElement('a');
      admTab.className = 'vertical-admission-tab';
      admTab.href = admissionHref;
      admTab.setAttribute('aria-label', 'Admission Enquiry');
      admTab.innerHTML = '<i class="bi bi-pencil-square"></i><span>Admission Enquiry</span>';
      document.body.appendChild(admTab);
    }

    // Floating Calling & WhatsApp Dock (Right Side, between Admission Button & Boy Mascot)
    if (!document.querySelector('.floating-contact-dock')) {
      const dock = document.createElement('div');
      dock.className = 'floating-contact-dock';
      dock.setAttribute('aria-label', 'Quick contact actions');
      dock.innerHTML = `
        <a href="tel:+917588094794"
           class="float-action-btn call"
           aria-label="Call Global School Rahuri on +91 75880 94794">
          <span class="float-action-label">Call +91 75880 94794</span>
          <i class="bi bi-telephone-fill"></i>
        </a>
        <a href="https://wa.me/917588094794?text=Hello%20Global%20School%20Rahuri%2C%20I%20would%20like%20to%20enquire%20about%20admissions."
           target="_blank" rel="noopener noreferrer"
           class="float-action-btn whatsapp"
           aria-label="Chat with Global School Rahuri on WhatsApp">
          <span class="float-action-label">WhatsApp Chat</span>
          <i class="bi bi-whatsapp"></i>
        </a>
      `;
      document.body.appendChild(dock);
    }
  }

  /* 14. Playful Click Sparkle Burst on Buttons & Cards */
  function initClickSparkles() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const colors = ['#FFCA55', '#2563EB', '#60A5FA', '#FDE68A'];

    document.addEventListener('click', (e) => {
      const target = e.target.closest('a, button, .edu-card, .activity-card, .gallery-item');
      if (!target) return;

      for (let i = 0; i < 6; i++) {
        const dot = document.createElement('span');
        dot.className = 'gs-click-sparkle';
        const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.4;
        const dist = 18 + Math.random() * 22;
        const size = 5 + Math.random() * 5;

        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;
        dot.style.backgroundColor = colors[i % colors.length];
        dot.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
        dot.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);

        document.body.appendChild(dot);
        setTimeout(() => dot.remove(), 620);
      }
    });
  }
})();
