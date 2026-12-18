// Spolecny design system aplikaci se Samem (prevzato z Matematiky se Samem):
// Sam zluty, modra vesta, svetle pozadi, mekke zaoblene karty, zlaty akcent.
// Alfa 0.1.0 ma jen svetly vzhled; tmavy/OLED je otevrena polozka.
export interface Tokeny {
  pozadi: string;
  povrch: string;
  povrchZtlumeny: string;
  text: string;
  textZtlumeny: string;
  okraj: string;
  primarni: string;
  naPrimarni: string;
  akcent: string;
  spravne: string;
  meritkoTextu: number;
}

export const TOKENY: Omit<Tokeny, 'meritkoTextu'> = {
  pozadi: '#FFF9F0', povrch: '#FFFFFF', povrchZtlumeny: '#F3E9D7',
  text: '#2B2118', textZtlumeny: '#6B5D4F', okraj: '#E7D9C4',
  primarni: '#1F6FB2', naPrimarni: '#FFFFFF', akcent: '#E8A93D',
  spravne: '#2E7D4F',
};

export const ROZMERY = {
  // Detsky text min 17, vedlejsi min 15; dotykove cile velke a klidne.
  textDite: 19,
  textDiteVelky: 28,
  textZadani: 72,
  textVedlejsi: 15,
  nadpis: 30,
  dotykMin: 56,
  radiusKarty: 24,
  radiusTlacitka: 999,
  mezera: 16,
  mezeraVelka: 24,
} as const;
