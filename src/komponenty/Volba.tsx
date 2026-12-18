import React from 'react';
import { Pressable, Text } from 'react-native';
import { ROZMERY, type Tokeny } from '../design/tokeny.ts';

export type StavVolby = 'bezna' | 'spravna' | 'spatna';

// Velka klidna volba odpovedi. U emoji doplnovacky je text velke emoji
// (vyjimka Jiriho jen pro tento typ ulohy na 1. stupni).
export function Volba(props: {
  tokeny: Tokeny;
  popisek: string;
  stav: StavVolby;
  velkeEmoji?: boolean;
  onPress: () => void;
}) {
  const pozadi = props.stav === 'spravna'
    ? '#E3F2E7'
    : props.stav === 'spatna' ? '#F7E8E0' : props.tokeny.povrch;
  const okraj = props.stav === 'spravna' ? props.tokeny.spravne : props.tokeny.okraj;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={props.popisek}
      onPress={props.onPress}
      style={{
        minHeight: props.velkeEmoji ? 96 : ROZMERY.dotykMin + 8,
        borderRadius: ROZMERY.radiusKarty, alignItems: 'center', justifyContent: 'center',
        paddingHorizontal: 16, paddingVertical: 12,
        backgroundColor: pozadi, borderWidth: 2, borderColor: okraj,
      }}>
      <Text style={{
        fontSize: props.velkeEmoji ? 56 : ROZMERY.textDite * props.tokeny.meritkoTextu,
        fontWeight: '600', color: props.tokeny.text, textAlign: 'center',
      }}>{props.popisek}</Text>
    </Pressable>
  );
}
