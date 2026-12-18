// Format kuratorovane banky: pojmy a ulohy per tema, CZ i SK zvlast.
// Pojem: [pojemCs, definiceCs, pojemSk, definiceSk]
// Uloha: [temaId, otazkaCs, spravnaCs, spatna1Cs, spatna2Cs,
//         otazkaSk, spravnaSk, spatna1Sk, spatna2Sk]
export type PojemRadek = [string, string, string, string];
export type UlohaRadek = [string, string, string, string, string, string, string, string, string];

export type PojmyMap = Record<string, PojemRadek[]>;
