import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { ROZMERY, type Tokeny } from '../design/tokeny.ts';
import { Karta } from '../komponenty/Karta.tsx';
import { Sam } from '../komponenty/Obrazky.tsx';
import { t } from '../lokalizace/index.ts';
import { temaPodleId } from '../obsah/mapa.ts';
import type { StavAplikace } from '../jadro/typy.ts';

// Sbírka samolepek jako typografickych karet s nazvem tematu (bez emoji).
export function Sbirka(props: { tokeny: Tokeny; stav: StavAplikace }) {
  const { tokeny, stav } = props;
  const jazyk = stav.nastaveni.jazyk;
  const celkemMisi = Object.values(stav.pokrok)
    .reduce((s, p) => s + p.dokonceneMise, 0);
  return (
    <ScrollView contentContainerStyle={{ padding: ROZMERY.mezera, gap: ROZMERY.mezera }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: ROZMERY.mezera }}>
        <Sam velikost={72} />
        <View style={{ flex: 1 }}>
          <Text style={{
            fontSize: ROZMERY.nadpis * tokeny.meritkoTextu, fontWeight: '800', color: tokeny.text,
          }}>{t(jazyk, 'sbirkaNadpis')}</Text>
          <Text style={{
            fontSize: ROZMERY.textDite * tokeny.meritkoTextu, color: tokeny.textZtlumeny,
          }}>{celkemMisi} {t(jazyk, 'dokonceneMise')}</Text>
        </View>
      </View>
      {stav.sbirka.length === 0 ? (
        <Karta tokeny={tokeny} nadpis={t(jazyk, 'sbirkaPrazdna')} />
      ) : (
        stav.sbirka.map((temaId, i) => {
          const tema = temaPodleId(temaId);
          if (!tema) return null;
          return (
            <Karta key={`${temaId}-${i}`} tokeny={tokeny}
              nadpis={tema.nazev[jazyk]}
              popis={tema.rocnik === 0
                ? t(jazyk, 'predskolniStart')
                : `${tema.rocnik}. ${t(jazyk, 'rocnik')}`} />
          );
        })
      )}
    </ScrollView>
  );
}
