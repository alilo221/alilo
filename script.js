// Car Data
const carData = {
  economy: {
    title: "سيارة اقتصادية",
    subtitle: "مريحة واقتصادية لكل مشاوير المدينة.",
    description: "مثالية للسائقين الذين يبحثون عن كفاءة وسهولة في الاستخدام مع استهلاك وقود منخفض وصيانة دورية.",
    pricePerDay: 120,
    features: [
      "محرك اقتصادي",
      "مكيف هواء",
      "نظام ملاحة GPS",
      "مقاعد مريحة لأربعة ركاب",
      "استهلاك وقود منخفض",
      "نظام ABS"
    ],
    details: "سيارة صغيرة الحجم توفر أداء سلسًا ومرونة في الأماكن الضيقة. مناسبة للرحلات اليومية والتنقل داخل المدينة مع سهولة استلام وتسليم السيارة."
  },
  family: {
    title: "سيارة عائلية",
    subtitle: "مساحة واسعة وراحة كاملة للعائلة.",
    description: "تقدم تجربة سفر مثالية للعائلات، مع مساحة أمتعة كبيرة وتقنيات أمان متقدمة.",
    pricePerDay: 180,
    features: [
      "مقاعد واسعة لـ 7 ركاب",
      "نظام أمان متطور",
      "وصول ذكي بدون مفتاح",
      "واي فاي داخلي",
      "كاميرا خلفية",
      "صندوق أمتعة كبير"
    ],
    details: "مثالية للرحلات الطويلة والتنقل العائلي، تمنحك مساحة إضافية وراحة للأمتعة والأطفال. سيارة أنيقة توفر قيمة ممتازة لكل رحلة."
  },
  luxury: {
    title: "سيارة فاخرة",
    subtitle: "نمط ورقي وتجربة قيادة مترفة.",
    description: "تجمع بين الأداء العالي والمظهر الفخم لتمنحك تجربة سفر مميزة بكل تفاصيلها.",
    pricePerDay: 250,
    features: [
      "مقاعد جلد فاخر مدفأة",
      "نظام صوتي ممتاز",
      "كاميرات 360°",
      "سقف بانورامي",
      "نظام قيادة ذاتية مساعد",
      "شاشة ترفيه خلفية"
    ],
    details: "تصميم راقٍ لتجربة قيادة مريحة وممتعة، مثالية للمناسبات الخاصة والسفر بأعلى مستوى من الفخامة."
  }
};

// Utility: Calculate days between two dates
function calculateDays(start, end) {
  const oneDay = 1000 * 60 * 60 * 24;
  const diff = end - start;
  return diff > 0 ? Math.ceil(diff / oneDay) : 0;
}

// Booking Summary Update
function updateBookingSummary() {
  const type = document.querySelector('#car-type')?.value;
  const pickupDate = document.querySelector('#pickup-date')?.value;
  const pickupTime = document.querySelector('#pickup-time')?.value;
  const returnDate = document.querySelector('#return-date')?.value;
  const returnTime = document.querySelector('#return-time')?.value;
  const extrasCheckboxes = document.querySelectorAll('input[name="extras"]:checked');
  const summaryTitle = document.querySelector('#summary-title');
  const summaryDetails = document.querySelector('#summary-details');
  const summaryPrice = document.querySelector('#summary-price');

  if (!summaryTitle || !summaryDetails || !summaryPrice) return;

  if (!type || !pickupDate || !returnDate || !pickupTime || !returnTime) {
    summaryTitle.textContent = 'اختر تفاصيل الحجز لحساب التكلفة';
    summaryDetails.textContent = 'ستظهر التكلفة المقدرة هنا بعد تحديد جميع البيانات.';
    summaryPrice.textContent = '0 د.ت';
    return;
  }

  const start = new Date(`${pickupDate}T${pickupTime}`);
  const end = new Date(`${returnDate}T${returnTime}`);
  const days = calculateDays(start, end) || 1;
  const basePrice = carData[type]?.pricePerDay || 0;
  let extrasPrice = 0;
  const extras = [];

  extrasCheckboxes.forEach(checkbox => {
    extras.push(checkbox.dataset.label);
    extrasPrice += Number(checkbox.value);
  });

  const total = days * basePrice + extrasPrice;

  summaryTitle.textContent = `تكلفة ${carData[type].title}`;
  summaryDetails.textContent = `عدد الأيام: ${days} · السعر اليومي: ${basePrice} د.ت · ملحقات: ${extras.length ? extras.join('، ') : 'بدون'}.`;
  summaryPrice.textContent = `${total} د.ت`;
}

// Car Details Page
function populateCarDetails() {
  const params = new URLSearchParams(window.location.search);
  const carKey = params.get('car');
  const car = carData[carKey] || carData.economy;

  const titleEl = document.querySelector('#car-title');
  const subtitleEl = document.querySelector('#car-subtitle');
  const descEl = document.querySelector('#car-description');
  const priceEl = document.querySelector('#car-price');
  const detailedEl = document.querySelector('#car-detailed');
  const featuresEl = document.querySelector('#car-features');
  const ctaEl = document.querySelector('#detail-book');

  if (titleEl) titleEl.textContent = car.title;
  if (subtitleEl) subtitleEl.textContent = car.subtitle;
  if (descEl) descEl.textContent = car.description;
  if (priceEl) priceEl.textContent = `${car.pricePerDay} د.ت / يوم`;
  if (detailedEl) detailedEl.textContent = car.details;

  if (featuresEl) {
    featuresEl.innerHTML = '';
    car.features.forEach(feature => {
      const li = document.createElement('li');
      li.innerHTML = `<i class="fas fa-check-circle"></i> ${feature}`;
      featuresEl.appendChild(li);
    });
  }

  if (ctaEl) ctaEl.href = `index.html#booking`;
}

// Interactive Forms Setup
function setupInteractiveForms() {
  document.querySelectorAll('#car-type, #pickup-date, #pickup-time, #return-date, #return-time, input[name="extras"]').forEach(el => {
    el.addEventListener('change', updateBookingSummary);
  });

  const bookingForm = document.querySelector('#booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', event => {
      event.preventDefault();
      const summaryPrice = document.querySelector('#summary-price').textContent;
      showNotification(`تم إرسال طلب الحجز بنجاح! ${summaryPrice}`, 'success');
      bookingForm.reset();
      updateBookingSummary();
    });
  }

  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', event => {
      event.preventDefault();
      const name = contactForm.querySelector('input[type="text"]').value.trim();
      const email = contactForm.querySelector('input[type="email"]').value.trim();
      const phone = contactForm.querySelector('input[type="tel"]').value.trim();
      const message = contactForm.querySelector('textarea').value.trim();
      const subject = encodeURIComponent(`طلب استفسار من ${name}`);
      const body = encodeURIComponent(`الاسم: ${name}\nالبريد: ${email}\nالهاتف: ${phone}\n\nالرسالة:\n${message}`);
      showNotification('شكراً لك! سيتم فتح بريدك لإرسال الطلب.', 'success');
      setTimeout(() => {
        window.location.href = `mailto:info@carrental.com?subject=${subject}&body=${body}`;
      }, 1500);
      contactForm.reset();
    });
  }
}

// Custom Notification
function showNotification(message, type) {
  const existing = document.querySelector('.notification');
  if (existing) existing.remove();

  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
    <span>${message}</span>
  `;

  Object.assign(notification.style, {
    position: 'fixed',
    top: '2rem',
    left: '50%',
    transform: 'translateX(-50%) translateY(-20px)',
    background: type === 'success' ? '#10b981' : '#2563eb',
    color: '#fff',
    padding: '1rem 2rem',
    borderRadius: '999px',
    display: 'flex',
    alignItems: 'center',
    gap: '0.7rem',
    fontWeight: '600',
    fontSize: '0.95rem',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
    zIndex: '10000',
    opacity: '0',
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    fontFamily: 'Cairo, sans-serif'
  });

  document.body.appendChild(notification);

  requestAnimationFrame(() => {
    notification.style.opacity = '1';
    notification.style.transform = 'translateX(-50%) translateY(0)';
  });

  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(-50%) translateY(-20px)';
    setTimeout(() => notification.remove(), 400);
  }, 3500);
}

// Mobile Menu Toggle
function setupMobileMenu() {
  const toggle = document.querySelector('#menu-toggle');
  const nav = document.querySelector('#main-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    nav.classList.toggle('active');
    const icon = toggle.querySelector('i');
    if (nav.classList.contains('active')) {
      icon.className = 'fas fa-times';
    } else {
      icon.className = 'fas fa-bars';
    }
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('active');
      toggle.querySelector('i').className = 'fas fa-bars';
    });
  });
}

// Scroll Animations
function setupScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

// Counter Animation
function setupCounters() {
  const counters = document.querySelectorAll('.counter');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.dataset.target);
        animateCounter(counter, target);
        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
  let current = 0;
  const increment = target / 60;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target + '+';
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 25);
}

// Back to Top Button
function setupBackToTop() {
  const btn = document.querySelector('#back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Header Scroll Effect
function setupHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// FAQ Accordion
function setupFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isActive = item.classList.contains('active');

      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));

      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

// Smooth Scroll for Anchor Links
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Dark Mode Toggle
function setupDarkMode() {
  const toggle = document.querySelector('#theme-toggle');
  if (!toggle) return;

  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    toggle.querySelector('i').className = 'fas fa-sun';
  }

  toggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      toggle.querySelector('i').className = 'fas fa-moon';
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      toggle.querySelector('i').className = 'fas fa-sun';
      localStorage.setItem('theme', 'dark');
    }
  });
}

// Hero Parallax & Fade-out
function setupHeroParallax() {
  const heroBg = document.querySelector('#hero-bg');
  const heroSection = document.querySelector('.hero-section');
  if (!heroBg || !heroSection) return;

  const heroHeight = heroSection.offsetHeight;

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    if (scrollY > heroHeight) return;

    const progress = scrollY / heroHeight;
    const translateY = scrollY * 0.4;
    const opacity = 1 - progress * 1.2;

    heroBg.style.transform = `translateY(${translateY}px) scale(1.05)`;
    heroBg.style.opacity = Math.max(0, opacity);
  }, { passive: true });
}

// Initialize
function init() {
  if (document.querySelector('#car-title')) {
    populateCarDetails();
  }
  setupInteractiveForms();
  updateBookingSummary();
  setupMobileMenu();
  setupScrollAnimations();
  setupCounters();
  setupBackToTop();
  setupHeaderScroll();
  setupFAQ();
  setupSmoothScroll();
  setupDarkMode();
  setupHeroParallax();
}

window.addEventListener('DOMContentLoaded', init);
