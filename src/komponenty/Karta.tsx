import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { ROZMERY, type Tokeny } from '../design/tokeny.ts';

export function Karta(props: {
  tokeny: Tokeny;
  nadpis: string;
  popis?: string;
  onPress?: () => void;
  children?: React.ReactNode;
}) {
  const obsah = (
    <>
      <Text style={{
        fontSize: ROZMERY.textDite * props.tokeny.meritkoTextu, fontWeight: '700',
        color: props.tokeny.text,
      }}>{props.nadpis}</Text>
      {props.popis ? (
        <Text style={{
          fontSize: ROZMERY.textVedlejsi * props.tokeny.meritkoTextu,
          color: props.tokeny.textZtlumeny, marginTop: 4,
        }}>{props.popis}</Text>
      ) : null}
      {props.children}
    </>
  );
  const styl = {
    backgroundColor: props.tokeny.povrch, borderColor: props.tokeny.okraj,
    borderWidth: 1, borderRadius: ROZMERY.radiusKarty, padding: ROZMERY.mezera,
  } as const;
  if (props.onPress) {
    return (
      <Pressable accessibilityRole="button" accessibilityLabel={props.nadpis}
        onPress={props.onPress} style={styl}>{obsah}</Pressable>
    );
  }
  return <View style={styl}>{obsah}</View>;
}
