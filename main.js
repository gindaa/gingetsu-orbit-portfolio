import { experiencesData, projectsData } from './data.js';
import { applyLanguage, translations } from './i18n.js';

// Feature-detect Popover API polyfill only if missing
if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
  import('https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js').catch(() => {});
}

const themeToggleBtn = document.getElementById('theme-toggle');
const moonIcon = document.getElementById('moon-icon');
const sunIcon = document.getElementById('sun-icon');
const htmlElement = document.documentElement;

// Check local storage for theme preference
const currentTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', currentTheme);
if (moonIcon && sunIcon) updateIcons(currentTheme);

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const theme = htmlElement.getAttribute('data-theme');
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    if (moonIcon && sunIcon) updateIcons(newTheme);
  });
}

function updateIcons(theme) {
  if (theme === 'dark') {
    moonIcon.classList.add('active');
    sunIcon.classList.remove('active');
  } else {
    sunIcon.classList.add('active');
    moonIcon.classList.remove('active');
  }
}

// --------------------------------------------------------
// Bilingual EN | ID Language State & Responsive Navbar
// --------------------------------------------------------
let activeLang = localStorage.getItem('lang') === 'id' ? 'id' : 'en';
let refreshDynamicLangUI = () => {};
let syncNavbarLayout = () => {};

function setSiteLanguage(lang) {
  activeLang = lang === 'id' ? 'id' : 'en';
  applyLanguage(activeLang);
  refreshDynamicLangUI();
  syncNavbarLayout(true);
}

const langEnBtn = document.getElementById('lang-en');
const langIdBtn = document.getElementById('lang-id');
if (langEnBtn && langIdBtn) {
  langEnBtn.addEventListener('click', () => setSiteLanguage('en'));
  langIdBtn.addEventListener('click', () => setSiteLanguage('id'));
}

// Single-Tree Responsive Navbar (Popover on narrow, Inline on wide)
const siteHeader = document.getElementById('site-header');
const headerInner = siteHeader?.querySelector('.header-inner');
const siteMenu = document.getElementById('site-menu');
const menuButton = siteHeader?.querySelector('.menu-button');

if (siteHeader && headerInner && siteMenu && menuButton && siteHeader.querySelector('#site-menu')) {
  let isCurrentlyWide = false;
  let lastCollapsedWidth = 0;

  syncNavbarLayout = (forceRemeasure = false) => {
    const currentWidth = siteHeader.clientWidth;
    if (!forceRemeasure && !isCurrentlyWide && currentWidth <= lastCollapsedWidth && lastCollapsedWidth > 0) {
      return;
    }

    const wasOpen = !isCurrentlyWide && siteMenu.matches(':popover-open, .\\:popover-open');
    if (wasOpen) {
      try { siteMenu.hidePopover?.(); } catch {}
    }

    siteHeader.classList.add('is-measuring', 'is-wide');
    siteMenu.removeAttribute('popover');

    const fitsInline = headerInner.scrollWidth <= headerInner.clientWidth + 1;
    isCurrentlyWide = fitsInline;

    if (fitsInline) {
      siteHeader.classList.add('is-wide');
      siteMenu.removeAttribute('popover');
      lastCollapsedWidth = 0;
    } else {
      siteHeader.classList.remove('is-wide');
      siteMenu.setAttribute('popover', 'auto');
      lastCollapsedWidth = currentWidth;
      if (wasOpen) {
        try { siteMenu.showPopover?.(); } catch {}
      }
    }

    requestAnimationFrame(() => {
      siteHeader.classList.remove('is-measuring');
    });
  };

  if ('ResizeObserver' in window) {
    const navObserver = new ResizeObserver(() => syncNavbarLayout(false));
    navObserver.observe(siteHeader);
    navObserver.observe(siteMenu);
  } else {
    window.addEventListener('resize', () => syncNavbarLayout(true));
  }

  siteMenu.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      if (!isCurrentlyWide && siteMenu.matches(':popover-open, .\\:popover-open')) {
        try { siteMenu.hidePopover?.(); } catch {}
      }
    });
  });

  if (document.fonts?.ready) {
    document.fonts.ready.then(() => syncNavbarLayout(true));
  }
}

// Generate subtle starry background
const starsContainer = document.createElement('div');
starsContainer.className = 'stars-container';
document.body.insertBefore(starsContainer, document.body.firstChild);

for (let i = 0; i < 70; i++) {
  const star = document.createElement('div');
  star.className = 'star';
  star.style.top = `${Math.random() * 100}%`;
  star.style.left = `${Math.random() * 100}%`;
  star.style.animationDelay = `${Math.random() * 4}s`;
  const size = Math.random() * 1.5 + 0.5;
  star.style.width = `${size}px`;
  star.style.height = `${size}px`;
  starsContainer.appendChild(star);
}

// Generate light mode atmospheric orbs
const orbsContainer = document.createElement('div');
orbsContainer.className = 'orbs-container';
document.body.insertBefore(orbsContainer, document.body.firstChild);

const orb1 = document.createElement('div');
orb1.className = 'orb orb-1';
const orb2 = document.createElement('div');
orb2.className = 'orb orb-2';
orbsContainer.appendChild(orb1);
orbsContainer.appendChild(orb2);

// --------------------------------------------------------
// Render Bento Grid Projects & Industry Filter Controls
// --------------------------------------------------------
const bentoView = document.getElementById('bento-view');
const filterContainer = document.getElementById('project-filters');
const bentoPrev = document.getElementById('bento-prev');
const bentoNext = document.getElementById('bento-next');
const bentoLayoutToggle = document.getElementById('bento-layout-toggle');

function renderBentoProjects(filterCategory = 'all') {
  if (!bentoView) return;
  const dict = translations[activeLang] || translations.en;
  const ctaText = dict['work.caseStudyCta'] || 'View Case Study';
  bentoView.innerHTML = '';

  Object.entries(projectsData)
    .filter(([, proj]) => filterCategory === 'all' || (proj.categories && proj.categories.includes(filterCategory)))
    .forEach(([id, proj]) => {
      const card = document.createElement('a');
      card.href = `/project.html?id=${id}`;
      card.className = 'project-card glass';
      const tagsHtml = (proj.tags || []).slice(0, 3).map((t) => `<span>${t}</span>`).join('');
      const badgeHtml = proj.cardBadge ? `<span class="project-card-badge">${proj.cardBadge}</span>` : '';
      card.innerHTML = `
        <div class="project-image" style="background: ${proj.accentGradient};">
          ${badgeHtml}
          <img src="${proj.image}" alt="${proj.title}" class="${proj.invertLogo ? 'invert-logo' : ''}" style="height: 62%; width: auto; max-width: 82%; object-fit: contain;">
        </div>
        <div class="project-info">
          <h3>${proj.title}</h3>
          <p>${proj.subtitle}</p>
          <div class="tags">${tagsHtml}</div>
          <span class="project-link">${ctaText} <span>&rarr;</span></span>
        </div>
      `;
      bentoView.appendChild(card);
    });
}

let activeCategoryFilter = 'all';
let userPrefersFullGrid = false;

if (bentoView) {
  const syncGridModeUI = (isFullGrid) => {
    const dict = translations[activeLang] || translations.en;
    bentoView.classList.toggle('full-grid-mode', isFullGrid);
    if (bentoLayoutToggle) {
      bentoLayoutToggle.classList.toggle('active', isFullGrid);
      bentoLayoutToggle.setAttribute('aria-pressed', String(isFullGrid));
      bentoLayoutToggle.textContent = isFullGrid
        ? (dict['work.viewCarousel'] || 'Carousel View')
        : (dict['work.viewGrid'] || 'View Full Grid');
    }
    if (bentoPrev && bentoNext) {
      bentoPrev.style.display = isFullGrid ? 'none' : '';
      bentoNext.style.display = isFullGrid ? 'none' : '';
    }
  };

  renderBentoProjects(activeCategoryFilter);

  if (filterContainer) {
    filterContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      filterContainer.querySelectorAll('.filter-pill').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      activeCategoryFilter = btn.dataset.filter || 'all';
      renderBentoProjects(activeCategoryFilter);
      syncGridModeUI(activeCategoryFilter !== 'all' ? true : userPrefersFullGrid);
      bentoView.scrollTo({ left: 0, behavior: 'smooth' });
    });
  }

  if (bentoPrev && bentoNext) {
    bentoPrev.addEventListener('click', () => {
      bentoView.scrollBy({ left: -720, behavior: 'smooth' });
    });
    bentoNext.addEventListener('click', () => {
      bentoView.scrollBy({ left: 720, behavior: 'smooth' });
    });
  }

  if (bentoLayoutToggle) {
    bentoLayoutToggle.addEventListener('click', () => {
      userPrefersFullGrid = !bentoView.classList.contains('full-grid-mode');
      syncGridModeUI(userPrefersFullGrid);
    });
  }

  const prevRefresh = refreshDynamicLangUI;
  refreshDynamicLangUI = () => {
    prevRefresh();
    const isFullGrid = bentoView.classList.contains('full-grid-mode');
    syncGridModeUI(isFullGrid);
    renderBentoProjects(activeCategoryFilter);
  };
}

// --------------------------------------------------------
// Render Experiences & Sticky Details Panel (Zero Scrambled Text)
// --------------------------------------------------------
const timelineContainer = document.getElementById('experience-timeline');
const experienceWrapper = document.getElementById('experience-wrapper');
const expDetailsClose = document.getElementById('exp-details-close');
const expDetailsPanel = document.getElementById('exp-details');

if (timelineContainer && experienceWrapper) {
  const selectExperience = (exp, itemEl, scrollOnMobile = true) => {
    timelineContainer.querySelectorAll('.timeline-item').forEach((el) => {
      el.classList.remove('active');
      el.setAttribute('aria-expanded', 'false');
    });
    itemEl.classList.add('active');
    itemEl.setAttribute('aria-expanded', 'true');

    document.getElementById('exp-details-role').textContent = exp.role;
    document.getElementById('exp-details-company').textContent = exp.company;
    document.getElementById('exp-details-date').textContent = exp.date;

    const respContainer = document.getElementById('exp-details-responsibilities');
    respContainer.innerHTML = '';
    exp.responsibilities.forEach((r, idx) => {
      const li = document.createElement('li');
      li.className = 'exp-bullet-enter';
      li.style.animationDelay = `${idx * 45}ms`;
      li.textContent = r;
      respContainer.appendChild(li);
    });

    const projContainer = document.getElementById('exp-details-projects');
    const projTitle = document.getElementById('exp-details-projects-title');
    projContainer.innerHTML = '';

    if (exp.relatedProjects && exp.relatedProjects.length > 0) {
      projTitle.style.display = 'flex';
      exp.relatedProjects.forEach((projId) => {
        const proj = projectsData[projId];
        if (proj) {
          const card = document.createElement('a');
          card.href = '/project.html?id=' + projId;
          card.className = 'project-card glass';
          card.innerHTML = `
            <div class="project-image" style="background: ${proj.accentGradient || '#2a2a2a'}; position: relative; height: 80px; display: flex; align-items: center; justify-content: center;">
              <img src="${proj.image}" alt="${proj.title}" class="${proj.invertLogo ? 'invert-logo' : ''}" style="max-width: 65%; max-height: 62%; object-fit: contain;">
            </div>
            <div class="project-info" style="padding: 0.75rem;">
              <h3 style="margin-bottom: 0.15rem; font-size: 0.95rem;">${proj.title}</h3>
              <p style="font-size: 0.75rem; color: var(--text-muted); margin: 0; line-height: 1.2;">${proj.subtitle || ''}</p>
            </div>
          `;
          projContainer.appendChild(card);
        }
      });
    } else {
      projTitle.style.display = 'none';
    }

    experienceWrapper.classList.add('split-active');

    if (scrollOnMobile && window.innerWidth <= 768 && expDetailsPanel) {
      requestAnimationFrame(() => {
        expDetailsPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  experiencesData.forEach((exp, idx) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'timeline-item glass';
    item.setAttribute('aria-expanded', 'false');
    const inspectLabel = (translations[activeLang] || translations.en)['exp.inspect'];
    item.innerHTML = `
      <span class="timeline-dot" aria-hidden="true"></span>
      <span class="timeline-content">
        <span class="timeline-role">${exp.role}</span>
        <span class="timeline-company">${exp.company}</span>
        <span class="date">${exp.date}</span>
        <span class="timeline-desc">${exp.shortDesc}</span>
        <span class="timeline-cta">${inspectLabel} <span aria-hidden="true">&rarr;</span></span>
      </span>
    `;

    item.addEventListener('click', () => selectExperience(exp, item, true));
    timelineContainer.appendChild(item);

    // Pre-open the flagship role on desktop
    if (idx === 0 && window.innerWidth > 768) {
      selectExperience(exp, item, false);
    }
  });

  const prevRefresh = refreshDynamicLangUI;
  refreshDynamicLangUI = () => {
    prevRefresh();
    const inspectLabel = (translations[activeLang] || translations.en)['exp.inspect'];
    timelineContainer.querySelectorAll('.timeline-cta').forEach((el) => {
      el.innerHTML = `${inspectLabel} <span aria-hidden="true">&rarr;</span>`;
    });
  };

  if (expDetailsClose) {
    expDetailsClose.addEventListener('click', () => {
      experienceWrapper.classList.remove('split-active');
      timelineContainer.querySelectorAll('.timeline-item').forEach((el) => {
        el.classList.remove('active');
        el.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

// Initialize language & responsive navbar
if (langEnBtn && langIdBtn) {
  applyLanguage(activeLang);
  refreshDynamicLangUI();
}
syncNavbarLayout(true);

// Celestial HUD Logic (inside Orbit Map overlay)
function updateCelestialHUD() {
  const timeEl = document.getElementById('hud-time');
  const dateEl = document.getElementById('hud-date');
  const moonEl = document.getElementById('hud-moon');
  if (!timeEl || !dateEl || !moonEl) return;

  const now = new Date();
  timeEl.textContent = now.toLocaleTimeString('en-US', {
    hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit'
  });
  dateEl.textContent = now.toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  const LUNAR_MONTH = 29.530588;
  const newMoon = new Date(Date.UTC(2000, 0, 6, 12, 24, 1));
  const days = (now.getTime() - newMoon.getTime()) / 86400000;
  const phase = ((days % LUNAR_MONTH) / LUNAR_MONTH + 1) % 1;

  let phaseName = 'New Moon';
  if (phase > 0.02 && phase < 0.23) phaseName = 'Waxing Crescent';
  else if (phase >= 0.23 && phase < 0.27) phaseName = 'First Quarter';
  else if (phase >= 0.27 && phase < 0.48) phaseName = 'Waxing Gibbous';
  else if (phase >= 0.48 && phase < 0.52) phaseName = 'Full Moon';
  else if (phase >= 0.52 && phase < 0.73) phaseName = 'Waning Gibbous';
  else if (phase >= 0.73 && phase < 0.77) phaseName = 'Last Quarter';
  else if (phase >= 0.77 && phase < 0.98) phaseName = 'Waning Crescent';

  moonEl.textContent = phaseName;
}

if (document.getElementById('hud-time')) {
  setInterval(updateCelestialHUD, 1000);
  updateCelestialHUD();
}

// --------------------------------------------------------
// Download Sequence Logic
// --------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  const downloadBtn = document.getElementById('download-dossier-btn');
  const downloadHud = document.getElementById('download-hud');
  const hudStatusText = document.getElementById('hud-status-text');
  const hudProgress = document.getElementById('hud-progress');

  if (downloadBtn && downloadHud) {
    downloadBtn.addEventListener('click', (e) => {
      e.preventDefault();

      const fileUrl = downloadBtn.getAttribute('href');
      const fileName = downloadBtn.getAttribute('download');

      downloadBtn.style.display = 'none';
      downloadHud.classList.remove('hidden');

      hudProgress.style.width = '0%';
      hudStatusText.textContent = 'ESTABLISHING SECURE CONNECTION...';

      setTimeout(() => {
        hudProgress.style.width = '20%';
        hudStatusText.textContent = 'EXTRACTING TECHNICAL DATA...';
      }, 500);

      setTimeout(() => {
        hudProgress.style.width = '70%';
        hudStatusText.textContent = 'COMPILING DOSSIER...';
      }, 1200);

      setTimeout(() => {
        hudProgress.style.width = '100%';
        hudStatusText.textContent = 'DATA TRANSFER COMPLETE.';
        hudStatusText.style.color = '#10b981';

        const tempLink = document.createElement('a');
        tempLink.href = fileUrl;
        tempLink.download = fileName;
        document.body.appendChild(tempLink);
        tempLink.click();
        document.body.removeChild(tempLink);

        setTimeout(() => {
          downloadHud.classList.add('hidden');
          downloadBtn.style.display = 'inline-block';
          hudProgress.style.width = '0%';
          hudStatusText.style.color = 'var(--accent)';
        }, 3000);
      }, 2000);
    });
  }
});
