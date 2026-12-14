import { COLLABORATION_MODALITIES } from '../data/previewCorpus';
import { escapeHtml } from '../lib/html';

export function renderColaborarPage(): string {
  return `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">Modalidades de apoyo · Donaciones deshabilitadas en vista previa</span>
        <h1>Cómo colaborar</h1>
        <p class="lead">
          Arquitectura prevista para canalizar el apoyo comunitario e institucional a Huella Viva Baños. En esta versión preliminar todas las funciones de donación, cuentas bancarias y formularios de envío de datos permanecen estrictamente deshabilitadas.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="notice notice--warn" style="margin-bottom:1.75rem;">
          <strong>Donaciones y pagos deshabilitados:</strong>
          Esta vista previa ilustrativa no muestra cuentas bancarias, no integra pasarelas de pago ni recopila datos de donantes o voluntarios. Ningún mecanismo de recaudación se activará sin autorización expresa y verificada de Huella Viva.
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
              <h2>${escapeHtml(mod.titulo)}</h2>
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
