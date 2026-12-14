import { renderEvidenceBadge } from '../components/evidenceBadge';

export function renderImpactoPage(period: 'historico' | '2026'): string {
  const is2026 = period === '2026';

  return `
    <section class="page-hero page-hero--editorial">
      <div class="container">
        <span class="eyebrow">Indicadores verificables · Sin cifras ficticias</span>
        <h1>Nuestro impacto</h1>
        <p class="lead">
          Un tablero concebido para medir el alcance real del trabajo de Huella Viva con total rigor. Mientras concluye la consolidación con el equipo, presentamos exclusivamente mínimos respaldados por fuentes independientes.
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

        <h2 style="margin-bottom:1.1rem;">Mínimos respaldados en fuentes públicas</h2>
        <div class="grid-3" style="margin-bottom:2.5rem;">
          <article class="kpi">
            <div class="kpi__value">${is2026 ? '2 plazas' : '2 ciclos'}</div>
            <div class="kpi__label">${is2026 ? 'Plazas anuales ofertadas en weltwärts' : 'Ciclos internacionales ofertados (2026/27 y 2027/28)'}</div>
            <p class="kpi__note">Plazas anunciadas en portales oficiales de IB y weltwärts; diferenciadas de voluntariados concluidos.</p>
            <details class="evidence-details"><summary>Respaldo</summary>${renderEvidenceBadge('EV-009 · EV-012', 'A')}</details>
          </article>

          <article class="kpi">
            <div class="kpi__value">1 feria</div>
            <div class="kpi__label">Feria «Animal Fest» difundida en prensa</div>
            <p class="kpi__note">Convocatoria publicada en Diario La Hora Tungurahua (abril 2026). Balance final pendiente de confirmación.</p>
            <details class="evidence-details"><summary>Respaldo</summary>${renderEvidenceBadge('EV-008', 'A')}</details>
          </article>

          <article class="kpi">
            <div class="kpi__value">1 refugio</div>
            <div class="kpi__label">Refugio propio en Baños de Agua Santa</div>
            <p class="kpi__note">Operación documentada por fuentes externas; capacidad y censo actual pendientes de validación.</p>
            <details class="evidence-details"><summary>Respaldo</summary>${renderEvidenceBadge('EV-004 · EV-011', 'A')}</details>
          </article>
        </div>

        <div class="card card--sand">
          <h2 style="font-size:1.55rem;margin-bottom:0.35rem;">Indicadores preparados para consolidación real</h2>
          <p>
            Los contadores de <strong>animales rescatados</strong>, <strong>adopciones confirmadas</strong>, <strong>animales bajo cuidado actual</strong>, <strong>esterilizaciones</strong>, <strong>atenciones veterinarias</strong> y <strong>campañas educativas</strong> se mostrarán aquí únicamente cuando provengan de los registros validados por Huella Viva. No publicamos estimaciones ni cifras ilustrativas como impacto real.
          </p>
          <div class="btn-group" style="margin-top:0.25rem;">
            <a class="btn btn--outline btn--sm" href="#/transparencia">Ver modelo de transparencia</a>
          </div>
        </div>
      </div>
    </section>
  `;
}
