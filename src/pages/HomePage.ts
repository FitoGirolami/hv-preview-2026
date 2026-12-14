import type { Locale } from '../types/domain';
import { getDict } from '../lib/i18n';
import { escapeHtml } from '../lib/html';
import { loadPreviewState } from '../lib/previewStore';

export function renderHomePage(locale: Locale): string {
  const t = getDict(locale);
  const sim = loadPreviewState();
  const stories = sim.historias.slice(0, 2);
  const latestReport = sim.informes[0];

  const commitmentPillars = [
    {
      titulo: 'Rescate',
      texto: 'Respuesta solidaria frente al abandono y la vulnerabilidad en Baños de Agua Santa, priorizando el trato calmo y seguro.',
      img: './assets/illustrative/compromiso_rescate_ilustrativo.webp',
      imgSm: './assets/illustrative/compromiso_rescate_ilustrativo-sm.webp',
      alt: 'Escena ilustrativa de acompañamiento y agua limpia para un perro en entorno andino',
      href: '#/que-hacemos'
    },
    {
      titulo: 'Cuidado y recuperación',
      texto: 'Refugio cotidiano, atención veterinaria y rehabilitación paciente hasta devolver el equilibrio físico y emocional a cada animal.',
      img: './assets/illustrative/compromiso_recuperacion_ilustrativo.webp',
      imgSm: './assets/illustrative/compromiso_recuperacion_ilustrativo-sm.webp',
      alt: 'Escena ilustrativa de descanso y recuperación bajo luz natural',
      href: '#/que-hacemos'
    },
    {
      titulo: 'Adopción responsable',
      texto: 'Encuentros cuidadosos entre animales y familias comprometidas, complementados con ferias comunitarias y educación ciudadana.',
      img: './assets/illustrative/compromiso_adopcion_ilustrativo.webp',
      imgSm: './assets/illustrative/compromiso_adopcion_ilustrativo-sm.webp',
      alt: 'Escena ilustrativa de paseo familiar con perro adoptado en valle verde',
      href: '#/adopciones'
    }
  ];

  const storyPhotos = [
    {
      img: './assets/illustrative/animal_nube_ilustrativo.webp',
      sm: './assets/illustrative/animal_nube_ilustrativo-sm.webp',
      name: 'Nube (ejemplo ilustrativo)'
    },
    {
      img: './assets/illustrative/animal_sol_ilustrativo.webp',
      sm: './assets/illustrative/animal_sol_ilustrativo-sm.webp',
      name: 'Sol (ejemplo ilustrativo)'
    }
  ];

  return `
    <!-- 1. HERO PRINCIPAL PANORÁMICO -->
    <section class="hero-editorial" aria-label="Portada institucional Huella Viva Baños">
      <div class="hero-editorial__media">
        <picture>
          <source media="(max-width: 720px)" srcset="./assets/illustrative/hero_banos_ilustrativo-sm.webp" type="image/webp" />
          <img
            src="./assets/illustrative/hero_banos_ilustrativo.webp"
            alt="Escena ilustrativa de un perro sereno frente a las montañas andinas de Baños de Agua Santa"
            fetchpriority="high"
            decoding="async"
          />
        </picture>
        <div class="hero-editorial__scrim" aria-hidden="true"></div>
      </div>

      <div style="width:100%;position:relative;z-index:2;">
        <div class="container">
          <div class="hero-editorial__content">
            <span class="hero-editorial__eyebrow">${escapeHtml(t.hero.eyebrow)}</span>
            <h1 class="hero-editorial__title">${escapeHtml(t.hero.title)}</h1>
            <p class="hero-editorial__sub">${escapeHtml(t.hero.motto)}</p>
            <div class="btn-group">
              <a class="btn btn--primary" href="#/que-hacemos">${escapeHtml(t.hero.ctaSim)}</a>
              <a class="btn btn--outline-light" href="#/adopciones">${escapeHtml(t.hero.ctaAdopt)}</a>
            </div>
          </div>
        </div>
        <div class="hero-editorial__caption">
          <div class="container">
            ${escapeHtml(t.hero.frameTitle)}: ${escapeHtml(t.hero.frameCaption)}
          </div>
        </div>
      </div>
    </section>

    <!-- 2. IDENTIDAD INSTITUCIONAL -->
    <section class="section section--surface">
      <div class="container">
        <div class="grid-2" style="align-items:center;gap:clamp(2rem,4vw,4rem);">
          <div>
            <span class="eyebrow">Quiénes somos</span>
            <h2>Una iniciativa nacida del cuidado cotidiano en Baños de Agua Santa</h2>
            <p class="lead">${escapeHtml(t.hero.lead)}</p>
            <div class="motto-band">
              <p>«Respeto y amor por todos los animales.»</p>
              <span style="font-size:0.8rem;color:var(--ink-muted);">Referencia identitaria de Huella Viva · Propuesta editorial sujeta a aprobación institucional</span>
            </div>
            <div class="btn-group">
              <a class="btn btn--outline" href="#/quienes-somos">Conocer nuestra identidad</a>
              <a class="btn btn--subtle" href="#/nuestra-historia">Nuestra historia</a>
            </div>
          </div>

          <figure class="photo-figure">
            <picture>
              <source media="(max-width: 720px)" srcset="./assets/illustrative/paisaje_banos_ilustrativo-sm.webp" type="image/webp" />
              <img
                class="photo-figure__img photo-figure__img--wide"
                src="./assets/illustrative/paisaje_banos_ilustrativo.webp"
                alt="Paisaje ilustrativo del bosque nublado y cascada andina de Baños de Agua Santa"
                loading="lazy"
                decoding="async"
              />
            </picture>
            <figcaption class="photo-figure__cap">
              Imagen ilustrativa de referencia territorial · Baños de Agua Santa, Tungurahua, Ecuador.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- 3. NUESTRO COMPROMISO -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Nuestro compromiso</span>
          <h2>Tres pilares de acompañamiento digno</h2>
          <p class="lead">Cada etapa busca proteger la vida y preparar un futuro estable para los animales del cantón.</p>
        </div>

        <div class="grid-3">
          ${commitmentPillars
            .map(
              (pillar) => `
              <article class="editorial-card">
                <div class="editorial-card__media">
                  <picture>
                    <source media="(max-width: 640px)" srcset="${pillar.imgSm}" type="image/webp" />
                    <img src="${pillar.img}" alt="${escapeHtml(pillar.alt)}" loading="lazy" decoding="async" />
                  </picture>
                  <span class="editorial-card__tag">Imagen ilustrativa</span>
                </div>
                <div class="editorial-card__body">
                  <h3>${escapeHtml(pillar.titulo)}</h3>
                  <p>${escapeHtml(pillar.texto)}</p>
                  <div style="margin-top:auto;padding-top:0.5rem;">
                    <a href="${pillar.href}" style="font-weight:600;font-size:0.88rem;">Explorar esta línea →</a>
                  </div>
                </div>
              </article>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- 4. HISTORIAS QUE DEJAN HUELLA -->
    <section class="section section--sand">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Historias que dejan huella</span>
          <h2>Procesos de recuperación contados con respeto</h2>
          <p class="lead">Ejemplos editoriales claramente identificados que muestran cómo se compartirán los casos reales una vez validados y autorizados por Huella Viva.</p>
        </div>

        <div class="grid-2">
          ${stories
            .map((h, i) => {
              const ph = storyPhotos[i % storyPhotos.length];
              return `
                <article class="editorial-card">
                  <div class="editorial-card__media">
                    <picture>
                      <source media="(max-width: 640px)" srcset="${ph.sm}" type="image/webp" />
                      <img src="${ph.img}" alt="Retrato ilustrativo editorial de demostración" loading="lazy" decoding="async" />
                    </picture>
                    <span class="editorial-card__tag">Ejemplo ilustrativo · No es un caso real</span>
                  </div>
                  <div class="editorial-card__body">
                    <span class="badge badge--info" style="align-self:flex-start;">${escapeHtml(ph.name)}</span>
                    <h3>${escapeHtml(h.titulo)}</h3>
                    <p>${escapeHtml(h.resumen)}</p>
                    <div style="margin-top:auto;padding-top:0.35rem;">
                      <a class="btn btn--outline btn--sm" href="#/historias">Leer archivo de historias</a>
                    </div>
                  </div>
                </article>`;
            })
            .join('')}
        </div>
      </div>
    </section>

    <!-- 5. NUESTRO IMPACTO -->
    <section class="section section--surface">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Nuestro impacto</span>
          <h2>Resultados verificables, sin cifras inventadas</h2>
          <p class="lead">
            Esta sección está diseñada para mostrar indicadores reales consolidados por Huella Viva. Hasta completar la validación institucional, se presentan únicamente mínimos respaldados en fuentes públicas independientes.
          </p>
        </div>

        <div class="grid-3">
          <article class="kpi">
            <div class="kpi__value">1 refugio</div>
            <div class="kpi__label">Refugio propio en Baños de Agua Santa</div>
            <p class="kpi__note">Operación documentada por fuentes externas; el censo real se incorporará tras validación directa.</p>
          </article>
          <article class="kpi">
            <div class="kpi__value">2 ciclos</div>
            <div class="kpi__label">Oferta de voluntariado internacional</div>
            <p class="kpi__note">Dos plazas anuales anunciadas (2026/27 y 2027/28); separadas de voluntariados concluidos.</p>
          </article>
          <article class="kpi">
            <div class="kpi__value">En consolidación</div>
            <div class="kpi__label">Rescates, esterilizaciones y adopciones</div>
            <p class="kpi__note">Los totales históricos se publicarán únicamente cuando provengan de registros validados.</p>
          </article>
        </div>

        <div class="btn-group">
          <a class="btn btn--outline" href="#/nuestro-impacto">Consultar tablero de impacto</a>
        </div>
      </div>
    </section>

    <!-- 6. TRANSPARENCIA -->
    <section class="section section--forest">
      <div class="container">
        <div class="grid-2" style="align-items:center;gap:2.5rem;">
          <div>
            <span class="eyebrow">Transparencia institucional</span>
            <h2>La confianza se construye con hechos.</h2>
            <p>
              La plataforma incorpora un portal dedicado a la rendición de cuentas mensual y anual: ingresos agrupados, distribución de gastos por cuidado animal y donaciones en especie, siempre resguardando la privacidad de quienes colaboran.
            </p>
            <div class="btn-group">
              <a class="btn btn--primary" href="#/transparencia">Ver portal de transparencia</a>
              <a class="btn btn--outline-light" href="#/simulacion-panel">Probar informe mensual (simulación)</a>
            </div>
          </div>

          <div class="card" style="background:rgba(252,251,247,0.08);border-color:rgba(217,201,175,0.28);color:var(--ivory);">
            <span class="demo-ribbon" style="align-self:flex-start;">Modelo ilustrativo · Cifras ficticias</span>
            <h3 style="margin-bottom:0.25rem;">Estructura del balance mensual</h3>
            ${
              latestReport
                ? `<p style="margin-bottom:0.5rem;">
                     Ejemplo de demostración (${escapeHtml(latestReport.periodo)}): ingresos agrupados simulados de <strong>USD ${latestReport.ingresos_usd.toFixed(2)}</strong> y gastos clasificados por atención veterinaria, alimentación e higiene de <strong>USD ${latestReport.gastos_usd.toFixed(2)}</strong>.
                   </p>`
                : ''
            }
            <p style="font-size:0.82rem;color:rgba(245,242,233,0.78);margin:0;">
              Ningún informe real se publicará sin revisión previa y aprobación expresa de Huella Viva.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 7. COOPERACIÓN INTERNACIONAL -->
    <section class="section">
      <div class="container">
        <div class="card card--accent" style="padding:clamp(1.75rem,3.5vw,2.75rem);">
          <span class="eyebrow">Cooperación internacional · Información documentada</span>
          <h2>Voluntariado internacional junto a IB y el programa weltwärts</h2>
          <p class="lead">
            Portales oficiales de Internationaler Bund e.V. (IB Volunteers Nürnberg) y weltwärts registran a Huella Viva como entidad receptora en Baños de Agua Santa con <strong>dos plazas anuales de 12 meses</strong> (IDs 224066 y 224067; código IB FA_220).
          </p>
          <p style="font-size:0.9rem;color:var(--ink-muted);">
            Se diferencian estrictamente las plazas anunciadas de los voluntariados efectivamente realizados. Disponible en español, inglés y alemán sin logotipos de terceros.
          </p>
          <div class="btn-group" style="margin-top:0.5rem;">
            <a class="btn btn--outline" href="#/voluntariado-internacional">Explorar sección trilingüe</a>
          </div>
        </div>
      </div>
    </section>

    <!-- 8. PARTICIPACIÓN COMUNITARIA -->
    <section class="section section--sand">
      <div class="container">
        <div class="grid-2" style="align-items:center;gap:2.25rem;">
          <div>
            <span class="eyebrow">Participación comunitaria</span>
            <h2>Muchas formas de acompañar el bienestar animal</h2>
            <p class="lead">
              Adopción responsable, voluntariado, transporte solidario, apoyo veterinario, difusión educativa y donaciones en especie. En esta vista previa preliminar todas las donaciones económicas reales permanecen deshabilitadas.
            </p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.85rem;justify-content:flex-start;">
            <a class="btn btn--primary" href="#/como-colaborar">Conocer modalidades de apoyo</a>
            <a class="btn btn--outline" href="#/simulacion-panel">Probar gestión móvil de Maggie</a>
          </div>
        </div>
      </div>
    </section>
  `;
}
