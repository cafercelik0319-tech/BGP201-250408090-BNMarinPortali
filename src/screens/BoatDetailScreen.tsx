import React, { useLayoutEffect } from 'react';
import { Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import CustomButton from '../components/CustomButton';
import InfoRow from '../components/InfoRow';
import { EmptyState } from '../components/StateViews';
import { ESTIMATE_DISCLAIMER } from '../constants/texts';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import { useFavorites } from '../context/FavoritesContext';
import type { RootStackParamList } from '../navigation/types';
import { getBoatById } from '../services/catalog';

type Props = NativeStackScreenProps<RootStackParamList, 'BoatDetail'>;

export default function BoatDetailScreen({ navigation, route }: Props) {
  const boat = getBoatById(route.params.boatId);
  const { isFavorite, toggleFavorite } = useFavorites();

  useLayoutEffect(() => {
    if (boat) {
      navigation.setOptions({ title: `${boat.brand} ${boat.model}` });
    }
  }, [navigation, boat]);

  if (!boat) {
    return <EmptyState title="Tekne bulunamadı" message="Bu model katalogda yok." />;
  }

  const favorite = isFavorite(boat.id);

  const goToFuel = () =>
    navigation.navigate('Main', {
      screen: 'Fuel',
      params: { speedKnot: boat.maxSpeedKnot },
    });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>
        {boat.brand} {boat.series} {boat.model}
      </Text>
      <Text style={styles.subtitle}>{boat.country}</Text>

      <View style={styles.card}>
        <InfoRow label="Tam boy (LOA)" value={`${boat.lengthM.toFixed(1)} m`} />
        <InfoRow
          label="Genişlik"
          value={boat.beamM !== null ? `${boat.beamM.toFixed(1)} m` : '-'}
        />
        <InfoRow label="Su çekimi" value={boat.draft ?? '-'} />
        <InfoRow label="Motor" value={boat.engine} />
        <InfoRow label="Maksimum hız" value={`${boat.maxSpeedKnot} knot`} />
        <InfoRow label="Kamara" value={boat.cabins ?? '-'} />
      </View>

      {boat.isEstimated ? <Text style={styles.note}>{ESTIMATE_DISCLAIMER}</Text> : null}

      <View style={styles.actions}>
        <CustomButton
          title={favorite ? '★ Favorilerden çıkar' : '☆ Favorilere ekle'}
          variant="secondary"
          onPress={() => toggleFavorite(boat.id)}
        />
        <View style={styles.gap} />
        <CustomButton title="Bu hızla yakıt hesapla" onPress={goToFuel} />
        {boat.sourceUrl ? (
          <>
            <View style={styles.gap} />
            <CustomButton
              title="Üretici sayfasını aç"
              variant="secondary"
              onPress={() => {
                if (boat.sourceUrl) {
                  Linking.openURL(boat.sourceUrl);
                }
              }}
            />
          </>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.md },
  title: { fontSize: FONT_SIZES.headline, fontWeight: '700', color: COLORS.primary },
  subtitle: {
    marginTop: SPACING.xs,
    marginBottom: SPACING.md,
    fontSize: FONT_SIZES.subtitle,
    color: COLORS.textMuted,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  note: {
    marginTop: SPACING.md,
    fontSize: FONT_SIZES.small,
    color: COLORS.textMuted,
  },
  actions: { marginTop: SPACING.lg },
  gap: { height: SPACING.sm },
});
