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
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">Biblioteca ciudadana de bienestar animal</span>
        <h1>Educación y bienestar animal</h1>
        <p class="lead">
          Guías informativas sobre tenencia responsable, convivencia en Baños de Agua Santa, prevención del maltrato y normativa cantonal. Los contenidos veterinarios y jurídicos indican expresamente su requisito de revisión profesional.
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
                      ? '<span class="badge badge--warn">Pendiente revisión veterinaria</span>'
                      : art.requiere_revision_profesional === 'juridica'
                      ? '<span class="badge badge--warn">Pendiente revisión jurídica</span>'
                      : '<span class="badge badge--ok">Orientación ciudadana</span>'
                  }
                </div>
                <h2>${escapeHtml(art.titulo)}</h2>
                <p><strong>${escapeHtml(art.resumen)}</strong></p>
                ${art.contenido.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
                <p style="font-size:0.8rem;color:var(--ink-muted);margin:auto 0 0;">
                  <strong>Fuentes referenciales:</strong> ${escapeHtml(art.fuentes.join(' · '))}
                </p>
              </article>`
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}
