import type { Jazyk, Rocnik } from '../obsah/typy.ts';

export interface Nastaveni {
  jazyk: Jazyk;
  klidnyRezim: boolean;
  vetsiText: boolean;
  vlastniRocnik: Rocnik;
}

export interface PokrokTematu {
  dokonceneMise: number;
  spravneNaPrvniPokus: number;
  celkemUloh: number;
}

export interface StavAplikace {
  verze: 1;
  nastaveni: Nastaveni;
  pokrok: Record<string, PokrokTematu>;
  // Samolepky do sbirky: id tematu dokoncene mise (bez emoji obsahu,
  // zobrazuji se jako typograficke karty s nazvem tematu).
  sbirka: string[];
  profilJmeno: string;
  // Hash PINu (nikdy samotny PIN); null = PIN zatim nenastaveny.
  pinHash: string | null;
  souhlasSynchronizace: boolean;
}

export const VYCHOZI_STAV: StavAplikace = {
  verze: 1,
  nastaveni: { jazyk: 'cs', klidnyRezim: false, vetsiText: false, vlastniRocnik: 1 },
  pokrok: {},
  sbirka: [],
  profilJmeno: '',
  pinHash: null,
  souhlasSynchronizace: false,
};
