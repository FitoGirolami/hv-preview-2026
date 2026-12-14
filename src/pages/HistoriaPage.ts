import { VERIFIED_TIMELINE } from '../data/previewCorpus';
import { escapeHtml } from '../lib/html';
import { renderEvidenceBadge } from '../components/evidenceBadge';

export function renderHistoriaPage(onlyDirect: boolean): string {
  const events = onlyDirect ? VERIFIED_TIMELINE.filter((e) => !e.es_contexto) : VERIFIED_TIMELINE;

  return `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">Memoria institucional verificada</span>
        <h1>Nuestra historia</h1>
        <p class="lead">
          Cronología construida exclusivamente con acontecimientos respaldados por fuentes documentales públicas. Los hitos fundacionales pendientes de entrevista directa con Maggie permanecen reservados hasta su validación.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="filter-bar" role="region" aria-label="Filtro de cronología">
          <div style="display:flex;flex-wrap:wrap;gap:0.6rem;align-items:center;">
            <button type="button" class="btn ${!onlyDirect ? 'btn--primary' : 'btn--subtle'} btn--sm" data-timeline-filter="all">
              Toda la cronología (${VERIFIED_TIMELINE.length})
            </button>
            <button type="button" class="btn ${onlyDirect ? 'btn--primary' : 'btn--subtle'} btn--sm" data-timeline-filter="direct">
              Solo hitos directos de Huella Viva (${VERIFIED_TIMELINE.filter((e) => !e.es_contexto).length})
            </button>
          </div>
          <span style="font-size:0.82rem;color:var(--ink-muted);margin-left:auto;">
            Se diferencia el contexto normativo cantonal de las acciones propias de Huella Viva.
          </span>
        </div>

        <div class="timeline">
          ${events
            .map(
              (ev) => `
              <article class="timeline__item">
                <span class="timeline__dot ${ev.es_contexto ? 'timeline__dot--context' : ''}" aria-hidden="true"></span>
                <div class="timeline__date">${escapeHtml(ev.fecha)}</div>
                <div class="badge-row" style="margin-bottom:0.55rem;">
                  ${renderEvidenceBadge(ev.evidencia, ev.nivel)}
                  ${ev.es_contexto ? '<span class="badge badge--neutral">Contexto normativo cantonal</span>' : '<span class="badge badge--ok">Actividad directa documentada</span>'}
                </div>
                <h3>${escapeHtml(ev.titulo)}</h3>
                <p>${escapeHtml(ev.descripcion)}</p>
                ${
                  ev.nota_metodologica
                    ? `<p style="font-size:0.82rem;color:var(--ink-muted);margin:0;"><strong>Nota metodológica:</strong> ${escapeHtml(ev.nota_metodologica)}</p>`
                    : ''
                }
              </article>`
            )
            .join('')}
        </div>

        <div class="notice notice--info" style="margin-top:2rem;">
          <strong>Archivo fotográfico histórico y testimonios:</strong>
          Esta sección incorporará el relato fundacional de Maggie, la fecha exacta de inicio, el archivo fotográfico autorizado y testimonios verificados únicamente tras completar la validación institucional.
        </div>
      </div>
    </section>
  `;
}
