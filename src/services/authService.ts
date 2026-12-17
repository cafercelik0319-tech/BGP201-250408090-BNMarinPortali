import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import type { User } from 'firebase/auth';
import { auth } from './firebase';
import type { AppUser } from '../types';

export function mapUser(user: User | null): AppUser | null {
  if (!user) {
    return null;
  }
  return { uid: user.uid, email: user.email, displayName: user.displayName };
}

export function subscribeToAuth(callback: (user: AppUser | null) => void): () => void {
  return onAuthStateChanged(auth, (user) => callback(mapUser(user)));
}

export function getCurrentAppUser(): AppUser | null {
  return mapUser(auth.currentUser);
}

export async function registerUser(
  name: string,
  email: string,
  password: string,
): Promise<void> {
  const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
  await updateProfile(credential.user, { displayName: name.trim() });
}

export async function loginUser(email: string, password: string): Promise<void> {
  await signInWithEmailAndPassword(auth, email.trim(), password);
}

export async function logoutUser(): Promise<void> {
  await signOut(auth);
}

/** Firebase hata kodlarini Turkce, anlasilir mesaja cevirir. */
export function getAuthErrorMessage(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code: unknown }).code)
      : '';

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'E-posta veya şifre hatalı.';
    case 'auth/email-already-in-use':
      return 'Bu e-posta adresiyle zaten bir hesap var.';
    case 'auth/invalid-email':
      return 'E-posta adresi geçersiz.';
    case 'auth/weak-password':
      return 'Şifre çok zayıf. En az 6 karakter kullanın.';
    case 'auth/network-request-failed':
      return 'İnternet bağlantısı kurulamadı.';
    case 'auth/too-many-requests':
      return 'Çok fazla deneme yapıldı. Biraz bekleyip tekrar deneyin.';
    default:
      return 'Bir hata oluştu. Lütfen tekrar deneyin.';
  }
}
