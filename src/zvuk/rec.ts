// Poslech vyslovnosti pres expo-speech (CZ i SK hlas podle jazyka).
// Bez dostupneho hlasu aplikace dal funguje, poslech je jen pomucka.
import * as Speech from 'expo-speech';
import type { Jazyk } from '../obsah/typy.ts';

export function prectiNahlas(text: string, jazyk: Jazyk, klidnyRezim: boolean): void {
  try {
    Speech.stop();
    Speech.speak(text, {
      language: jazyk === 'cs' ? 'cs-CZ' : 'sk-SK',
      rate: klidnyRezim ? 0.75 : 0.85,
    });
  } catch {
    // Hlas neni dostupny; uloha zustava resitelna bez poslechu.
  }
}

export function zastavRec(): void {
  try {
    Speech.stop();
  } catch {
    // Viz prectiNahlas.
  }
}
