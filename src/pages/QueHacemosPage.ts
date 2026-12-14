import { WORK_AREAS } from '../data/previewCorpus';
import { escapeHtml } from '../lib/html';
import { renderEvidenceBadge } from '../components/evidenceBadge';

export function renderQueHacemosPage(): string {
  return `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">Programas y líneas de trabajo</span>
        <h1>Qué hacemos</h1>
        <p class="lead">
          Ocho líneas de acción estructuradas para el sitio institucional. Se señalan con claridad las áreas ya respaldadas documentalmente y aquellas en proceso de validación de alcance.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid-2">
          ${WORK_AREAS.map(
            (area) => `
            <article class="card ${area.estado === 'documentado' ? 'card--accent' : 'card--locked'}">
              <div class="badge-row">
                ${renderEvidenceBadge(area.evidencia, area.nivel)}
                <span class="badge ${area.estado === 'documentado' ? 'badge--ok' : 'badge--lock'}">
                  ${area.estado === 'documentado' ? 'Actividad documentada' : 'Pendiente de validación de alcance'}
                </span>
              </div>
              <h2>${escapeHtml(area.titulo)}</h2>
              <p>${escapeHtml(area.resumen)}</p>
            </article>`
          ).join('')}
        </div>

        <div class="btn-group">
          <a class="btn btn--primary" href="#/adopciones">Ver catálogo ilustrativo de adopciones</a>
          <a class="btn btn--outline" href="#/educacion">Explorar biblioteca educativa</a>
        </div>
      </div>
    </section>
  `;
}
