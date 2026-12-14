import { renderEvidenceBadge } from '../components/evidenceBadge';

export function renderContactoPage(): string {
  return `
    <section class="page-hero page-hero--editorial">
      <div class="container">
        <span class="eyebrow">Canales institucionales · Veracidad y privacidad</span>
        <h1>Contacto</h1>
        <p class="lead">
          Publicamos únicamente canales confirmados y autorizados. Los datos locales de atención directa de Huella Viva se habilitarán una vez confirmados por Maggie.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid-2">
          <article class="card card--locked">
            <span class="badge badge--lock" style="align-self:flex-start;">Pendiente de confirmación institucional</span>
            <h2 style="font-size:1.55rem;">Atención local en Baños de Agua Santa</h2>
            <p>
              <strong>Territorio:</strong> Cantón Baños de Agua Santa, provincia de Tungurahua, Ecuador.
            </p>
            <p>
              Teléfono / WhatsApp oficial, correo institucional, redes verificadas y horarios de atención se publicarán únicamente tras autorización expresa de Maggie.
            </p>
            <div class="notice notice--info" style="margin:0;">
              <strong>Protección de datos:</strong> Esta vista previa no incluye formularios que recopilen o transmitan información personal.
            </div>
          </article>

          <article class="card card--accent">
            <h2 style="font-size:1.55rem;">Voluntariado internacional (IB Volunteers Nürnberg)</h2>
            <p>
              Para postulantes residentes en Alemania interesados en las plazas ofertadas dentro del programa <strong>weltwärts</strong> (IDs 224066 y 224067; código IB FA_220):
            </p>
            <ul style="padding-left:1.2rem;display:grid;gap:0.4rem;">
              <li><strong>Organización enviadora:</strong> Internationaler Bund e.V. — IB Volunteers Nürnberg</li>
              <li><strong>Dirección:</strong> Schanzäckerstraße 10, 90443 Nürnberg, Alemania</li>
              <li><strong>Coordinación Ecuador:</strong> Elena Gröpel · Tel. +49 911 9453672</li>
            </ul>
            <details class="evidence-details" style="margin-bottom:0.5rem;">
              <summary>Respaldo documental</summary>
              ${renderEvidenceBadge('EV-011 · EV-012', 'A')}
            </details>
            <div>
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
