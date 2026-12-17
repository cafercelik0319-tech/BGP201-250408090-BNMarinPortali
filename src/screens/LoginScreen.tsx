import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import CustomButton from '../components/CustomButton';
import FormField from '../components/FormField';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import type { RootStackParamList } from '../navigation/types';
import { getAuthErrorMessage, loginUser } from '../services/authService';
import { validateEmail, validatePassword } from '../utils/validation';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    const nextEmailError = validateEmail(email);
    const nextPasswordError = validatePassword(password);
    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);
    setFormError(null);
    if (nextEmailError || nextPasswordError) {
      return;
    }
    setLoading(true);
    try {
      await loginUser(email, password);
      // Basarili giristen sonra AuthContext kullaniciyi gunceller; yonlendirme otomatiktir.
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
      <Text style={styles.logo}>⚓ BN MARİN</Text>
      <Text style={styles.subtitle}>Rotanızdaki her tersane, aradığınız her tekne.</Text>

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

      {formError ? <Text style={styles.formError}>{formError}</Text> : null}

      <CustomButton title="Giriş yap" onPress={handleLogin} loading={loading} />
      <View style={styles.gap} />
      <CustomButton
        title="Hesabın yok mu? Kayıt ol"
        variant="secondary"
        onPress={() => navigation.navigate('Register')}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg, justifyContent: 'center', flexGrow: 1 },
  logo: {
    fontSize: FONT_SIZES.headline,
    fontWeight: '800',
    color: COLORS.primary,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: SPACING.xs,
    marginBottom: SPACING.xl,
    fontSize: FONT_SIZES.body,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  formError: {
    marginBottom: SPACING.md,
    fontSize: FONT_SIZES.body,
    color: COLORS.danger,
    textAlign: 'center',
  },
  gap: { height: SPACING.sm },
});
