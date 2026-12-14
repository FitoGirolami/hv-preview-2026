import { escapeHtml } from '../lib/html';
import { loadPreviewState } from '../lib/previewStore';

const TAG_LABELS = {
  rescate: 'Rescate (ejemplo)',
  recuperacion: 'En recuperación (ejemplo)',
  adopcion_confirmada: 'Adopción confirmada (ejemplo)'
} as const;

export function renderHistoriasPage(): string {
  const st = loadPreviewState();

  return `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">Archivo narrativo de demostración</span>
        <h1>Historias que dejan huella</h1>
        <p class="lead">
          Espacio editorial para relatar rescates, procesos de recuperación veterinaria y adopciones responsables con dignidad, evitando siempre imágenes explícitas de sufrimiento animal.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="notice notice--warn" style="margin-bottom:1.5rem;">
          <strong>EJEMPLOS ILUSTRATIVOS · NO SON HISTORIAS REALES:</strong>
          Los textos siguientes demuestran la estructura editorial del archivo narrativo. Las historias reales de Huella Viva se publicarán únicamente tras revisión y autorización expresa del equipo.
        </div>

        <div class="grid-2">
          ${st.historias
            .map(
              (h) => `
              <article class="card card--demo-watermark">
                <div class="badge-row">
                  <span class="demo-ribbon">Ejemplo ilustrativo · No es un caso real</span>
                  <span class="badge badge--info">${escapeHtml(TAG_LABELS[h.etiqueta_estado])}</span>
                </div>
                <h2>${escapeHtml(h.titulo)}</h2>
                <p style="font-size:0.82rem;color:var(--ink-muted);margin:0;">Fecha ilustrativa: ${escapeHtml(h.fecha_hecho)}</p>
                <p><strong>${escapeHtml(h.resumen)}</strong></p>
                <p>${escapeHtml(h.relato)}</p>
              </article>`
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}
