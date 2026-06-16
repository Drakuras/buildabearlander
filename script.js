// ========================
// Countdown Timer
// ========================
function startCountdown() {
  // Randomize between 8–23 minutes remaining to create urgency
  const randomMins = Math.floor(Math.random() * 16) + 8;
  const randomSecs = Math.floor(Math.random() * 60);
  let totalSeconds = randomMins * 60 + randomSecs;

  function tick() {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;

    document.getElementById('t-hours').textContent = String(h).padStart(2, '0');
    document.getElementById('t-mins').textContent = String(m).padStart(2, '0');
    document.getElementById('t-secs').textContent = String(s).padStart(2, '0');

    if (totalSeconds > 0) {
      totalSeconds--;
    } else {
      // Reset with a short time to keep urgency
      totalSeconds = Math.floor(Math.random() * 5 * 60) + 60;
    }
  }

  tick();
  setInterval(tick, 1000);
}

// ========================
// Spots Counter
// ========================
function fluctuateSpots() {
  const el = document.getElementById('spots-left');
  if (!el) return;

  let current = parseInt(el.textContent, 10) || 47;

  setInterval(() => {
    // Slowly decrease, rarely increase slightly
    const rand = Math.random();
    if (rand < 0.7) {
      current = Math.max(1, current - 1);
    } else if (rand < 0.85 && current < 60) {
      // someone refreshed and they see a slightly higher number
    }
    el.textContent = current;
  }, 12000);
}

// ========================
// FAQ Accordion
// ========================
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));

  // Open clicked if it was closed
  if (!isOpen) {
    item.classList.add('open');
  }
}

// ========================
// CTA Button Pulse animation
// ========================
function initCtaPulse() {
  const btns = document.querySelectorAll('.cta-btn');
  btns.forEach(btn => {
    setInterval(() => {
      btn.style.boxShadow = '0 8px 32px rgba(200,16,46,0.65), 0 2px 8px rgba(0,0,0,0.1)';
      setTimeout(() => {
        btn.style.boxShadow = '';
      }, 500);
    }, 3000);
  });
}

// ========================
// Scroll-based entrance animations
// ========================
function initScrollAnimations() {
  const cards = document.querySelectorAll('.step-card, .faq-item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`;
    observer.observe(card);
  });
}

// ========================
// Init
// ========================
document.addEventListener('DOMContentLoaded', () => {
  startCountdown();
  fluctuateSpots();
  initCtaPulse();
  initScrollAnimations();

  // Track CTA clicks
  document.querySelectorAll('.cta-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      console.log('CTA clicked:', btn.id);
    });
  });
});
