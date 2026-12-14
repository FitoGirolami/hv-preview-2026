import type { Locale } from '../types/domain';
import { getDict } from '../lib/i18n';
import { escapeHtml } from '../lib/html';
import { loadPreviewState } from '../lib/previewStore';
import { WORK_AREAS } from '../data/previewCorpus';
import { renderEditorialLandscapeArt } from '../components/icons';
import { renderEvidenceBadge } from '../components/evidenceBadge';

export function renderHomePage(locale: Locale): string {
  const t = getDict(locale);
  const sim = loadPreviewState();
  const availableExamples = sim.animales.filter((a) => a.estado_adopcion === 'disponible_adopcion').slice(0, 3);
  const latestReport = sim.informes[0];

  return `
    <section class="hero">
      <div class="container hero__grid">
        <div>
          <span class="eyebrow">${escapeHtml(t.hero.eyebrow)}</span>
          <h1>${escapeHtml(t.hero.title)}</h1>
          <p class="hero__motto">${escapeHtml(t.hero.motto)}</p>
          <p style="font-size:0.82rem;color:var(--ink-muted);margin-top:-0.75rem;margin-bottom:1.15rem;">
            ${escapeHtml(t.hero.mottoNote)}
          </p>
          <p class="lead">${escapeHtml(t.hero.lead)}</p>
          <div class="btn-group">
            <a class="btn btn--primary" href="#/adopciones">${escapeHtml(t.hero.ctaAdopt)}</a>
            <a class="btn btn--terracotta" href="#/simulacion-panel">${escapeHtml(t.hero.ctaSim)}</a>
            <a class="btn btn--outline" href="#/voluntariado-internacional">${escapeHtml(t.hero.ctaVol)}</a>
          </div>
        </div>
        <div class="editorial-frame">
          <div class="editorial-frame__art">
            ${renderEditorialLandscapeArt(t.hero.frameTitle)}
          </div>
          <div class="editorial-frame__caption">
            <span><strong>${escapeHtml(t.hero.frameTitle)}:</strong> ${escapeHtml(t.hero.frameCaption)}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Líneas de trabajo documentadas</span>
          <h2>Qué hacemos en Baños de Agua Santa</h2>
          <p class="lead">Cada área distingue las actividades respaldadas por fuentes públicas verificables de aquellas pendientes de validación institucional.</p>
        </div>
        <div class="grid-3">
          ${WORK_AREAS.slice(0, 6)
            .map(
              (a) => `
              <article class="card ${a.estado === 'documentado' ? 'card--accent' : 'card--locked'}">
                <div class="badge-row">
                  ${renderEvidenceBadge(a.evidencia, a.nivel)}
                  <span class="badge ${a.estado === 'documentado' ? 'badge--ok' : 'badge--lock'}">
                    ${a.estado === 'documentado' ? 'Documentado' : 'En consolidación'}
                  </span>
                </div>
                <h3>${escapeHtml(a.titulo)}</h3>
                <p>${escapeHtml(a.resumen)}</p>
              </article>`
            )
            .join('')}
        </div>
        <div class="btn-group">
          <a class="btn btn--outline" href="#/que-hacemos">Ver las 8 líneas de acción</a>
          <a class="btn btn--subtle" href="#/nuestra-historia">Recorrer nuestra historia</a>
        </div>
      </div>
    </section>

    <section class="section section--sand">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Catálogo ilustrativo · Adopción responsable</span>
          <h2>Así lucirán los animales disponibles para adopción</h2>
          <p class="lead">Fichas sintéticas de demostración para evaluar filtros, claridad visual y presentación en teléfonos. Ninguna ficha representa un caso real.</p>
        </div>
        <div class="grid-3">
          ${availableExamples
            .map(
              (ani) => `
              <article class="card card--demo-watermark">
                <div class="badge-row">
                  <span class="demo-ribbon">Ejemplo ilustrativo · No es un caso real</span>
                </div>
                <h3>${escapeHtml(ani.nombre)}</h3>
                <p style="font-size:0.86rem;color:var(--ink-muted);margin:0;">
                  ${ani.especie === 'perro' ? 'Perro' : ani.especie === 'gato' ? 'Gato' : 'Otro'} ·
                  ${escapeHtml(ani.edad_aproximada)} ·
                  Tamaño ${ani.tamano === 'pequeno' ? 'pequeño' : ani.tamano}
                </p>
                <p>${escapeHtml(ani.personalidad)}</p>
                <div class="badge-row">
                  <span class="badge badge--ok">Disponible (ejemplo)</span>
                  ${ani.vacunado ? '<span class="badge badge--neutral">Vacunado</span>' : ''}
                  ${ani.esterilizado ? '<span class="badge badge--neutral">Esterilizado</span>' : ''}
                </div>
                <div style="margin-top:auto;padding-top:0.5rem;">
                  <a class="btn btn--outline btn--sm" href="#/adopciones">Ver ficha ilustrativa</a>
                </div>
              </article>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid-2">
          <article class="card card--accent">
            <span class="eyebrow">Cooperación internacional · Nivel A</span>
            <h3>Voluntariado internacional (IB &amp; weltwärts)</h3>
            <p>
              Los portales oficiales de Internationaler Bund e.V. (IB Volunteers Nürnberg) y el programa weltwärts registran a Huella Viva con <strong>2 plazas anuales ofertadas</strong> de 12 meses (ciclos 2026/2027 y 2027/2028; IDs 224066 y 224067).
            </p>
            <p style="font-size:0.85rem;color:var(--ink-muted);">
              Se distinguen rigurosamente las plazas anunciadas de los voluntariados efectivamente realizados. Disponible en español, inglés y alemán.
            </p>
            <div style="margin-top:auto;">
              <a class="btn btn--outline btn--sm" href="#/voluntariado-internacional">Explorar sección trilingüe</a>
            </div>
          </article>

          <article class="card card--terracotta">
            <span class="eyebrow">Transparencia e informes mensuales</span>
            <h3>Rendición de cuentas clara y verificable</h3>
            <p>
              El portal público está diseñado para publicar balances mensuales e ingresos/gastos por categorías únicamente cuando hayan sido aprobados por Huella Viva, protegiendo siempre los datos personales de donantes y adoptantes.
            </p>
            ${
              latestReport
                ? `<div class="notice notice--warn" style="padding:0.75rem 1rem;">
                     <strong>Ejemplo ilustrativo (${escapeHtml(latestReport.periodo)}):</strong>
                     Ingresos ficticios USD ${latestReport.ingresos_usd.toFixed(2)} · Gastos ficticios USD ${latestReport.gastos_usd.toFixed(2)}.
                   </div>`
                : ''
            }
            <div style="margin-top:auto;display:flex;gap:0.65rem;flex-wrap:wrap;">
              <a class="btn btn--outline btn--sm" href="#/transparencia">Ver portal ilustrativo</a>
              <a class="btn btn--terracotta btn--sm" href="#/simulacion-panel">Probar simulación Maggie</a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section section--sand">
      <div class="container">
        <div class="card">
          <span class="eyebrow">Administración pensada para el teléfono</span>
          <h2>Simulación interactiva de las 6 tareas cotidianas de Maggie</h2>
          <p class="lead">
            Prueba en esta vista previa cómo Maggie podrá registrar un rescate, actualizar un animal, registrar una adopción, anotar ingresos o gastos y generar el informe mensual desde el celular en menos de un minuto.
          </p>
          <p style="font-size:0.88rem;color:var(--ink-muted);">
            Esta simulación opera exclusivamente con datos sintéticos temporales en tu navegador (<code>sessionStorage</code>), está completamente aislada y no conecta con datos reales ni con administración real.
          </p>
          <div class="btn-group">
            <a class="btn btn--primary" href="#/simulacion-panel">Abrir simulación interactiva (6 acciones)</a>
            <a class="btn btn--subtle" href="#/como-colaborar">Ver modalidades de colaboración</a>
          </div>
        </div>
      </div>
    </section>
  `;
}
