import React from 'react';
import { Linking, Pressable, ScrollView, Text, View } from 'react-native';
import { ROZMERY, type Tokeny } from '../design/tokeny.ts';
import { Karta } from '../komponenty/Karta.tsx';
import { t, type KlicTextu } from '../lokalizace/index.ts';
import { ZDROJE, type Zdroj } from '../obsah/zdroje.ts';
import type { Jazyk } from '../obsah/typy.ts';

// Samostatna stranka "Zdroje uciva": konkretni knihy s dolozkou ministerstva
// a ramcove dokumenty. Bez PINu (necitlive). Stejna data jako ZDROJE-UCIVA.md.
const UVOD: Record<Jazyk, string> = {
  cs: 'Inspirace řazením učiva, obsah je vlastní. Učivo řadíme podle ověřených učebnicových řad s doložkou ministerstva školství a rámce RVP ZV / ŠVP, ale nic nekopírujeme: inspirujeme se jen řazením témat, rozsahem, terminologií a typy úloh. Veškeré texty, věty, úlohy, výklady i obrázky v aplikaci jsou vlastní. Aplikace není spojená s nakladatelstvími ani s ministerstvem a nemá jejich schválení; doložka patří učebnicím, ne této aplikaci.',
  sk: 'Inšpirácia radením učiva, obsah je vlastný. Učivo radíme podľa overených učebnicových radov so schvaľovacou doložkou ministerstva školstva a rámca ŠVP / RVP ZV, ale nič nekopírujeme: inšpirujeme sa len radením tém, rozsahom, terminológiou a typmi úloh. Všetky texty, vety, úlohy, výklady aj obrázky v aplikácii sú vlastné. Aplikácia nie je spojená s vydavateľstvami ani s ministerstvom a nemá ich schválenie; doložka patrí učebniciam, nie tejto aplikácii.',
};

function radek(tokeny: Tokeny, popisek: string, hodnota: string) {
  return (
    <Text style={{
      fontSize: ROZMERY.textVedlejsi * tokeny.meritkoTextu, color: tokeny.text, marginTop: 4,
    }}>
      <Text style={{ fontWeight: '700' }}>{popisek}</Text> {hodnota}
    </Text>
  );
}

function KartaZdroje(props: { tokeny: Tokeny; jazyk: Jazyk; zdroj: Zdroj }) {
  const { tokeny, jazyk, zdroj } = props;
  const tt = (klic: KlicTextu) => t(jazyk, klic);
  return (
    <Karta tokeny={tokeny} nadpis={zdroj.nazev}
      popis={`${zdroj.nakladatelstvi} · ${zdroj.rocniky} · ${zdroj.predmet}`}>
      {zdroj.autori ? radek(tokeny, tt('autori'), zdroj.autori) : null}
      {zdroj.rokVydani ? radek(tokeny, tt('rokVydani'), zdroj.rokVydani) : null}
      {zdroj.isbn ? radek(tokeny, tt('isbn'), zdroj.isbn) : null}
      {zdroj.dolozka === 'NOT_VERIFIED'
        ? radek(tokeny, tt('dolozka'), tt('notVerified'))
        : radek(tokeny, tt('dolozka'),
          `č. j. ${zdroj.dolozka.cisloJednaci}, ${tt('platnostDo')} ${zdroj.dolozka.platnostDo}`)}
      {radek(tokeny, tt('pouziti'), zdroj.pouziti)}
      {radek(tokeny, tt('datumOvereni'), zdroj.datumOvereni)}
      {zdroj.urlOvereni ? (
      <Pressable accessibilityRole="link" accessibilityLabel={zdroj.urlOvereni}
        onPress={() => { void Linking.openURL(zdroj.urlOvereni); }}>
        <Text style={{
          fontSize: ROZMERY.textVedlejsi * tokeny.meritkoTextu,
          color: tokeny.primarni, marginTop: 4, textDecorationLine: 'underline',
        }}>{tt('zdrojOvereni')} {zdroj.urlOvereni}</Text>
      </Pressable>
      ) : null}
    </Karta>
  );
}

export function RodiceZdroje(props: { tokeny: Tokeny; jazyk: Jazyk }) {
  const { tokeny, jazyk } = props;
  const ramce = ZDROJE.filter((z) => z.typ === 'ramec');
  const knihy = ZDROJE.filter((z) => z.typ !== 'ramec');
  return (
    <ScrollView contentContainerStyle={{ padding: ROZMERY.mezera, gap: ROZMERY.mezera }}>
      <Text style={{
        fontSize: ROZMERY.nadpis * tokeny.meritkoTextu, fontWeight: '800', color: tokeny.text,
      }}>{t(jazyk, 'zdrojeNadpis')}</Text>
      <Text style={{
        fontSize: ROZMERY.textDite * tokeny.meritkoTextu, color: tokeny.text,
      }}>{UVOD[jazyk]}</Text>
      {ramce.map((z) => <KartaZdroje key={z.id} tokeny={tokeny} jazyk={jazyk} zdroj={z} />)}
      <View style={{ gap: ROZMERY.mezera }}>
        {knihy.map((z) => <KartaZdroje key={z.id} tokeny={tokeny} jazyk={jazyk} zdroj={z} />)}
      </View>
    </ScrollView>
  );
}
