import { escapeHtml } from '../lib/html';
import { loadPreviewState } from '../lib/previewStore';

const TAG_LABELS = {
  rescate: 'Rescate (ejemplo)',
  recuperacion: 'Recuperación (ejemplo)',
  adopcion_confirmada: 'Adopción confirmada (ejemplo)'
} as const;

const STORY_IMAGES = [
  { lg: './assets/illustrative/animal_nube_ilustrativo.webp', sm: './assets/illustrative/animal_nube_ilustrativo-sm.webp' },
  { lg: './assets/illustrative/animal_sol_ilustrativo.webp', sm: './assets/illustrative/animal_sol_ilustrativo-sm.webp' }
];

export function renderHistoriasPage(): string {
  const st = loadPreviewState();

  return `
    <section class="page-hero page-hero--photo">
      <img class="page-hero__bg" src="./assets/illustrative/compromiso_recuperacion_ilustrativo.webp" alt="" loading="eager" decoding="async" />
      <div class="container">
        <span class="eyebrow">Archivo narrativo · Dignidad y esperanza</span>
        <h1>Historias que dejan huella</h1>
        <p class="lead">
          Relatos de rescate, cuidado clínico y segundas oportunidades contados con sensibilidad y respeto, evitando siempre imágenes explícitas de sufrimiento animal.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="notice notice--warn" style="margin-bottom:2rem;">
          <strong>EJEMPLOS ILUSTRATIVOS · NO SON HISTORIAS REALES:</strong>
          Estas tarjetas demuestran el estilo narrativo y fotográfico editorial previsto. Los casos reales de Huella Viva se publicarán únicamente tras revisión y autorización expresa del equipo.
        </div>

        <div class="grid-2">
          ${st.historias
            .map((h, i) => {
              const img = STORY_IMAGES[i % STORY_IMAGES.length];
              return `
                <article class="editorial-card">
                  <div class="editorial-card__media">
                    <picture>
                      <source media="(max-width: 640px)" srcset="${img.sm}" type="image/webp" />
                      <img src="${img.lg}" alt="Retrato editorial ilustrativo de demostración" loading="lazy" decoding="async" />
                    </picture>
                    <span class="editorial-card__tag">Ejemplo ilustrativo · No es un caso real</span>
                  </div>
                  <div class="editorial-card__body">
                    <div class="badge-row">
                      <span class="badge badge--info">${escapeHtml(TAG_LABELS[h.etiqueta_estado])}</span>
                      <span style="font-size:0.78rem;color:var(--ink-muted);">${escapeHtml(h.fecha_hecho)}</span>
                    </div>
                    <h2 style="font-size:1.55rem;margin-bottom:0.25rem;">${escapeHtml(h.titulo)}</h2>
                    <p style="font-weight:500;color:var(--forest);">${escapeHtml(h.resumen)}</p>
                    <p style="margin:0;">${escapeHtml(h.relato)}</p>
                  </div>
                </article>`;
            })
            .join('')}
        </div>

        <div class="btn-group" style="margin-top:2.25rem;">
          <a class="btn btn--primary" href="#/adopciones">Explorar catálogo ilustrativo</a>
          <a class="btn btn--outline" href="#/como-colaborar">Conocer formas de apoyar</a>
        </div>
      </div>
    </section>
  `;
}
