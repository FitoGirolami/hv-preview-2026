import { COLLABORATION_MODALITIES } from '../data/previewCorpus';
import { escapeHtml } from '../lib/html';

export function renderColaborarPage(): string {
  return `
    <section class="page-hero page-hero--photo">
      <img class="page-hero__bg" src="./assets/illustrative/compromiso_adopcion_ilustrativo.webp" alt="" loading="eager" decoding="async" />
      <div class="container">
        <span class="eyebrow">Participación comunitaria · Donaciones bloqueadas en vista previa</span>
        <h1>Cómo colaborar</h1>
        <p class="lead">
          El bienestar animal se sostiene con la suma de pequeñas acciones. Conoce las distintas modalidades previstas para apoyar a Huella Viva una vez validados los canales oficiales.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="notice notice--warn" style="margin-bottom:2rem;">
          <strong>Donaciones económicas y formularios deshabilitados:</strong>
          Esta vista previa ilustrativa no muestra cuentas bancarias, no integra pasarelas de pago ni recopila datos personales. Ningún mecanismo de recaudación se activará sin autorización expresa de Huella Viva.
        </div>

        <div class="grid-2">
          ${COLLABORATION_MODALITIES.map(
            (mod) => `
            <article class="card ${mod.isIntl ? 'card--accent' : 'card--locked'}">
              <div class="badge-row">
                <span class="badge ${mod.isIntl ? 'badge--ok' : 'badge--lock'}">
                  ${mod.isIntl ? 'Canal internacional documentado' : 'Deshabilitado hasta validación'}
                </span>
              </div>
              <h2 style="font-size:1.5rem;margin-bottom:0.25rem;">${escapeHtml(mod.titulo)}</h2>
              <p>${escapeHtml(mod.descripcion)}</p>
              <div style="margin-top:auto;padding-top:0.5rem;">
                ${
                  mod.isIntl
                    ? `<a class="btn btn--outline btn--sm" href="#/voluntariado-internacional">Ver programa weltwärts / IB</a>`
                    : `<button type="button" class="btn btn--subtle btn--sm" disabled aria-disabled="true">Deshabilitado en vista previa</button>`
                }
              </div>
            </article>`
          ).join('')}
        </div>
      </div>
    </section>
  `;
}
