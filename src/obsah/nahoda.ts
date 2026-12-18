// Deterministicka nahoda se seedem (mise jsou reprodukovatelne a testovatelne).
export type Rng = () => number;

export function vytvorRng(seed: number): Rng {
  let stav = seed >>> 0 || 1;
  return () => {
    stav |= 0; stav = (stav + 0x6d2b79f5) | 0;
    let t = Math.imul(stav ^ (stav >>> 15), 1 | stav);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function zamichej<T>(pole: readonly T[], rng: Rng): T[] {
  const vysledek = [...pole];
  for (let i = vysledek.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [vysledek[i], vysledek[j]] = [vysledek[j], vysledek[i]];
  }
  return vysledek;
}

// Vybere n ruznych prvku ze seznamu bez opakovani; spravny prvek vylouci.
export function vyberDistraktory<T>(
  seznam: readonly T[], spravny: T, pocet: number, rng: Rng,
): T[] {
  const kandidati = seznam.filter((x) => x !== spravny);
  return zamichej(kandidati, rng).slice(0, pocet);
}
