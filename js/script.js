// 1. THEME SWITCHER (DARK MODE <-> LIGHT MODE "BRANCO")
function toggleThemeMode() {
  const htmlEl = document.documentElement;
  const isDark = htmlEl.classList.contains('dark');
  
  if (isDark) {
    htmlEl.classList.remove('dark');
    localStorage.setItem('linguaviva_theme', 'light');
  } else {
    htmlEl.classList.add('dark');
    localStorage.setItem('linguaviva_theme', 'dark');
  }
}

// Inicialização do tema
(function initTheme() {
  const savedTheme = localStorage.getItem('linguaviva_theme');
  if (savedTheme === 'light') {
    document.documentElement.classList.remove('dark');
  } else {
    document.documentElement.classList.add('dark');
  }
})();

// 2. SCROLL REVEAL OBSERVER 
document.addEventListener('DOMContentLoaded', () => {
  const revealSelectors = [
    '.reveal-on-scroll',
    '.reveal-title',
    '.reveal-from-left',
    '.reveal-from-right',
    '.reveal-stagger',
    '.reveal-line'
  ].join(',');

  const revealElements = document.querySelectorAll(revealSelectors);

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -60px 0px'
  });

  revealElements.forEach(el => observer.observe(el));

  // Parallax sutil na imagem do hero
  const heroImg = document.querySelector('.hero-parallax');
  if (heroImg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY;
          if (scrolled < 800) {
            heroImg.style.transform = `translateY(${scrolled * 0.08}px) scale(${1 + scrolled * 0.00005})`;
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }
});

// 3. CARDS / BALÕES EXPANSÍVEIS
function toggleCourseCard(cardId) {
  const card = document.getElementById(cardId);
  if (!card) return;

  const isExpanded = card.classList.contains('expanded');
  const toggleBtn = card.querySelector('button');
  const toggleText = card.querySelector('.card-toggle-text');
  const toggleIcon = card.querySelector('.card-toggle-icon');

  if (isExpanded) {
    card.classList.remove('expanded');
    if (toggleText) toggleText.textContent = 'Ver detalhes do curso';
    if (toggleIcon) toggleIcon.style.transform = 'rotate(0deg)';
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
  } else {
    card.classList.add('expanded');
    if (toggleText) toggleText.textContent = 'Ocultar detalhes';
    if (toggleIcon) toggleIcon.style.transform = 'rotate(180deg)';
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
  }
}

// 4. FILTRAGEM DINÂMICA DE CURSOS
function filterCourses(category) {
  const buttons = document.querySelectorAll('.course-filter-btn');
  buttons.forEach(btn => {
    if (btn.getAttribute('data-filter') === category) {
      btn.classList.add('bg-white', 'dark:bg-[#1e293b]', 'text-on-surface', 'dark:text-white', 'shadow-sm');
      btn.classList.remove('text-text-muted', 'dark:text-slate-400');
    } else {
      btn.classList.remove('bg-white', 'dark:bg-[#1e293b]', 'text-on-surface', 'dark:text-white', 'shadow-sm');
      btn.classList.add('text-text-muted', 'dark:text-slate-400');
    }
  });

  const cards = document.querySelectorAll('.course-card');
  cards.forEach(card => {
    const cardCat = card.getAttribute('data-category');
    if (category === 'all' || cardCat === category) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
}

// Pré-selecionar idioma no formulário
function preselectCourse(lang) {
  const select = document.getElementById('form-idioma');
  if (select) {
    select.value = lang;
  }
}

// 5. FORMULÁRIO UNIFICADO (Aluno vs Professor)
let currentRole = 'aluno';

function setUnifiedFormRole(role) {
  currentRole = role;
  const btnAluno = document.getElementById('toggle-btn-aluno');
  const btnDocente = document.getElementById('toggle-btn-docente');
  const fieldsAluno = document.getElementById('fields-aluno-container');
  const fieldsDocente = document.getElementById('fields-docente-container');
  const submitLabel = document.getElementById('form-submit-label');
  const labelIdioma = document.getElementById('label-idioma');

  if (role === 'aluno') {
    btnAluno.classList.add('bg-white', 'dark:bg-[#1e293b]', 'text-on-surface', 'dark:text-white', 'shadow-sm');
    btnAluno.classList.remove('text-text-muted', 'dark:text-slate-400');
    btnDocente.classList.remove('bg-white', 'dark:bg-[#1e293b]', 'text-on-surface', 'dark:text-white', 'shadow-sm');
    btnDocente.classList.add('text-text-muted', 'dark:text-slate-400');

    fieldsAluno.classList.remove('hidden');
    fieldsDocente.classList.add('hidden');

    submitLabel.textContent = 'Concluir Inscrição de Aluno';
    labelIdioma.textContent = 'Idioma de Interesse *';
  } else {
    btnDocente.classList.add('bg-white', 'dark:bg-[#1e293b]', 'text-on-surface', 'dark:text-white', 'shadow-sm');
    btnDocente.classList.remove('text-text-muted', 'dark:text-slate-400');
    btnAluno.classList.remove('bg-white', 'dark:bg-[#1e293b]', 'text-on-surface', 'dark:text-white', 'shadow-sm');
    btnAluno.classList.add('text-text-muted', 'dark:text-slate-400');

    fieldsAluno.classList.add('hidden');
    fieldsDocente.classList.remove('hidden');

    submitLabel.textContent = 'Enviar Candidatura Docente';
    labelIdioma.textContent = 'Idioma que Deseja Ministrar *';
  }
}

// Ação de enviar o formulário
function handleRegistrationSubmit(event) {
  event.preventDefault();
  const submitBtn = document.getElementById('form-submit-button');
  const successAlert = document.getElementById('form-success-alert');

  submitBtn.disabled = true;
  submitBtn.classList.add('opacity-75');

  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.classList.remove('opacity-75');
    successAlert.classList.remove('hidden');
    event.target.reset();
    setUnifiedFormRole(currentRole);
  }, 600);
}

// 6. ACCORDION FAQ (Perguntas Frequentes)
function toggleFaqAccordion(idx) {
  const body = document.getElementById('faq-body-' + idx);
  const chevron = document.getElementById('faq-chevron-' + idx);

  if (!body) return;
  const isHidden = body.classList.contains('hidden');

  // Fecha todos
  for (let i = 1; i <= 3; i++) {
    const b = document.getElementById('faq-body-' + i);
    const c = document.getElementById('faq-chevron-' + i);
    if (b) b.classList.add('hidden');
    if (c) c.style.transform = 'rotate(0deg)';
  }

  // Abre o clicado
  if (isHidden) {
    body.classList.remove('hidden');
    if (chevron) chevron.style.transform = 'rotate(180deg)';
  }
}