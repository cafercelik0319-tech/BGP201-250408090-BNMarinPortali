import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import type { Boat } from '../types';

export interface BoatCardProps {
  boat: Boat;
  favorite: boolean;
  onPress: (boat: Boat) => void;
}

export default function BoatCard({ boat, favorite, onPress }: BoatCardProps) {
  return (
    <Pressable
      onPress={() => onPress(boat)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.header}>
        <Text style={styles.title}>
          {boat.brand} {boat.model}
        </Text>
        <Text style={styles.star}>{favorite ? '★' : '☆'}</Text>
      </View>
      <Text style={styles.subtitle}>
        {boat.series} · {boat.country}
      </Text>
      <View style={styles.chips}>
        <Text style={styles.chip}>{boat.lengthM.toFixed(1)} m</Text>
        <Text style={styles.chip}>{boat.maxSpeedKnot} knot</Text>
        <Text style={styles.chip} numberOfLines={1}>
          {boat.engine}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  pressed: { opacity: 0.7 },
  header: { flexDirection: 'row', justifyContent: 'space-between' },
  title: {
    flex: 1,
    fontSize: FONT_SIZES.subtitle,
    fontWeight: '700',
    color: COLORS.text,
  },
  star: { fontSize: FONT_SIZES.title, color: COLORS.warning },
  subtitle: {
    marginTop: SPACING.xs,
    fontSize: FONT_SIZES.body,
    color: COLORS.textMuted,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', marginTop: SPACING.sm },
  chip: {
    marginRight: SPACING.sm,
    marginTop: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.sm,
    overflow: 'hidden',
    fontSize: FONT_SIZES.small,
    color: COLORS.primary,
    backgroundColor: COLORS.background,
  },
});
