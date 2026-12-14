import { VERIFIED_TIMELINE } from '../data/previewCorpus';
import { escapeHtml } from '../lib/html';
import { renderEvidenceBadge } from '../components/evidenceBadge';

export function renderHistoriaPage(onlyDirect: boolean): string {
  const events = onlyDirect ? VERIFIED_TIMELINE.filter((e) => !e.es_contexto) : VERIFIED_TIMELINE;

  return `
    <section class="page-hero page-hero--photo">
      <img class="page-hero__bg" src="./assets/illustrative/paisaje_banos_ilustrativo.webp" alt="" loading="eager" decoding="async" />
      <div class="container">
        <span class="eyebrow">Memoria institucional · Baños de Agua Santa</span>
        <h1>Nuestra historia</h1>
        <p class="lead">
          Un recorrido sereno por los hitos verificados que dan forma al trabajo de Huella Viva, diferenciando siempre el contexto cantonal de las acciones propias de la iniciativa.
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
            Corte documental: 14 de diciembre de 2026
          </span>
        </div>

        <div class="timeline">
          ${events
            .map(
              (ev) => `
              <article class="timeline__item">
                <span class="timeline__dot ${ev.es_contexto ? 'timeline__dot--context' : ''}" aria-hidden="true"></span>
                <div class="timeline__date">${escapeHtml(ev.fecha)}</div>
                <h2 style="font-size:1.5rem;margin-bottom:0.5rem;">${escapeHtml(ev.titulo)}</h2>
                <p>${escapeHtml(ev.descripcion)}</p>
                <details class="evidence-details">
                  <summary>Respaldo documental</summary>
                  <div class="badge-row" style="margin-bottom:0.35rem;">
                    ${renderEvidenceBadge(ev.evidencia, ev.nivel)}
                    ${ev.es_contexto ? '<span class="badge badge--neutral">Contexto normativo cantonal</span>' : '<span class="badge badge--ok">Actividad directa documentada</span>'}
                  </div>
                  ${ev.nota_metodologica ? `<p style="margin:0;">${escapeHtml(ev.nota_metodologica)}</p>` : ''}
                </details>
              </article>`
            )
            .join('')}
        </div>

        <div class="notice notice--info" style="margin-top:2.25rem;">
          <strong>Relato fundacional y archivo fotográfico histórico:</strong>
          El origen exacto de la iniciativa, los testimonios de su equipo y las fotografías históricas se incorporarán una vez completada la entrevista de validación con Maggie.
        </div>

        <div class="btn-group">
          <a class="btn btn--outline" href="#/quienes-somos">Conocer quiénes somos</a>
          <a class="btn btn--subtle" href="#/que-hacemos">Explorar qué hacemos</a>
        </div>
      </div>
    </section>
  `;
}
