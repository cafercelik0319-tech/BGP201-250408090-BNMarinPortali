import React, {useMemo, useState} from 'react';
import {
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {COLORS, FONT_SIZE, SPACING} from '../constants/theme';
import {getMarineItems} from '../services/marineService';
import type {ListingCategory, MarineItem} from '../types/marine';

interface CategoryOption {
  label: string;
  value: ListingCategory | 'all';
}

const CATEGORY_OPTIONS: readonly CategoryOption[] = [
  {label: 'Tümü', value: 'all'},
  {label: 'Yat', value: 'yacht'},
  {label: 'Motor', value: 'engine'},
  {label: 'Marina', value: 'marina'},
];

const CATEGORY_LABELS: Readonly<Record<ListingCategory, string>> = {
  yacht: 'Yat',
  boat: 'Tekne',
  engine: 'Motor',
  marina: 'Marina',
};

export function HomeScreen(): React.JSX.Element {
  const [selectedCategory, setSelectedCategory] = useState<
    ListingCategory | 'all'
  >('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedItem, setSelectedItem] = useState<MarineItem | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [onlyFavorites, setOnlyFavorites] = useState<boolean>(false);

  const toggleFavorite = (id: string): void => {
    setFavoriteIds(prev =>
      prev.includes(id) ? prev.filter(itemId => itemId !== id) : [...prev, id],
    );
  };

  const items = useMemo<MarineItem[]>(() => {
    const categoryItems =
      selectedCategory === 'all'
        ? getMarineItems()
        : getMarineItems(selectedCategory);

    const favoriteFiltered = onlyFavorites
      ? categoryItems.filter(item => favoriteIds.includes(item.id))
      : categoryItems;

    const normalizedQuery = searchQuery.trim().toLocaleLowerCase('tr');
    if (!normalizedQuery) {
      return favoriteFiltered;
    }

    return favoriteFiltered.filter(
      item =>
        item.title.toLocaleLowerCase('tr').includes(normalizedQuery) ||
        item.location.toLocaleLowerCase('tr').includes(normalizedQuery) ||
        item.summary.toLocaleLowerCase('tr').includes(normalizedQuery),
    );
  }, [selectedCategory, searchQuery, onlyFavorites, favoriteIds]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>BN Marin Portalı</Text>
        <Text style={styles.subtitle}>bnmarin.com.tr Mobil Uygulaması</Text>

        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="İlan, konum veya özellik ara..."
          placeholderTextColor={COLORS.muted}
          style={styles.searchInput}
        />

        <View style={styles.filterRow}>
          {CATEGORY_OPTIONS.map(option => {
            const isSelected = selectedCategory === option.value;
            return (
              <Pressable
                key={option.value}
                onPress={() => setSelectedCategory(option.value)}
                style={[
                  styles.filterChip,
                  isSelected && styles.filterChipActive,
                ]}>
                <Text
                  style={[
                    styles.filterText,
                    isSelected && styles.filterTextActive,
                  ]}>
                  {option.label}
                </Text>
              </Pressable>
            );
          })}

          <Pressable
            onPress={() => setOnlyFavorites(prev => !prev)}
            style={[
              styles.filterChip,
              onlyFavorites && styles.favoriteChipActive,
            ]}>
            <Text
              style={[
                styles.filterText,
                onlyFavorites && styles.filterTextActive,
              ]}>
              Favoriler ({favoriteIds.length})
            </Text>
          </Pressable>
        </View>

        {items.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>
              {onlyFavorites
                ? 'Seçili kriterlere uygun favori içerik bulunamadı.'
                : 'Aramanıza uygun denizcilik içeriği bulunamadı.'}
            </Text>
          </View>
        ) : (
          items.map(item => {
            const isFavorite = favoriteIds.includes(item.id);
            return (
              <Pressable
                key={item.id}
                onPress={() => setSelectedItem(item)}
                style={styles.card}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Pressable
                    onPress={() => toggleFavorite(item.id)}
                    hitSlop={8}
                    style={[
                      styles.favoriteButton,
                      isFavorite && styles.favoriteButtonActive,
                    ]}>
                    <Text
                      style={[
                        styles.favoriteButtonText,
                        isFavorite && styles.favoriteButtonTextActive,
                      ]}>
                      {isFavorite ? 'Favoride' : 'Favori'}
                    </Text>
                  </Pressable>
                </View>
                <Text style={styles.cardMeta}>
                  {item.location} • {item.priceText}
                </Text>
                <Text style={styles.cardSummary}>{item.summary}</Text>
              </Pressable>
            );
          })
        )}
      </ScrollView>

      <Modal
        visible={selectedItem !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedItem(null)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            {selectedItem !== null ? (
              <>
                <Text style={styles.modalBadge}>
                  {CATEGORY_LABELS[selectedItem.category]}
                </Text>
                <Text style={styles.modalTitle}>{selectedItem.title}</Text>
                <Text style={styles.cardMeta}>
                  {selectedItem.location} • {selectedItem.priceText}
                </Text>
                <Text style={styles.cardSummary}>{selectedItem.summary}</Text>
                {selectedItem.sourceUrl ? (
                  <Text style={styles.modalSource}>
                    Kaynak: {selectedItem.sourceUrl}
                  </Text>
                ) : null}

                <Pressable
                  onPress={() => toggleFavorite(selectedItem.id)}
                  style={styles.modalFavoriteButton}>
                  <Text style={styles.modalFavoriteButtonText}>
                    {favoriteIds.includes(selectedItem.id)
                      ? 'Favorilerden Çıkar'
                      : 'Favorilere Ekle'}
                  </Text>
                </Pressable>
              </>
            ) : null}

            <Pressable
              onPress={() => setSelectedItem(null)}
              style={styles.closeButton}>
              <Text style={styles.closeButtonText}>Kapat</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    padding: SPACING.md,
    gap: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZE.xl,
    fontWeight: '700',
    color: COLORS.primary,
  },
  subtitle: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.muted,
    marginBottom: SPACING.xs,
  },
  searchInput: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    fontSize: FONT_SIZE.md,
    color: COLORS.text,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  filterChip: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterChipActive: {
    backgroundColor: COLORS.secondary,
    borderColor: COLORS.secondary,
  },
  favoriteChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    color: COLORS.text,
  },
  filterTextActive: {
    color: COLORS.surface,
  },
  emptyCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 10,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: FONT_SIZE.md,
    color: COLORS.muted,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 10,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  cardTitle: {
    flex: 1,
    fontSize: FONT_SIZE.lg,
    fontWeight: '600',
    color: COLORS.text,
  },
  favoriteButton: {
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  favoriteButtonActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  favoriteButtonText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    color: COLORS.text,
  },
  favoriteButtonTextActive: {
    color: COLORS.primary,
  },
  cardMeta: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.secondary,
    marginBottom: SPACING.sm,
  },
  cardSummary: {
    fontSize: FONT_SIZE.md,
    color: COLORS.text,
    lineHeight: 21,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'center',
    padding: SPACING.md,
  },
  modalCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.sm,
  },
  modalBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.background,
    color: COLORS.primary,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: 6,
  },
  modalTitle: {
    fontSize: FONT_SIZE.xl,
    fontWeight: '700',
    color: COLORS.primary,
  },
  modalSource: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.muted,
    marginTop: SPACING.xs,
  },
  modalFavoriteButton: {
    marginTop: SPACING.xs,
    backgroundColor: COLORS.secondary,
    paddingVertical: SPACING.sm,
    borderRadius: 8,
    alignItems: 'center',
  },
  modalFavoriteButtonText: {
    color: COLORS.surface,
    fontSize: FONT_SIZE.md,
    fontWeight: '600',
  },
  closeButton: {
    marginTop: SPACING.xs,
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.sm,
    borderRadius: 8,
    alignItems: 'center',
  },
  closeButtonText: {
    color: COLORS.surface,
    fontSize: FONT_SIZE.md,
    fontWeight: '600',
  },
});