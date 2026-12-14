import { renderEvidenceBadge } from '../components/evidenceBadge';

export function renderImpactoPage(period: 'historico' | '2026'): string {
  const is2026 = period === '2026';

  return `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">Indicadores verificables · Cero cifras inventadas</span>
        <h1>Nuestro impacto</h1>
        <p class="lead">
          Este tablero muestra exclusivamente mínimos respaldados por documentación pública. Los indicadores sin registro histórico consolidado permanecen identificados como pendientes de validación con Huella Viva.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="filter-bar" role="region" aria-label="Filtro por período">
          <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
            <button type="button" class="btn ${!is2026 ? 'btn--primary' : 'btn--subtle'} btn--sm" data-impact-period="historico">
              Acumulado documentado (hasta dic. 2026)
            </button>
            <button type="button" class="btn ${is2026 ? 'btn--primary' : 'btn--subtle'} btn--sm" data-impact-period="2026">
              Año 2026
            </button>
          </div>
          <span style="font-size:0.82rem;color:var(--ink-muted);margin-left:auto;">
            Corte documental: 14 de diciembre de 2026
          </span>
        </div>

        <h2 style="margin-bottom:1rem;">Mínimos verificados externamente</h2>
        <div class="grid-3" style="margin-bottom:2rem;">
          <article class="kpi">
            <div class="badge-row" style="margin-bottom:0.6rem;">${renderEvidenceBadge('EV-009 · EV-012', 'A')}</div>
            <div class="kpi__value">${is2026 ? '2 plazas' : '2 ciclos'}</div>
            <div class="kpi__label">${is2026 ? 'Plazas anuales ofertadas en weltwärts' : 'Ciclos internacionales ofertados (2026/27 y 2027/28)'}</div>
            <p class="kpi__note">Plazas anunciadas en portales oficiales de IB y weltwärts. No equivale a voluntariados ya concluidos.</p>
          </article>

          <article class="kpi">
            <div class="badge-row" style="margin-bottom:0.6rem;">${renderEvidenceBadge('EV-008', 'A')}</div>
            <div class="kpi__value">1 feria</div>
            <div class="kpi__label">Feria «Animal Fest» anunciada en prensa</div>
            <p class="kpi__note">Convocatoria publicada en Diario La Hora Tungurahua (abril 2026). Balance final pendiente de confirmación.</p>
          </article>

          <article class="kpi">
            <div class="badge-row" style="margin-bottom:0.6rem;">${renderEvidenceBadge('EV-004 · EV-011', 'A')}</div>
            <div class="kpi__value">1 refugio</div>
            <div class="kpi__label">Refugio propio en Baños de Agua Santa</div>
            <p class="kpi__note">Operación documentada por fuentes externas; capacidad instalada y censo actual pendientes de validación.</p>
          </article>
        </div>

        <h2 style="margin-bottom:1rem;">Indicadores pendientes de consolidación institucional</h2>
        <div class="grid-3">
          ${[
            'Animales rescatados (total histórico y anual)',
            'Adopciones concretadas y verificadas',
            'Animales actualmente bajo cuidado',
            'Esterilizaciones realizadas',
            'Atenciones veterinarias documentadas',
            'Campañas educativas y voluntarios locales'
          ]
            .map(
              (label) => `
              <article class="kpi" style="background:var(--bg-sand);">
                <div class="badge-row" style="margin-bottom:0.5rem;">${renderEvidenceBadge('Pendiente', 'D', 'Pendiente de consolidación')}</div>
                <div class="kpi__value" style="font-size:1.5rem;color:var(--ink-muted);">Por validar</div>
                <div class="kpi__label">${label}</div>
                <p class="kpi__note">Se calculará automáticamente a partir de registros reales aprobados por Huella Viva.</p>
              </article>`
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}
