import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  ADMIN_EMAIL,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  testConnection,
} from '../lib/firebase';
import { MembershipTier, UserProfile, UserRole } from '../types';

interface RegisterPayload {
  displayName: string;
  email: string;
  password: string;
  role: Exclude<UserRole, 'admin'>;
  ifaName?: string;
  ifaSign?: string;
  termsAccepted: boolean;
}

interface AuthContextValue {
  authReady: boolean;
  user: User | null;
  profile: UserProfile | null;
  isAdmin: boolean;
  hasProAccess: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string, remember: boolean) => Promise<void>;
  registerWithEmail: (payload: RegisterPayload) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  saveProfileChanges: (patch: {
    displayName: string;
    role: Exclude<UserRole, 'admin'>;
    ifaName: string;
    ifaSign: string;
    yearsInIfa: number;
    consultationPrice: number;
    isInitiated: boolean;
    photoUrl: string;
    bio?: string;
    isPublic?: boolean;
  }) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function normalizeRole(raw: unknown): UserRole {
  if (raw === 'estudiante' || raw === 'awo' || raw === 'consultor' || raw === 'admin') {
    return raw;
  }
  return 'general';
}

function normalizeTier(raw: unknown): MembershipTier {
  if (raw === 'pro' || raw === 'lifetime') return raw;
  return 'free';
}

export function getIfaRank(years: number): { label: string; stars: number } {
  if (years >= 20) return { label: 'Oluwo Mayor', stars: 5 };
  if (years >= 12) return { label: 'Babalawo Consagrado', stars: 4 };
  if (years >= 6) return { label: 'Awo con Camino', stars: 3 };
  if (years >= 2) return { label: 'Awo en Formación', stars: 2 };
  return { label: 'Iniciado / Estudiante', stars: 1 };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  const inFlightUidRef = useRef<string | null>(null);
  const isRegisteringRef = useRef(false);

  const loadOrCreateProfile = useCallback(async (firebaseUser: User) => {
    if (inFlightUidRef.current === firebaseUser.uid) return;
    inFlightUidRef.current = firebaseUser.uid;
    const userRef = doc(db, 'users', firebaseUser.uid);

    try {
      let snap;
      try {
        snap = await getDoc(userRef);
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, `users/${firebaseUser.uid}`);
      }

      if (snap.exists()) {
        const d = snap.data();
        setProfile({
          uid: String(d.uid ?? firebaseUser.uid),
          email: String(d.email ?? firebaseUser.email ?? ''),
          displayName: String(d.displayName ?? firebaseUser.displayName ?? 'Usuario'),
          role: normalizeRole(d.role),
          ifaName: String(d.ifaName ?? ''),
          ifaSign: String(d.ifaSign ?? ''),
          yearsInIfa: typeof d.yearsInIfa === 'number' ? d.yearsInIfa : 0,
          photoUrl: String(d.photoUrl ?? firebaseUser.photoURL ?? ''),
          membershipTier: normalizeTier(d.membershipTier),
          isInitiated: Boolean(d.isInitiated),
          consultationPrice: typeof d.consultationPrice === 'number' ? d.consultationPrice : 0,
          suspended: Boolean(d.suspended),
          termsAccepted: Boolean(d.termsAccepted),
        });
        return;
      }

      // Crear perfil inicial seguro para usuarios de Google o primer ingreso
      const initialName = (firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Usuario')
        .slice(0, 100)
        .trim();
      const safePhoto =
        firebaseUser.photoURL &&
        firebaseUser.photoURL.startsWith('https://') &&
        firebaseUser.photoURL.length <= 500
          ? firebaseUser.photoURL
          : '';

      const newProfileData = {
        uid: firebaseUser.uid,
        email: (firebaseUser.email || '').slice(0, 160),
        displayName: initialName.length >= 2 ? initialName : 'Usuario',
        role: 'general' as Exclude<UserRole, 'admin'>,
        ifaName: '',
        ifaSign: '',
        yearsInIfa: 0,
        photoUrl: safePhoto,
        membershipTier: 'free' as MembershipTier,
        isInitiated: false,
        consultationPrice: 0,
        suspended: false,
        termsAccepted: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      try {
        await setDoc(userRef, newProfileData);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `users/${firebaseUser.uid}`);
      }

      setProfile({
        uid: newProfileData.uid,
        email: newProfileData.email,
        displayName: newProfileData.displayName,
        role: newProfileData.role,
        ifaName: '',
        ifaSign: '',
        yearsInIfa: 0,
        photoUrl: safePhoto,
        membershipTier: 'free',
        isInitiated: false,
        consultationPrice: 0,
        suspended: false,
        termsAccepted: true,
      });
    } finally {
      if (inFlightUidRef.current === firebaseUser.uid) {
        inFlightUidRef.current = null;
      }
    }
  }, []);

  useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      setUser(fbUser);
      if (fbUser) {
        if (!isRegisteringRef.current) {
          try {
            await loadOrCreateProfile(fbUser);
          } catch {
            // Mantiene sesión aunque la red falle temporalmente
          }
        }
      } else {
        setProfile(null);
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, [loadOrCreateProfile]);

  const signInWithGoogle = useCallback(async () => {
    await setPersistence(auth, browserLocalPersistence);
    const cred = await signInWithPopup(auth, googleProvider);
    await loadOrCreateProfile(cred.user);
  }, [loadOrCreateProfile]);

  const signInWithEmail = useCallback(
    async (email: string, password: string, remember: boolean) => {
      await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence);
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      await loadOrCreateProfile(cred.user);
    },
    [loadOrCreateProfile]
  );

  const registerWithEmail = useCallback(async (payload: RegisterPayload) => {
    if (!payload.termsAccepted) {
      throw new Error('Debe aceptar los Términos, Condiciones y Política de Privacidad.');
    }

    isRegisteringRef.current = true;
    try {
      await setPersistence(auth, browserLocalPersistence);
      const cred = await createUserWithEmailAndPassword(auth, payload.email.trim(), payload.password);
      const safeName = payload.displayName.trim().slice(0, 100);
      await updateProfile(cred.user, { displayName: safeName });
      try {
        await sendEmailVerification(cred.user);
      } catch {
        // No bloquea el registro si el correo de verificación no está configurado
      }

      const userRef = doc(db, 'users', cred.user.uid);
      const userDoc = {
        uid: cred.user.uid,
        email: payload.email.trim().slice(0, 160),
        displayName: safeName.length >= 2 ? safeName : 'Usuario',
        role: payload.role,
        ifaName: (payload.ifaName || '').trim().slice(0, 100),
        ifaSign: (payload.ifaSign || '').trim().slice(0, 80),
        yearsInIfa: 0,
        photoUrl: '',
        membershipTier: 'free' as MembershipTier,
        isInitiated: payload.role === 'awo',
        consultationPrice: 0,
        suspended: false,
        termsAccepted: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      try {
        const existingSnap = await getDoc(userRef);
        if (!existingSnap.exists()) {
          await setDoc(userRef, userDoc);
        }
      } catch (error) {
        // Registra el detalle de Firestore pero no bloquea la sesión recién creada
        console.error('No se pudo crear el perfil inicial en Firestore:', error);
      }

      setProfile({
        uid: userDoc.uid,
        email: userDoc.email,
        displayName: userDoc.displayName,
        role: userDoc.role,
        ifaName: userDoc.ifaName,
        ifaSign: userDoc.ifaSign,
        yearsInIfa: 0,
        photoUrl: '',
        membershipTier: 'free',
        isInitiated: userDoc.isInitiated,
        consultationPrice: 0,
        suspended: false,
        termsAccepted: true,
      });
    } finally {
      isRegisteringRef.current = false;
    }
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    await sendPasswordResetEmail(auth, email.trim());
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
    setProfile(null);
  }, []);

  const refreshProfile = useCallback(async () => {
    if (auth.currentUser) {
      await loadOrCreateProfile(auth.currentUser);
    }
  }, [loadOrCreateProfile]);

  const saveProfileChanges = useCallback(
    async (patch: {
      displayName: string;
      role: Exclude<UserRole, 'admin'>;
      ifaName: string;
      ifaSign: string;
      yearsInIfa: number;
      consultationPrice: number;
      isInitiated: boolean;
      photoUrl: string;
      bio?: string;
      isPublic?: boolean;
    }) => {
      if (!auth.currentUser) return;
      const uid = auth.currentUser.uid;
      const cleanName = patch.displayName.trim().slice(0, 100);
      const cleanPhoto =
        patch.photoUrl.trim().startsWith('https://') ? patch.photoUrl.trim().slice(0, 500) : '';
      const cleanYears = Math.min(100, Math.max(0, Number(patch.yearsInIfa) || 0));
      const cleanPrice = Math.min(5000, Math.max(0, Number(patch.consultationPrice) || 0));

      const userRef = doc(db, 'users', uid);
      const pubRef = doc(db, 'public_profiles', uid);
      try {
        await updateDoc(userRef, {
          displayName: cleanName.length >= 2 ? cleanName : 'Usuario',
          role: patch.role,
          ifaName: patch.ifaName.trim().slice(0, 100),
          ifaSign: patch.ifaSign.trim().slice(0, 80),
          yearsInIfa: cleanYears,
          consultationPrice: cleanPrice,
          isInitiated: patch.isInitiated,
          photoUrl: cleanPhoto,
          updatedAt: serverTimestamp(),
        });

        await setDoc(pubRef, {
          uid,
          displayName: cleanName.length >= 2 ? cleanName : 'Usuario',
          role: patch.role,
          ifaName: patch.ifaName.trim().slice(0, 100),
          ifaSign: patch.ifaSign.trim().slice(0, 80),
          yearsInIfa: cleanYears,
          consultationPrice: cleanPrice,
          bio: (patch.bio || '').trim().slice(0, 360),
          photoUrl: cleanPhoto,
          isInitiated: patch.isInitiated,
          isPublic: patch.isPublic ?? (patch.role === 'awo' || patch.role === 'consultor'),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
      }

      setProfile((prev) =>
        prev
          ? {
              ...prev,
              displayName: cleanName.length >= 2 ? cleanName : 'Usuario',
              role: prev.role === 'admin' ? 'admin' : patch.role,
              ifaName: patch.ifaName.trim().slice(0, 100),
              ifaSign: patch.ifaSign.trim().slice(0, 80),
              yearsInIfa: cleanYears,
              consultationPrice: cleanPrice,
              isInitiated: patch.isInitiated,
              photoUrl: cleanPhoto,
            }
          : null
      );
    },
    []
  );

  const isAdmin = Boolean(
    user &&
      ((user.email?.toLowerCase() === ADMIN_EMAIL && user.emailVerified) ||
        profile?.role === 'admin')
  );

  const hasProAccess = Boolean(
    isAdmin ||
      profile?.membershipTier === 'pro' ||
      profile?.membershipTier === 'lifetime' ||
      profile?.isInitiated
  );

  return (
    <AuthContext.Provider
      value={{
        authReady,
        user,
        profile,
        isAdmin,
        hasProAccess,
        signInWithGoogle,
        signInWithEmail,
        registerWithEmail,
        resetPassword,
        logout,
        refreshProfile,
        saveProfileChanges,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return ctx;
}
