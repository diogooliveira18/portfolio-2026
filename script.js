// Alterna entre as seções da página inicial
function showSection(sectionId) {
  const sections = document.querySelectorAll('.page-section');
  sections.forEach(sec => {
    sec.classList.remove('active');
  });

  const target = document.getElementById(sectionId);
  if (target) {
    target.classList.add('active');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Seleciona o trimestre a partir do menu inicial
function selectTrimestre(triNum) {
  localStorage.setItem('selectedTrimestre', triNum);
  updateTrimestreLabels(triNum);
  if (document.querySelector('.tri-tab-btn')) {
    switchTrimestreTab(triNum);
  }
  showSection('modalidades');
}

// Atualiza os rótulos de período exibidos na tela
function updateTrimestreLabels(triNum) {
  const labels = document.querySelectorAll('.current-trimestre-text');
  labels.forEach(el => {
    el.textContent = `${triNum}° Trimestre`;
  });
}

// Alterna as abas de trimestre nas páginas de matéria
function switchTrimestreTab(triNum) {
  const targetPanel = document.getElementById(`trimestre-${triNum}`);
  if (!targetPanel) {
    const firstTab = document.querySelector('.tri-tab-btn:not(:disabled)');
    if (firstTab) {
      triNum = firstTab.getAttribute('data-trimestre');
    }
  }

  const tabButtons = document.querySelectorAll('.tri-tab-btn');
  tabButtons.forEach(btn => {
    if (btn.getAttribute('data-trimestre') == triNum) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  const panels = document.querySelectorAll('.trimestre-panel');
  panels.forEach(panel => {
    if (panel.id === `trimestre-${triNum}`) {
      panel.classList.add('active');
    } else {
      panel.classList.remove('active');
    }
  });

  localStorage.setItem('selectedTrimestre', triNum);
}

// Paletas de destaque do portfólio
const accentThemes = {
  cobalt: { primary: '#3b82f6', hover: '#2563eb', soft: 'rgba(59, 130, 246, 0.14)' },
  indigo: { primary: '#6366f1', hover: '#4f46e5', soft: 'rgba(99, 102, 241, 0.14)' },
  emerald: { primary: '#10b981', hover: '#059669', soft: 'rgba(16, 185, 129, 0.14)' },
  amber: { primary: '#f59e0b', hover: '#d97706', soft: 'rgba(245, 158, 11, 0.14)' }
};

function changeTheme(name) {
  const theme = accentThemes[name] || accentThemes.cobalt;
  const activeName = accentThemes[name] ? name : 'cobalt';

  document.documentElement.style.setProperty('--primary-accent', theme.primary);
  document.documentElement.style.setProperty('--primary-accent-hover', theme.hover);
  document.documentElement.style.setProperty('--accent-soft', theme.soft);

  document.querySelectorAll('.accent-dot').forEach(dot => {
    dot.classList.toggle('active', dot.dataset.accent === activeName);
  });

  localStorage.setItem('portfolioAccent', activeName);
}

// Restaura tema e trimestre salvos ao carregar a página
window.addEventListener('DOMContentLoaded', () => {
  const savedAccent = localStorage.getItem('portfolioAccent') || 'cobalt';
  changeTheme(savedAccent);

  const urlParams = new URLSearchParams(window.location.search);
  const triParam = urlParams.get('tri') || urlParams.get('trimestre');
  let selectedTri = triParam;

  if (!selectedTri && window.location.hash) {
    const match = window.location.hash.match(/tri-?([123])/);
    if (match) selectedTri = match[1];
  }

  if (!selectedTri) {
    selectedTri = localStorage.getItem('selectedTrimestre') || '1';
  }

  if (document.querySelector('.tri-tab-btn')) {
    switchTrimestreTab(selectedTri);
  }

  updateTrimestreLabels(selectedTri);
});
