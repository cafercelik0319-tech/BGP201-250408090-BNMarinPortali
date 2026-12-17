import React, { useMemo, useState } from 'react';
import {
  FlatList,
  ScrollView,
  SectionList,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import BoatCard from '../components/BoatCard';
import { EmptyState } from '../components/StateViews';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import { useFavorites } from '../context/FavoritesContext';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';
import {
  ALL_COUNTRIES,
  filterBoats,
  getAllBoats,
  getCountries,
  groupByBrand,
} from '../services/catalog';
import type { Boat } from '../types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Catalog'>,
  NativeStackScreenProps<RootStackParamList>
>;

const COUNTRY_OPTIONS = [ALL_COUNTRIES, ...getCountries()];

export default function CatalogScreen({ navigation }: Props) {
  const [query, setQuery] = useState('');
  const [country, setCountry] = useState(ALL_COUNTRIES);
  const [grouped, setGrouped] = useState(false);
  const { isFavorite } = useFavorites();

  const boats = useMemo(
    () => filterBoats(getAllBoats(), query, country),
    [query, country],
  );
  const sections = useMemo(() => groupByBrand(boats), [boats]);

  const openDetail = (boat: Boat) => navigation.navigate('BoatDetail', { boatId: boat.id });

  const renderBoat = (boat: Boat) => (
    <BoatCard boat={boat} favorite={isFavorite(boat.id)} onPress={openDetail} />
  );

  const header = (
    <View style={styles.header}>
      <TextInput
        style={styles.search}
        value={query}
        onChangeText={setQuery}
        placeholder="Marka, model veya motor ara (örn. Volvo)"
        placeholderTextColor={COLORS.textMuted}
        autoCorrect={false}
        clearButtonMode="while-editing"
      />
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {COUNTRY_OPTIONS.map((option) => {
          const active = option === country;
          return (
            <Text
              key={option}
              onPress={() => setCountry(option)}
              style={[styles.chip, active && styles.chipActive]}>
              {option}
            </Text>
          );
        })}
      </ScrollView>
      <View style={styles.row}>
        <Text style={styles.count}>{boats.length} model bulundu</Text>
        <View style={styles.switchRow}>
          <Text style={styles.count}>Markaya göre grupla</Text>
          <Switch value={grouped} onValueChange={setGrouped} />
        </View>
      </View>
    </View>
  );

  const empty = (
    <EmptyState
      title="Sonuç bulunamadı"
      message="Arama metnini veya ülke filtresini değiştirmeyi deneyin."
    />
  );

  if (grouped) {
    return (
      <View style={styles.container}>
        <SectionList
          sections={sections}
          keyExtractor={(boat) => boat.id}
          renderItem={({ item }) => renderBoat(item)}
          renderSectionHeader={({ section }) => (
            <Text style={styles.sectionTitle}>{section.title}</Text>
          )}
          ListHeaderComponent={header}
          ListEmptyComponent={empty}
          contentContainerStyle={styles.list}
          keyboardShouldPersistTaps="handled"
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={boats}
        keyExtractor={(boat) => boat.id}
        renderItem={({ item }) => renderBoat(item)}
        ListHeaderComponent={header}
        ListEmptyComponent={empty}
        contentContainerStyle={styles.list}
        initialNumToRender={12}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  list: { padding: SPACING.md },
  header: { marginBottom: SPACING.sm },
  search: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    fontSize: FONT_SIZES.body,
    color: COLORS.text,
    backgroundColor: COLORS.white,
    marginBottom: SPACING.sm,
  },
  chip: {
    marginRight: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    fontSize: FONT_SIZES.body,
    color: COLORS.primary,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: {
    color: COLORS.white,
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  switchRow: { flexDirection: 'row', alignItems: 'center' },
  count: { fontSize: FONT_SIZES.small, color: COLORS.textMuted },
  sectionTitle: {
    marginTop: SPACING.sm,
    marginBottom: SPACING.sm,
    fontSize: FONT_SIZES.subtitle,
    fontWeight: '700',
    color: COLORS.primary,
  },
});
