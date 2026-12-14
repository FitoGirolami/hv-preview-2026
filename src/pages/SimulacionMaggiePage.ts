import type { AnimalStatus } from '../types/domain';
import { escapeHtml } from '../lib/html';
import { loadPreviewState } from '../lib/previewStore';

export type SimQuickAction =
  | null
  | 'rescate'
  | 'actualizar'
  | 'adopcion'
  | 'ingreso'
  | 'gasto'
  | 'informe';

const STATUS_LABELS: Record<AnimalStatus, string> = {
  en_recuperacion: 'En recuperación',
  disponible_adopcion: 'Disponible para adopción',
  en_proceso_adopcion: 'En proceso de adopción',
  adoptado: 'Adoptado',
  bajo_cuidado_permanente: 'Bajo cuidado permanente'
};

export function renderSimulacionMaggiePage(activeAction: SimQuickAction, feedback: string | null): string {
  const st = loadPreviewState();

  const actions: { id: Exclude<SimQuickAction, null>; num: string; title: string; desc: string }[] = [
    { id: 'rescate', num: '1', title: 'Registrar un rescate', desc: 'Crea una ficha ilustrativa y prueba vista previa de foto local.' },
    { id: 'actualizar', num: '2', title: 'Actualizar un animal', desc: 'Cambia su etapa entre recuperación, disponible o cuidado.' },
    { id: 'adopcion', num: '3', title: 'Registrar una adopción', desc: 'Marca un animal ilustrativo como «Adoptado» al instante.' },
    { id: 'ingreso', num: '4', title: 'Registrar un ingreso', desc: 'Anota un aporte ficticio agrupado para probar transparencia.' },
    { id: 'gasto', num: '5', title: 'Registrar un gasto', desc: 'Clasifica un gasto ilustrativo en veterinaria, alimento o higiene.' },
    { id: 'informe', num: '6', title: 'Generar informe mensual', desc: 'Actualiza el balance y gráfico en el portal de Transparencia.' }
  ];

  let actionPanel = '';

  if (activeAction === 'rescate') {
    actionPanel = `
      <form id="sim-form-rescate" class="card card--demo-watermark" style="margin-bottom:1.5rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
          <span class="demo-ribbon">Simulación 1 · Registrar un rescate (datos sintéticos)</span>
          <button type="button" class="btn btn--subtle btn--sm" data-sim-close>Cerrar</button>
        </div>
        <div class="grid-2">
          <div class="field">
            <label for="sim-ani-nombre">Nombre ilustrativo</label>
            <input id="sim-ani-nombre" name="nombre" type="text" required placeholder="Ej. Canela (ejemplo)" maxlength="60" />
          </div>
          <div class="field">
            <label for="sim-ani-especie">Especie</label>
            <select id="sim-ani-especie" name="especie">
              <option value="perro">Perro</option>
              <option value="gato">Gato</option>
              <option value="otro">Otro</option>
            </select>
          </div>
          <div class="field">
            <label for="sim-ani-tamano">Tamaño</label>
            <select id="sim-ani-tamano" name="tamano">
              <option value="pequeno">Pequeño</option>
              <option value="mediano" selected>Mediano</option>
              <option value="grande">Grande</option>
            </select>
          </div>
          <div class="field">
            <label for="sim-ani-estado">Estado inicial</label>
            <select id="sim-ani-estado" name="estado">
              <option value="en_recuperacion">En recuperación</option>
              <option value="disponible_adopcion">Disponible para adopción</option>
              <option value="bajo_cuidado_permanente">Bajo cuidado permanente</option>
            </select>
          </div>
        </div>
        <div class="field">
          <label for="sim-ani-personalidad">Descripción breve (ejemplo ilustrativo)</label>
          <input id="sim-ani-personalidad" name="personalidad" type="text" required placeholder="Tranquilo y cariñoso (ejemplo)" maxlength="140" />
        </div>
        <div class="field">
          <label for="sim-ani-foto">Probar carga de fotografía (opcional · solo vista local, no se sube a ningún servidor)</label>
          <input id="sim-ani-foto" name="foto" type="file" accept="image/*" />
        </div>
        <div class="btn-group" style="margin-top:0.5rem;">
          <button type="submit" class="btn btn--primary">Guardar en simulación temporal</button>
        </div>
      </form>`;
  } else if (activeAction === 'actualizar') {
    actionPanel = `
      <form id="sim-form-actualizar" class="card card--demo-watermark" style="margin-bottom:1.5rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
          <span class="demo-ribbon">Simulación 2 · Actualizar estado de un animal</span>
          <button type="button" class="btn btn--subtle btn--sm" data-sim-close>Cerrar</button>
        </div>
        <div class="grid-2">
          <div class="field">
            <label for="sim-upd-id">Seleccionar animal ilustrativo</label>
            <select id="sim-upd-id" name="id">
              ${st.animales
                .map((a) => `<option value="${escapeHtml(a.id)}">${escapeHtml(a.nombre)} (${escapeHtml(STATUS_LABELS[a.estado_adopcion])})</option>`)
                .join('')}
            </select>
          </div>
          <div class="field">
            <label for="sim-upd-estado">Nuevo estado</label>
            <select id="sim-upd-estado" name="estado">
              ${(Object.keys(STATUS_LABELS) as AnimalStatus[])
                .map((k) => `<option value="${k}">${escapeHtml(STATUS_LABELS[k])}</option>`)
                .join('')}
            </select>
          </div>
        </div>
        <div class="btn-group" style="margin-top:0.5rem;">
          <button type="submit" class="btn btn--primary">Actualizar estado en simulación</button>
        </div>
      </form>`;
  } else if (activeAction === 'adopcion') {
    actionPanel = `
      <form id="sim-form-adopcion" class="card card--demo-watermark" style="margin-bottom:1.5rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
          <span class="demo-ribbon">Simulación 3 · Registrar una adopción</span>
          <button type="button" class="btn btn--subtle btn--sm" data-sim-close>Cerrar</button>
        </div>
        <p style="font-size:0.86rem;color:var(--ink-muted);margin:0;">
          Selecciona un animal ilustrativo para pasarlo al estado <strong>Adoptado</strong> (sin ingresar datos personales de adoptantes).
        </p>
        <div class="field">
          <label for="sim-adopt-id">Animal ilustrativo</label>
          <select id="sim-adopt-id" name="id">
            ${st.animales
              .map((a) => `<option value="${escapeHtml(a.id)}">${escapeHtml(a.nombre)} — ${escapeHtml(STATUS_LABELS[a.estado_adopcion])}</option>`)
              .join('')}
          </select>
        </div>
        <div class="btn-group" style="margin-top:0.5rem;">
          <button type="submit" class="btn btn--terracotta">Marcar como «Adoptado» (simulación)</button>
        </div>
      </form>`;
  } else if (activeAction === 'ingreso' || activeAction === 'gasto') {
    const isIngreso = activeAction === 'ingreso';
    actionPanel = `
      <form id="sim-form-movimiento" data-mov-tipo="${isIngreso ? 'ingreso' : 'gasto'}" class="card card--demo-watermark" style="margin-bottom:1.5rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
          <span class="demo-ribbon">Simulación ${isIngreso ? '4 · Registrar un ingreso ficticio' : '5 · Registrar un gasto ficticio'}</span>
          <button type="button" class="btn btn--subtle btn--sm" data-sim-close>Cerrar</button>
        </div>
        <div class="grid-3">
          <div class="field">
            <label for="sim-mov-periodo">Mes (AAAA-MM)</label>
            <input id="sim-mov-periodo" name="periodo" type="month" value="2026-12" required />
          </div>
          <div class="field">
            <label for="sim-mov-cat">Categoría</label>
            <select id="sim-mov-cat" name="categoria">
              ${
                isIngreso
                  ? `<option value="donaciones_particulares">Aportes comunitarios (agrupado)</option>
                     <option value="apadrinamientos">Apadrinamientos (ejemplo)</option>
                     <option value="evento_benefico">Evento solidario (ejemplo)</option>`
                  : `<option value="veterinaria">Atención veterinaria y medicinas</option>
                     <option value="alimentacion">Alimentación</option>
                     <option value="refugio_higiene">Refugio e higiene</option>
                     <option value="esterilizacion">Esterilizaciones</option>`
              }
            </select>
          </div>
          <div class="field">
            <label for="sim-mov-monto">Monto ficticio (USD)</label>
            <input id="sim-mov-monto" name="monto" type="number" min="1" max="50000" step="0.01" required value="${isIngreso ? '120' : '45'}" />
          </div>
        </div>
        <div class="field">
          <label for="sim-mov-desc">Descripción ilustrativa (sin nombres personales)</label>
          <input id="sim-mov-desc" name="descripcion" type="text" required maxlength="120" value="${isIngreso ? 'Ejemplo ilustrativo: aporte agrupado del mes' : 'Ejemplo ilustrativo: consulta veterinaria'}" />
        </div>
        <div class="btn-group" style="margin-top:0.5rem;">
          <button type="submit" class="btn btn--primary">Anotar en simulación temporal</button>
        </div>
      </form>`;
  } else if (activeAction === 'informe') {
    actionPanel = `
      <form id="sim-form-informe" class="card card--demo-watermark" style="margin-bottom:1.5rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
          <span class="demo-ribbon">Simulación 6 · Generar informe mensual ilustrativo</span>
          <button type="button" class="btn btn--subtle btn--sm" data-sim-close>Cerrar</button>
        </div>
        <p style="font-size:0.86rem;color:var(--ink-muted);margin:0;">
          Agrupa automáticamente los ingresos y gastos ficticios del mes elegido y actualiza el gráfico en la sección <a href="#/transparencia">Transparencia</a>.
        </p>
        <div class="field" style="max-width:260px;">
          <label for="sim-inf-periodo">Mes a consolidar</label>
          <input id="sim-inf-periodo" name="periodo" type="month" value="2026-12" required />
        </div>
        <div class="btn-group" style="margin-top:0.5rem;">
          <button type="submit" class="btn btn--terracotta">Generar informe ilustrativo</button>
          <a class="btn btn--outline" href="#/transparencia">Ver resultado en Transparencia</a>
        </div>
      </form>`;
  }

  return `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">Simulación interactiva aislada · Experiencia móvil para Maggie</span>
        <h1>Simulación de las 6 tareas cotidianas</h1>
        <p class="lead">
          Prueba libremente cómo se operará el refugio desde el teléfono sin conocimientos técnicos. No solicita usuario ni contraseña porque es un <strong>entorno demostrativo público 100 % aislado</strong>, sin conexión a datos reales ni al panel administrativo privado.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="notice notice--warn" style="margin-bottom:1.5rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;">
          <div>
            <strong>Simulación segura en memoria temporal (<code>sessionStorage</code>):</strong>
            Todo lo que registres aquí es ficticio, permanece solo en tu navegador actual y se borra al cerrar la pestaña o pulsar «Reiniciar simulación».
          </div>
          <button type="button" class="btn btn--subtle btn--sm" id="sim-reset-btn">Reiniciar simulación</button>
        </div>

        ${
          feedback
            ? `<div class="notice notice--info" role="status" style="margin-bottom:1.25rem;"><strong>Simulación actualizada:</strong> ${escapeHtml(feedback)}</div>`
            : ''
        }

        <div class="maggie-actions-grid" role="group" aria-label="Seis acciones diarias de Maggie">
          ${actions
            .map(
              (act) => `
              <button
                type="button"
                class="maggie-action-card"
                data-sim-action="${act.id}"
                aria-pressed="${activeAction === act.id}"
              >
                <span class="maggie-action-card__num">${act.num}</span>
                <span class="maggie-action-card__title">${escapeHtml(act.title)}</span>
                <span class="maggie-action-card__desc">${escapeHtml(act.desc)}</span>
              </button>`
            )
            .join('')}
        </div>

        ${actionPanel}

        <div class="grid-3" style="margin-top:1.5rem;">
          <article class="kpi">
            <div class="kpi__value">${st.animales.length}</div>
            <div class="kpi__label">Animales ilustrativos en sesión</div>
            <p class="kpi__note"><a href="#/adopciones">Verlos en Adopciones →</a></p>
          </article>
          <article class="kpi">
            <div class="kpi__value">${st.movimientos.length}</div>
            <div class="kpi__label">Movimientos ficticios en sesión</div>
            <p class="kpi__note">Base para probar el informe mensual.</p>
          </article>
          <article class="kpi">
            <div class="kpi__value">${st.informes.length}</div>
            <div class="kpi__label">Informes ilustrativos generados</div>
            <p class="kpi__note"><a href="#/transparencia">Verlos en Transparencia →</a></p>
          </article>
        </div>
      </div>
    </section>
  `;
}
