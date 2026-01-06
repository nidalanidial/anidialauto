'use client';

import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { Auth, User, onAuthStateChanged } from 'firebase/auth';
import { FirebaseApp } from 'firebase/app';
import { Firestore } from 'firebase/firestore';
import { FirebaseErrorListener } from '@/components/FirebaseErrorListener';

export interface FirebaseContextState {
  firebaseApp: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: Error | null;
}

const FirebaseContext = createContext<FirebaseContextState | undefined>(undefined);
const AuthContext = createContext<AuthState | undefined>(undefined);

export function FirebaseProvider({
  children,
  firebaseApp,
  auth,
  firestore,
}: {
  children: ReactNode;
  firebaseApp: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
}) {
  const services = { firebaseApp, auth, firestore };

  return (
    <FirebaseContext.Provider value={services}>
      <AuthProvider>
        {children}
        <FirebaseErrorListener />
      </AuthProvider>
    </FirebaseContext.Provider>
  );
}

function AuthProvider({ children }: { children: ReactNode }) {
  const { auth } = useFirebase();

  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isLoading: true,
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
    <AuthContext.Provider value={authState}>
      {children}
    </AuthContext.Provider>
  );
}

export function useFirebase() {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
