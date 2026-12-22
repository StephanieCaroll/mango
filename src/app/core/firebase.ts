import { initializeAppCheck, ReCaptchaEnterpriseProvider } from 'firebase/app-check';
import { getAI, GoogleAIBackend } from 'firebase/ai';
import { Capacitor } from '@capacitor/core';
import { initializeApp } from 'firebase/app';
import { browserLocalPersistence, indexedDBLocalPersistence, initializeAuth, browserPopupRedirectResolver } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { environment } from '../../environments/environment';

const app = initializeApp(environment.firebase);

// Cole aqui a chave de site do reCAPTCHA Enterprise (é pública).
const RECAPTCHA_SITE_KEY = '6Lc7pE0uAAAAADxcZce6imqY69mnEeH15y9xM6lI';
if (!Capacitor.isNativePlatform() && location.hostname === 'localhost') {
  (self as unknown as { FIREBASE_APPCHECK_DEBUG_TOKEN: string | boolean }).FIREBASE_APPCHECK_DEBUG_TOKEN =
    environment.appCheckDebugToken || true;
}
initializeAppCheck(app, { provider: new ReCaptchaEnterpriseProvider(RECAPTCHA_SITE_KEY), isTokenAutoRefreshEnabled: true });
export const ai = getAI(app, { backend: new GoogleAIBackend() });
export const auth = initializeAuth(app, Capacitor.isNativePlatform()
  ? { persistence: indexedDBLocalPersistence }
  : { persistence: browserLocalPersistence, popupRedirectResolver: browserPopupRedirectResolver });
auth.languageCode = 'pt-BR';
export const db = getFirestore(app);