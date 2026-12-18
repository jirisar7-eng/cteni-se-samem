// Referencni data: abeceda CZ a SK, samohlasky, souhlasky a prikladova slova.
// SK abeceda obsahuje ä, ľ, ň, ô, ŕ, ĺ a dvojhlasky ia, ie, iu; CZ ma ř a ů.
import type { Jazyk } from './typy.ts';

export const ABECEDA: Record<Jazyk, string[]> = {
  cs: ['A', 'Á', 'B', 'C', 'Č', 'D', 'Ď', 'E', 'É', 'Ě', 'F', 'G', 'H', 'Ch', 'I', 'Í', 'J', 'K', 'L', 'M', 'N', 'Ň', 'O', 'Ó', 'P', 'Q', 'R', 'Ř', 'S', 'Š', 'T', 'Ť', 'U', 'Ú', 'Ů', 'V', 'W', 'X', 'Y', 'Ý', 'Z', 'Ž'],
  sk: ['A', 'Á', 'Ä', 'B', 'C', 'Č', 'D', 'Ď', 'Dz', 'Dž', 'E', 'É', 'F', 'G', 'H', 'Ch', 'I', 'Í', 'J', 'K', 'L', 'Ĺ', 'Ľ', 'M', 'N', 'Ň', 'O', 'Ó', 'Ô', 'P', 'Q', 'R', 'Ŕ', 'S', 'Š', 'T', 'Ť', 'U', 'Ú', 'V', 'W', 'X', 'Y', 'Ý', 'Z', 'Ž'],
};

export const SAMOHLASKY: Record<Jazyk, string[]> = {
  cs: ['A', 'Á', 'E', 'É', 'Ě', 'I', 'Í', 'O', 'Ó', 'U', 'Ú', 'Ů', 'Y', 'Ý'],
  sk: ['A', 'Á', 'Ä', 'E', 'É', 'I', 'Í', 'O', 'Ó', 'Ô', 'U', 'Ú', 'Y', 'Ý'],
};

export const DLOUHE_SAMOHLASKY: Record<Jazyk, string[]> = {
  cs: ['Á', 'É', 'Í', 'Ó', 'Ú', 'Ů', 'Ý'],
  sk: ['Á', 'É', 'Í', 'Ó', 'Ú', 'Ý'],
};

export const KRATKE_SAMOHLASKY: Record<Jazyk, string[]> = {
  cs: ['A', 'E', 'I', 'O', 'U', 'Y'],
  sk: ['A', 'Ä', 'E', 'I', 'O', 'U', 'Y'],
};

// Souhlasky vhodne do slabik pro nejmensi (bez q, w, x a vzacnych znaku).
export const SOUHLASKY_SLABIKY: Record<Jazyk, string[]> = {
  cs: ['B', 'C', 'Č', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'R', 'Ř', 'S', 'Š', 'T', 'V', 'Z', 'Ž'],
  sk: ['B', 'C', 'Č', 'D', 'Ď', 'F', 'G', 'H', 'J', 'K', 'L', 'Ľ', 'M', 'N', 'Ň', 'P', 'R', 'S', 'Š', 'T', 'Ť', 'V', 'Z', 'Ž'],
};

export const SAMOHLASKY_SLABIKY: Record<Jazyk, string[]> = {
  cs: ['A', 'E', 'I', 'O', 'U'],
  sk: ['A', 'E', 'I', 'O', 'U'],
};

// Prikladove slovo zacinajici danym pismenem (pro ulohu "ktery pismenem zacina").
// Slova jsou vlastni vyber beznych podstatnych jmen.
export const PRIKLADY_PISMEN: Record<Jazyk, Record<string, string>> = {
  cs: {
    A: 'auto', Á: 'Ája', B: 'bota', C: 'cibule', Č: 'čáp', D: 'dům', Ď: 'ďobání',
    E: 'eso', F: 'foukačka', G: 'guma', H: 'hrad', Ch: 'chata',
    I: 'iglú', J: 'jablko', K: 'kočka', L: 'les', M: 'máma', N: 'nos',
    O: 'okno', P: 'pes', R: 'ryba', Ř: 'řeka', S: 'slunce',
    Š: 'škola', T: 'táta', Ť: 'ťapka', U: 'ucho', Ú: 'úkol', V: 'voda', Y: 'Yveta', Z: 'zima', Ž: 'žába',
  },
  sk: {
    A: 'auto', Á: 'Ábel', Ä: 'päta', B: 'bota', C: 'cibuľa', Č: 'čapica', D: 'dom',
    Ď: 'ďatelina', Dz: 'dzvon', Dž: 'džem', E: 'električka', F: 'fúkačka',
    G: 'guma', H: 'hrad', Ch: 'chata', I: 'iglu', J: 'jablko', K: 'mačka',
    L: 'les', Ľ: 'ľalia', M: 'mama', N: 'nos', O: 'okno',
    Ô: 'kôň', P: 'pes', R: 'ryba', S: 'slnko', Š: 'škola', T: 'otec', Ť: 'ťava',
    U: 'ucho', Ú: 'úloha', V: 'voda', Y: 'Yveta', Z: 'zima', Ž: 'žaba',
  },
};

// Prvni pismeno slova vcetne sprezek Ch, Dz, Dz s hackem; pro SK ä/ô uprostred
// slova se prikladove slovo nebere jako zacinajici (päta, kôň) - proto zvlastni
// seznam pismen, u kterych priklad skutecne zacina danym znakem.
export function prvniPismeno(slovo: string, jazyk: Jazyk): string {
  const s = slovo.toLowerCase();
  for (const sprezka of ['ch', 'dz', 'dž']) {
    if (s.startsWith(sprezka)) return sprezka[0].toUpperCase() + sprezka.slice(1);
  }
  return s.charAt(0).toUpperCase();
}

export function pismenaSPriklademNaZacatku(jazyk: Jazyk): string[] {
  return Object.entries(PRIKLADY_PISMEN[jazyk])
    .filter(([pismeno, slovo]) => prvniPismeno(slovo, jazyk) === pismeno)
    .map(([pismeno]) => pismeno);
}
