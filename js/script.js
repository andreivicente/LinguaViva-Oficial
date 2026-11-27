// ==========================================
// 1. THEME SWITCHER (DARK / LIGHT)
// ==========================================
function toggleThemeMode() {
  const htmlEl = document.documentElement;
  if (htmlEl.classList.contains('dark')) {
    htmlEl.classList.remove('dark');
    localStorage.setItem('linguaviva_theme', 'light');
  } else {
    htmlEl.classList.add('dark');
    localStorage.setItem('linguaviva_theme', 'dark');
  }
}

(function initTheme() {
  const savedTheme = localStorage.getItem('linguaviva_theme');
  if (savedTheme === 'light') document.documentElement.classList.remove('dark');
  else document.documentElement.classList.add('dark');
})();

// ==========================================
// 2. SCROLL REVEAL (ANIMAÇÕES)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  // Pega todas as classes de animação que usamos no HTML
  const selectors = '.reveal-on-scroll, .reveal-title, .reveal-from-left, .reveal-from-right, .reveal-stagger, .reveal-line';
  const elements = document.querySelectorAll(selectors);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1, // O elemento tem que estar 10% visível para animar
    rootMargin: '0px 0px -50px 0px' // Anima um pouco antes de chegar no final da tela
  });

  elements.forEach(el => observer.observe(el));
});

// ==========================================
// 3. LÓGICA DOS CARDS DE CURSO E FAQ
// ==========================================
function toggleCourseCard(cardId) {
  const card = document.getElementById(cardId);
  if (!card) return;
  const isExpanded = card.classList.contains('expanded');
  const btn = card.querySelector('button');
  const text = card.querySelector('.card-toggle-text');
  const icon = card.querySelector('.card-toggle-icon');

  if (isExpanded) {
    card.classList.remove('expanded');
    if(text) text.textContent = 'Ver detalhes do curso';
    if(icon) icon.style.transform = 'rotate(0deg)';
    if(btn) btn.setAttribute('aria-expanded', 'false');
  } else {
    card.classList.add('expanded');
    if(text) text.textContent = 'Ocultar detalhes';
    if(icon) icon.style.transform = 'rotate(180deg)';
    if(btn) btn.setAttribute('aria-expanded', 'true');
  }
}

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

function toggleFaqAccordion(idx) {
  const body = document.getElementById('faq-body-' + idx);
  const chevron = document.getElementById('faq-chevron-' + idx);
  if (!body) return;
  const isHidden = body.classList.contains('hidden');

  for (let i = 1; i <= 3; i++) {
    const b = document.getElementById('faq-body-' + i);
    const c = document.getElementById('faq-chevron-' + i);
    if (b) b.classList.add('hidden');
    if (c) c.style.transform = 'rotate(0deg)';
  }

  if (isHidden) {
    body.classList.remove('hidden');
    if (chevron) chevron.style.transform = 'rotate(180deg)';
  }
}

// ==========================================
// 4. FORMULÁRIO E PRÉ-SELEÇÃO
// ==========================================
function preselectCourse(lang) {
  const select = document.getElementById('form-idioma');
  if (select) select.value = lang;
}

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
    btnAluno.className = 'px-5 py-2 rounded-lg text-xs font-semibold bg-white dark:bg-[#1e293b] text-on-surface dark:text-white shadow-sm transition-all duration-200 flex items-center gap-2';
    btnDocente.className = 'px-5 py-2 rounded-lg text-xs font-semibold text-text-muted dark:text-slate-400 hover:text-on-surface dark:hover:text-white transition-all duration-200 flex items-center gap-2';
    fieldsAluno.classList.remove('hidden');
    fieldsDocente.classList.add('hidden');
    submitLabel.textContent = 'Concluir Inscrição de Aluno';
    labelIdioma.textContent = 'Idioma de Interesse *';
  } else {
    btnDocente.className = 'px-5 py-2 rounded-lg text-xs font-semibold bg-white dark:bg-[#1e293b] text-on-surface dark:text-white shadow-sm transition-all duration-200 flex items-center gap-2';
    btnAluno.className = 'px-5 py-2 rounded-lg text-xs font-semibold text-text-muted dark:text-slate-400 hover:text-on-surface dark:hover:text-white transition-all duration-200 flex items-center gap-2';
    fieldsAluno.classList.add('hidden');
    fieldsDocente.classList.remove('hidden');
    submitLabel.textContent = 'Enviar Candidatura Docente';
    labelIdioma.textContent = 'Idioma que Deseja Ministrar *';
  }
}

async function handleRegistrationSubmit(event) {
  event.preventDefault();
  const btn = document.getElementById('form-submit-button');
  const alerta = document.getElementById('form-success-alert');
  
  // Pega todos os dados do formulário
  const formData = new FormData(event.target);
  const dados = Object.fromEntries(formData.entries());
  
  // Adiciona a data e a hora do cadastro e o tipo (aluno ou docente)
  dados.dataCadastro = new Date().toISOString();
  dados.tipoUsuario = currentRole;

  btn.disabled = true;
  btn.classList.add('opacity-75');
  btn.innerHTML = '<span class="material-symbols-outlined animate-spin text-[18px]">refresh</span><span>Salvando...</span>';

  // Chama a função que está no index.html
  if (typeof window.salvarInscricaoNoBanco === 'function') {
    const sucesso = await window.salvarInscricaoNoBanco(dados);
    
    if (sucesso) {
      alerta.classList.remove('hidden');
      event.target.reset();
      setUnifiedFormRole(currentRole);
      setTimeout(() => alerta.classList.add('hidden'), 5000); // Esconde a msg depois de 5s
    } else {
      alert("Ocorreu um erro ao salvar. Tente novamente.");
    }
  } else {
    console.error("Função de salvar não encontrada. Verifique o index.html.");
  }

  // Restaura o botão
  btn.disabled = false;
  btn.classList.remove('opacity-75');
  btn.innerHTML = '<span class="material-symbols-outlined text-[18px] transition-transform duration-200 group-hover:scale-110">how_to_reg</span><span id="form-submit-label">Concluir Inscrição de Aluno</span>';
  setUnifiedFormRole(currentRole); // Atualiza o texto do botão pro estado atual
}