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
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">Portal demostrativo de rendición de cuentas</span>
        <h1>Transparencia</h1>
        <p class="lead">
          Modelo de portal público para publicar informes mensuales y anuales con ingresos agrupados, gastos por categoría y donaciones en especie, resguardando siempre la privacidad de donantes y adoptantes.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="notice notice--warn" style="margin-bottom:1.5rem;">
          <strong>EJEMPLO ILUSTRATIVO · CIFRAS FICTICIAS:</strong>
          Los balances y gráficos mostrados abajo provienen exclusivamente de la simulación temporal de demostración y <strong>no representan ingresos ni gastos reales de Huella Viva</strong>. La ausencia de informes públicos previos no implica irregularidad alguna.
        </div>

        ${
          latest
            ? `
            <div class="grid-3" style="margin-bottom:2rem;">
              <article class="kpi card--demo-watermark">
                <span class="demo-ribbon" style="margin-bottom:0.5rem;">Ejemplo ficticio (${escapeHtml(latest.periodo)})</span>
                <div class="kpi__value">USD ${latest.ingresos_usd.toFixed(2)}</div>
                <div class="kpi__label">Ingresos ilustrativos simulados</div>
                <p class="kpi__note">Aportes agrupados sin exponer datos personales de donantes.</p>
              </article>
              <article class="kpi card--demo-watermark">
                <span class="demo-ribbon" style="margin-bottom:0.5rem;">Ejemplo ficticio (${escapeHtml(latest.periodo)})</span>
                <div class="kpi__value">USD ${latest.gastos_usd.toFixed(2)}</div>
                <div class="kpi__label">Gastos ilustrativos simulados</div>
                <p class="kpi__note">Distribución visual por categoría de cuidado animal.</p>
              </article>
              <article class="kpi card--demo-watermark">
                <span class="demo-ribbon" style="margin-bottom:0.5rem;">Ejemplo ficticio (${escapeHtml(latest.periodo)})</span>
                <div class="kpi__value">USD ${(latest.ingresos_usd - latest.gastos_usd).toFixed(2)}</div>
                <div class="kpi__label">Saldo ilustrativo del período</div>
                <p class="kpi__note">Calculado automáticamente al generar un informe en la simulación.</p>
              </article>
            </div>

            <div class="grid-2" style="margin-bottom:2rem;">
              <article class="card card--demo-watermark">
                <span class="demo-ribbon">Gráfico ilustrativo · Cifras ficticias</span>
                <h2>Distribución de gastos por categoría (${escapeHtml(latest.periodo)})</h2>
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
                <span class="badge badge--info">Resumen cualitativo ilustrativo</span>
                <h2>Donaciones en especie y actividad</h2>
                <p><strong>Donaciones en especie (ejemplo):</strong> ${escapeHtml(latest.donaciones_especie_resumen)}</p>
                <p><strong>Indicadores simulados del período:</strong> ${latest.animales_simulados} animales en catálogo ilustrativo · ${latest.esterilizaciones_simuladas} con esterilización marcada · ${latest.adopciones_simuladas} adopciones simuladas.</p>
                <p style="font-size:0.84rem;color:var(--ink-muted);margin:0;">
                  En producción, solo se publicarán informes revisados y aprobados expresamente por la administración de Huella Viva.
                </p>
              </article>
            </div>`
            : ''
        }

        <h2 style="margin-bottom:0.85rem;">Historial de informes ilustrativos generados en esta sesión</h2>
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
                    <td><span class="badge badge--warn">Ilustrativo (no real)</span></td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>

        <div class="notice notice--info" style="margin-top:1.75rem;">
          ¿Quieres probar cómo Maggie registra un ingreso, un gasto y genera un nuevo informe mensual en 30 segundos?
          <a href="#/simulacion-panel" style="font-weight:700;margin-left:0.35rem;">Probar en la simulación móvil →</a>
        </div>
      </div>
    </section>
  `;
}
