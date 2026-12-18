
document.addEventListener('DOMContentLoaded', () => {

  // Ano automático no rodapé
  const yearEl = document.getElementById('currentYear');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }


  // Barra de progresso da página
  const scrollProgress = document.getElementById('scrollProgress');

  const updateScrollProgress = () => {
    if (!scrollProgress) return;

    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    const progress = docHeight > 0
      ? (scrollTop / docHeight) * 100
      : 0;

    scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  };

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();


  // Menu mobile
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  const closeMenu = () => {
    if (!menuToggle || !navMenu) return;

    navMenu.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  if (menuToggle && navMenu) {

    menuToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');

      menuToggle.classList.toggle('open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeMenu();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 680) {
        closeMenu();
      }
    });
  }


  // Destacar seção atual no menu
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav a[href^="#"]');

  const highlightActiveLink = () => {
    const scrollPosition = window.scrollY + 140;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach(link => {
          link.classList.toggle(
            'active-link',
            link.getAttribute('href') === `#${id}`
          );
        });
      }
    });
  };

  window.addEventListener('scroll', highlightActiveLink, { passive: true });
  highlightActiveLink();


  // Animações de entrada ao rolar a página
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {

    revealElements.forEach((element, index) => {
      element.style.setProperty('--reveal-delay', `${(index % 5) * 80}ms`);
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });

      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {
    revealElements.forEach(element => {
      element.classList.add('active');
    });
  }


  // Cursor animado no bloco de código
  const codeBlock = document.querySelector('.code-block code');

  if (codeBlock) {
    const cursor = document.createElement('span');

    cursor.className = 'code-cursor';
    cursor.textContent = '▋';

    codeBlock.appendChild(cursor);
  }


  // Filtros dos projetos
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {

    btn.addEventListener('click', () => {

      filterButtons.forEach(button => {
        button.classList.remove('active');
      });

      btn.classList.add('active');

      const category = btn.dataset.filter;

      projectCards.forEach(card => {

        const match = category === 'all' ||
          card.dataset.category === category;

        if (match) {

          card.classList.remove('hidden');

          card.classList.remove('project-enter');

          void card.offsetWidth;

          card.classList.add('project-enter');

        } else {

          card.classList.remove('project-enter');
          card.classList.add('hidden');

        }

      });

    });

  });


  // Copiar e-mail
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyFeedback = document.getElementById('copyFeedback');

  let feedbackTimeout;

  const showCopyFeedback = () => {
    if (!copyFeedback) return;

    copyFeedback.classList.add('show');

    clearTimeout(feedbackTimeout);

    feedbackTimeout = setTimeout(() => {
      copyFeedback.classList.remove('show');
    }, 2500);
  };

  if (copyBtn) {

    copyBtn.addEventListener('click', async () => {

      const email = copyBtn.dataset.email;

      if (navigator.clipboard && window.isSecureContext) {

        try {
          await navigator.clipboard.writeText(email);
          showCopyFeedback();
          return;

        } catch (err) {
          window.location.href = `mailto:${email}`;
          return;
        }

      }

      const textArea = document.createElement('textarea');

      textArea.value = email;
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';

      document.body.appendChild(textArea);
      textArea.select();

      try {
        const copied = document.execCommand('copy');

        if (copied) {
          showCopyFeedback();
        } else {
          window.location.href = `mailto:${email}`;
        }

      } catch (err) {
        window.location.href = `mailto:${email}`;

      } finally {
        document.body.removeChild(textArea);
      }

    });

  }

});
