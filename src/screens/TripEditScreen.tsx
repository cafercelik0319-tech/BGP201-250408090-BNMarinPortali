import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import CustomButton from '../components/CustomButton';
import FormField from '../components/FormField';
import { COLORS, SPACING } from '../constants/theme';
import type { RootStackParamList } from '../navigation/types';
import { updateTrip } from '../services/trips';

type Props = NativeStackScreenProps<RootStackParamList, 'TripEdit'>;

export default function TripEditScreen({ navigation, route }: Props) {
  const [title, setTitle] = useState(route.params.title);
  const [note, setNote] = useState(route.params.note);
  const [titleError, setTitleError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (title.trim() === '') {
      setTitleError('Sefer adı boş bırakılamaz.');
      return;
    }
    setTitleError(null);
    setSaving(true);
    try {
      await updateTrip(route.params.tripId, { title: title.trim(), note: note.trim() });
      navigation.goBack();
    } catch {
      Alert.alert('Hata', 'Sefer güncellenemedi. Tekrar deneyin.');
      setSaving(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled">
      <FormField label="Sefer adı" value={title} onChangeText={setTitle} error={titleError} />
      <FormField
        label="Not"
        value={note}
        onChangeText={setNote}
        placeholder="İsteğe bağlı not"
        multiline
        style={styles.noteInput}
      />
      <CustomButton title="Güncelle" onPress={handleSave} loading={saving} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.md },
  noteInput: { minHeight: 96, textAlignVertical: 'top', paddingTop: SPACING.sm },
});
