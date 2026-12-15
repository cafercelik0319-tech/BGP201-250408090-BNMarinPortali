import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import BoatCard from '../components/BoatCard';
import { COLORS, SPACING } from '../constants/theme';
import { useFavorites } from '../context/FavoritesContext';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';
import { getAllBoats } from '../services/catalog';
import type { Boat } from '../types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Catalog'>,
  NativeStackScreenProps<RootStackParamList>
>;

// H9: Katalog ilk surumu - yerel veriyi basit bir liste olarak gosterir.
// Arama ve filtreleme H11'de eklenecek.
export default function CatalogScreen({ navigation }: Props) {
  const { isFavorite } = useFavorites();
  const boats = getAllBoats();

  const openDetail = (boat: Boat) => navigation.navigate('BoatDetail', { boatId: boat.id });

  return (
    <View style={styles.container}>
      <FlatList
        data={boats}
        keyExtractor={(boat) => boat.id}
        renderItem={({ item }) => (
          <BoatCard boat={item} favorite={isFavorite(item.id)} onPress={openDetail} />
        )}
        contentContainerStyle={styles.list}
        initialNumToRender={12}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  list: { padding: SPACING.md },
});
