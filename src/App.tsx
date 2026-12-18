import React, { useEffect, useState } from 'react';
import { Platform, SafeAreaView, StatusBar, View } from 'react-native';
import { TOKENY, type Tokeny } from './design/tokeny.ts';
import { SpodniNavigace, type Zalozka } from './komponenty/SpodniNavigace.tsx';
import { t } from './lokalizace/index.ts';
import { nactiStav, smazStav, ulozStav } from './jadro/uloziste.ts';
import { VYCHOZI_STAV, type StavAplikace } from './jadro/typy.ts';
import type { Rocnik } from './obsah/typy.ts';
import { Domu } from './obrazovky/Domu.tsx';
import { Mise } from './obrazovky/Mise.tsx';
import { Rodice } from './obrazovky/Rodice.tsx';
import { Sbirka } from './obrazovky/Sbirka.tsx';

// Deep link (prepared): na webu lze otevrit konkretni misi nebo stranku
// pres parametry ?tema=<id>, ?obrazovka=rodice|zdroje|sbirka, ?rocnik=7,
// ?jazyk=sk. Slouzi i pro screenshoty a sdileni odkazu na cviceni.
function parametryOdkazu(): URLSearchParams {
  if (Platform.OS !== 'web') return new URLSearchParams();
  const lokace = (globalThis as { location?: { search?: string } }).location;
  return new URLSearchParams(lokace?.search ?? '');
}

export default function App() {
  const parametry = parametryOdkazu();
  const [stav, setStav] = useState<StavAplikace>(VYCHOZI_STAV);
  const [nacteno, setNacteno] = useState(false);
  const [zalozka, setZalozka] = useState<Zalozka>(() => {
    const o = parametry.get('obrazovka');
    return o === 'rodice' || o === 'zdroje' ? 'rodice' : o === 'sbirka' ? 'sbirka' : 'domu';
  });
  const [aktivniTema, setAktivniTema] = useState<string | null>(parametry.get('tema'));

  useEffect(() => {
    let zruseno = false;
    nactiStav().then((nacteny) => {
      if (zruseno) return;
      const jazykParam = parametry.get('jazyk');
      if (jazykParam === 'cs' || jazykParam === 'sk') {
        nacteny = {
          ...nacteny,
          nastaveni: { ...nacteny.nastaveni, jazyk: jazykParam },
        };
      }
      setStav(nacteny);
      setNacteno(true);
    });
    return () => { zruseno = true; };
    // Parametry odkazu se ctou jen pri startu.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const zmenStav = (novy: StavAplikace) => {
    setStav(novy);
    void ulozStav(novy);
  };

  const tokeny: Tokeny = {
    ...TOKENY,
    meritkoTextu: stav.nastaveni.vetsiText ? 1.15 : 1,
  };
  const jazyk = stav.nastaveni.jazyk;
  const rocnikParam = Number(parametry.get('rocnik'));
  const pocatecniRocnik = Number.isInteger(rocnikParam) && rocnikParam >= 0 && rocnikParam <= 9
    ? (rocnikParam as Rocnik) : undefined;

  const dokoncenaMise = (temaId: string, spravne: number, celkem: number) => {
    const dosavadni = stav.pokrok[temaId] ?? {
      dokonceneMise: 0, spravneNaPrvniPokus: 0, celkemUloh: 0,
    };
    zmenStav({
      ...stav,
      pokrok: {
        ...stav.pokrok,
        [temaId]: {
          dokonceneMise: dosavadni.dokonceneMise + 1,
          spravneNaPrvniPokus: dosavadni.spravneNaPrvniPokus + spravne,
          celkemUloh: dosavadni.celkemUloh + celkem,
        },
      },
      sbirka: [...stav.sbirka, temaId],
    });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokeny.pozadi }}>
      <StatusBar barStyle="dark-content" />
      <View style={{ flex: 1, maxWidth: 720, width: '100%', alignSelf: 'center' }}>
        {aktivniTema ? (
          <Mise tokeny={tokeny} stav={stav} temaId={aktivniTema}
            pocatecniFaze={parametry.get('faze') === 'mise' ? 'mise' : 'vyklad'}
            prvniDruh={parametry.get('druh') ?? undefined}
            pocatecniRezimPsani={parametry.get('rezim') === 'psani'}
            onKonec={() => setAktivniTema(null)}
            onDokoncena={dokoncenaMise} />
        ) : zalozka === 'domu' ? (
          <Domu tokeny={tokeny} stav={stav} pocatecniRocnik={pocatecniRocnik}
            onTema={setAktivniTema} />
        ) : zalozka === 'sbirka' ? (
          <Sbirka tokeny={tokeny} stav={stav} />
        ) : (
          <Rodice tokeny={tokeny} stav={stav}
            pocatecniPodstranka={parametry.get('obrazovka') === 'zdroje' ? 'zdroje' : null}
            onZmenaStavu={zmenStav}
            onSmazatData={() => {
              void smazStav();
              setStav({
                ...VYCHOZI_STAV,
                nastaveni: { ...VYCHOZI_STAV.nastaveni, jazyk },
              });
            }} />
        )}
      </View>
      {!aktivniTema && nacteno ? (
        <SpodniNavigace tokeny={tokeny} aktivni={zalozka}
          polozky={[
            { id: 'domu', popisek: t(jazyk, 'zalozkaDomu') },
            { id: 'sbirka', popisek: t(jazyk, 'zalozkaSbirka') },
            { id: 'rodice', popisek: t(jazyk, 'zalozkaRodice') },
          ]}
          onVyber={setZalozka} />
      ) : null}
    </SafeAreaView>
  );
}
