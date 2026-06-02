import { initializeApp } from 'firebase/app';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAZvGWh3Tze2J9aY4xfojE_7ZAWlqjLU10",
  authDomain: "prismmarket-andriy.firebaseapp.com",
  projectId: "prismmarket-andriy",
  storageBucket: "prismmarket-andriy.firebasestorage.app",
  messagingSenderId: "197727272516",
  appId: "1:197727272516:web:41c2b37fc4a9c0c0b7c611",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// ─── Local fallback storage (when Firebase Email/Password is not enabled) ───
const LOCAL_USERS_KEY = 'prismmarket_users';
const LOCAL_SESSION_KEY = 'prismmarket_session';

function getLocalUsers() {
  try { return JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || '{}'); }
  catch { return {}; }
}

function saveLocalUsers(users) {
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
}

function getLocalSession() {
  try { return JSON.parse(localStorage.getItem(LOCAL_SESSION_KEY) || 'null'); }
  catch { return null; }
}

function saveLocalSession(user) {
  if (user) localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(user));
  else localStorage.removeItem(LOCAL_SESSION_KEY);
}

// Callbacks for local auth state changes
const authCallbacks = new Set();
let localCurrentUser = getLocalSession();

function notifyAuthCallbacks(user) {
  localCurrentUser = user;
  authCallbacks.forEach(cb => cb(user));
}

// ─── Error message translator ────────────────────────────────────────────────
function getFirebaseErrorMessage(code) {
  const messages = {
    'auth/email-already-in-use':   'Ця електронна адреса вже зареєстрована.',
    'auth/invalid-email':          'Невірний формат електронної пошти.',
    'auth/weak-password':          'Пароль занадто слабкий. Мінімум 6 символів.',
    'auth/user-not-found':         'Користувача з такою поштою не знайдено.',
    'auth/wrong-password':         'Невірний пароль. Спробуйте ще раз.',
    'auth/invalid-credential':     'Невірний email або пароль.',
    'auth/too-many-requests':      'Занадто багато спроб входу. Спробуйте пізніше.',
    'auth/network-request-failed': 'Помилка мережі. Перевірте підключення до інтернету.',
    'auth/user-disabled':          'Цей акаунт заблоковано.',
    'auth/operation-not-allowed':  'Цей метод входу не підтримується.',
    'auth/popup-closed-by-user':   'Вікно входу було закрито.',
    'auth/configuration-not-found':'Помилка конфігурації Firebase. Використовується локальна авторизація.',
  };
  return messages[code] || `Помилка: ${code}`;
}

// Check if error requires local fallback
function needsLocalFallback(code) {
  return ['auth/configuration-not-found', 'auth/operation-not-allowed', 'auth/network-request-failed'].includes(code);
}

// ─── Register ─────────────────────────────────────────────────────────────────
export async function registerUser(email, password, displayName = '') {
  try {
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    if (displayName) await updateProfile(credential.user, { displayName });
    return { user: credential.user };
  } catch (err) {
    if (needsLocalFallback(err.code)) {
      // Fallback: local registration
      const users = getLocalUsers();
      if (users[email]) return { error: 'Ця електронна адреса вже зареєстрована.' };
      const newUser = {
        uid: 'local_' + Date.now(),
        email,
        displayName: displayName || email.split('@')[0],
        password, // stored locally for demo only
        isLocal: true,
      };
      users[email] = newUser;
      saveLocalUsers(users);
      const sessionUser = { uid: newUser.uid, email, displayName: newUser.displayName, isLocal: true };
      saveLocalSession(sessionUser);
      notifyAuthCallbacks(sessionUser);
      return { user: sessionUser };
    }
    return { error: getFirebaseErrorMessage(err.code) };
  }
}

// ─── Login ────────────────────────────────────────────────────────────────────
export async function loginUser(email, password) {
  try {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    return { user: credential.user };
  } catch (err) {
    if (needsLocalFallback(err.code)) {
      // Fallback: local login
      const users = getLocalUsers();
      const user = users[email];
      if (!user) return { error: 'Користувача з такою поштою не знайдено.' };
      if (user.password !== password) return { error: 'Невірний пароль. Спробуйте ще раз.' };
      const sessionUser = { uid: user.uid, email, displayName: user.displayName, isLocal: true };
      saveLocalSession(sessionUser);
      notifyAuthCallbacks(sessionUser);
      return { user: sessionUser };
    }
    return { error: getFirebaseErrorMessage(err.code) };
  }
}

// ─── Logout ───────────────────────────────────────────────────────────────────
export async function logoutUser() {
  // Always clear local session
  saveLocalSession(null);
  notifyAuthCallbacks(null);
  try {
    await signOut(auth);
    return { success: true };
  } catch (err) {
    return { success: true }; // local logout already done
  }
}

// ─── Auth State ───────────────────────────────────────────────────────────────
export function subscribeToAuthState(callback) {
  // Register local callback
  authCallbacks.add(callback);

  // Fire immediately with local session if present
  let firebaseUnsubscribe = null;

  // Try Firebase auth state listener
  try {
    firebaseUnsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        // Firebase user is signed in — use it
        saveLocalSession(null); // clear any stale local session
        callback(firebaseUser);
      } else {
        // No Firebase user — check local session
        const localUser = getLocalSession();
        callback(localUser);
      }
    });
  } catch {
    // Firebase unavailable — use local session
    callback(localCurrentUser || getLocalSession());
  }

  return () => {
    authCallbacks.delete(callback);
    if (firebaseUnsubscribe) firebaseUnsubscribe();
  };
}