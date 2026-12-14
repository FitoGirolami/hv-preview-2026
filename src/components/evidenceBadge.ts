import type { VerificationLevel } from '../types/domain';
import { escapeHtml } from '../lib/html';

export function renderEvidenceBadge(code: string, level: VerificationLevel, label?: string): string {
  const cls =
    level === 'A'
      ? 'badge--ok'
      : level === 'B'
      ? 'badge--info'
      : level === 'C'
      ? 'badge--warn'
      : 'badge--lock';
  const levelName =
    level === 'A'
      ? 'Nivel A · Verificación independiente'
      : level === 'B'
      ? 'Nivel B · Fuente primaria'
      : level === 'C'
      ? 'Nivel C · Testimonial'
      : 'Nivel D · Pendiente';
  return `<span class="badge ${cls}" title="${escapeHtml(levelName)}">${escapeHtml(label ?? `${code} · Nivel ${level}`)}</span>`;
}
