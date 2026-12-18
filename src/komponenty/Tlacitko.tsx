import React from 'react';
import { Pressable, Text } from 'react-native';
import { ROZMERY, type Tokeny } from '../design/tokeny.ts';

export function Tlacitko(props: {
  tokeny: Tokeny;
  popisek: string;
  druh?: 'hlavni' | 'vedlejsi';
  onPress: () => void;
}) {
  const hlavni = props.druh !== 'vedlejsi';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={props.popisek}
      onPress={props.onPress}
      style={{
        minHeight: ROZMERY.dotykMin, borderRadius: ROZMERY.radiusTlacitka,
        alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24,
        backgroundColor: hlavni ? props.tokeny.primarni : props.tokeny.povrch,
        borderWidth: hlavni ? 0 : 1, borderColor: props.tokeny.okraj,
      }}>
      <Text style={{
        fontSize: ROZMERY.textDite * props.tokeny.meritkoTextu, fontWeight: '700',
        color: hlavni ? props.tokeny.naPrimarni : props.tokeny.text,
      }}>{props.popisek}</Text>
    </Pressable>
  );
}
