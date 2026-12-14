import { renderEvidenceBadge } from '../components/evidenceBadge';

export function renderQuienesSomosPage(): string {
  return `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">Identidad institucional · Baños de Agua Santa</span>
        <h1>Quiénes somos</h1>
        <p class="lead">
          Información institucional verificable de Huella Viva Baños, separando con rigor los hechos comprobados de las propuestas editoriales pendientes de aprobación.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid-2">
          <article class="card card--accent">
            <div class="badge-row">
              ${renderEvidenceBadge('EV-004 · EV-011', 'A')}
              <span class="badge badge--ok">Hecho documentado</span>
            </div>
            <h2>Identidad y ámbito territorial</h2>
            <p>
              <strong>Denominación documentada:</strong> Huella Viva (en ámbito local, Huella Viva Baños), iniciativa dedicada al rescate, cuidado en refugio, adopción responsable y educación ciudadana sobre bienestar animal en Baños de Agua Santa, Tungurahua, Ecuador.
            </p>
            <p>
              <strong>Referente principal documentado:</strong> Maggie (referenciada en documentación pública vinculada a la organización; nombres completos, roles del equipo y estructura interna se publicarán solo con autorización expresa).
            </p>
          </article>

          <article class="card card--locked">
            <div class="badge-row">
              ${renderEvidenceBadge('Pendiente', 'D', 'Situación jurídica en verificación')}
            </div>
            <h2>Situación jurídica y rigor institucional</h2>
            <p>
              A la fecha de corte de esta vista previa (14 de diciembre de 2026), la naturaleza jurídica formal de Huella Viva se encuentra pendiente de confirmación documental directa.
            </p>
            <p style="margin:0;">
              Por rigor editorial y transparencia, esta plataforma <strong>no atribuye ninguna figura jurídica ni personería legal no comprobada</strong> y mantiene sus metadatos alineados estrictamente a la información verificable.
            </p>
          </article>
        </div>
      </div>
    </section>

    <section class="section section--sand">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Propuestas editoriales provisionales (pendientes de aprobación)</span>
          <h2>Misión, visión y valores propuestos</h2>
          <p class="lead">Estos enunciados son borradores editoriales de demostración sujetos a revisión, ajuste o aprobación por parte de Maggie y el equipo de Huella Viva.</p>
        </div>

        <div class="grid-3">
          <article class="card">
            <span class="badge badge--warn">Propuesta pendiente de aprobación</span>
            <h3>Misión propuesta</h3>
            <p>Rescatar, rehabilitar y acompañar con dignidad a animales en situación de vulnerabilidad en Baños de Agua Santa, promoviendo adopciones responsables y educación comunitaria para una convivencia respetuosa.</p>
          </article>
          <article class="card">
            <span class="badge badge--warn">Propuesta pendiente de aprobación</span>
            <h3>Visión propuesta</h3>
            <p>Consolidar una comunidad informada y solidaria en Baños de Agua Santa donde cada animal reciba cuidado responsable, atención preventiva y un entorno libre de abandono o maltrato.</p>
          </article>
          <article class="card">
            <span class="badge badge--warn">Propuesta pendiente de aprobación</span>
            <h3>Valores propuestos</h3>
            <p>Bienestar animal, dignidad y respeto, transparencia en la gestión, responsabilidad comunitaria, trabajo colaborativo y veracidad institucional.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Colaboraciones documentadas (sin uso de logotipos sin permiso)</span>
          <h2>Red de colaboración</h2>
          <p class="lead">Se distinguen las cooperaciones internacionales verificadas de los apoyos puntuales locales; ningún apoyo puntual se presenta como alianza permanente.</p>
        </div>
        <div class="grid-2">
          <article class="card">
            <div class="badge-row">${renderEvidenceBadge('EV-009 · EV-012', 'A')}</div>
            <h3>Internationaler Bund e.V. (IB Volunteers Nürnberg) &amp; weltwärts</h3>
            <p>Relación documentada en portales oficiales para la oferta de dos plazas anuales de voluntariado internacional (12 meses) en el refugio de Huella Viva en Baños.</p>
          </article>
          <article class="card">
            <div class="badge-row">${renderEvidenceBadge('EV-008', 'A')}</div>
            <h3>Apoyo puntual municipal y espacios comunitarios (abril 2026)</h3>
            <p>Diario La Hora registró el apoyo municipal para la convocatoria de la feria «Animal Fest» (11 y 12 de abril de 2026) en la explanada del Sindicato de Choferes. La inclusión de colaboradores locales definitivos en la web requerirá autorización previa.</p>
          </article>
        </div>
      </div>
    </section>
  `;
}
