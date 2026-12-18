// Generovane hlubsi sady uloh z referencnich seznamu (pismena, slabiky,
// slova, vyjmenovana slova, slovni druhy, tvrde/mekke souhlasky, prislovce).
// Kazda uloha nese druh a cil, aby testy mohly spravnost overit nezavisle
// z referencnich dat, ne jen z generatoru.
import {
  ABECEDA, DLOUHE_SAMOHLASKY, KRATKE_SAMOHLASKY, PRIKLADY_PISMEN,
  SAMOHLASKY, SAMOHLASKY_SLABIKY, SOUHLASKY_SLABIKY, pismenaSPriklademNaZacatku,
  prvniPismeno,
} from './pismena.ts';
import { SLOVA, slovaJazyka } from './slova.ts';
import { VYJMENOVANA, SLOVA_S_I, vsechnaVyjmenovana } from './vyjmenovana.ts';
import { SLOVNI_DRUHY } from './slovni-druhy.ts';
import { temaPodleId } from './mapa.ts';
import { vytvorRng, vyberDistraktory, zamichej, type Rng } from './nahoda.ts';
import type { Jazyk, Uloha } from './typy.ts';

function zaklad(temaId: string): { rocnik: Uloha['rocnik']; oblast: Uloha['oblast'] } {
  const tema = temaPodleId(temaId);
  if (!tema) throw new Error(`Nezname tema: ${temaId}`);
  return { rocnik: tema.rocnik, oblast: tema.oblast };
}

function texty(jazyk: Jazyk) {
  return jazyk === 'cs' ? {
    pismenoOtazka: 'Které písmeno vidíš?',
    zacatekOtazka: (s: string) => `Kterým písmenem začíná slovo „${s}“?`,
    slabikaSloz: 'Slož slabiku:',
    slabikaOtazka: 'Kterou slabiku vidíš?',
    obrazekOtazka: 'Co je na obrázku?',
    poslechOtazka: 'Poslechni si slovo a vyber ho.',
    prvniPismenoOtazka: (s: string) => `Kterým písmenem začíná slovo „${s}“?`,
    samohlaskaOtazka: 'Které písmeno je samohláska?',
    souhlaskaOtazka: 'Které písmeno je souhláska?',
    dlouhaOtazka: 'Která samohláska je dlouhá?',
    druhOtazka: (s: string) => `Ke kterému slovnímu druhu patří slovo „${s}“?`,
    vyjmenovaneOtazka: 'Které slovo je napsané správně?',
    patriVyjmenovane: (s: string) => `Patří slovo „${s}“ mezi vyjmenovaná slova?`,
    ano: 'ano', ne: 'ne', nevim: 'nevím',
    doplnIy: (s: string) => `Doplň i nebo y: ${s}`,
    prislovceDruh: (s: string) => `Jaký druh příslovce je slovo „${s}“?`,
    mista: 'místa', casu: 'času', zpusobu: 'způsobu',
  } : {
    pismenoOtazka: 'Ktoré písmeno vidíš?',
    zacatekOtazka: (s: string) => `Ktorým písmenom sa začína slovo „${s}“?`,
    slabikaSloz: 'Zlož slabiku:',
    slabikaOtazka: 'Ktorú slabiku vidíš?',
    obrazekOtazka: 'Čo je na obrázku?',
    poslechOtazka: 'Vypočuj si slovo a vyber ho.',
    prvniPismenoOtazka: (s: string) => `Ktorým písmenom sa začína slovo „${s}“?`,
    samohlaskaOtazka: 'Ktoré písmeno je samohláska?',
    souhlaskaOtazka: 'Ktoré písmeno je spoluhláska?',
    dlouhaOtazka: 'Ktorá samohláska je dlhá?',
    druhOtazka: (s: string) => `Ku ktorému slovnému druhu patrí slovo „${s}“?`,
    vyjmenovaneOtazka: 'Ktoré slovo je napísané správne?',
    patriVyjmenovane: (s: string) => `Patrí slovo „${s}“ medzi vybrané slová?`,
    ano: 'áno', ne: 'nie', nevim: 'neviem',
    doplnIy: (s: string) => `Doplň i alebo y: ${s}`,
    prislovceDruh: (s: string) => `Aký druh príslovky je slovo „${s}“?`,
    mista: 'miesta', casu: 'času', zpusobu: 'spôsobu',
  };
}

function ulohyPismen(temaId: string, jazyk: Jazyk, rng: Rng): Uloha[] {
  const t = texty(jazyk); const z = zaklad(temaId); const ulohy: Uloha[] = [];
  for (const pismeno of ABECEDA[jazyk]) {
    const [d1, d2] = vyberDistraktory(ABECEDA[jazyk], pismeno, 2, rng);
    ulohy.push({
      id: `${temaId}-pismeno-${pismeno}`, temaId, ...z, druh: 'pismeno-poznavani',
      otazka: t.pismenoOtazka, zadani: pismeno, moznosti: [pismeno, d1, d2],
      spravna: pismeno, poslech: pismeno.toLowerCase(), cil: pismeno,
    });
  }
  for (const pismeno of pismenaSPriklademNaZacatku(jazyk)) {
    const slovo = PRIKLADY_PISMEN[jazyk][pismeno];
    const [d1, d2] = vyberDistraktory(ABECEDA[jazyk], pismeno, 2, rng);
    ulohy.push({
      id: `${temaId}-zacatek-${pismeno}`, temaId, ...z, druh: 'pismeno-zacatek-slova',
      otazka: t.zacatekOtazka(slovo), zadani: slovo, moznosti: [pismeno, d1, d2],
      spravna: pismeno, poslech: slovo, cil: slovo,
    });
  }
  return ulohy;
}

function ulohySlabik(temaId: string, jazyk: Jazyk, rng: Rng): Uloha[] {
  const t = texty(jazyk); const z = zaklad(temaId); const ulohy: Uloha[] = [];
  const vsechny: string[] = [];
  for (const s of SOUHLASKY_SLABIKY[jazyk]) {
    for (const v of SAMOHLASKY_SLABIKY[jazyk]) vsechny.push(s + v.toLowerCase());
  }
  for (const slabika of vsechny) {
    const souhlaska = slabika.slice(0, -1);
    const samohlaska = slabika.slice(-1).toUpperCase();
    const [d1, d2] = vyberDistraktory(vsechny, slabika, 2, rng);
    ulohy.push({
      id: `${temaId}-slabika-${slabika}`, temaId, ...z, druh: 'slabika-cteni',
      otazka: t.slabikaOtazka, zadani: slabika, moznosti: [slabika, d1, d2],
      spravna: slabika, poslech: slabika.toLowerCase(), cil: slabika,
    });
    ulohy.push({
      id: `${temaId}-skladani-${slabika}`, temaId, ...z, druh: 'slabika-skladani',
      otazka: t.slabikaSloz, zadani: `${souhlaska} + ${samohlaska}`,
      moznosti: [slabika, samohlaska + souhlaska.toLowerCase(),
        souhlaska + (samohlaska === 'A' ? 'e' : 'a')],
      spravna: slabika, poslech: slabika.toLowerCase(), cil: `${souhlaska}+${samohlaska}`,
    });
  }
  return ulohy;
}

function ulohySlov(temaId: string, jazyk: Jazyk, rng: Rng): Uloha[] {
  const t = texty(jazyk); const z = zaklad(temaId); const ulohy: Uloha[] = [];
  const vsechna = slovaJazyka(jazyk);
  for (const slovo of SLOVA) {
    const nazev = slovo[jazyk];
    const [d1, d2] = vyberDistraktory(vsechna, nazev, 2, rng);
    if (slovo.obrazek) {
      ulohy.push({
        id: `${temaId}-obrazek-${slovo.obrazek}`, temaId, ...z, druh: 'slovo-obrazek',
        otazka: t.obrazekOtazka, obrazek: slovo.obrazek,
        moznosti: [nazev, d1, d2], spravna: nazev, poslech: nazev, cil: slovo.obrazek,
      });
    }
    ulohy.push({
      id: `${temaId}-poslech-${nazev}`, temaId, ...z, druh: 'slovo-poslech',
      otazka: t.poslechOtazka, zadani: '• '.repeat(nazev.length).trim(),
      moznosti: [nazev, d1, d2], spravna: nazev, poslech: nazev, cil: nazev,
    });
    const prvni = prvniPismeno(nazev, jazyk);
    const [p1, p2] = vyberDistraktory(ABECEDA[jazyk], prvni, 2, rng);
    ulohy.push({
      id: `${temaId}-prvni-${nazev}`, temaId, ...z, druh: 'slovo-prvni-pismeno',
      otazka: t.prvniPismenoOtazka(nazev), zadani: nazev,
      moznosti: [prvni, p1, p2], spravna: prvni, poslech: nazev, cil: nazev,
    });
  }
  return ulohy;
}

function ulohySamohlasek(temaId: string, jazyk: Jazyk, rng: Rng): Uloha[] {
  const t = texty(jazyk); const z = zaklad(temaId); const ulohy: Uloha[] = [];
  const souhlasky = ABECEDA[jazyk].filter((p) => !SAMOHLASKY[jazyk].includes(p));
  for (const s of SAMOHLASKY[jazyk]) {
    const [d1, d2] = vyberDistraktory(souhlasky, s, 2, rng);
    ulohy.push({
      id: `${temaId}-samohlaska-${s}`, temaId, ...z, druh: 'samohlaska-vyber',
      otazka: t.samohlaskaOtazka, moznosti: [s, d1, d2], spravna: s,
      poslech: s.toLowerCase(), cil: s,
    });
  }
  for (const s of souhlasky) {
    const [d1, d2] = vyberDistraktory(SAMOHLASKY[jazyk], s, 2, rng);
    ulohy.push({
      id: `${temaId}-souhlaska-${s}`, temaId, ...z, druh: 'souhlaska-vyber',
      otazka: t.souhlaskaOtazka, moznosti: [s, d1, d2], spravna: s,
      poslech: s.toLowerCase(), cil: s,
    });
  }
  for (const s of DLOUHE_SAMOHLASKY[jazyk]) {
    const [d1, d2] = vyberDistraktory(KRATKE_SAMOHLASKY[jazyk], s, 2, rng);
    ulohy.push({
      id: `${temaId}-dlouha-${s}`, temaId, ...z, druh: 'dlouha-samohlaska-vyber',
      otazka: t.dlouhaOtazka, moznosti: [s, d1, d2], spravna: s,
      poslech: s.toLowerCase(), cil: s,
    });
  }
  return ulohy;
}

function ulohySlovnichDruhu(
  temaId: string, jazyk: Jazyk, rng: Rng, druhy?: string[],
): Uloha[] {
  const t = texty(jazyk); const z = zaklad(temaId); const ulohy: Uloha[] = [];
  const vsechnyDruhy = Object.keys(SLOVNI_DRUHY[jazyk]);
  const vybrane = druhy ?? vsechnyDruhy;
  for (const druh of vybrane) {
    for (const slovo of SLOVNI_DRUHY[jazyk][druh] ?? []) {
      const [d1, d2] = vyberDistraktory(vybrane, druh, 2, rng);
      ulohy.push({
        id: `${temaId}-druh-${slovo}`, temaId, ...z, druh: 'slovni-druh',
        otazka: t.druhOtazka(slovo), zadani: slovo, moznosti: [druh, d1, d2],
        spravna: druh, poslech: slovo, cil: slovo,
      });
    }
  }
  return ulohy;
}

function zamenIY(slovo: string): string {
  return slovo.replace(/ý/g, 'í').replace(/y/g, 'i');
}

function ulohyVyjmenovanych(temaId: string, jazyk: Jazyk, rng: Rng): Uloha[] {
  const t = texty(jazyk); const z = zaklad(temaId); const ulohy: Uloha[] = [];
  const seznam = vsechnaVyjmenovana(jazyk).filter((s) => /y|ý/.test(s) && !s.includes(' '));
  for (const slovo of seznam) {
    const spatne = zamenIY(slovo);
    if (spatne === slovo || seznam.includes(spatne)) continue;
    const [dalsi] = vyberDistraktory(SLOVA_S_I[jazyk], slovo, 1, rng);
    ulohy.push({
      id: `${temaId}-vyjmenovane-${slovo}`, temaId, ...z, druh: 'vyjmenovane-tvar',
      otazka: t.vyjmenovaneOtazka, moznosti: [slovo, spatne, dalsi],
      spravna: slovo, poslech: slovo, cil: slovo,
    });
    ulohy.push({
      id: `${temaId}-patri-${slovo}`, temaId, ...z, druh: 'vyjmenovane-patri',
      otazka: t.patriVyjmenovane(slovo), zadani: slovo,
      moznosti: [t.ano, t.ne, t.nevim], spravna: t.ano, poslech: slovo, cil: slovo,
    });
  }
  for (const slovo of SLOVA_S_I[jazyk]) {
    ulohy.push({
      id: `${temaId}-nepatri-${slovo}`, temaId, ...z, druh: 'vyjmenovane-nepatri',
      otazka: t.patriVyjmenovane(slovo), zadani: slovo,
      moznosti: [t.ne, t.ano, t.nevim], spravna: t.ne, poslech: slovo, cil: slovo,
    });
  }
  return ulohy;
}

// Tvrde a mekka souhlasky: doplneni i/y do slova.
const TVRDE_MEKKKE: Record<Jazyk, { tvrde: string[]; mekka: string[]; slova: [string, string][] }> = {
  cs: {
    tvrde: ['h', 'ch', 'k', 'r', 'd', 't', 'n'],
    mekka: ['ž', 'š', 'č', 'ř', 'c', 'j', 'ď', 'ť', 'ň'],
    slova: [
      ['d_m', 'ý'], ['t_den', 'ý'], ['n_zký', 'í'], ['h_storie', 'i'], ['ch_ba', 'y'],
      ['k_tka', 'y'], ['r_ba', 'y'], ['ž_vot', 'i'], ['š_pka', 'i'], ['č_slo', 'í'],
      ['ř_kat', 'í'], ['c_klus', 'y'], ['j_ný', 'i'], ['d_vka', 'í'], ['t_cho', 'i'],
    ],
  },
  sk: {
    tvrde: ['h', 'ch', 'k', 'g', 'd', 't', 'n', 'l'],
    mekka: ['ž', 'š', 'č', 'dž', 'c', 'j', 'ď', 'ť', 'ň', 'ľ'],
    slova: [
      ['d_m', 'y'], ['t_ždeň', 'ý'], ['h_stória', 'i'], ['ch_ba', 'y'], ['k_tica', 'y'],
      ['ž_vot', 'i'], ['š_pka', 'i'], ['č_slo', 'í'], ['c_klus', 'y'], ['š_roký', 'i'],
      ['d_vka', 'í'], ['t_cho', 'i'], ['l_žica', 'y'], ['g_tara', 'i'],
    ],
  },
};

function ulohyTvrdeMekke(temaId: string, jazyk: Jazyk): Uloha[] {
  const t = texty(jazyk); const z = zaklad(temaId);
  return TVRDE_MEKKKE[jazyk].slova.map(([vzorec, spravna]) => ({
    id: `${temaId}-iy-${vzorec}`, temaId, ...z, druh: 'tvrde-mekke-iy' as const,
    otazka: t.doplnIy(vzorec), zadani: vzorec,
    moznosti: [spravna, spravna === 'y' ? 'i' : 'y', spravna === 'ý' ? 'í' : 'ý'],
    spravna, cil: vzorec,
  }));
}

const PRISLOVCE_DRUHY: Record<Jazyk, Record<string, string[]>> = {
  cs: {
    mista: ['doma', 'venku', 'daleko', 'blízko', 'nahoře', 'dole'],
    casu: ['dnes', 'včera', 'zítra', 'ráno', 'večer', 'brzy'],
    zpusobu: ['rychle', 'pomalu', 'nahlas', 'tiše', 'dobře', 'špatně'],
  },
  sk: {
    mista: ['doma', 'vonku', 'ďaleko', 'blízko', 'hore', 'dole'],
    casu: ['dnes', 'včera', 'zajtra', 'ráno', 'večer', 'skoro'],
    zpusobu: ['rýchlo', 'pomaly', 'nahlas', 'ticho', 'dobre', 'zle'],
  },
};

function ulohyPrislovci(temaId: string, jazyk: Jazyk): Uloha[] {
  const t = texty(jazyk); const z = zaklad(temaId); const ulohy: Uloha[] = [];
  const nazvy: Record<string, string> = { mista: t.mista, casu: t.casu, zpusobu: t.zpusobu };
  for (const [druh, slova] of Object.entries(PRISLOVCE_DRUHY[jazyk])) {
    for (const slovo of slova) {
      ulohy.push({
        id: `${temaId}-prislovce-${slovo}`, temaId, ...z, druh: 'prislovce-druh',
        otazka: t.prislovceDruh(slovo), zadani: slovo,
        moznosti: [nazvy[druh], ...Object.values(nazvy).filter((n) => n !== nazvy[druh])],
        spravna: nazvy[druh], poslech: slovo, cil: slovo,
      });
    }
  }
  return ulohy;
}

// Generovany pool pro hlubsi temata; pro ostatni temata prazdny.
export function generovaneUlohy(temaId: string, jazyk: Jazyk): Uloha[] {
  const rng = vytvorRng(20261218);
  switch (temaId) {
    case 'start-pismena':
    case 'r1-pismena-hlasky':
      return ulohyPismen(temaId, jazyk, rng);
    case 'start-slabiky':
    case 'r1-slabiky-slova':
      return ulohySlabik(temaId, jazyk, rng);
    case 'start-slova':
      return ulohySlov(temaId, jazyk, rng);
    case 'r1-samohlasky-souhlasky':
    case 'r1-dlouhe-kratke':
      return ulohySamohlasek(temaId, jazyk, rng);
    case 'r2-podstatna-jmena-slovesa':
      return ulohySlovnichDruhu(temaId, jazyk, rng,
        jazyk === 'cs'
          ? ['podstatné jméno', 'sloveso', 'přídavné jméno']
          : ['podstatné meno', 'sloveso', 'prídavné meno']);
    case 'r2-tvrde-mekke':
      return ulohyTvrdeMekke(temaId, jazyk);
    case 'r3-vyjmenovana-slova':
    case 'r4-vyjmenovana-prohloubeni':
      return ulohyVyjmenovanych(temaId, jazyk, rng);
    case 'r3-slovni-druhy':
      return ulohySlovnichDruhu(temaId, jazyk, rng);
    case 'r5-prislovce':
      return [...ulohyPrislovci(temaId, jazyk),
        ...ulohySlovnichDruhu(temaId, jazyk, rng,
          jazyk === 'cs' ? ['příslovce', 'přídavné jméno', 'sloveso'] : ['príslovka', 'prídavné meno', 'sloveso'])];
    case 'r7-neohebne-druhy':
      return ulohySlovnichDruhu(temaId, jazyk, rng,
        jazyk === 'cs'
          ? ['příslovce', 'předložka', 'spojka', 'částice', 'citoslovce']
          : ['príslovka', 'predložka', 'spojka', 'častica', 'citoslovce']);
    default:
      return [];
  }
}

export { zamichej };
