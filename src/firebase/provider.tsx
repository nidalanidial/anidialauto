'use client';

import React, { createContext, useContext, useState, useEffect, useMemo, type ReactNode } from 'react';
import { Auth, User, onAuthStateChanged } from 'firebase/auth';
import { app, auth as authInstance, firestore as firestoreInstance } from '@/firebase/client';
import { FirebaseApp } from 'firebase/app';
import { Firestore } from 'firebase/firestore';

// Define the shape of the context state
interface FirebaseContextState {
  app: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
}

// Define the shape of the auth hook's return value
interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: Error | null;
}

// Create the context
const FirebaseContext = createContext<FirebaseContextState | undefined>(undefined);
const AuthContext = createContext<AuthState | undefined>(undefined);

/**
 * Provider component that makes Firebase services available to the rest of the app.
 */
export function FirebaseProvider({ children }: { children: ReactNode }) {
  const services = useMemo(() => ({ app, auth: authInstance, firestore: firestoreInstance }), []);

  return (
    <FirebaseContext.Provider value={services}>
        {children}
    </FirebaseContext.Provider>
  );
}

/**
 * Provider specifically for authentication state.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const auth = useFirebase().auth;
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (user) => {
        setAuthState({ user, isLoading: false, error: null });
      },
      (error) => {
        setAuthState({ user: null, isLoading: false, error });
      }
    );
    return () => unsubscribe();
  }, [auth]);

  return (
    <AuthContext.Provider value={authState}>{children}</AuthContext.Provider>
  );
}

/**
 * Hook to access the core Firebase service instances (app, auth, firestore).
 * Throws an error if used outside of a FirebaseProvider.
 */
export function useFirebase() {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
}

/**
 * Hook to access the Firebase authentication state (user, isLoading, error).
 * Throws an error if used outside of an AuthProvider.
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
