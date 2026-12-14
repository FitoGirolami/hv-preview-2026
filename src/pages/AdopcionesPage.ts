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
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">Catálogo ilustrativo de demostración</span>
        <h1>Adopciones responsables</h1>
        <p class="lead">
          Demostración interactiva del catálogo de animales con filtros por especie, tamaño y estado. Todas las fichas mostradas aquí son <strong>ejemplos sintéticos ilustrativos</strong> (incluidos los cambios que pruebes en la simulación de Maggie).
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="notice notice--warn" style="margin-bottom:1.5rem;">
          <strong>EJEMPLO ILUSTRATIVO · NO SON CASOS REALES:</strong>
          El catálogo definitivo se publicará únicamente cuando Huella Viva cargue y apruebe su censo real junto con fotografías autorizadas. En esta vista previa ningún formulario recopila ni transmite datos personales.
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
            <article class="card card--demo-watermark" style="margin-bottom:2rem;">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;">
                <span class="demo-ribbon">Ficha ilustrativa · No es un caso real</span>
                <button type="button" class="btn btn--subtle btn--sm" data-close-animal>Cerrar ficha</button>
              </div>
              <div class="grid-2" style="align-items:start;">
                <div>
                  ${
                    selected.fotografia_preview
                      ? `<img class="animal-photo" src="${escapeHtml(selected.fotografia_preview)}" alt="Vista previa ilustrativa cargada en sesión local" />`
                      : `<div class="animal-photo" style="display:grid;place-items:center;padding:1.5rem;text-align:center;color:var(--ink-muted);font-size:0.86rem;">
                           Espacio reservado para fotografía autorizada de Huella Viva
                         </div>`
                  }
                </div>
                <div style="display:grid;gap:0.75rem;">
                  <h2 style="margin:0;">${escapeHtml(selected.nombre)}</h2>
                  <div class="badge-row">
                    <span class="badge badge--info">${escapeHtml(STATUS_LABELS[selected.estado_adopcion])}</span>
                    <span class="badge badge--neutral">${selected.especie === 'perro' ? 'Perro' : selected.especie === 'gato' ? 'Gato' : 'Otro'}</span>
                    <span class="badge badge--neutral">${selected.sexo === 'hembra' ? 'Hembra' : selected.sexo === 'macho' ? 'Macho' : 'Sexo sin definir'}</span>
                    <span class="badge badge--neutral">${escapeHtml(selected.edad_aproximada)}</span>
                  </div>
                  <p style="margin:0;"><strong>Personalidad:</strong> ${escapeHtml(selected.personalidad)}</p>
                  <p style="margin:0;"><strong>Historia ilustrativa:</strong> ${escapeHtml(selected.historia)}</p>
                  <p style="margin:0;"><strong>Salud:</strong> ${escapeHtml(selected.estado_salud)} · ${selected.vacunado ? 'Vacunado' : 'Vacunación pendiente'} · ${selected.esterilizado ? 'Esterilizado' : 'Esterilización pendiente'}</p>
                  <p style="margin:0;"><strong>Compatibilidad:</strong> ${escapeHtml(selected.compatibilidad_animales)}</p>
                  <div class="notice notice--info" style="margin-top:0.5rem;">
                    <strong>Solicitud de adopción deshabilitada en vista previa:</strong>
                    Por protección de datos personales, esta demostración pública no recopila ni transmite formularios de adopción. Cuando Huella Viva apruebe el sitio definitivo, se habilitará el proceso oficial de postulación responsable.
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
                    <article class="card card--demo-watermark">
                      ${
                        a.fotografia_preview
                          ? `<img class="animal-photo" src="${escapeHtml(a.fotografia_preview)}" alt="Vista previa ilustrativa" />`
                          : ''
                      }
                      <div class="badge-row">
                        <span class="demo-ribbon">Ejemplo ilustrativo</span>
                        <span class="badge ${a.estado_adopcion === 'disponible_adopcion' ? 'badge--ok' : 'badge--info'}">
                          ${escapeHtml(STATUS_LABELS[a.estado_adopcion])}
                        </span>
                      </div>
                      <h3>${escapeHtml(a.nombre)}</h3>
                      <p style="font-size:0.84rem;color:var(--ink-muted);margin:0;">
                        ${a.especie === 'perro' ? 'Perro' : a.especie === 'gato' ? 'Gato' : 'Otro'} · ${escapeHtml(a.edad_aproximada)} · Tamaño ${a.tamano === 'pequeno' ? 'pequeño' : a.tamano}
                      </p>
                      <p>${escapeHtml(a.personalidad)}</p>
                      <div class="badge-row">
                        ${a.vacunado ? '<span class="badge badge--neutral">Vacunado</span>' : ''}
                        ${a.esterilizado ? '<span class="badge badge--neutral">Esterilizado</span>' : ''}
                      </div>
                      <div style="margin-top:auto;padding-top:0.5rem;">
                        <button type="button" class="btn btn--outline btn--sm" data-open-animal="${escapeHtml(a.id)}">
                          Ver ficha completa
                        </button>
                      </div>
                    </article>`
                  )
                  .join('')}
              </div>`
        }

        <div class="notice notice--info" style="margin-top:2rem;">
          ¿Quieres probar cómo Maggie registra un nuevo rescate o cambia el estado a «Adoptado» y verlo reflejado al instante aquí?
          <a href="#/simulacion-panel" style="font-weight:700;margin-left:0.35rem;">Abrir simulación interactiva →</a>
        </div>
      </div>
    </section>
  `;
}
