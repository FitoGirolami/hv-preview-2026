import { renderEvidenceBadge } from '../components/evidenceBadge';

export function renderContactoPage(): string {
  return `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">Canales confirmados y reserva de validación</span>
        <h1>Contacto</h1>
        <p class="lead">
          Por principio de veracidad y privacidad, esta vista previa publica exclusivamente referencias institucionales ya verificadas en fuentes abiertas. Los canales locales directos de Huella Viva se incorporarán únicamente tras confirmación expresa de Maggie.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid-2">
          <article class="card card--locked">
            <div class="badge-row">${renderEvidenceBadge('Pendiente', 'D', 'Pendiente de confirmación')}</div>
            <h2>Canales locales de Huella Viva Baños</h2>
            <p>
              <strong>Ubicación territorial:</strong> Baños de Agua Santa, provincia de Tungurahua, Ecuador.
            </p>
            <p>
              Teléfono / WhatsApp institucional, correo electrónico oficial, redes sociales confirmadas y horarios de atención se habilitarán únicamente cuando Maggie autorice su publicación.
            </p>
            <div class="notice notice--info" style="margin:0;">
              <strong>Sin envío de datos personales:</strong> Esta vista previa no incluye formularios de contacto que recopilen o transmitan información personal.
            </div>
          </article>

          <article class="card card--accent">
            <div class="badge-row">${renderEvidenceBadge('EV-011 · EV-012', 'A')}</div>
            <h2>Voluntariado internacional (IB Volunteers Nürnberg)</h2>
            <p>
              Para postulantes residentes en Alemania interesados en las plazas ofertadas dentro del programa <strong>weltwärts</strong> (IDs 224066 y 224067; código IB FA_220):
            </p>
            <ul style="padding-left:1.2rem;display:grid;gap:0.4rem;">
              <li><strong>Organización enviadora:</strong> Internationaler Bund e.V. — IB Volunteers Nürnberg</li>
              <li><strong>Dirección:</strong> Schanzäckerstraße 10, 90443 Nürnberg, Alemania</li>
              <li><strong>Coordinación Ecuador:</strong> Elena Gröpel · Tel. +49 911 9453672</li>
            </ul>
            <div style="margin-top:auto;">
              <a
                class="btn btn--outline btn--sm"
                href="https://www.ib-freiwilligendienste.de/einsatzstelle/FA_220"
                target="_blank"
                rel="noopener noreferrer"
              >
                Abrir ficha oficial en IB ↗
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  `;
}
