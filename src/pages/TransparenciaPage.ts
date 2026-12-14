import { escapeHtml } from '../lib/html';
import { loadPreviewState } from '../lib/previewStore';

const CAT_LABELS: Record<string, string> = {
  veterinaria: 'Atención veterinaria y medicinas',
  alimentacion: 'Alimentación',
  refugio_higiene: 'Refugio, higiene e insumos',
  esterilizacion: 'Esterilizaciones',
  transporte: 'Transporte y traslados',
  otros: 'Otros gastos operativos'
};

export function renderTransparenciaPage(): string {
  const st = loadPreviewState();
  const latest = st.informes[0];

  const catEntries = latest ? Object.entries(latest.gastos_por_categoria) : [];
  const maxCat = Math.max(1, ...catEntries.map(([, v]) => v));

  return `
    <section class="page-hero page-hero--editorial">
      <div class="container">
        <span class="eyebrow">Transparencia y rendición de cuentas</span>
        <h1>La confianza se construye con hechos.</h1>
        <p class="lead">
          Portal preparado para publicar balances mensuales y anuales con ingresos agrupados, distribución de gastos por cuidado animal y donaciones en especie, protegiendo siempre los datos personales de donantes y adoptantes.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <p class="eyebrow">Informe de ejemplo</p>

        ${
          latest
            ? `
            <div class="grid-3" style="margin-bottom:2rem;">
              <article class="kpi card--demo-watermark">
                <span class="demo-ribbon" style="margin-bottom:0.5rem;">Período de ejemplo (${escapeHtml(latest.periodo)})</span>
                <div class="kpi__value">USD ${latest.ingresos_usd.toFixed(2)}</div>
                <div class="kpi__label">Ingresos</div>
                <p class="kpi__note">Aportes agrupados sin exponer identidad personal.</p>
              </article>
              <article class="kpi card--demo-watermark">
                <span class="demo-ribbon" style="margin-bottom:0.5rem;">Período de ejemplo (${escapeHtml(latest.periodo)})</span>
                <div class="kpi__value">USD ${latest.gastos_usd.toFixed(2)}</div>
                <div class="kpi__label">Gastos</div>
                <p class="kpi__note">Clasificados por áreas de bienestar animal.</p>
              </article>
              <article class="kpi card--demo-watermark">
                <span class="demo-ribbon" style="margin-bottom:0.5rem;">Período de ejemplo (${escapeHtml(latest.periodo)})</span>
                <div class="kpi__value">USD ${(latest.ingresos_usd - latest.gastos_usd).toFixed(2)}</div>
                <div class="kpi__label">Saldo del período</div>
                <p class="kpi__note">Actualizado automáticamente desde la simulación.</p>
              </article>
            </div>

            <div class="grid-2" style="margin-bottom:2rem;">
              <article class="card card--demo-watermark">
                <span class="demo-ribbon" style="align-self:flex-start;">Distribución mensual</span>
                <h2 style="font-size:1.55rem;">Distribución de gastos (${escapeHtml(latest.periodo)})</h2>
                ${
                  catEntries.length === 0
                    ? '<p>Sin gastos registrados en el período simulado.</p>'
                    : catEntries
                        .map(([cat, val]) => {
                          const pct = Math.round((val / maxCat) * 100);
                          return `
                            <div class="bar-row">
                              <div class="bar-row__head">
                                <span>${escapeHtml(CAT_LABELS[cat] ?? cat)}</span>
                                <strong>USD ${val.toFixed(2)}</strong>
                              </div>
                              <div class="bar-track" role="img" aria-label="${escapeHtml(CAT_LABELS[cat] ?? cat)}: USD ${val.toFixed(2)}">
                                <div class="bar-fill" style="width:${pct}%"></div>
                              </div>
                            </div>`;
                        })
                        .join('')
                }
              </article>

              <article class="card">
                <span class="badge badge--info" style="align-self:flex-start;">Resumen mensual</span>
                <h2 style="font-size:1.55rem;">Donaciones en especie y trazabilidad</h2>
                <p><strong>Donaciones en especie (ejemplo):</strong> ${escapeHtml(latest.donaciones_especie_resumen)}</p>
                <p><strong>Indicadores de sesión:</strong> ${latest.animales_simulados} animales · ${latest.esterilizaciones_simuladas} con esterilización marcada · ${latest.adopciones_simuladas} adopciones.</p>
                <p style="font-size:0.84rem;color:var(--ink-muted);margin:0;">
                  Cada aporte cuenta.
                </p>
              </article>
            </div>`
            : ''
        }

        <h2 style="font-size:1.55rem;margin-bottom:0.85rem;">Informes de ejemplo</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Período</th>
                <th>Título</th>
                <th>Ingresos (USD)</th>
                <th>Gastos (USD)</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              ${st.informes
                .map(
                  (r) => `
                  <tr>
                    <td><strong>${escapeHtml(r.periodo)}</strong></td>
                    <td>${escapeHtml(r.titulo)}</td>
                    <td>USD ${r.ingresos_usd.toFixed(2)}</td>
                    <td>USD ${r.gastos_usd.toFixed(2)}</td>
                    <td><span class="badge badge--warn">Ejemplo</span></td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>

        <div class="notice notice--info" style="margin-top:2rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;">
          <span>¿Quieres probar cómo Maggie registra un gasto y genera el informe mensual desde el teléfono?</span>
          <a class="btn btn--outline btn--sm" href="#/simulacion-panel">Probar simulación móvil →</a>
        </div>
      </div>
    </section>
  `;
}
