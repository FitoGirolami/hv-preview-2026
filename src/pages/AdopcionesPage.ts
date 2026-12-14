import type { AnimalStatus } from '../types/domain';
import { escapeHtml } from '../lib/html';
import { loadPreviewState } from '../lib/previewStore';

export interface AdoptionFilters {
  especie: string;
  tamano: string;
  estado: string;
  selectedId: string | null;
}

const STATUS_LABELS: Record<AnimalStatus, string> = {
  en_recuperacion: 'En recuperación',
  disponible_adopcion: 'Disponible para adopción',
  en_proceso_adopcion: 'En proceso de adopción',
  adoptado: 'Adoptado',
  bajo_cuidado_permanente: 'Bajo cuidado permanente'
};

export function renderAdopcionesPage(filters: AdoptionFilters): string {
  const st = loadPreviewState();
  const filtered = st.animales.filter((a) => {
    if (filters.especie !== 'all' && a.especie !== filters.especie) return false;
    if (filters.tamano !== 'all' && a.tamano !== filters.tamano) return false;
    if (filters.estado !== 'all' && a.estado_adopcion !== filters.estado) return false;
    return true;
  });

  const selected = filters.selectedId ? st.animales.find((a) => a.id === filters.selectedId) : null;

  return `
    <section class="page-hero page-hero--photo">
      <img
        class="page-hero__bg"
        src="./assets/illustrative/compromiso_adopcion_ilustrativo.webp"
        alt=""
        loading="eager"
        decoding="async"
      />
      <div class="container">
        <span class="eyebrow">Adopción responsable · Catálogo demostrativo</span>
        <h1>Encuentra un vínculo para toda la vida</h1>
        <p class="lead">
          Explora cómo presentaremos cada ficha individual con fotografía protagonista, historia y estado sanitario validado. Todas las fichas visibles aquí son <strong>ejemplos ilustrativos sintéticos</strong>.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="notice notice--warn" style="margin-bottom:1.75rem;">
          <strong>EJEMPLOS ILUSTRATIVOS · NO SON CASOS REALES:</strong>
          El catálogo definitivo se publicará únicamente cuando Huella Viva valide su censo actual y autorice las fotografías originales de cada animal. En esta vista previa ningún formulario recopila datos personales.
        </div>

        <form class="filter-bar" id="adoption-filter-form" aria-label="Filtros del catálogo ilustrativo">
          <div class="field">
            <label for="flt-especie">Especie</label>
            <select id="flt-especie" name="especie">
              <option value="all" ${filters.especie === 'all' ? 'selected' : ''}>Todas</option>
              <option value="perro" ${filters.especie === 'perro' ? 'selected' : ''}>Perro</option>
              <option value="gato" ${filters.especie === 'gato' ? 'selected' : ''}>Gato</option>
              <option value="otro" ${filters.especie === 'otro' ? 'selected' : ''}>Otro</option>
            </select>
          </div>
          <div class="field">
            <label for="flt-tamano">Tamaño</label>
            <select id="flt-tamano" name="tamano">
              <option value="all" ${filters.tamano === 'all' ? 'selected' : ''}>Todos</option>
              <option value="pequeno" ${filters.tamano === 'pequeno' ? 'selected' : ''}>Pequeño</option>
              <option value="mediano" ${filters.tamano === 'mediano' ? 'selected' : ''}>Mediano</option>
              <option value="grande" ${filters.tamano === 'grande' ? 'selected' : ''}>Grande</option>
            </select>
          </div>
          <div class="field">
            <label for="flt-estado">Estado</label>
            <select id="flt-estado" name="estado">
              <option value="all" ${filters.estado === 'all' ? 'selected' : ''}>Todos los estados</option>
              ${(Object.keys(STATUS_LABELS) as AnimalStatus[])
                .map(
                  (k) =>
                    `<option value="${k}" ${filters.estado === k ? 'selected' : ''}>${escapeHtml(STATUS_LABELS[k])}</option>`
                )
                .join('')}
            </select>
          </div>
          <div>
            <button type="button" class="btn btn--subtle btn--sm" id="reset-adoption-filters">Limpiar filtros</button>
          </div>
        </form>

        ${
          selected
            ? `
            <article class="card" style="margin-bottom:2.25rem;padding:clamp(1.4rem,3vw,2.25rem);border-color:var(--turquoise);">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;margin-bottom:0.5rem;">
                <span class="demo-ribbon">Ficha ilustrativa · No es un animal real</span>
                <button type="button" class="btn btn--subtle btn--sm" data-close-animal>Cerrar ficha</button>
              </div>
              <div class="grid-2" style="align-items:start;gap:2rem;">
                <div>
                  ${
                    selected.fotografia_preview
                      ? `<figure class="photo-figure">
                           <img class="photo-figure__img" src="${escapeHtml(selected.fotografia_preview)}" alt="Retrato ilustrativo de demostración" loading="lazy" decoding="async" />
                           <figcaption class="photo-figure__cap">Retrato ilustrativo de dirección artística · Reservado para fotografía real autorizada.</figcaption>
                         </figure>`
                      : `<div class="animal-photo" style="display:grid;place-items:center;padding:1.5rem;text-align:center;color:var(--ink-muted);font-size:0.86rem;">
                           Espacio reservado para fotografía autorizada de Huella Viva
                         </div>`
                  }
                  <div class="animal-gallery-strip" aria-label="Galería prevista de la ficha">
                    ${
                      selected.fotografia_preview
                        ? `<div class="animal-gallery-thumb"><img src="${escapeHtml(selected.fotografia_preview)}" alt="" loading="lazy" /></div>`
                        : `<div class="animal-gallery-thumb">Foto 1</div>`
                    }
                    <div class="animal-gallery-thumb">Galería · foto 2<br/>(pendiente)</div>
                    <div class="animal-gallery-thumb">Galería · foto 3<br/>(pendiente)</div>
                  </div>
                </div>

                <div style="display:grid;gap:0.9rem;">
                  <div>
                    <span class="badge badge--ok" style="margin-bottom:0.5rem;">${escapeHtml(STATUS_LABELS[selected.estado_adopcion])}</span>
                    <h2 style="margin:0;">${escapeHtml(selected.nombre)}</h2>
                  </div>

                  <div class="badge-row">
                    <span class="badge badge--neutral">${selected.especie === 'perro' ? 'Perro' : selected.especie === 'gato' ? 'Gato' : 'Otro'}</span>
                    <span class="badge badge--neutral">${selected.sexo === 'hembra' ? 'Hembra' : selected.sexo === 'macho' ? 'Macho' : 'Sexo por definir'}</span>
                    <span class="badge badge--neutral">${escapeHtml(selected.edad_aproximada)}</span>
                    <span class="badge badge--neutral">Tamaño ${selected.tamano === 'pequeno' ? 'pequeño' : selected.tamano}</span>
                  </div>

                  <div>
                    <h3 style="font-size:1.15rem;margin-bottom:0.25rem;">Personalidad e historia</h3>
                    <p style="margin-bottom:0.5rem;">${escapeHtml(selected.personalidad)}</p>
                    <p style="margin:0;">${escapeHtml(selected.historia)}</p>
                  </div>

                  <div class="card card--sand" style="padding:1rem 1.15rem;gap:0.45rem;">
                    <h4 style="margin:0;color:var(--forest);">Información sanitaria (ejemplo)</h4>
                    <p style="margin:0;font-size:0.88rem;">
                      <strong>Estado:</strong> ${escapeHtml(selected.estado_salud)} ·
                      <strong>Vacunación:</strong> ${selected.vacunado ? 'Informada' : 'Pendiente'} ·
                      <strong>Esterilización:</strong> ${selected.esterilizado ? 'Informada' : 'Pendiente'}
                    </p>
                    <p style="margin:0;font-size:0.86rem;"><strong>Compatibilidad:</strong> ${escapeHtml(selected.compatibilidad_animales)}</p>
                  </div>

                  <div style="display:flex;flex-wrap:wrap;gap:0.75rem;align-items:center;">
                    <button type="button" class="btn btn--primary" disabled aria-disabled="true">
                      Contactar para adopción (canal pendiente de autorización)
                    </button>
                  </div>

                  <div class="notice notice--info" style="margin:0;">
                    <strong>Solicitud de adopción deshabilitada en vista previa:</strong>
                    Por protección de datos personales, esta demostración pública no recopila ni transmite solicitudes. El botón de contacto autorizado se activará tras la aprobación institucional de Huella Viva.
                  </div>
                </div>
              </div>
            </article>`
            : ''
        }

        ${
          filtered.length === 0
            ? `<div class="notice notice--info">No hay ejemplos ilustrativos que coincidan con los filtros seleccionados.</div>`
            : `<div class="grid-3">
                ${filtered
                  .map(
                    (a) => `
                    <article class="animal-card">
                      <div class="animal-card__media">
                        ${
                          a.fotografia_preview
                            ? `<img src="${escapeHtml(a.fotografia_preview)}" alt="Retrato ilustrativo de demostración" loading="lazy" decoding="async" />`
                            : `<div style="height:100%;display:grid;place-items:center;padding:1.25rem;text-align:center;color:var(--ink-muted);font-size:0.82rem;">Espacio para fotografía autorizada</div>`
                        }
                        <span class="animal-card__status">${escapeHtml(STATUS_LABELS[a.estado_adopcion])}</span>
                        <span class="animal-card__demo-cap">Ejemplo ilustrativo · No es un caso real</span>
                      </div>
                      <div class="animal-card__body">
                        <h3 style="margin:0;">${escapeHtml(a.nombre)}</h3>
                        <p style="font-size:0.84rem;color:var(--ink-muted);margin:0;">
                          ${a.especie === 'perro' ? 'Perro' : a.especie === 'gato' ? 'Gato' : 'Otro'} · ${escapeHtml(a.edad_aproximada)} · Tamaño ${a.tamano === 'pequeno' ? 'pequeño' : a.tamano}
                        </p>
                        <p style="font-size:0.92rem;margin:0;">${escapeHtml(a.personalidad)}</p>
                        <div class="badge-row" style="margin-top:0.25rem;">
                          ${a.vacunado ? '<span class="badge badge--ok">Vacunado (ej.)</span>' : ''}
                          ${a.esterilizado ? '<span class="badge badge--ok">Esterilizado (ej.)</span>' : ''}
                        </div>
                        <div style="margin-top:auto;padding-top:0.65rem;">
                          <button type="button" class="btn btn--outline btn--sm" data-open-animal="${escapeHtml(a.id)}">
                            Conocer ficha completa
                          </button>
                        </div>
                      </div>
                    </article>`
                  )
                  .join('')}
              </div>`
        }

        <div class="notice notice--info" style="margin-top:2.25rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;">
          <span>¿Quieres probar cómo Maggie añade un nuevo rescate o marca una adopción desde el teléfono?</span>
          <a class="btn btn--outline btn--sm" href="#/simulacion-panel">Probar simulación móvil →</a>
        </div>
      </div>
    </section>
  `;
}
