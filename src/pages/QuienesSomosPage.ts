import { renderEvidenceBadge } from '../components/evidenceBadge';

export function renderQuienesSomosPage(): string {
  return `
    <section class="page-hero page-hero--editorial">
      <div class="container page-hero__grid">
        <div>
          <span class="eyebrow">Identidad y propósito · Baños de Agua Santa</span>
          <h1>Quiénes somos</h1>
          <p class="lead">
            Huella Viva acompaña a animales en situación de vulnerabilidad en el cantón Baños de Agua Santa, promoviendo una convivencia basada en el respeto, el cuidado responsable y la transparencia.
          </p>
          <div class="motto-band" style="margin-bottom:0;">
            <p>«Respeto y amor por todos los animales.»</p>
          </div>
        </div>
        <figure class="photo-figure">
          <picture>
            <source media="(max-width: 720px)" srcset="./assets/illustrative/compromiso_rescate_ilustrativo-sm.webp" type="image/webp" />
            <img class="photo-figure__img" src="./assets/illustrative/compromiso_rescate_ilustrativo.webp" alt="Escena ilustrativa de cuidado cercano en Baños de Agua Santa" loading="eager" decoding="async" />
          </picture>
          <figcaption class="photo-figure__cap">Imagen ilustrativa de dirección artística · Reservada para fotografía real del equipo.</figcaption>
        </figure>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid-2">
          <article class="card card--accent">
            <h2>Identidad y ámbito de trabajo</h2>
            <p>
              <strong>Huella Viva — Baños de Agua Santa</strong> es una iniciativa local dedicada al rescate, refugio cotidiano, recuperación veterinaria, adopción responsable y sensibilización ciudadana en la provincia de Tungurahua, Ecuador.
            </p>
            <p>
              La coordinación de la iniciativa se vincula públicamente a <strong>Maggie</strong>. La presentación completa del equipo humano, colaboradores y roles se publicará únicamente con autorización expresa de sus integrantes.
            </p>
            <details class="evidence-details">
              <summary>Respaldo documental</summary>
              <div class="badge-row">${renderEvidenceBadge('EV-004 · EV-011', 'A')}</div>
            </details>
          </article>

          <article class="card card--locked">
            <h2>Rigor institucional y situación jurídica</h2>
            <p>
              A la fecha de corte de esta vista previa (14 de diciembre de 2026), la naturaleza jurídica formal de Huella Viva se encuentra pendiente de confirmación documental directa.
            </p>
            <p>
              Por transparencia y veracidad, esta plataforma <strong>no atribuye ninguna figura jurídica ni personería legal no comprobada</strong> y mantiene su identidad visual y editorial sujeta a aprobación final de sus responsables.
            </p>
            <details class="evidence-details">
              <summary>Estado de verificación</summary>
              <div class="badge-row">${renderEvidenceBadge('Pendiente', 'D', 'Situación jurídica en verificación')}</div>
            </details>
          </article>
        </div>
      </div>
    </section>

    <section class="section section--sand">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Borrador editorial sujeto a aprobación</span>
          <h2>Misión, visión y valores propuestos</h2>
          <p class="lead">Textos preliminares preparados para revisión, ajuste y validación directa con Maggie y el equipo de Huella Viva.</p>
        </div>

        <div class="grid-3">
          <article class="card">
            <span class="badge badge--warn" style="align-self:flex-start;">Propuesta preliminar</span>
            <h3>Misión</h3>
            <p>Rescatar, rehabilitar y acompañar con dignidad a animales en situación de vulnerabilidad en Baños de Agua Santa, promoviendo adopciones responsables y educación comunitaria.</p>
          </article>
          <article class="card">
            <span class="badge badge--warn" style="align-self:flex-start;">Propuesta preliminar</span>
            <h3>Visión</h3>
            <p>Fortalecer una comunidad informada y solidaria en Baños de Agua Santa donde cada animal reciba cuidado responsable, atención preventiva y un entorno libre de abandono.</p>
          </article>
          <article class="card">
            <span class="badge badge--warn" style="align-self:flex-start;">Propuesta preliminar</span>
            <h3>Valores</h3>
            <p>Bienestar animal, respeto, dignidad, cercanía humana, transparencia en la gestión, responsabilidad comunitaria y rigor en la comunicación.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Vínculos y colaboraciones documentadas</span>
          <h2>Red de colaboración</h2>
          <p class="lead">Diferenciamos con rigor la cooperación internacional registrada de los apoyos puntuales locales, sin usar logotipos de terceros sin permiso.</p>
        </div>
        <div class="grid-2">
          <article class="card">
            <h3>Internationaler Bund e.V. (IB Volunteers Nürnberg) y weltwärts</h3>
            <p>Participación documentada en portales oficiales para la oferta de dos plazas anuales de voluntariado internacional de 12 meses en el refugio de Huella Viva en Baños.</p>
            <details class="evidence-details">
              <summary>Respaldo documental</summary>
              <div class="badge-row">${renderEvidenceBadge('EV-009 · EV-012', 'A')}</div>
            </details>
          </article>
          <article class="card">
            <h3>Apoyo puntual comunitario y municipal (abril 2026)</h3>
            <p>Diario La Hora registró apoyo municipal y uso de la explanada del Sindicato de Choferes para la convocatoria de la feria «Animal Fest». Ningún apoyo puntual se presenta como alianza permanente.</p>
            <details class="evidence-details">
              <summary>Respaldo documental</summary>
              <div class="badge-row">${renderEvidenceBadge('EV-008', 'A')}</div>
            </details>
          </article>
        </div>
      </div>
    </section>
  `;
}
