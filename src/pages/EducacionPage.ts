import { EDUCATION_ARTICLES } from '../data/previewCorpus';
import { escapeHtml } from '../lib/html';

const TOPIC_LABELS: Record<string, string> = {
  all: 'Todos los temas',
  tenencia_responsable: 'Tenencia responsable',
  prevencion_abandono: 'Prevención del abandono',
  esterilizacion: 'Esterilización',
  adopcion_responsable: 'Adopción responsable',
  convivencia_comunitaria: 'Convivencia comunitaria',
  prevencion_maltrato: 'Prevención del maltrato',
  normativa_vigente: 'Normativa vigente',
  denuncia: 'Procedimientos de denuncia'
};

export function renderEducacionPage(selectedTopic: string): string {
  const articles =
    selectedTopic === 'all'
      ? EDUCATION_ARTICLES
      : EDUCATION_ARTICLES.filter((a) => a.tema === selectedTopic);

  return `
    <section class="page-hero page-hero--editorial">
      <div class="container">
        <span class="eyebrow">Biblioteca ciudadana · Bienestar animal</span>
        <h1>Educación para convivir mejor</h1>
        <p class="lead">
          Guías prácticas sobre tenencia responsable, prevención del abandono, esterilización y convivencia respetuosa en Baños de Agua Santa. Las orientaciones veterinarias y jurídicas indican su requisito de revisión profesional.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="filter-bar" role="region" aria-label="Filtro de artículos educativos">
          <div class="field" style="max-width:340px;">
            <label for="edu-topic-select">Filtrar por tema</label>
            <select id="edu-topic-select">
              ${Object.entries(TOPIC_LABELS)
                .map(
                  ([key, label]) =>
                    `<option value="${key}" ${selectedTopic === key ? 'selected' : ''}>${escapeHtml(label)}</option>`
                )
                .join('')}
            </select>
          </div>
          <span style="font-size:0.84rem;color:var(--ink-muted);margin-left:auto;">
            Mostrando ${articles.length} de ${EDUCATION_ARTICLES.length} guías educativas
          </span>
        </div>

        <div class="grid-2">
          ${articles
            .map(
              (art) => `
              <article class="card">
                <div class="badge-row">
                  <span class="badge badge--neutral">${escapeHtml(TOPIC_LABELS[art.tema] ?? art.tema)}</span>
                  ${
                    art.requiere_revision_profesional === 'veterinaria'
                      ? '<span class="badge badge--warn">Revisión veterinaria pendiente</span>'
                      : art.requiere_revision_profesional === 'juridica'
                      ? '<span class="badge badge--warn">Revisión jurídica pendiente</span>'
                      : '<span class="badge badge--ok">Orientación ciudadana</span>'
                  }
                </div>
                <h2 style="font-size:1.5rem;margin-bottom:0.25rem;">${escapeHtml(art.titulo)}</h2>
                <p style="font-weight:500;color:var(--forest);">${escapeHtml(art.resumen)}</p>
                ${art.contenido.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
                <details class="evidence-details">
                  <summary>Fuentes referenciales</summary>
                  <p style="margin:0;">${escapeHtml(art.fuentes.join(' · '))}</p>
                </details>
              </article>`
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}
