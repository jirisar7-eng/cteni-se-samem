// Skladani poolu uloh per tema a vytvareni misi.
// Pool = kuratorovane ulohy + pojmy (oba smery) + ctene texty +
// doplnovani chybejiciho slova + generovane hlubsi sady.
import { POJMY_1_2, ULOHY_1_2 } from './banka-1-2.ts';
import { POJMY_3_4, ULOHY_3_4 } from './banka-3-4.ts';
import { POJMY_5_6, ULOHY_5_6 } from './banka-5-6.ts';
import { POJMY_7_9, ULOHY_7_9 } from './banka-7-9.ts';
import { CTENE_TEXTY } from './banka-texty.ts';
import {
  DOPLNOVACKY_1_STUPEN, DOPLNOVACKY_2_STUPEN, EMOJI_SLOV,
} from './doplnovani.ts';
import { generovaneUlohy } from './generator.ts';
import { TEMATA, temaPodleId } from './mapa.ts';
import { vytvorRng, zamichej } from './nahoda.ts';
import type { PojmyMap, UlohaRadek } from './banka-typy.ts';
import type { Jazyk, Tema, Uloha } from './typy.ts';

const POJMY: PojmyMap = { ...POJMY_1_2, ...POJMY_3_4, ...POJMY_5_6, ...POJMY_7_9 };
const KURATOROVANE: UlohaRadek[] = [...ULOHY_1_2, ...ULOHY_3_4, ...ULOHY_5_6, ...ULOHY_7_9];

export function pojmyTematu(temaId: string, jazyk: Jazyk): [string, string][] {
  return (POJMY[temaId] ?? []).map((r) =>
    jazyk === 'cs' ? [r[0], r[1]] as [string, string] : [r[2], r[3]] as [string, string]);
}

function zaklad(tema: Tema) {
  return { temaId: tema.id, rocnik: tema.rocnik, oblast: tema.oblast };
}

function kuratorovaneUlohy(tema: Tema, jazyk: Jazyk): Uloha[] {
  return KURATOROVANE.filter((r) => r[0] === tema.id).map((r, i) => {
    const [otazka, spravna, d1, d2] = jazyk === 'cs' ? r.slice(1, 5) : r.slice(5, 9);
    return {
      id: `${tema.id}-kuratorovana-${i}`, ...zaklad(tema), druh: 'kuratorovana',
      otazka, moznosti: [spravna, d1, d2], spravna,
    };
  });
}

function pojmoveUlohy(tema: Tema, jazyk: Jazyk): Uloha[] {
  const pojmy = pojmyTematu(tema.id, jazyk);
  if (pojmy.length < 2) return [];
  // Distraktory z pojmu stejneho rocniku, aby definice nebyly prilis podobne.
  const sousedi = TEMATA.filter((t) => t.rocnik === tema.rocnik && t.id !== tema.id)
    .flatMap((t) => pojmyTematu(t.id, jazyk));
  const rng = vytvorRng(tema.id.length * 7919 + tema.rocnik);
  const ulohy: Uloha[] = [];
  pojmy.forEach(([pojem, definice], i) => {
    const ciziDefinice = zamichej(sousedi.map((p) => p[1]).filter((d) => d !== definice), rng);
    const ciziPojmy = zamichej(sousedi.map((p) => p[0]).filter((p) => p !== pojem), rng);
    if (ciziDefinice.length < 2 || ciziPojmy.length < 2) return;
    ulohy.push({
      id: `${tema.id}-pojem-${i}`, ...zaklad(tema), druh: 'pojem-definice',
      otazka: jazyk === 'cs' ? `Co znamená pojem „${pojem}“?` : `Čo znamená pojem „${pojem}“?`,
      zadani: pojem, moznosti: [definice, ciziDefinice[0], ciziDefinice[1]],
      spravna: definice, cil: pojem,
    });
    ulohy.push({
      id: `${tema.id}-definice-${i}`, ...zaklad(tema), druh: 'definice-pojem',
      otazka: jazyk === 'cs' ? 'Který pojem má tento význam?' : 'Ktorý pojem má tento význam?',
      zadani: definice, moznosti: [pojem, ciziPojmy[0], ciziPojmy[1]],
      spravna: pojem, cil: pojem,
    });
  });
  return ulohy;
}

function textoveUlohy(tema: Tema, jazyk: Jazyk): Uloha[] {
  const ct = CTENE_TEXTY.find((x) => x.temaId === tema.id);
  if (!ct) return [];
  return ct.otazky[jazyk].map(([otazka, spravna, d1, d2], i) => ({
    id: `${tema.id}-text-${i}`, ...zaklad(tema), druh: 'porozumeni-textu',
    otazka, text: `${ct.nadpis[jazyk]}\n${ct.text[jazyk]}`,
    moznosti: [spravna, d1, d2], spravna, poslech: ct.text[jazyk],
  }));
}

function doplnovaciUlohy(tema: Tema, jazyk: Jazyk): Uloha[] {
  const ulohy: Uloha[] = [];
  const otazkaEmoji = jazyk === 'cs'
    ? 'Doplň chybějící slovo. Který obrázek do věty patří?'
    : 'Doplň chýbajúce slovo. Ktorý obrázok do vety patrí?';
  const otazkaSlovo = jazyk === 'cs'
    ? 'Doplň chybějící slovo.'
    : 'Doplň chýbajúce slovo.';
  DOPLNOVACKY_1_STUPEN.filter((d) => d.temaId === tema.id).forEach((d, i) => {
    const slovo = d.slovo[jazyk];
    const emoji = EMOJI_SLOV[jazyk][slovo];
    const spatnaEmoji = d.spatna[jazyk].map((s) => EMOJI_SLOV[jazyk][s]);
    if (emoji && spatnaEmoji.every(Boolean)) {
      ulohy.push({
        id: `${tema.id}-dopln-emoji-${i}`, ...zaklad(tema), druh: 'dopln-emoji',
        otazka: otazkaEmoji, zadani: d.veta[jazyk],
        moznosti: [emoji, ...spatnaEmoji], spravna: emoji,
        cilSlovo: slovo, poslech: d.veta[jazyk].replace('___', slovo), cil: slovo,
      });
    }
    // 3.-5. rocnik: vedle emoji i vyber slova ze seznamu.
    if (tema.rocnik >= 3) {
      ulohy.push({
        id: `${tema.id}-dopln-slovo-${i}`, ...zaklad(tema), druh: 'dopln-slovo',
        otazka: otazkaSlovo, zadani: d.veta[jazyk],
        moznosti: [slovo, ...d.spatna[jazyk]], spravna: slovo,
        cilSlovo: slovo, poslech: d.veta[jazyk].replace('___', slovo), cil: slovo,
      });
    }
  });
  DOPLNOVACKY_2_STUPEN.filter((d) => d.temaId === tema.id).forEach((d, i) => {
    const slovo = d.slovo[jazyk];
    ulohy.push({
      id: `${tema.id}-dopln-slovo-2st-${i}`, ...zaklad(tema), druh: 'dopln-slovo',
      otazka: otazkaSlovo, zadani: d.veta[jazyk],
      moznosti: [slovo, ...d.spatna[jazyk]], spravna: slovo,
      cilSlovo: slovo, prijatelne: d.prijatelne?.[jazyk] ?? [],
      poslech: d.veta[jazyk].replace('___', slovo), cil: slovo,
    });
  });
  return ulohy;
}

const cache = new Map<string, Uloha[]>();

export function poolTematu(temaId: string, jazyk: Jazyk): Uloha[] {
  const klic = `${temaId}|${jazyk}`;
  const ulozeny = cache.get(klic);
  if (ulozeny) return ulozeny;
  const tema = temaPodleId(temaId);
  if (!tema) throw new Error(`Nezname tema: ${temaId}`);
  const pool = [
    ...kuratorovaneUlohy(tema, jazyk),
    ...pojmoveUlohy(tema, jazyk),
    ...textoveUlohy(tema, jazyk),
    ...doplnovaciUlohy(tema, jazyk),
    ...generovaneUlohy(temaId, jazyk),
  ];
  // Deduplikace podle id (pojistka proti dvojimu zarazeni).
  const videna = new Set<string>();
  const vysledek = pool.filter((u) => {
    if (videna.has(u.id)) return false;
    videna.add(u.id);
    return true;
  });
  cache.set(klic, vysledek);
  return vysledek;
}

export const DELKA_MISE = 6;

// Mise: DELKA_MISE uloh bez opakovani, moznosti zamichane podle seedu.
export function vytvorMisi(
  temaId: string, jazyk: Jazyk, seed: number, prvniDruh?: string,
): Uloha[] {
  const rng = vytvorRng(seed);
  const pool = poolTematu(temaId, jazyk);
  let vybrane = zamichej(pool, rng).slice(0, Math.min(DELKA_MISE, pool.length));
  if (prvniDruh) {
    const cilova = pool.find((u) => u.druh === prvniDruh);
    if (cilova && !vybrane.some((u) => u.id === cilova.id)) {
      vybrane = [cilova, ...vybrane.slice(0, DELKA_MISE - 1)];
    } else if (cilova) {
      vybrane = [cilova, ...vybrane.filter((u) => u.id !== cilova.id)];
    }
  }
  return vybrane.map((u) => ({ ...u, moznosti: zamichej(u.moznosti, rng) }));
}

export function pocetUlohRocniku(rocnik: number, jazyk: Jazyk): number {
  return TEMATA.filter((t) => t.rocnik === rocnik)
    .reduce((soucet, t) => soucet + poolTematu(t.id, jazyk).length, 0);
}
