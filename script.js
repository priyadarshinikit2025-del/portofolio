/**
 * Priyadarshini K — Portfolio Script
 * Edit the PROJECTS array below to add, update, or enable Live Demo links.
 */

const PROJECTS = [
  {
    title: 'AI Resume Analyzer & Job Matcher',
    description:
      'Gemini API app that extracts resume details, analyses skills, performs skill matching with explainable scoring and job-suitability evaluation, and generates personalised improvement recommendations.',
    tags: ['Python', 'Gemini API', 'NLP', 'Prompt Engineering'],
    categories: ['GenAI', 'NLP'],
    image: 'assets/project-resume.svg',
    imageAlt: 'AI Resume Analyzer and Job Matcher skill scoring diagram',
    githubUrl: 'https://github.com/priyadarshinikit2025-del/RESUME_ANALYSER',
    demoUrl: '', // Leave empty to hide the "Live Demo" button
  },
  {
    title: 'CampusAssist AI — Customer Support Chatbot',
    description:
      'College support chatbot built with the Gemini API and a JSON FAQ knowledge base, featuring a Streamlit interface, context-grounded responses, and robust error handling.',
    tags: ['Python', 'Gemini API', 'Streamlit', 'JSON FAQ'],
    categories: ['GenAI', 'NLP'],
    image: 'assets/project-chatbot.svg',
    imageAlt: 'CampusAssist AI Streamlit and JSON FAQ chatbot interface diagram',
    githubUrl: 'https://github.com/priyadarshinikit2025-del/Customer_support_chatbot',
    demoUrl: '',
  },
  {
    title: 'SMS Spam Message Detection',
    description:
      'NLP classifier using TF-IDF vectorization and Multinomial Naive Bayes trained on the UCI SMS Spam Collection dataset, achieving 97.76% accuracy.',
    tags: ['Python', 'Scikit-learn', 'TF-IDF', 'Naive Bayes'],
    categories: ['NLP', 'ML'],
    image: 'assets/project-spam.svg',
    imageAlt: 'SMS Spam Message Detection 97.76 percent accuracy classifier diagram',
    githubUrl: 'https://github.com/priyadarshinikit2025-del/sms_spam',
    demoUrl: '',
  },
];

const TYPING_PHRASES = [
  'AI/ML Enthusiast',
  'Generative AI Developer',
  'NLP Practitioner',
];

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let revealObserver = null;

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initScrollSpy();
  initBackToTop();
  initKineticHero();
  initScrollProgress();
  initTypingEffect();
  initHeroMatrixCanvas();
  initScrollReveal();
  initCounters();
  initProjectsSection();
  initContactForm();
});

/* ---------- Kinetic Hero Pointer Reactivity ---------- */
function initKineticHero() {
  const hero = document.getElementById('home');
  if (!hero || prefersReducedMotion.matches) return;

  let rafPending = false;
  let targetX = 0;
  let targetY = 0;

  hero.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType === 'touch') return;
      const rect = hero.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(() => {
          hero.style.setProperty('--kx', targetX.toFixed(3));
          hero.style.setProperty('--ky', targetY.toFixed(3));
          rafPending = false;
        });
      }
    },
    { passive: true }
  );

  hero.addEventListener('pointerleave', () => {
    hero.style.setProperty('--kx', '0');
    hero.style.setProperty('--ky', '0');
  });
}

/* ---------- Scroll Progress Indicator ---------- */
function initScrollProgress() {
  let ticking = false;

  const updateProgress = () => {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    doc.style.setProperty('--scroll-progress', progress.toFixed(4));
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateProgress);
      }
    },
    { passive: true }
  );

  updateProgress();
}

/* ---------- Back to Top Button ---------- */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  backToTopBtn.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
    });
  });
}

/* ---------- 1. Mobile Navigation Drawer ---------- */
function initMobileNav() {
  const toggleBtn = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (!toggleBtn || !navMenu) return;

  const closeMenu = () => {
    toggleBtn.setAttribute('aria-expanded', 'false');
    navMenu.classList.remove('is-open');
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', String(!isOpen));
    navMenu.classList.toggle('is-open', !isOpen);
  });

  navMenu.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
}

/* ---------- 2. Active Section Highlight in Navbar ---------- */
function initScrollSpy() {
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  if (!sections.length || !navLinks.length) return;

  const setActiveLink = (sectionId) => {
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === sectionId);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    },
    {
      rootMargin: '-35% 0px -55% 0px',
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---------- 3. Hero Typing Animation ---------- */
function initTypingEffect() {
  const target = document.getElementById('typing-text');
  if (!target) return;

  if (prefersReducedMotion.matches) {
    target.textContent = TYPING_PHRASES[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = TYPING_PHRASES[0].length;
  let isDeleting = true;

  const tick = () => {
    const currentPhrase = TYPING_PHRASES[phraseIndex];

    if (isDeleting) {
      charIndex -= 1;
      target.textContent = currentPhrase.slice(0, charIndex);

      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % TYPING_PHRASES.length;
        setTimeout(tick, 350);
        return;
      }
      setTimeout(tick, 42);
    } else {
      charIndex += 1;
      target.textContent = currentPhrase.slice(0, charIndex);

      if (charIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 78);
    }
  };

  // Pause briefly on initial phrase before cycling
  setTimeout(tick, 1800);
}

/* ---------- 4. Lightweight Matrix Rain Canvas (Hero) ---------- */
function initHeroMatrixCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || prefersReducedMotion.matches) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const glyphs = '01AI<>/{}[]*+=';
  const fontSize = 14;
  let columns = 0;
  let drops = [];
  let animationId = null;
  let lastFrameTime = 0;
  const frameInterval = 65; // ~15fps keeps CPU usage minimal

  const resize = () => {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    columns = Math.max(1, Math.floor(canvas.width / (fontSize * 1.4)));
    drops = Array.from({ length: columns }, () => Math.random() * (canvas.height / fontSize));
  };

  const draw = (timestamp) => {
    if (document.hidden) {
      animationId = null;
      return;
    }

    if (timestamp - lastFrameTime >= frameInterval) {
      lastFrameTime = timestamp;
      ctx.fillStyle = 'rgba(10, 10, 20, 0.14)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < drops.length; i += 1) {
        const char = glyphs[Math.floor(Math.random() * glyphs.length)];
        const x = i * fontSize * 1.4;
        const y = drops[i] * fontSize;

        ctx.fillStyle = i % 5 === 0 ? '#ff2bd6' : '#00f0ff';
        ctx.fillText(char, x, y);

        if (y > canvas.height && Math.random() > 0.96) {
          drops[i] = 0;
        }
        drops[i] += 1;
      }
    }

    animationId = requestAnimationFrame(draw);
  };

  const start = () => {
    if (!animationId && !document.hidden && !prefersReducedMotion.matches) {
      animationId = requestAnimationFrame(draw);
    }
  };

  const stop = () => {
    if (animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
  };

  resize();
  start();

  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stop();
    } else {
      start();
    }
  });
}

/* ---------- 5. Scroll-Triggered Reveal & Mask Animations ---------- */
function observeRevealTargets(root = document) {
  const targets = root.querySelectorAll('.reveal, [data-reveal]');
  if (!targets.length) return;

  if (prefersReducedMotion.matches || !revealObserver) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  targets.forEach((el) => {
    if (!el.classList.contains('is-visible')) {
      revealObserver.observe(el);
    }
  });
}

function initScrollReveal() {
  if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
    observeRevealTargets(document);
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );

  observeRevealTargets(document);
}

/* ---------- 6. Animated Counters (About Section) ---------- */
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.target || '0');
    const decimals = parseInt(el.dataset.decimals || '0', 10);

    if (prefersReducedMotion.matches) {
      el.textContent = target.toFixed(decimals);
      return;
    }

    const duration = 1100;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Ease-out cubic curve
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = value.toFixed(decimals);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toFixed(decimals);
      }
    };

    requestAnimationFrame(step);
  };

  const statsContainer = document.querySelector('.stats-grid');
  if (!statsContainer || !('IntersectionObserver' in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          counters.forEach(animateCounter);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  observer.observe(statsContainer);
}

/* ---------- 7. Horizontal Scrolling Project Gallery & Filters ---------- */
function initProjectsSection() {
  const gallery = document.getElementById('projects-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const prevBtn = document.getElementById('gallery-prev');
  const nextBtn = document.getElementById('gallery-next');
  const counterEl = document.getElementById('gallery-counter');
  if (!gallery) return;

  const createProjectCard = (project) => {
    const card = document.createElement('article');
    card.className = 'cyber-card project-card';

    const topSection = document.createElement('div');

    if (project.image) {
      const thumbWrap = document.createElement('div');
      thumbWrap.className = 'project-thumb-wrap mask-reveal';
      thumbWrap.setAttribute('data-reveal', 'mask');

      const img = document.createElement('img');
      img.src = project.image;
      img.alt = project.imageAlt || `${project.title} preview`;
      img.className = 'mask-reveal-img';
      img.loading = 'eager';
      img.width = 640;
      img.height = 340;
      thumbWrap.appendChild(img);
      topSection.appendChild(thumbWrap);
    }

    const header = document.createElement('div');
    header.className = 'project-header';

    const catWrap = document.createElement('div');
    catWrap.className = 'project-categories';
    project.categories.forEach((cat) => {
      const pill = document.createElement('span');
      pill.className = 'project-cat-pill';
      pill.textContent = cat;
      catWrap.appendChild(pill);
    });
    header.appendChild(catWrap);

    const title = document.createElement('h3');
    title.className = 'project-title';
    title.textContent = project.title;

    const desc = document.createElement('p');
    desc.className = 'project-desc';
    desc.textContent = project.description;

    topSection.append(header, title, desc);

    const bottomSection = document.createElement('div');

    const tagsList = document.createElement('ul');
    tagsList.className = 'project-tags';
    tagsList.setAttribute('aria-label', 'Technologies used');
    project.tags.forEach((tagText) => {
      const li = document.createElement('li');
      li.className = 'project-tag';
      li.textContent = tagText;
      tagsList.appendChild(li);
    });

    const actions = document.createElement('div');
    actions.className = 'project-actions';

    const githubLink = document.createElement('a');
    githubLink.href = project.githubUrl;
    githubLink.target = '_blank';
    githubLink.rel = 'noopener noreferrer';
    githubLink.className = 'btn btn-secondary btn-sm';
    githubLink.textContent = 'View on GitHub';
    actions.appendChild(githubLink);

    // Only render "Live Demo" if demoUrl is non-empty
    if (project.demoUrl && project.demoUrl.trim() !== '') {
      const demoLink = document.createElement('a');
      demoLink.href = project.demoUrl;
      demoLink.target = '_blank';
      demoLink.rel = 'noopener noreferrer';
      demoLink.className = 'btn btn-primary btn-sm';
      demoLink.textContent = 'Live Demo';
      actions.appendChild(demoLink);
    }

    bottomSection.append(tagsList, actions);
    card.append(topSection, bottomSection);
    return card;
  };

  const getStepWidth = () => {
    const firstCard = gallery.querySelector('.project-card');
    if (!firstCard) return 400;
    const gap = parseFloat(getComputedStyle(gallery).gap) || 20;
    return firstCard.getBoundingClientRect().width + gap;
  };

  const updateGalleryControls = () => {
    const cards = gallery.querySelectorAll('.project-card');
    const total = cards.length;
    const maxScroll = Math.max(0, gallery.scrollWidth - gallery.clientWidth);
    const step = getStepWidth();
    const currentIndex =
      total === 0 ? 0 : Math.min(total, Math.round(gallery.scrollLeft / step) + 1);

    if (counterEl) {
      const pad = (n) => String(n).padStart(2, '0');
      counterEl.textContent = `${pad(currentIndex)} / ${pad(total)}`;
    }
    if (prevBtn) prevBtn.disabled = gallery.scrollLeft <= 4;
    if (nextBtn) nextBtn.disabled = maxScroll <= 4 || gallery.scrollLeft >= maxScroll - 4;
  };

  const scrollGalleryBy = (direction) => {
    gallery.scrollBy({
      left: direction * getStepWidth(),
      behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
    });
  };

  if (prevBtn) prevBtn.addEventListener('click', () => scrollGalleryBy(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => scrollGalleryBy(1));

  gallery.addEventListener('scroll', updateGalleryControls, { passive: true });
  gallery.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollGalleryBy(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollGalleryBy(-1);
    }
  });
  window.addEventListener('resize', updateGalleryControls, { passive: true });

  const renderProjects = (filter = 'All') => {
    gallery.innerHTML = '';
    const filtered =
      filter === 'All'
        ? PROJECTS
        : PROJECTS.filter((project) => project.categories.includes(filter));

    filtered.forEach((project) => {
      gallery.appendChild(createProjectCard(project));
    });

    gallery.scrollLeft = 0;
    observeRevealTargets(gallery);
    requestAnimationFrame(updateGalleryControls);
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter || 'All');
    });
  });

  renderProjects('All');
}

/* ---------- 8. Contact Form Validation & Formspree Handling ---------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');
  const statusEl = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');

  const setFieldError = (input, errorId, message) => {
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = message;
    input.classList.toggle('is-invalid', Boolean(message));
  };

  const validate = () => {
    let valid = true;

    const nameVal = nameInput.value.trim();
    if (nameVal.length < 2) {
      setFieldError(nameInput, 'error-name', 'Please enter at least 2 characters.');
      valid = false;
    } else {
      setFieldError(nameInput, 'error-name', '');
    }

    const emailVal = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailVal)) {
      setFieldError(emailInput, 'error-email', 'Please enter a valid email address.');
      valid = false;
    } else {
      setFieldError(emailInput, 'error-email', '');
    }

    const msgVal = messageInput.value.trim();
    if (msgVal.length < 10) {
      setFieldError(messageInput, 'error-message', 'Please enter a message of at least 10 characters.');
      valid = false;
    } else {
      setFieldError(messageInput, 'error-message', '');
    }

    return valid;
  };

  [nameInput, emailInput, messageInput].forEach((input) => {
    input.addEventListener('input', () => {
      if (input.classList.contains('is-invalid')) validate();
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    statusEl.textContent = '';
    statusEl.className = 'form-status';

    if (!validate()) {
      statusEl.textContent = 'Please fix the highlighted fields before submitting.';
      statusEl.classList.add('is-error');
      return;
    }

    const actionUrl = form.getAttribute('action') || '';
    const isPlaceholder = actionUrl.includes('YOUR_FORMSPREE_FORM_ID');

    submitBtn.disabled = true;

    // If Formspree placeholder has not been replaced yet, display a clear local confirmation.
    if (isPlaceholder) {
      statusEl.textContent =
        'Message validated! (Formspree placeholder detected — replace YOUR_FORMSPREE_FORM_ID in index.html to enable live delivery.)';
      statusEl.classList.add('is-success');
      form.reset();
      submitBtn.disabled = false;
      return;
    }

    try {
      const response = await fetch(actionUrl, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        statusEl.textContent = 'Message transmitted successfully. Thank you for reaching out!';
        statusEl.classList.add('is-success');
        form.reset();
      } else {
        statusEl.textContent = 'Unable to send message right now. Please email kpriyadarshini2011@gmail.com directly.';
        statusEl.classList.add('is-error');
      }
    } catch {
      statusEl.textContent = 'Network error occurred. Please email kpriyadarshini2011@gmail.com directly.';
      statusEl.classList.add('is-error');
    } finally {
      submitBtn.disabled = false;
    }
  });
}
