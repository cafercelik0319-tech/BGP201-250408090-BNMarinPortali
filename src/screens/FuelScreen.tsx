import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import CustomButton from '../components/CustomButton';
import FormField from '../components/FormField';
import { PRESET_ROUTES } from '../constants/routes';
import { FUEL_DISCLAIMER } from '../constants/texts';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import { useAuth } from '../hooks/useAuth';
import type { MainTabParamList } from '../navigation/types';
import { addTrip } from '../services/trips';
import type { FuelFormErrors, FuelInput, FuelResult, FuelType } from '../types';
import { calculateFuel, FUEL_TYPE_LABELS } from '../utils/fuel';
import { formatDuration, formatLiters, formatTl } from '../utils/format';
import { validateFuelForm } from '../utils/validation';

type Props = BottomTabScreenProps<MainTabParamList, 'Fuel'>;

export default function FuelScreen({ route }: Props) {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [distance, setDistance] = useState('');
  const [speed, setSpeed] = useState('');
  const [horsePower, setHorsePower] = useState('');
  const [price, setPrice] = useState('');
  const [fuelType, setFuelType] = useState<FuelType>('diesel');
  const [errors, setErrors] = useState<FuelFormErrors>({});
  const [result, setResult] = useState<FuelResult | null>(null);
  const [lastInput, setLastInput] = useState<FuelInput | null>(null);
  const [saving, setSaving] = useState(false);

  // Tekne detayindan gelindiyse hiz alanini otomatik doldurur.
  const incomingSpeed = route.params?.speedKnot;
  useEffect(() => {
    if (incomingSpeed !== undefined) {
      setSpeed(String(incomingSpeed));
    }
  }, [incomingSpeed]);

  const handleCalculate = () => {
    const validation = validateFuelForm(
      { distance, speed, horsePower, price },
      fuelType,
    );
    setErrors(validation.errors);
    if (!validation.input) {
      setResult(null);
      setLastInput(null);
      return;
    }
    setLastInput(validation.input);
    setResult(calculateFuel(validation.input));
  };

  const handleSave = async () => {
    if (!user || !result || !lastInput) {
      return;
    }
    setSaving(true);
    try {
      await addTrip({
        uid: user.uid,
        title: title.trim() === '' ? 'Sefer' : title.trim(),
        note: '',
        ...lastInput,
        liters: result.liters,
        cost: result.cost,
        durationMin: result.durationMin,
      });
      Alert.alert('Kaydedildi', 'Sefer "Seferlerim" sekmesine eklendi.');
    } catch {
      Alert.alert('Hata', 'Sefer kaydedilemedi. İnternet bağlantınızı kontrol edin.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled">
      <Text style={styles.sectionTitle}>Hazır rota</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.routes}>
        {PRESET_ROUTES.map((route_) => (
          <Text
            key={route_.label}
            style={styles.chip}
            onPress={() => setDistance(String(route_.distanceNm))}>
            {route_.label} ({route_.distanceNm} NM)
          </Text>
        ))}
      </ScrollView>

      <FormField
        label="Sefer adı (kaydederken kullanılır)"
        value={title}
        onChangeText={setTitle}
        placeholder="Örn. Hafta sonu Datça turu"
      />
      <FormField
        label="Mesafe (deniz mili)"
        value={distance}
        onChangeText={setDistance}
        error={errors.distance}
        keyboardType="decimal-pad"
        placeholder="Örn. 85"
      />
      <FormField
        label="Ortalama hız (knot)"
        value={speed}
        onChangeText={setSpeed}
        error={errors.speed}
        keyboardType="decimal-pad"
        placeholder="Örn. 22"
      />
      <FormField
        label="Toplam motor gücü (HP)"
        value={horsePower}
        onChangeText={setHorsePower}
        error={errors.horsePower}
        keyboardType="decimal-pad"
        placeholder="Örn. 1000"
      />

      <Text style={styles.sectionTitle}>Yakıt tipi</Text>
      <View style={styles.toggleRow}>
        {(Object.keys(FUEL_TYPE_LABELS) as FuelType[]).map((type) => (
          <Text
            key={type}
            onPress={() => setFuelType(type)}
            style={[styles.toggle, fuelType === type && styles.toggleActive]}>
            {FUEL_TYPE_LABELS[type]}
          </Text>
        ))}
      </View>

      <FormField
        label="Yakıt litre fiyatı (₺)"
        value={price}
        onChangeText={setPrice}
        error={errors.price}
        keyboardType="decimal-pad"
        placeholder="Güncel pompa fiyatını yazın"
      />

      <CustomButton title="Hesapla" onPress={handleCalculate} />

      {result ? (
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>Tahmini sonuç</Text>
          <Text style={styles.resultLine}>Seyir süresi: {formatDuration(result.durationMin)}</Text>
          <Text style={styles.resultLine}>Toplam yakıt: {formatLiters(result.liters)}</Text>
          <Text style={styles.resultCost}>~ {formatTl(result.cost)}</Text>
          <Text style={styles.disclaimer}>{FUEL_DISCLAIMER}</Text>
          <View style={styles.saveButton}>
            <CustomButton
              title="Seferi kaydet"
              variant="secondary"
              loading={saving}
              onPress={handleSave}
            />
          </View>
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.md, paddingBottom: SPACING.xl },
  sectionTitle: {
    fontSize: FONT_SIZES.body,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  routes: { marginBottom: SPACING.md },
  chip: {
    marginRight: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    fontSize: FONT_SIZES.small,
    color: COLORS.primary,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  toggleRow: { flexDirection: 'row', marginBottom: SPACING.md },
  toggle: {
    flex: 1,
    textAlign: 'center',
    paddingVertical: SPACING.sm + 2,
    marginRight: SPACING.sm,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    fontSize: FONT_SIZES.body,
    color: COLORS.primary,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  toggleActive: {
    color: COLORS.white,
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  resultCard: {
    marginTop: SPACING.lg,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  resultTitle: {
    fontSize: FONT_SIZES.title,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: SPACING.sm,
  },
  resultLine: { fontSize: FONT_SIZES.subtitle, color: COLORS.text, marginBottom: SPACING.xs },
  resultCost: {
    fontSize: FONT_SIZES.headline,
    fontWeight: '700',
    color: COLORS.accent,
    marginVertical: SPACING.sm,
  },
  disclaimer: { fontSize: FONT_SIZES.small, color: COLORS.textMuted },
  saveButton: { marginTop: SPACING.md },
});
