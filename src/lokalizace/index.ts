import { TEXTY_CS, type KlicTextu } from './cs.ts';
import { TEXTY_SK } from './sk.ts';
import type { Jazyk } from '../obsah/typy.ts';

export type { KlicTextu };

export function t(jazyk: Jazyk, klic: KlicTextu): string {
  return jazyk === 'cs' ? TEXTY_CS[klic] : TEXTY_SK[klic];
}

export { TEXTY_CS, TEXTY_SK };
