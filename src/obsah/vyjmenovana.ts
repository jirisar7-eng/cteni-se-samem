// Referencni seznamy vyjmenovanych (CZ) a vybranych (SK) slov.
// Slouzi generatoru uloh i nezavislym testum: spravny tvar musi byt v seznamu,
// chybny tvar (zamenene i/y) v seznamu byt nesmi.
import type { Jazyk } from './typy.ts';

export const VYJMENOVANA: Record<Jazyk, Record<string, string[]>> = {
  cs: {
    B: ['být', 'bydlit', 'obyvatel', 'byt', 'příbytek', 'nábytek', 'dobytek', 'obyčej', 'bystrý', 'bylina', 'kobyla', 'býk', 'Přibyslav'],
    L: ['slyšet', 'mlýn', 'blýskat se', 'polykat', 'plynout', 'plýtvat', 'vzlykat', 'lysý', 'lýko', 'lýže', 'pelyněk', 'plyš'],
    M: ['my', 'mýt', 'myslit', 'mýlit se', 'hmyz', 'myš', 'hlemýžď', 'mýtit', 'zamykat', 'smýkat', 'dmýchat', 'chmýří', 'nachomýtnout se', 'Litomyšl'],
    P: ['pýcha', 'pytel', 'pysk', 'netopýr', 'slepýš', 'pyl', 'kopyto', 'klopýtat', 'třpytit se', 'zpytovat', 'pykat', 'pýr', 'pýřit se'],
    S: ['syn', 'sytý', 'sýr', 'sychravý', 'usychat', 'sýkora', 'sýček', 'sysel', 'syrový'],
    V: ['vy', 'vysoký', 'výt', 'výskat', 'zvykat', 'žvýkat', 'vydra', 'výr', 'vyžle', 'povyk', 'výheň', 'slova s předponou vy-/vý-'],
    Z: ['brzy', 'jazyk', 'nazývat', 'Ruzyně'],
  },
  sk: {
    B: ['byť', 'bydlisko', 'bystrý', 'býk', 'kobyla', 'obyčaj', 'dobytok', 'nábytok'],
    M: ['my', 'myš', 'mýliť sa', 'hmyz', 'mýto', 'zamykať', 'šmýkať sa'],
    P: ['pýcha', 'pýtať sa', 'pytliak', 'kopyto', 'netopier', 'pysk'],
    R: ['ryba', 'rýchly', 'ryža', 'rýpať', 'strýc', 'kryť', 'ryšavý'],
    S: ['syn', 'sýkorka', 'syr', 'sýty', 'sychravý', 'sysel'],
    V: ['vy', 'vysoký', 'vydra', 'výr', 'zvyk', 'žuvkať'],
    Z: ['jazyk', 'nazývať', 'ozývať sa'],
  },
};

// Slova s i po obojetne souhlascce, ktera vyjmenovana NEJSOU (past pro ulohy).
export const SLOVA_S_I: Record<Jazyk, string[]> = {
  cs: ['bít', 'bílý', 'líska', 'lípa', 'mít', 'míra', 'pít', 'síla', 'sít', 'víla', 'vítr', 'zima', 'zítra'],
  sk: ['biť', 'biely', 'lípa', 'míra', 'písať', 'sila', 'víla', 'vietor', 'zima'],
};

export function vsechnaVyjmenovana(jazyk: Jazyk): string[] {
  return Object.values(VYJMENOVANA[jazyk]).flat();
}
