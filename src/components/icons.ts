/**
 * Ilustraciones editoriales vectoriales sobrias y originales (sin fotografías externas sin permiso,
 * sin exceso de huellas decorativas ni estética infantil).
 */
export function renderEditorialLandscapeArt(title: string): string {
  return `
    <svg viewBox="0 0 640 420" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block;">
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ECE4D6"/>
          <stop offset="100%" stop-color="#FAF8F4"/>
        </linearGradient>
        <linearGradient id="hillBack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7A8D63"/>
          <stop offset="100%" stop-color="#566841"/>
        </linearGradient>
        <linearGradient id="hillFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3C5E46"/>
          <stop offset="100%" stop-color="#243D2C"/>
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#skyGrad)"/>
      <circle cx="498" cy="96" r="38" fill="#E3C4AE" opacity="0.72"/>
      <!-- Relieve andino de Baños de Agua Santa y el valle del Tungurahua -->
      <path d="M0 245 Q130 140 270 198 T540 165 L640 192 L640 420 L0 420 Z" fill="#C9D2C1"/>
      <path d="M0 285 Q180 190 360 250 T640 220 L640 420 L0 420 Z" fill="url(#hillBack)"/>
      <path d="M0 330 Q210 262 420 315 T640 296 L640 420 L0 420 Z" fill="url(#hillFront)"/>
      <!-- Línea fina de cascada andina y sendero de convivencia -->
      <path d="M362 214 C355 245, 368 272, 360 302" fill="none" stroke="#FAF8F4" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
      <path d="M110 365 C220 342, 355 348, 520 380" fill="none" stroke="#E9DFCE" stroke-width="2" stroke-dasharray="6 6" opacity="0.55"/>
      <!-- Marco documental limpio -->
      <rect x="28" y="28" width="584" height="364" rx="10" fill="none" stroke="#2E4A36" stroke-opacity="0.16" stroke-width="1.5"/>
      <text x="52" y="72" font-family="Georgia, serif" font-size="16" fill="#243D2C" opacity="0.85">Baños de Agua Santa · Tungurahua</text>
      <text x="52" y="96" font-family="sans-serif" font-size="11" letter-spacing="1.5" fill="#566841">RESERVA PARA FOTOGRAFÍA DOCUMENTAL AUTORIZADA</text>
    </svg>
  `;
}

export function renderMenuIcon(): string {
  return `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
}
