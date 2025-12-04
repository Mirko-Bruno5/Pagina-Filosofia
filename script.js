const ideas = {
  platon: {
    title: "Platón — Idea central",
    text: "El conocimiento proviene de acceder al mundo de las ideas: verdades eternas e inmutables que el alma recuerda; los sentidos engañan (mito de la caverna)."
  },
  aristoteles: {
    title: "Aristóteles — Idea central",
    text: "El conocimiento nace de la experiencia: nada hay en la mente que no haya pasado por los sentidos. Observación y razón generan conceptos universales."
  },
  descartes: {
    title: "Descartes — Idea central",
    text: "La duda metódica: dudar sistemáticamente hasta encontrar certezas indudables (\"pienso, luego existo\"). La razón reconstruye el saber."
  },
  hume: {
    title: "Hume — Idea central",
    text: "El empirismo radical: las ideas provienen de impresiones sensibles; la causalidad es un hábito mental, no una certeza lógica."
  }
};

const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) {
      const firstLink = mainNav.querySelector('a');
      if (firstLink) firstLink.focus();
    }
  });
}

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    if (mainNav) mainNav.classList.remove('open');
    if (navToggle) {
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
});

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.main-nav a');

if ('IntersectionObserver' in window && sections.length) {
  const options = { root: null, rootMargin: '0px', threshold: 0.45 };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.getAttribute('id');
      const navLink = document.querySelector(`.main-nav a[href="#${id}"]`);
      if (entry.isIntersecting) {
        navLinks.forEach(n => n.classList.remove('active'));
        if (navLink) navLink.classList.add('active');
      }
    });
  }, options);
  sections.forEach(section => observer.observe(section));
} else {
  if (navLinks[0]) navLinks[0].classList.add('active');
}

const revealEls = document.querySelectorAll('[data-animate]');
if ('IntersectionObserver' in window && revealEls.length) {
  revealEls.forEach(el => el.classList.add('reveal'));
  const ro = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        entry.target.classList.remove('reveal');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => ro.observe(el));
}

const authorSelect = document.getElementById('authorSelect');
const authorIdea = document.getElementById('authorIdea');

function showAuthorIdea(key) {
  const data = ideas[key];
  if (!data) {
    authorIdea.innerHTML = '<p class="muted">Seleccioná un autor para ver su idea central.</p>';
    return;
  }
  authorIdea.innerHTML = `
    <h4>${data.title}</h4>
    <p>${data.text}</p>
  `;
}

if (authorSelect && authorIdea) {
  showAuthorIdea(authorSelect.value);
  authorSelect.addEventListener('change', (e) => showAuthorIdea(e.target.value));
}

const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');
const resetBtn = document.getElementById('resetBtn');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !message) {
      if (formFeedback) formFeedback.textContent = "Por favor completá todos los campos antes de enviar.";
      return;
    }

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email)) {
      if (formFeedback) formFeedback.textContent = "Ingresá un correo válido.";
      return;
    }

    if (formFeedback) formFeedback.textContent = "Gracias — tu mensaje fue enviado.";
    contactForm.reset();
    setTimeout(() => { if (formFeedback) formFeedback.textContent = ""; }, 5000);
  });

  if (resetBtn) resetBtn.addEventListener('click', () => {
    contactForm.reset();
    if (formFeedback) formFeedback.textContent = "";
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (mainNav) mainNav.classList.remove('open');
    if (navToggle) {
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
