import type { Locale } from '../types/domain';
import { getDict } from '../lib/i18n';
import { escapeHtml } from '../lib/html';
import { renderEvidenceBadge } from '../components/evidenceBadge';

export function renderVoluntariadoIntPage(locale: Locale): string {
  const t = getDict(locale).intlPage;

  return `
    <section class="page-hero page-hero--photo">
      <img class="page-hero__bg" src="./assets/illustrative/paisaje_banos_ilustrativo.webp" alt="" loading="eager" decoding="async" />
      <div class="container">
        <span class="eyebrow">${escapeHtml(t.eyebrow)}</span>
        <h1>${escapeHtml(t.title)}</h1>
        <p class="lead">${escapeHtml(t.lead)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="notice notice--info" style="margin-bottom:2rem;">
          <strong>${escapeHtml(t.noticeTitle)}:</strong> ${escapeHtml(t.noticeBody)}
        </div>

        <div class="grid-4" style="margin-bottom:2.25rem;">
          <article class="kpi">
            <div class="kpi__value">2 / ciclo</div>
            <div class="kpi__label">${escapeHtml(t.colAnnounced)}</div>
            <p class="kpi__note">IDs 224066 &amp; 224067 · IB FA_220 (2026/27 &amp; 2027/28)</p>
            <details class="evidence-details"><summary>Respaldo</summary>${renderEvidenceBadge('EV-009 · EV-012', 'A')}</details>
          </article>

          <article class="kpi" style="background:var(--bg-sand);">
            <div class="kpi__value" style="font-size:1.45rem;color:var(--ink-muted);">—</div>
            <div class="kpi__label">${escapeHtml(t.colConfirmed)}</div>
            <p class="kpi__note">${escapeHtml(t.pendingLabel)}</p>
          </article>

          <article class="kpi" style="background:var(--bg-sand);">
            <div class="kpi__value" style="font-size:1.45rem;color:var(--ink-muted);">—</div>
            <div class="kpi__label">${escapeHtml(t.colCompleted)}</div>
            <p class="kpi__note">${escapeHtml(t.pendingLabel)}</p>
          </article>

          <article class="kpi" style="background:var(--bg-sand);">
            <div class="kpi__value" style="font-size:1.45rem;color:var(--ink-muted);">—</div>
            <div class="kpi__label">${escapeHtml(t.colTestimonials)}</div>
            <p class="kpi__note">${escapeHtml(t.pendingLabel)}</p>
          </article>
        </div>

        <div class="grid-2">
          <article class="card card--accent">
            <h2 style="font-size:1.6rem;">${escapeHtml(t.programTitle)}</h2>
            <p>${escapeHtml(t.programBody)}</p>
            <h3>${escapeHtml(t.tasksTitle)}</h3>
            <ul style="padding-left:1.25rem;display:grid;gap:0.45rem;margin:0;">
              ${t.tasks.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </article>

          <article class="card">
            <h2 style="font-size:1.6rem;">${escapeHtml(t.reqsTitle)}</h2>
            <p>${escapeHtml(t.reqsNote)}</p>
            <h3>${escapeHtml(t.contactTitle)}</h3>
            <p>${escapeHtml(t.contactBody)}</p>
            <div class="btn-group" style="margin-top:auto;">
              <a
                class="btn btn--outline btn--sm"
                href="https://www.ib-freiwilligendienste.de/einsatzstelle/FA_220"
                target="_blank"
                rel="noopener noreferrer"
              >
                ${escapeHtml(t.officialLinkLabel)} ↗
              </a>
              <a
                class="btn btn--subtle btn--sm"
                href="https://www.weltwaerts.de/en/platzboerse/einsatzstelle/224066"
                target="_blank"
                rel="noopener noreferrer"
              >
                ${escapeHtml(t.weltwaertsLinkLabel)} ↗
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  `;
}
