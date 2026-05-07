const body = document.body;
const menuToggle = document.querySelector('[data-menu-toggle]');
const mobileMenu = document.querySelector('[data-mobile-menu]');
const modal = document.querySelector('[data-modal]');
const modalTitle = document.querySelector('[data-modal-title]');
const modalText = document.querySelector('[data-modal-text]');

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    const open = body.classList.toggle('menu-open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      body.classList.remove('menu-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const page = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('[data-page], .mobile-menu a').forEach((link) => {
  const href = link.getAttribute('data-page') || link.getAttribute('href') || '';
  const linkPage = href.split('#')[0] || 'index.html';
  if (linkPage === page) link.classList.add('is-active');
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('[data-reveal]').forEach((item) => revealObserver.observe(item));

const openModal = (title, text) => {
  if (!modal || !modalTitle || !modalText) return;
  modalTitle.textContent = title;
  modalText.textContent = text;
  modal.classList.add('is-open');
  body.classList.add('modal-open');
};

document.querySelectorAll('[data-demo]').forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    openModal(
      trigger.getAttribute('data-demo-title') || 'Portfolio demo',
      trigger.getAttribute('data-demo-text') || 'This is a portfolio-safe demo. A production build would connect reservations, payments, guest profiles, table inventory, and staff notifications.'
    );
  });
});

document.querySelectorAll('form[data-demo-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    openModal(
      form.getAttribute('data-demo-title') || 'Reservation request received',
      form.getAttribute('data-demo-text') || 'This reservation form is disabled for portfolio safety. The live build could connect table availability, deposits, email confirmations, SMS reminders, and guest notes.'
    );
  });
});

document.querySelectorAll('[data-slot]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-slot]').forEach((slot) => slot.classList.remove('is-selected'));
    button.classList.add('is-selected');
  });
});

const seatDescriptions = {
  'Chef counter': 'closest to the open fire.',
  Bar: 'best for cocktails and walk-in energy.',
  Banquette: 'a softer booth-style dinner.',
  Window: 'a quieter view along the glass wall.',
  'Private room': 'best for celebrations and business dinners.',
};

document.querySelectorAll('[data-seat]').forEach((button) => {
  button.addEventListener('click', () => {
    const seat = button.getAttribute('data-seat') || 'Chef counter';
    document.querySelectorAll('[data-seat]').forEach((option) => option.classList.remove('is-selected'));
    button.classList.add('is-selected');

    const input = document.querySelector('[data-seat-input]');
    const output = document.querySelector('[data-seat-output]');
    if (input) input.value = seat;
    if (output) output.textContent = `Selected: ${seat} - ${seatDescriptions[seat]}`;
  });
});

document.querySelectorAll('[data-modal-close]').forEach((button) => {
  button.addEventListener('click', () => {
    modal.classList.remove('is-open');
    body.classList.remove('modal-open');
  });
});

if (modal) {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.classList.remove('is-open');
      body.classList.remove('modal-open');
    }
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal) {
    modal.classList.remove('is-open');
    body.classList.remove('modal-open');
  }
});
