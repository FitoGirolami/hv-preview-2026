import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';

import type { AnimalStatus, Locale } from './types/domain';
import { getSavedLocale, saveLocale } from './lib/i18n';
import {
  resetPreviewState,
  simAddAnimal,
  simAddMovement,
  simGenerateMonthlyReport,
  simUpdateAnimalStatus
} from './lib/previewStore';
import { renderShell } from './components/shell';
import { renderHomePage } from './pages/HomePage';
import { renderHistoriaPage } from './pages/HistoriaPage';
import { renderQuienesSomosPage } from './pages/QuienesSomosPage';
import { renderQueHacemosPage } from './pages/QueHacemosPage';
import { renderAdopcionesPage, type AdoptionFilters } from './pages/AdopcionesPage';
import { renderHistoriasPage } from './pages/HistoriasPage';
import { renderImpactoPage } from './pages/ImpactoPage';
import { renderTransparenciaPage } from './pages/TransparenciaPage';
import { renderVoluntariadoIntPage } from './pages/VoluntariadoIntPage';
import { renderEducacionPage } from './pages/EducacionPage';
import { renderColaborarPage } from './pages/ColaborarPage';
import { renderContactoPage } from './pages/ContactoPage';
import { renderSimulacionMaggiePage, type SimQuickAction } from './pages/SimulacionMaggiePage';

let currentLocale: Locale = getSavedLocale();
let timelineOnlyDirect = false;
let impactPeriod: 'historico' | '2026' = 'historico';
let eduTopic = 'all';
let adoptionFilters: AdoptionFilters = {
  especie: 'all',
  tamano: 'all',
  estado: 'all',
  selectedId: null
};
let simAction: SimQuickAction = null;
let simFeedback: string | null = null;
let lastRoute = '/';

function getRoute(): string {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  return raw.startsWith('/') ? raw : `/${raw}`;
}

function renderPage(path: string): string {
  switch (path) {
    case '/':
      return renderHomePage(currentLocale);
    case '/nuestra-historia':
      return renderHistoriaPage(timelineOnlyDirect);
    case '/quienes-somos':
      return renderQuienesSomosPage();
    case '/que-hacemos':
      return renderQueHacemosPage();
    case '/adopciones':
      return renderAdopcionesPage(adoptionFilters);
    case '/historias':
      return renderHistoriasPage();
    case '/nuestro-impacto':
      return renderImpactoPage(impactPeriod);
    case '/transparencia':
      return renderTransparenciaPage();
    case '/voluntariado-internacional':
      return renderVoluntariadoIntPage(currentLocale);
    case '/educacion':
      return renderEducacionPage(eduTopic);
    case '/como-colaborar':
      return renderColaborarPage();
    case '/contacto':
      return renderContactoPage();
    case '/simulacion-panel':
      return renderSimulacionMaggiePage(simAction, simFeedback);
    default:
      return renderHomePage(currentLocale);
  }
}

function render(): void {
  const path = getRoute();

  if (path !== lastRoute) {
    if (lastRoute === '/adopciones') {
      adoptionFilters = { especie: 'all', tamano: 'all', estado: 'all', selectedId: null };
    }
    if (lastRoute === '/simulacion-panel') {
      simAction = null;
      simFeedback = null;
    }
    lastRoute = path;
    window.scrollTo({ top: 0 });
  }

  document.documentElement.lang = currentLocale;
  document.title = 'Huella Viva — Vista previa';

  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = renderShell(path, currentLocale, renderPage(path));
  bindEvents();
}

function bindEvents(): void {
  // Menú móvil
  const menuBtn = document.getElementById('menu-toggle-btn');
  const drawer = document.getElementById('site-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = !drawer.hasAttribute('hidden');
      if (open) {
        drawer.setAttribute('hidden', '');
        menuBtn.setAttribute('aria-expanded', 'false');
      } else {
        drawer.removeAttribute('hidden');
        menuBtn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  // Selector de idioma ES / EN / DE
  document.querySelectorAll<HTMLButtonElement>('[data-locale]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const loc = btn.dataset.locale as Locale;
      if (loc === 'es' || loc === 'en' || loc === 'de') {
        currentLocale = loc;
        saveLocale(loc);
        render();
      }
    });
  });

  // Filtros de cronología
  document.querySelectorAll<HTMLButtonElement>('[data-timeline-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      timelineOnlyDirect = btn.dataset.timelineFilter === 'direct';
      render();
    });
  });

  // Filtros de impacto
  document.querySelectorAll<HTMLButtonElement>('[data-impact-period]').forEach((btn) => {
    btn.addEventListener('click', () => {
      impactPeriod = btn.dataset.impactPeriod === '2026' ? '2026' : 'historico';
      render();
    });
  });

  // Filtro educativo
  const eduSel = document.getElementById('edu-topic-select') as HTMLSelectElement | null;
  if (eduSel) {
    eduSel.addEventListener('change', () => {
      eduTopic = eduSel.value;
      render();
    });
  }

  // Filtros de adopciones
  const fltForm = document.getElementById('adoption-filter-form');
  if (fltForm) {
    fltForm.addEventListener('change', () => {
      const esp = (document.getElementById('flt-especie') as HTMLSelectElement | null)?.value ?? 'all';
      const tam = (document.getElementById('flt-tamano') as HTMLSelectElement | null)?.value ?? 'all';
      const est = (document.getElementById('flt-estado') as HTMLSelectElement | null)?.value ?? 'all';
      adoptionFilters = { ...adoptionFilters, especie: esp, tamano: tam, estado: est };
      render();
    });
  }

  document.getElementById('reset-adoption-filters')?.addEventListener('click', () => {
    adoptionFilters = { especie: 'all', tamano: 'all', estado: 'all', selectedId: null };
    render();
  });

  document.querySelectorAll<HTMLButtonElement>('[data-open-animal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      adoptionFilters = { ...adoptionFilters, selectedId: btn.dataset.openAnimal ?? null };
      render();
    });
  });

  document.querySelector('[data-close-animal]')?.addEventListener('click', () => {
    adoptionFilters = { ...adoptionFilters, selectedId: null };
    render();
  });

  // Simulación de Maggie (6 acciones aisladas)
  document.querySelectorAll<HTMLButtonElement>('[data-sim-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.simAction as SimQuickAction;
      simAction = simAction === next ? null : next;
      simFeedback = null;
      render();
    });
  });

  document.querySelector('[data-sim-close]')?.addEventListener('click', () => {
    simAction = null;
    render();
  });

  document.getElementById('sim-reset-btn')?.addEventListener('click', () => {
    resetPreviewState();
    simAction = null;
    simFeedback = 'Datos sintéticos restablecidos al estado ilustrativo inicial.';
    render();
  });

  // 1. Registrar rescate simulado
  const rescateForm = document.getElementById('sim-form-rescate') as HTMLFormElement | null;
  if (rescateForm) {
    rescateForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(rescateForm);
      const nombre = String(fd.get('nombre') ?? '').trim();
      const especie = String(fd.get('especie') ?? 'perro') as 'perro' | 'gato' | 'otro';
      const tamano = String(fd.get('tamano') ?? 'mediano') as 'pequeno' | 'mediano' | 'grande';
      const estado = String(fd.get('estado') ?? 'en_recuperacion') as AnimalStatus;
      const personalidad = String(fd.get('personalidad') ?? '').trim();
      const fileInput = document.getElementById('sim-ani-foto') as HTMLInputElement | null;
      const file = fileInput?.files?.[0];

      const commit = (photoDataUrl?: string) => {
        simAddAnimal({
          nombre,
          especie,
          sexo: 'no_especificado',
          edad_aproximada: 'Dato ilustrativo',
          tamano,
          personalidad,
          historia: 'EJEMPLO SIMULADO EN SESIÓN LOCAL (NO ES UN CASO REAL).',
          estado_salud: 'Evaluación ilustrativa',
          esterilizado: false,
          vacunado: false,
          compatibilidad_animales: 'Por definir (ejemplo)',
          estado_adopcion: estado,
          fotografia_preview: photoDataUrl
        });
        simAction = null;
        simFeedback = `Se agregó el ejemplo simulado «${nombre}» al catálogo temporal de Adopciones.`;
        render();
      };

      if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = () => commit(typeof reader.result === 'string' ? reader.result : undefined);
        reader.onerror = () => commit(undefined);
        reader.readAsDataURL(file);
      } else {
        commit(undefined);
      }
    });
  }

  // 2. Actualizar estado simulado
  const updForm = document.getElementById('sim-form-actualizar') as HTMLFormElement | null;
  if (updForm) {
    updForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(updForm);
      const id = String(fd.get('id') ?? '');
      const estado = String(fd.get('estado') ?? 'disponible_adopcion') as AnimalStatus;
      simUpdateAnimalStatus(id, estado);
      simAction = null;
      simFeedback = 'Estado actualizado en el catálogo ilustrativo de esta sesión.';
      render();
    });
  }

  // 3. Registrar adopción simulada
  const adoptForm = document.getElementById('sim-form-adopcion') as HTMLFormElement | null;
  if (adoptForm) {
    adoptForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(adoptForm);
      const id = String(fd.get('id') ?? '');
      simUpdateAnimalStatus(id, 'adoptado');
      simAction = null;
      simFeedback = 'Animal ilustrativo marcado como «Adoptado» en esta sesión temporal.';
      render();
    });
  }

  // 4 & 5. Registrar ingreso o gasto simulado
  const movForm = document.getElementById('sim-form-movimiento') as HTMLFormElement | null;
  if (movForm) {
    movForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(movForm);
      const tipo = movForm.dataset.movTipo === 'ingreso' ? 'ingreso' : 'gasto';
      const periodo = String(fd.get('periodo') ?? '2026-12');
      const categoria = String(fd.get('categoria') ?? 'otros');
      const monto = Number(fd.get('monto') ?? 0);
      const descripcion = String(fd.get('descripcion') ?? '').trim();
      if (!Number.isFinite(monto) || monto <= 0) return;

      simAddMovement({ tipo, periodo, categoria, monto_usd: monto, descripcion });
      simAction = null;
      simFeedback = `${tipo === 'ingreso' ? 'Ingreso' : 'Gasto'} ilustrativo de USD ${monto.toFixed(2)} registrado para ${periodo}. Ahora puedes generar el informe mensual.`;
      render();
    });
  }

  // 6. Generar informe mensual simulado
  const infForm = document.getElementById('sim-form-informe') as HTMLFormElement | null;
  if (infForm) {
    infForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(infForm);
      const periodo = String(fd.get('periodo') ?? '2026-12');
      simGenerateMonthlyReport(periodo);
      simAction = null;
      simFeedback = `Informe ilustrativo ${periodo} generado. Ya puedes revisar el balance y los gráficos en la sección Transparencia.`;
      render();
    });
  }
}

window.addEventListener('hashchange', render);
render();

// Registro seguro del Service Worker aislado al ámbito /hv-preview-2026/
if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
  window.addEventListener('load', () => {
    const scope = window.location.pathname.startsWith('/hv-preview-2026/') ? '/hv-preview-2026/' : './';
    navigator.serviceWorker.register('./sw.js', { scope }).catch(() => undefined);
  });
}
