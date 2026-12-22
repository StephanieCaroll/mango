import { initializeAppCheck, ReCaptchaEnterpriseProvider, getToken } from 'firebase/app-check';
import { getAI, GoogleAIBackend } from 'firebase/ai';
import { Capacitor } from '@capacitor/core';
import { initializeApp } from 'firebase/app';
import { browserLocalPersistence, indexedDBLocalPersistence, initializeAuth, browserPopupRedirectResolver } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { environment } from '../../environments/environment';

const app = initializeApp(environment.firebase);

// Chave de site do reCAPTCHA Enterprise (é pública).
const RECAPTCHA_SITE_KEY = '6Lc7pE0uAAAAADxcZce6imqY69mnEeH15y9xM6lI';
if (!Capacitor.isNativePlatform() && location.hostname === 'localhost') {
  (self as unknown as { FIREBASE_APPCHECK_DEBUG_TOKEN: string | boolean }).FIREBASE_APPCHECK_DEBUG_TOKEN =
    environment.appCheckDebugToken || true;
}
const appCheck = initializeAppCheck(app, { provider: new ReCaptchaEnterpriseProvider(RECAPTCHA_SITE_KEY), isTokenAutoRefreshEnabled: true });

// Teste temporário: mostra no Console se o App Check funcionou.
getToken(appCheck)
  .then(() => console.log('APPCHECK OK'))
  .catch(e => console.error('APPCHECK ERRO:', e.code, e.message));

export const ai = getAI(app, { backend: new GoogleAIBackend() });
export const auth = initializeAuth(app, Capacitor.isNativePlatform()
  ? { persistence: indexedDBLocalPersistence }
  : { persistence: browserLocalPersistence, popupRedirectResolver: browserPopupRedirectResolver });
auth.languageCode = 'pt-BR';
export const db = getFirestore(app);