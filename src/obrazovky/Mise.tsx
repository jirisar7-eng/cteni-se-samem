import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { ROZMERY, type Tokeny } from '../design/tokeny.ts';
import { Karta } from '../komponenty/Karta.tsx';
import { SamUcitel, Scena } from '../komponenty/Obrazky.tsx';
import { Tlacitko } from '../komponenty/Tlacitko.tsx';
import { Volba, type StavVolby } from '../komponenty/Volba.tsx';
import { t } from '../lokalizace/index.ts';
import { overPsanouOdpoved } from '../obsah/doplnovani.ts';
import { temaPodleId } from '../obsah/mapa.ts';
import { pojmyTematu, vytvorMisi } from '../obsah/pool.ts';
import { prectiNahlas, zastavRec } from '../zvuk/rec.ts';
import type { StavAplikace } from '../jadro/typy.ts';

// Vyklad tematu (Sam vysvetli) a pak mise: jedna otazka najednou, max 3
// odpovedi, zadny casovy limit, viditelne ukonceni, klidna pochvala.
export function Mise(props: {
  tokeny: Tokeny;
  stav: StavAplikace;
  temaId: string;
  pocatecniFaze?: 'vyklad' | 'mise';
  prvniDruh?: string;
  pocatecniRezimPsani?: boolean;
  onKonec: () => void;
  onDokoncena: (temaId: string, spravneNaPrvniPokus: number, celkem: number) => void;
}) {
  const { tokeny, stav } = props;
  const jazyk = stav.nastaveni.jazyk;
  const tema = temaPodleId(props.temaId);
  const [faze, setFaze] = useState<'vyklad' | 'mise' | 'hotovo'>(props.pocatecniFaze ?? 'vyklad');
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1_000_000));
  const ulohy = useMemo(
    () => vytvorMisi(props.temaId, jazyk, seed, props.prvniDruh),
    [props.temaId, jazyk, seed],
  );
  const [index, setIndex] = useState(0);
  const [vybrana, setVybrana] = useState<string | null>(null);
  const [spravneNaPrvni, setSpravneNaPrvni] = useState(0);
  const [pokusy, setPokusy] = useState(0);
  const [rezimPsani, setRezimPsani] = useState(props.pocatecniRezimPsani ?? false);
  const [psanaOdpoved, setPsanaOdpoved] = useState('');
  const [zprava, setZprava] = useState<string | null>(null);

  if (!tema) return null;
  const uloha = ulohy[index];
  const jeDoplnovacka = uloha?.druh === 'dopln-slovo';
  const muzePsat = jeDoplnovacka && tema.rocnik >= 3;

  const resetUlohy = () => {
    setVybrana(null); setPokusy(0); setPsanaOdpoved(''); setZprava(null);
  };

  const vyber = (moznost: string) => {
    if (!uloha || vybrana === uloha.spravna) return;
    setVybrana(moznost);
    if (moznost === uloha.spravna) {
      if (pokusy === 0) setSpravneNaPrvni((n) => n + 1);
      setZprava(t(jazyk, 'spravne'));
    } else {
      setPokusy((n) => n + 1);
      setZprava(t(jazyk, 'zkusZnovu'));
    }
  };

  const zkontrolujPsanou = () => {
    if (!uloha || vybrana === uloha.spravna) return;
    const vysledek = overPsanouOdpoved(psanaOdpoved, uloha.spravna, uloha.prijatelne ?? []);
    if (vysledek === 'spatna') {
      setPokusy((n) => n + 1);
      setZprava(t(jazyk, 'zkusZnovu'));
      return;
    }
    if (pokusy === 0) setSpravneNaPrvni((n) => n + 1);
    setVybrana(uloha.spravna);
    setZprava(vysledek === 'bez-diakritiky'
      ? `${t(jazyk, 'bezDiakritiky')} ${uloha.spravna}`
      : t(jazyk, 'spravne'));
  };

  const dalsi = () => {
    zastavRec();
    if (index + 1 >= ulohy.length) {
      setFaze('hotovo');
      props.onDokoncena(props.temaId, spravneNaPrvni, ulohy.length);
    } else {
      setIndex(index + 1);
      resetUlohy();
    }
  };

  const hlavicka = (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <SamUcitel velikost={56} />
      <View style={{ flex: 1 }}>
        <Text style={{
          fontSize: 24 * tokeny.meritkoTextu, fontWeight: '800', color: tokeny.text,
        }}>{tema.nazev[jazyk]}</Text>
        <Text style={{
          fontSize: ROZMERY.textVedlejsi * tokeny.meritkoTextu, color: tokeny.textZtlumeny,
        }}>
          {tema.rocnik === 0 ? t(jazyk, 'predskolniStart') : `${tema.rocnik}. ${t(jazyk, 'rocnik')}`}
        </Text>
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel={t(jazyk, 'ukoncitMisi')}
        onPress={() => { zastavRec(); props.onKonec(); }}
        style={{
          minHeight: ROZMERY.dotykMin, justifyContent: 'center', paddingHorizontal: 14,
          borderRadius: ROZMERY.radiusTlacitka, borderWidth: 1, borderColor: tokeny.okraj,
          backgroundColor: tokeny.povrch,
        }}>
        <Text style={{
          fontSize: ROZMERY.textVedlejsi * tokeny.meritkoTextu, fontWeight: '700', color: tokeny.text,
        }}>✕ {t(jazyk, 'ukoncitMisi')}</Text>
      </Pressable>
    </View>
  );

  if (faze === 'vyklad') {
    const pojmy = pojmyTematu(tema.id, jazyk);
    return (
      <ScrollView contentContainerStyle={{ padding: ROZMERY.mezera, gap: ROZMERY.mezera }}>
        {hlavicka}
        <Karta tokeny={tokeny} nadpis={t(jazyk, 'vykladNadpis')} popis={tema.popis[jazyk]}>
          {pojmy.map(([pojem, definice]) => (
            <Text key={pojem} style={{
              fontSize: ROZMERY.textDite * tokeny.meritkoTextu, color: tokeny.text, marginTop: 10,
            }}>
              <Text style={{ fontWeight: '800' }}>{pojem}</Text> — {definice}
            </Text>
          ))}
        </Karta>
        <Tlacitko tokeny={tokeny} popisek={t(jazyk, 'zacitMisi')}
          onPress={() => setFaze('mise')} />
      </ScrollView>
    );
  }

  if (faze === 'hotovo' || !uloha) {
    return (
      <ScrollView contentContainerStyle={{ padding: ROZMERY.mezera, gap: ROZMERY.mezera }}>
        {hlavicka}
        <Karta tokeny={tokeny} nadpis={t(jazyk, 'hotovoNadpis')} popis={t(jazyk, 'hotovoText')} />
        <Tlacitko tokeny={tokeny} popisek={t(jazyk, 'hratZnovu')}
          onPress={() => {
            setSeed(Math.floor(Math.random() * 1_000_000));
            setIndex(0); setSpravneNaPrvni(0); resetUlohy(); setFaze('mise');
          }} />
        <Tlacitko tokeny={tokeny} druh="vedlejsi" popisek={t(jazyk, 'domu')}
          onPress={props.onKonec} />
      </ScrollView>
    );
  }

  const stavVolby = (moznost: string): StavVolby => {
    if (vybrana === null) return 'bezna';
    if (moznost === uloha.spravna && vybrana === uloha.spravna) return 'spravna';
    if (moznost === vybrana && moznost !== uloha.spravna) return 'spatna';
    return 'bezna';
  };
  const hotovaUloha = vybrana === uloha.spravna;

  return (
    <ScrollView contentContainerStyle={{ padding: ROZMERY.mezera, gap: ROZMERY.mezera }}>
      {hlavicka}
      <Text style={{
        fontSize: ROZMERY.textVedlejsi * tokeny.meritkoTextu, color: tokeny.textZtlumeny,
      }}>
        {t(jazyk, 'ulohaZ')} {index + 1} {t(jazyk, 'z')} {ulohy.length}
      </Text>
      <View style={{ flexDirection: 'row', gap: 6 }}>
        {ulohy.map((u, i) => (
          <View key={u.id} style={{
            flex: 1, height: 8, borderRadius: 4,
            backgroundColor: i < index || (i === index && hotovaUloha)
              ? tokeny.akcent : tokeny.povrchZtlumeny,
          }} />
        ))}
      </View>

      <Text style={{
        fontSize: ROZMERY.textDiteVelky * tokeny.meritkoTextu, fontWeight: '700', color: tokeny.text,
      }}>{uloha.otazka}</Text>

      {uloha.text ? (
        <Karta tokeny={tokeny} nadpis={uloha.text.split('\n')[0]}
          popis={uloha.text.split('\n').slice(1).join('\n')} />
      ) : null}
      {uloha.obrazek ? <Scena obrazek={uloha.obrazek} popis={uloha.otazka} /> : null}
      {uloha.zadani ? (
        <View style={{
          backgroundColor: tokeny.povrch, borderColor: tokeny.okraj, borderWidth: 1,
          borderRadius: ROZMERY.radiusKarty, padding: ROZMERY.mezera, alignItems: 'center',
        }}>
          <Text style={{
            fontSize: (uloha.zadani.length <= 3 ? ROZMERY.textZadani : ROZMERY.textDiteVelky)
              * tokeny.meritkoTextu,
            fontWeight: '800', color: tokeny.text, textAlign: 'center',
          }}>{uloha.zadani}</Text>
        </View>
      ) : null}

      {uloha.poslech ? (
        <Tlacitko tokeny={tokeny} druh="vedlejsi" popisek={`♪ ${t(jazyk, 'poslechnout')}`}
          onPress={() => prectiNahlas(uloha.poslech!, jazyk, stav.nastaveni.klidnyRezim)} />
      ) : null}

      {muzePsat ? (
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <View style={{ flex: 1 }}>
            <Tlacitko tokeny={tokeny} druh={rezimPsani ? 'hlavni' : 'vedlejsi'}
              popisek={t(jazyk, 'napsatSam')} onPress={() => setRezimPsani(true)} />
          </View>
          <View style={{ flex: 1 }}>
            <Tlacitko tokeny={tokeny} druh={!rezimPsani ? 'hlavni' : 'vedlejsi'}
              popisek={t(jazyk, 'vybratZeSeznamu')} onPress={() => setRezimPsani(false)} />
          </View>
        </View>
      ) : null}

      {muzePsat && rezimPsani ? (
        <View style={{ gap: 10 }}>
          <TextInput
            value={psanaOdpoved}
            onChangeText={setPsanaOdpoved}
            placeholder={t(jazyk, 'napsatOdpoved')}
            placeholderTextColor={tokeny.textZtlumeny}
            accessibilityLabel={t(jazyk, 'napsatOdpoved')}
            autoCapitalize="none"
            style={{
              minHeight: ROZMERY.dotykMin, borderRadius: ROZMERY.radiusKarty,
              borderWidth: 1, borderColor: tokeny.okraj, backgroundColor: tokeny.povrch,
              paddingHorizontal: 16, fontSize: ROZMERY.textDite * tokeny.meritkoTextu,
              color: tokeny.text,
            }} />
          <Tlacitko tokeny={tokeny} popisek={t(jazyk, 'zkontrolovat')}
            onPress={zkontrolujPsanou} />
        </View>
      ) : (
        <View style={{ gap: 10 }}>
          {uloha.moznosti.map((moznost) => (
            <Volba key={moznost} tokeny={tokeny} popisek={moznost}
              stav={stavVolby(moznost)}
              velkeEmoji={uloha.druh === 'dopln-emoji'}
              onPress={() => vyber(moznost)} />
          ))}
        </View>
      )}

      {zprava ? (
        <Text style={{
          fontSize: ROZMERY.textDite * tokeny.meritkoTextu, fontWeight: '700',
          color: hotovaUloha ? tokeny.spravne : tokeny.text,
        }}>
          {zprava}
          {hotovaUloha && uloha.druh === 'dopln-emoji' && uloha.cilSlovo
            ? ` ${t(jazyk, 'doplneneSlovo')} ${uloha.cilSlovo}` : ''}
        </Text>
      ) : null}
      {hotovaUloha ? (
        <Tlacitko tokeny={tokeny} popisek={t(jazyk, 'dalsi')} onPress={dalsi} />
      ) : null}
    </ScrollView>
  );
}
