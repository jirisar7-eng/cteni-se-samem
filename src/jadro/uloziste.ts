// Lokalne uloziste stavu pres AsyncStorage. Serializace a validace jsou
// ciste funkce (testovatelne bez zarizeni).
import AsyncStorage from '@react-native-async-storage/async-storage';
import { VYCHOZI_STAV, type StavAplikace } from './typy.ts';

const KLIC = 'cteni-se-samem-stav-v1';

export function serializujStav(stav: StavAplikace): string {
  return JSON.stringify(stav);
}

export function parsujStav(text: string | null): StavAplikace {
  if (!text) return VYCHOZI_STAV;
  try {
    const data = JSON.parse(text) as Partial<StavAplikace>;
    if (data.verze !== 1) return VYCHOZI_STAV;
    return {
      verze: 1,
      nastaveni: { ...VYCHOZI_STAV.nastaveni, ...(data.nastaveni ?? {}) },
      pokrok: data.pokrok ?? {},
      sbirka: Array.isArray(data.sbirka) ? data.sbirka : [],
      profilJmeno: typeof data.profilJmeno === 'string' ? data.profilJmeno : '',
      pinHash: typeof data.pinHash === 'string' ? data.pinHash : null,
      souhlasSynchronizace: data.souhlasSynchronizace === true,
    };
  } catch {
    return VYCHOZI_STAV;
  }
}

export async function nactiStav(): Promise<StavAplikace> {
  try {
    return parsujStav(await AsyncStorage.getItem(KLIC));
  } catch {
    return VYCHOZI_STAV;
  }
}

export async function ulozStav(stav: StavAplikace): Promise<void> {
  try {
    await AsyncStorage.setItem(KLIC, serializujStav(stav));
  } catch {
    // Uloziste neni dostupne; aplikace dal funguje v pameti.
  }
}

export async function smazStav(): Promise<void> {
  try {
    await AsyncStorage.removeItem(KLIC);
  } catch {
    // Viz ulozStav.
  }
}
