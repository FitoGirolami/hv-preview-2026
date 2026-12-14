import type { Locale } from '../types/domain';
import { getDict } from '../lib/i18n';
import { escapeHtml } from '../lib/html';
import { renderMenuIcon } from './icons';

export interface NavItem {
  path: string;
  labelKey: keyof ReturnType<typeof getDict>['nav'];
  inTopBar?: boolean;
}

export const SITE_NAV: NavItem[] = [
  { path: '/', labelKey: 'home', inTopBar: true },
  { path: '/nuestra-historia', labelKey: 'historia', inTopBar: true },
  { path: '/quienes-somos', labelKey: 'quienes' },
  { path: '/que-hacemos', labelKey: 'queHacemos', inTopBar: true },
  { path: '/adopciones', labelKey: 'adopciones', inTopBar: true },
  { path: '/historias', labelKey: 'historias' },
  { path: '/nuestro-impacto', labelKey: 'impacto' },
  { path: '/transparencia', labelKey: 'transparencia', inTopBar: true },
  { path: '/voluntariado-internacional', labelKey: 'voluntariadoInt' },
  { path: '/educacion', labelKey: 'educacion' },
  { path: '/como-colaborar', labelKey: 'colaborar', inTopBar: true },
  { path: '/contacto', labelKey: 'contacto' }
];

export function renderShell(currentPath: string, locale: Locale, mainHtml: string): string {
  const t = getDict(locale);

  const topLinks = SITE_NAV.filter((n) => n.inTopBar)
    .map(
      (item) =>
        `<a href="#${item.path}" ${currentPath === item.path ? 'aria-current="page"' : ''}>${escapeHtml(t.nav[item.labelKey])}</a>`
    )
    .join('');

  const allDrawerLinks = SITE_NAV.map(
    (item) =>
      `<a href="#${item.path}" ${currentPath === item.path ? 'aria-current="page"' : ''}>${escapeHtml(t.nav[item.labelKey])}</a>`
  ).join('');

  const langButtons = (['es', 'en', 'de'] as Locale[])
    .map(
      (code) =>
        `<button type="button" class="lang-btn" data-locale="${code}" aria-pressed="${locale === code}">${code.toUpperCase()}</button>`
    )
    .join('');

  const transNotice =
    t.meta.estado_revision === 'pendiente_revision'
      ? `<div class="container" style="margin-top:0.65rem;">
           <div class="notice notice--warn" role="status">
             <strong>${escapeHtml(t.meta.label)}:</strong> ${escapeHtml(t.meta.nota_revision)}
           </div>
         </div>`
      : '';

  return `
    <a class="skip-link" href="#main-content">${escapeHtml(t.nav.skipToContent)}</a>

    <div class="preprod-banner" role="region" aria-label="Aviso de versión preliminar de demostración">
      <div class="preprod-banner__inner">
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.55rem;">
          <span class="preprod-banner__pill">${escapeHtml(t.previewBanner.badge)}</span>
          <span>${escapeHtml(t.previewBanner.text)}</span>
        </div>
        <div class="preprod-banner__actions">
          <a href="#/simulacion-panel" style="color:#FAF8F4;font-weight:600;white-space:nowrap;">${escapeHtml(t.previewBanner.simLink)}</a>
        </div>
      </div>
    </div>

    <header class="site-header">
      <div class="container site-header__bar">
        <a class="brand" href="#/" aria-label="Huella Viva Baños — Inicio">
          <img class="brand__mark" src="./icon.svg" alt="" width="38" height="38" />
          <span class="brand__text">
            <span class="brand__name">Huella Viva Baños</span>
            <span class="brand__loc">Baños de Agua Santa · Ecuador</span>
          </span>
        </a>

        <nav class="primary-nav" aria-label="Navegación principal">
          ${topLinks}
        </nav>

        <div class="header-actions">
          <div class="lang-switcher" role="group" aria-label="Selector de idioma">
            ${langButtons}
          </div>
          <button
            type="button"
            class="menu-toggle"
            id="menu-toggle-btn"
            aria-expanded="false"
            aria-controls="site-drawer"
            aria-label="${escapeHtml(t.nav.menu)}"
          >
            ${renderMenuIcon()}
          </button>
        </div>
      </div>

      <nav id="site-drawer" class="mobile-drawer" hidden aria-label="Todas las secciones">
        <div class="container">
          <div class="mobile-drawer__grid">
            ${allDrawerLinks}
            <a href="#/simulacion-panel" ${currentPath === '/simulacion-panel' ? 'aria-current="page"' : ''} style="font-weight:700;color:var(--terracotta);">
              ${escapeHtml(t.nav.simulacion)}
            </a>
          </div>
        </div>
      </nav>
    </header>

    ${transNotice}

    <main id="main-content" tabindex="-1">
      ${mainHtml}
    </main>

    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <h3>Huella Viva Baños</h3>
            <p>${escapeHtml(t.footer.about)}</p>
            <p style="font-size:0.8rem;color:#D7C6AA;">${escapeHtml(t.footer.provisional)}</p>
          </div>
          <div>
            <h4>Secciones</h4>
            <ul class="footer-links">
              <li><a href="#/nuestra-historia">${escapeHtml(t.nav.historia)}</a></li>
              <li><a href="#/quienes-somos">${escapeHtml(t.nav.quienes)}</a></li>
              <li><a href="#/que-hacemos">${escapeHtml(t.nav.queHacemos)}</a></li>
              <li><a href="#/adopciones">${escapeHtml(t.nav.adopciones)}</a></li>
              <li><a href="#/historias">${escapeHtml(t.nav.historias)}</a></li>
            </ul>
          </div>
          <div>
            <h4>Transparencia y cooperación</h4>
            <ul class="footer-links">
              <li><a href="#/nuestro-impacto">${escapeHtml(t.nav.impacto)}</a></li>
              <li><a href="#/transparencia">${escapeHtml(t.nav.transparencia)}</a></li>
              <li><a href="#/voluntariado-internacional">${escapeHtml(t.nav.voluntariadoInt)}</a></li>
              <li><a href="#/educacion">${escapeHtml(t.nav.educacion)}</a></li>
            </ul>
          </div>
          <div>
            <h4>Demostración</h4>
            <ul class="footer-links">
              <li><a href="#/como-colaborar">${escapeHtml(t.nav.colaborar)}</a></li>
              <li><a href="#/contacto">${escapeHtml(t.nav.contacto)}</a></li>
              <li><a href="#/simulacion-panel">${escapeHtml(t.nav.simulacion)}</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <div>Baños de Agua Santa, Tungurahua, Ecuador · Prototipo ilustrativo provisional (v0.1.0-preview)</div>
          <div>${escapeHtml(t.footer.rightsNote)}</div>
        </div>
      </div>
    </footer>
  `;
}
