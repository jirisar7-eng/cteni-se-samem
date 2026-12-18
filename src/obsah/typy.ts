// Zakladni typy obsahu: mapa uciva 0.-9. rocnik, temata a ulohy.
// Rocnik 0 = predskolni start (pismena, slabiky, slova) s dospelym.
export type Jazyk = 'cs' | 'sk';
export type Oblast = 'cteni' | 'jazyk' | 'sloh' | 'literatura';
export type Rocnik = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export interface Tema {
  id: string;
  rocnik: Rocnik;
  oblast: Oblast;
  nazev: Record<Jazyk, string>;
  popis: Record<Jazyk, string>;
  // Id zdroje razeni tematu (viz obsah/zdroje.ts a ZDROJE-UCIVA.md).
  zdrojCs: string;
  zdrojSk: string;
  // zakladni = sada uloh v zakladni hloubce; hlubsi = velka generovana sada.
  hloubka: 'zakladni' | 'hlubsi';
}

export type ObrazekId =
  | 'jablka' | 'obchod' | 'kuchyne' | 'dilna' | 'vyprava' | 'dopis' | 'pokoj' | 'snih';

export interface Uloha {
  id: string;
  temaId: string;
  rocnik: Rocnik;
  oblast: Oblast;
  otazka: string;
  // Velke typograficke zadani (pismeno, slabika, slovo, veta).
  zadani?: string;
  // Delsi cteny text k porozumeni.
  text?: string;
  obrazek?: ObrazekId;
  moznosti: string[];
  spravna: string;
  vysvetleni?: string;
  // Co ma precist poslech (expo-speech); bez hlasu aplikace funguje dal.
  poslech?: string;
  // Druh ulohy pro nezavisle testy spravnosti (viz testy/).
  druh: string;
  // Strukturovana data cilu pro nezavisle overeni z referencnich seznamu.
  cil?: string;
  // Doplnovani chybejiciho slova: cilove slovo textem (u emoji varianty se
  // ukaze po spravne volbe) a prijatelne varianty pro psanou odpoved.
  cilSlovo?: string;
  prijatelne?: string[];
}
