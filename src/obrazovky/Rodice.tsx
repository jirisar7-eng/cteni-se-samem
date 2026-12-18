import React, { useState } from 'react';
import { Pressable, ScrollView, Switch, Text, TextInput, View } from 'react-native';
import { ROZMERY, type Tokeny } from '../design/tokeny.ts';
import { Karta } from '../komponenty/Karta.tsx';
import { PinKlavesnice } from '../komponenty/PinKlavesnice.tsx';
import { Tlacitko } from '../komponenty/Tlacitko.tsx';
import { t, type KlicTextu } from '../lokalizace/index.ts';
import { hashPinu, jePlatnyFormatPinu, overPin } from '../jadro/pin.ts';
import { ROCNIKY, temataRocniku } from '../obsah/mapa.ts';
import { poolTematu } from '../obsah/pool.ts';
import type { Rocnik } from '../obsah/typy.ts';
import type { StavAplikace } from '../jadro/typy.ts';
import { RodiceZdroje } from './RodiceZdroje.tsx';

export const VERZE_APLIKACE = '0.1.0';

type Kategorie = 'ucet' | 'pokrok' | 'nastaveni' | 'napoveda' | 'aplikace';
type Podstranka = Kategorie | 'zdroje' | null;

const KATEGORIE: { id: Kategorie; nazev: KlicTextu; popis: KlicTextu }[] = [
  { id: 'ucet', nazev: 'kategorieUcet', popis: 'kategorieUcetPopis' },
  { id: 'pokrok', nazev: 'kategoriePokrok', popis: 'kategoriePokrokPopis' },
  { id: 'nastaveni', nazev: 'kategorieNastaveni', popis: 'kategorieNastaveniPopis' },
  { id: 'napoveda', nazev: 'kategorieNapoveda', popis: 'kategorieNapovedaPopis' },
  { id: 'aplikace', nazev: 'kategorieAplikace', popis: 'kategorieAplikacePopis' },
];

export function Rodice(props: {
  tokeny: Tokeny;
  stav: StavAplikace;
  pocatecniPodstranka?: Podstranka;
  onZmenaStavu: (stav: StavAplikace) => void;
  onSmazatData: () => void;
}) {
  const { tokeny, stav } = props;
  const jazyk = stav.nastaveni.jazyk;
  const tt = (klic: KlicTextu) => t(jazyk, klic);
  const [podstranka, setPodstranka] = useState<Podstranka>(props.pocatecniPodstranka ?? null);
  const [pinVstup, setPinVstup] = useState('');
  const [odemceno, setOdemceno] = useState(false);
  const [pinZprava, setPinZprava] = useState<string | null>(null);
  const [potvrzeniSmazani, setPotvrzeniSmazani] = useState(false);
  const [jmeno, setJmeno] = useState(stav.profilJmeno);

  const text = {
    fontSize: ROZMERY.textDite * tokeny.meritkoTextu, color: tokeny.text,
  } as const;
  const nadpis = {
    fontSize: ROZMERY.nadpis * tokeny.meritkoTextu, fontWeight: '800' as const, color: tokeny.text,
  };

  const hlavicka = (nazev: string) => (
    <View style={{ gap: 8 }}>
      <Pressable accessibilityRole="button" accessibilityLabel={tt('zpet')}
        onPress={() => setPodstranka(null)}
        style={{ minHeight: ROZMERY.dotykMin, justifyContent: 'center' }}>
        <Text style={{ ...text, fontWeight: '700', color: tokeny.primarni }}>
          ‹ {tt('zpet')}
        </Text>
      </Pressable>
      <Text style={nadpis}>{nazev}</Text>
    </View>
  );

  const prepinac = (
    popisek: string, hodnota: boolean, onZmena: (v: boolean) => void, popis?: string,
  ) => (
    <View style={{
      flexDirection: 'row', alignItems: 'center', gap: 12,
      backgroundColor: tokeny.povrch, borderColor: tokeny.okraj, borderWidth: 1,
      borderRadius: ROZMERY.radiusKarty, padding: ROZMERY.mezera,
    }}>
      <View style={{ flex: 1 }}>
        <Text style={{ ...text, fontWeight: '700' }}>{popisek}</Text>
        {popis ? (
          <Text style={{
            fontSize: ROZMERY.textVedlejsi * tokeny.meritkoTextu, color: tokeny.textZtlumeny,
          }}>{popis}</Text>
        ) : null}
      </View>
      <Switch value={hodnota} onValueChange={onZmena} accessibilityLabel={popisek} />
    </View>
  );

  const volbaTlacitko = (popisek: string, aktivni: boolean, onPress: () => void) => (
    <Pressable accessibilityRole="button" accessibilityLabel={popisek}
      accessibilityState={{ selected: aktivni }} onPress={onPress}
      style={{
        minHeight: ROZMERY.dotykMin, justifyContent: 'center', paddingHorizontal: 16,
        borderRadius: ROZMERY.radiusTlacitka,
        backgroundColor: aktivni ? tokeny.primarni : tokeny.povrch,
        borderWidth: 1, borderColor: tokeny.okraj,
      }}>
      <Text style={{
        fontSize: ROZMERY.textVedlejsi * tokeny.meritkoTextu, fontWeight: '700',
        color: aktivni ? tokeny.naPrimarni : tokeny.text,
      }}>{popisek}</Text>
    </Pressable>
  );

  if (podstranka === 'zdroje') {
    return (
      <View style={{ flex: 1 }}>
        <View style={{ paddingHorizontal: ROZMERY.mezera, paddingTop: ROZMERY.mezera }}>
          <Pressable accessibilityRole="button" accessibilityLabel={tt('zpet')}
            onPress={() => setPodstranka('aplikace')}
            style={{ minHeight: ROZMERY.dotykMin, justifyContent: 'center' }}>
            <Text style={{ ...text, fontWeight: '700', color: tokeny.primarni }}>
              ‹ {tt('zpet')}
            </Text>
          </Pressable>
        </View>
        <RodiceZdroje tokeny={tokeny} jazyk={jazyk} />
      </View>
    );
  }

  if (podstranka === null) {
    return (
      <ScrollView contentContainerStyle={{ padding: ROZMERY.mezera, gap: ROZMERY.mezera }}>
        <Text style={nadpis}>{tt('rodiceNadpis')}</Text>
        {KATEGORIE.map((k) => (
          <Karta key={k.id} tokeny={tokeny} nadpis={tt(k.nazev)} popis={tt(k.popis)}
            onPress={() => setPodstranka(k.id)} />
        ))}
        <Text style={{
          fontSize: ROZMERY.textVedlejsi * tokeny.meritkoTextu, color: tokeny.textZtlumeny,
        }}>{tt('verze')} {VERZE_APLIKACE}</Text>
      </ScrollView>
    );
  }

  if (podstranka === 'ucet') {
    return (
      <ScrollView contentContainerStyle={{ padding: ROZMERY.mezera, gap: ROZMERY.mezera }}>
        {hlavicka(tt('ucetNadpis'))}
        <Karta tokeny={tokeny} nadpis="Synthesis ID" popis={tt('ucetText')} />
        <Karta tokeny={tokeny} nadpis="PIN" popis={tt('ucetPinObnova')} />
      </ScrollView>
    );
  }

  if (podstranka === 'pokrok') {
    return (
      <ScrollView contentContainerStyle={{ padding: ROZMERY.mezera, gap: ROZMERY.mezera }}>
        {hlavicka(tt('pokrokNadpis'))}
        <Text style={text}>{tt('pokrokText')}</Text>
        {ROCNIKY.map((rocnik) => (
          <View key={rocnik} style={{ gap: 8 }}>
            <Text style={{ ...text, fontWeight: '800', marginTop: 8 }}>
              {rocnik === 0 ? tt('predskolniStart') : `${rocnik}. ${tt('rocnik')}`}
            </Text>
            {temataRocniku(rocnik).map((tema) => {
              const pokrok = stav.pokrok[tema.id];
              return (
                <Karta key={tema.id} tokeny={tokeny} nadpis={tema.nazev[jazyk]}
                  popis={`${poolTematu(tema.id, jazyk).length} ${tt('ulohVPoolu')} · ${pokrok?.dokonceneMise ?? 0}× ${tt('mise')}`} />
              );
            })}
          </View>
        ))}
      </ScrollView>
    );
  }

  if (podstranka === 'nastaveni') {
    const zmen = (cast: Partial<StavAplikace['nastaveni']>) =>
      props.onZmenaStavu({ ...stav, nastaveni: { ...stav.nastaveni, ...cast } });
    return (
      <ScrollView contentContainerStyle={{ padding: ROZMERY.mezera, gap: ROZMERY.mezera }}>
        {hlavicka(tt('nastaveniNadpis'))}
        <Text style={{ ...text, fontWeight: '700' }}>{tt('jazyk')}</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {volbaTlacitko(tt('jazykCs'), jazyk === 'cs', () => zmen({ jazyk: 'cs' }))}
          {volbaTlacitko(tt('jazykSk'), jazyk === 'sk', () => zmen({ jazyk: 'sk' }))}
        </View>
        {prepinac(tt('klidnyRezim'), stav.nastaveni.klidnyRezim,
          (v) => zmen({ klidnyRezim: v }), tt('klidnyRezimPopis'))}
        <Text style={{ ...text, fontWeight: '700' }}>{tt('velikostTextu')}</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {volbaTlacitko(tt('textBezny'), !stav.nastaveni.vetsiText,
            () => zmen({ vetsiText: false }))}
          {volbaTlacitko(tt('textVetsi'), stav.nastaveni.vetsiText,
            () => zmen({ vetsiText: true }))}
        </View>
        <Text style={{ ...text, fontWeight: '700' }}>{tt('vlastniRocnik')}</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {ROCNIKY.map((r: Rocnik) => volbaTlacitko(
            r === 0 ? tt('predskolniStart') : `${r}.`,
            stav.nastaveni.vlastniRocnik === r,
            () => zmen({ vlastniRocnik: r }),
          ))}
        </View>
      </ScrollView>
    );
  }

  if (podstranka === 'napoveda') {
    return (
      <ScrollView contentContainerStyle={{ padding: ROZMERY.mezera, gap: ROZMERY.mezera }}>
        {hlavicka(tt('napovedaNadpis'))}
        <Karta tokeny={tokeny} nadpis={tt('napovedaNadpis')} popis={tt('napovedaText')} />
        <Karta tokeny={tokeny} nadpis={tt('oObsahuNadpis')} popis={tt('oObsahuText')} />
        <Karta tokeny={tokeny} nadpis={tt('zdrojeNadpis')} popis={tt('zdrojePopis')}
          onPress={() => setPodstranka('zdroje')} />
      </ScrollView>
    );
  }

  // aplikace: aktualizace bez PINu, zdroje, data a chranene veci za PINem.
  const pinNastaveny = stav.pinHash !== null;
  const potvrdPin = () => {
    if (!jePlatnyFormatPinu(pinVstup)) return;
    if (!pinNastaveny) {
      props.onZmenaStavu({ ...stav, pinHash: hashPinu(pinVstup) });
      setOdemceno(true);
      setPinZprava(tt('pinUlozen'));
      setPinVstup('');
    } else if (overPin(pinVstup, stav.pinHash)) {
      setOdemceno(true);
      setPinZprava(null);
      setPinVstup('');
    } else {
      setPinZprava(tt('pinSpatny'));
      setPinVstup('');
    }
  };

  return (
    <ScrollView contentContainerStyle={{ padding: ROZMERY.mezera, gap: ROZMERY.mezera }}>
      {hlavicka(tt('kategorieAplikace'))}
      <Karta tokeny={tokeny} nadpis={tt('aktualizaceNadpis')}
        popis={`${tt('aktualniVerze')} ${VERZE_APLIKACE}. ${tt('aktualizaceText')}`} />
      <Karta tokeny={tokeny} nadpis={tt('zdrojeNadpis')} popis={tt('zdrojePopis')}
        onPress={() => setPodstranka('zdroje')} />
      <Karta tokeny={tokeny} nadpis={tt('dataNadpis')} popis={tt('dataText')} />

      <Text style={{ ...text, fontWeight: '800', marginTop: 8 }}>{tt('chraneneNadpis')}</Text>
      <Text style={{
        fontSize: ROZMERY.textVedlejsi * tokeny.meritkoTextu, color: tokeny.textZtlumeny,
      }}>{tt('chranenePopis')}</Text>

      {!odemceno ? (
        <View style={{ gap: ROZMERY.mezera, alignItems: 'center' }}>
          <Text style={{ ...text, fontWeight: '700' }}>
            {pinNastaveny ? tt('pinZadejte') : tt('pinNastavte')}
          </Text>
          <PinKlavesnice tokeny={tokeny} hodnota={pinVstup} onZmena={setPinVstup} />
          {pinZprava ? <Text style={text}>{pinZprava}</Text> : null}
          <Tlacitko tokeny={tokeny} popisek={tt('ulozit')} onPress={potvrdPin} />
        </View>
      ) : (
        <View style={{ gap: ROZMERY.mezera }}>
          {pinZprava ? <Text style={text}>{pinZprava}</Text> : null}
          <Text style={{ ...text, fontWeight: '700' }}>{tt('profilNadpis')}</Text>
          <TextInput
            value={jmeno} onChangeText={setJmeno}
            placeholder={tt('profilJmeno')} placeholderTextColor={tokeny.textZtlumeny}
            accessibilityLabel={tt('profilJmeno')}
            style={{
              minHeight: ROZMERY.dotykMin, borderRadius: ROZMERY.radiusKarty,
              borderWidth: 1, borderColor: tokeny.okraj, backgroundColor: tokeny.povrch,
              paddingHorizontal: 16, fontSize: ROZMERY.textDite * tokeny.meritkoTextu,
              color: tokeny.text,
            }} />
          <Tlacitko tokeny={tokeny} druh="vedlejsi" popisek={tt('ulozit')}
            onPress={() => props.onZmenaStavu({ ...stav, profilJmeno: jmeno })} />
          <Text style={{ ...text, fontWeight: '700' }}>{tt('souhlasyNadpis')}</Text>
          {prepinac(tt('souhlasSynchronizace'), false, () => undefined)}
          {!potvrzeniSmazani ? (
            <Tlacitko tokeny={tokeny} druh="vedlejsi" popisek={tt('smazatData')}
              onPress={() => setPotvrzeniSmazani(true)} />
          ) : (
            <View style={{ gap: 10 }}>
              <Text style={text}>{tt('smazatPotvrdit')}</Text>
              <Tlacitko tokeny={tokeny} popisek={tt('smazatAno')}
                onPress={() => {
                  props.onSmazatData();
                  setOdemceno(false);
                  setPotvrzeniSmazani(false);
                  setJmeno('');
                  setPinZprava(tt('dataSmazana'));
                }} />
              <Tlacitko tokeny={tokeny} druh="vedlejsi" popisek={tt('zrusit')}
                onPress={() => setPotvrzeniSmazani(false)} />
            </View>
          )}
        </View>
      )}
    </ScrollView>
  );
}
