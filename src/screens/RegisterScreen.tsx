import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import CustomButton from '../components/CustomButton';
import FormField from '../components/FormField';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { useAuth } from '../hooks/useAuth';
import type { RootStackParamList } from '../navigation/types';
import { getAuthErrorMessage, registerUser } from '../services/authService';
import { validateEmail, validateName, validatePassword } from '../utils/validation';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

export default function RegisterScreen({ navigation }: Props) {
  const { refreshUser } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [confirmError, setConfirmError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    const nextNameError = validateName(name);
    const nextEmailError = validateEmail(email);
    const nextPasswordError = validatePassword(password);
    const nextConfirmError = confirm !== password ? 'Şifreler eşleşmiyor.' : null;
    setNameError(nextNameError);
    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);
    setConfirmError(nextConfirmError);
    setFormError(null);
    if (nextNameError || nextEmailError || nextPasswordError || nextConfirmError) {
      return;
    }
    setLoading(true);
    try {
      await registerUser(name, email, password);
      refreshUser();
    } catch (error) {
      setFormError(getAuthErrorMessage(error));
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Hesap oluştur</Text>

      <FormField
        label="Ad soyad"
        value={name}
        onChangeText={setName}
        error={nameError}
        placeholder="Adınız Soyadınız"
      />
      <FormField
        label="E-posta"
        value={email}
        onChangeText={setEmail}
        error={emailError}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        placeholder="ornek@mail.com"
      />
      <FormField
        label="Şifre"
        value={password}
        onChangeText={setPassword}
        error={passwordError}
        secureTextEntry
        autoCapitalize="none"
        placeholder="En az 6 karakter"
      />
      <FormField
        label="Şifre (tekrar)"
        value={confirm}
        onChangeText={setConfirm}
        error={confirmError}
        secureTextEntry
        autoCapitalize="none"
      />

      {formError ? <Text style={styles.formError}>{formError}</Text> : null}

      <CustomButton title="Kayıt ol" onPress={handleRegister} loading={loading} />
      <Text style={styles.link} onPress={() => navigation.goBack()}>
        Zaten hesabım var, giriş yap
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg },
  title: {
    fontSize: FONT_SIZES.headline,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: SPACING.lg,
  },
  formError: {
    marginBottom: SPACING.md,
    fontSize: FONT_SIZES.body,
    color: COLORS.danger,
    textAlign: 'center',
  },
  link: {
    marginTop: SPACING.md,
    textAlign: 'center',
    fontSize: FONT_SIZES.body,
    color: COLORS.accent,
  },
});
