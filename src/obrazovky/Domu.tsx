import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { ROZMERY, type Tokeny } from '../design/tokeny.ts';
import { Karta } from '../komponenty/Karta.tsx';
import { SamUcitel } from '../komponenty/Obrazky.tsx';
import { t } from '../lokalizace/index.ts';
import { ROCNIKY, temataRocniku } from '../obsah/mapa.ts';
import { poolTematu } from '../obsah/pool.ts';
import type { Oblast, Rocnik } from '../obsah/typy.ts';
import type { StavAplikace } from '../jadro/typy.ts';

const OBLASTI: { id: Oblast; klic: 'oblastCteni' | 'oblastJazyk' | 'oblastSloh' | 'oblastLiteratura' }[] = [
  { id: 'cteni', klic: 'oblastCteni' },
  { id: 'jazyk', klic: 'oblastJazyk' },
  { id: 'sloh', klic: 'oblastSloh' },
  { id: 'literatura', klic: 'oblastLiteratura' },
];

export function Domu(props: {
  tokeny: Tokeny;
  stav: StavAplikace;
  pocatecniRocnik?: Rocnik;
  onTema: (temaId: string) => void;
}) {
  const { tokeny, stav } = props;
  const jazyk = stav.nastaveni.jazyk;
  const vlastni = stav.nastaveni.vlastniRocnik;
  const [rocnik, setRocnik] = useState<Rocnik>(props.pocatecniRocnik ?? vlastni);
  // Vlastni rocnik prvni a doporuceny, ostatni lze zkoumat bez PINu.
  const poradi = [vlastni, ...ROCNIKY.filter((r) => r !== vlastni)];
  const temata = temataRocniku(rocnik);

  const popisekRocniku = (r: Rocnik) =>
    r === 0 ? t(jazyk, 'predskolniStart') : `${r}. ${t(jazyk, 'rocnik')}`;

  return (
    <ScrollView contentContainerStyle={{ padding: ROZMERY.mezera, gap: ROZMERY.mezera }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: ROZMERY.mezera }}>
        <SamUcitel velikost={88} />
        <View style={{ flex: 1 }}>
          <Text style={{
            fontSize: ROZMERY.nadpis * tokeny.meritkoTextu, fontWeight: '800', color: tokeny.text,
          }}>{t(jazyk, 'nazevAplikace')}</Text>
          <Text style={{
            fontSize: ROZMERY.textDite * tokeny.meritkoTextu, color: tokeny.textZtlumeny,
          }}>{rocnik >= 6 ? t(jazyk, 'pozdravStarsi') : t(jazyk, 'pozdravMladsi')}</Text>
        </View>
      </View>

      <Text style={{
        fontSize: ROZMERY.textDite * tokeny.meritkoTextu, fontWeight: '700', color: tokeny.text,
      }}>{t(jazyk, 'vyberRocnik')}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {poradi.map((r) => (
          <Pressable key={r} accessibilityRole="button"
            accessibilityLabel={popisekRocniku(r)}
            accessibilityState={{ selected: rocnik === r }}
            onPress={() => setRocnik(r)}
            style={{
              minHeight: ROZMERY.dotykMin, justifyContent: 'center',
              paddingHorizontal: 16, borderRadius: ROZMERY.radiusTlacitka,
              backgroundColor: rocnik === r ? tokeny.primarni : tokeny.povrch,
              borderWidth: 1, borderColor: r === vlastni ? tokeny.akcent : tokeny.okraj,
            }}>
            <Text style={{
              fontSize: ROZMERY.textVedlejsi * tokeny.meritkoTextu, fontWeight: '700',
              color: rocnik === r ? tokeny.naPrimarni : tokeny.text,
            }}>
              {popisekRocniku(r)}{r === vlastni && r !== 0 ? ` (${t(jazyk, 'doporucenyRocnik')})` : ''}
            </Text>
          </Pressable>
        ))}
      </View>

      {rocnik === 0 ? (
        <Text style={{
          fontSize: ROZMERY.textDite * tokeny.meritkoTextu, color: tokeny.textZtlumeny,
        }}>{t(jazyk, 'predskolniPopis')}</Text>
      ) : null}

      {OBLASTI.map((oblast) => {
        const temataOblasti = temata.filter((x) => x.oblast === oblast.id);
        if (temataOblasti.length === 0) return null;
        return (
          <View key={oblast.id} style={{ gap: 10 }}>
            <Text style={{
              fontSize: ROZMERY.textDite * tokeny.meritkoTextu, fontWeight: '800',
              color: tokeny.text, marginTop: 8,
            }}>{t(jazyk, oblast.klic)}</Text>
            {temataOblasti.map((tema) => {
              const pokrok = stav.pokrok[tema.id];
              const popis = `${tema.popis[jazyk]} · ${poolTematu(tema.id, jazyk).length} ${t(jazyk, 'ulohVPoolu')}`
                + (pokrok ? ` · ${pokrok.dokonceneMise}× ${t(jazyk, 'mise')}` : '');
              return (
                <Karta key={tema.id} tokeny={tokeny} nadpis={tema.nazev[jazyk]}
                  popis={popis} onPress={() => props.onTema(tema.id)} />
              );
            })}
          </View>
        );
      })}
    </ScrollView>
  );
}
