import { WORK_AREAS } from '../data/previewCorpus';
import { escapeHtml } from '../lib/html';
import { renderEvidenceBadge } from '../components/evidenceBadge';

export function renderQueHacemosPage(): string {
  return `
    <section class="page-hero page-hero--photo">
      <img class="page-hero__bg" src="./assets/illustrative/compromiso_rescate_ilustrativo.webp" alt="" loading="eager" decoding="async" />
      <div class="container">
        <span class="eyebrow">Líneas de trabajo y programas</span>
        <h1>Qué hacemos</h1>
        <p class="lead">
          El trabajo de Huella Viva combina atención directa a los animales, jornadas de adopción responsable, sensibilización comunitaria y cooperación internacional.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid-2">
          ${WORK_AREAS.map(
            (area) => `
            <article class="card ${area.estado === 'documentado' ? 'card--accent' : 'card--locked'}">
              <h2 style="font-size:1.5rem;margin-bottom:0.25rem;">${escapeHtml(area.titulo)}</h2>
              <p>${escapeHtml(area.resumen)}</p>
              <details class="evidence-details">
                <summary>Respaldo documental</summary>
                <div class="badge-row">
                  ${renderEvidenceBadge(area.evidencia, area.nivel)}
                  <span class="badge ${area.estado === 'documentado' ? 'badge--ok' : 'badge--lock'}">
                    ${area.estado === 'documentado' ? 'Actividad documentada' : 'Alcance pendiente de validación'}
                  </span>
                </div>
              </details>
            </article>`
          ).join('')}
        </div>

        <div class="btn-group" style="margin-top:2.25rem;">
          <a class="btn btn--primary" href="#/adopciones">Ver adopciones responsables</a>
          <a class="btn btn--outline" href="#/educacion">Explorar educación y bienestar</a>
        </div>
      </div>
    </section>
  `;
}
