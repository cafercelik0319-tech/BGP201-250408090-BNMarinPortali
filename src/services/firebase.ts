import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, initializeAuth } from 'firebase/auth';
import type { Auth } from 'firebase/auth';
// @ts-ignore: getReactNativePersistence tipi eski TypeScript ayarlarinda bulunamayabilir.
import { getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FIREBASE_CONFIG } from '../config/firebaseConfig';

const app = getApps().length > 0 ? getApp() : initializeApp(FIREBASE_CONFIG);

function createAuth(): Auth {
  try {
    // Oturum bilgisi telefonda saklanir; uygulama kapansa da giris korunur.
    return initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch {
    // Hizli yenilemede (fast refresh) auth zaten olusturulmustur.
    return getAuth(app);
  }
}

export const auth = createAuth();
export const db = getFirestore(app);
