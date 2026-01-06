
'use client';

import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { Auth, User, onAuthStateChanged } from 'firebase/auth';
import { FirebaseApp } from 'firebase/app';
import { Firestore } from 'firebase/firestore';
import { initializeFirebase } from '.'; 
import { FirebaseErrorListener } from '@/components/FirebaseErrorListener';

// 1. Define the shape of the context state
export interface FirebaseContextState {
  app: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: Error | null;
}

// 2. Create the contexts with an 'undefined' initial value
const FirebaseContext = createContext<FirebaseContextState | undefined>(undefined);
const AuthContext = createContext<AuthState | undefined>(undefined);

// 3. Create a single, top-level Provider component
export function FirebaseProvider({ children }: { children: ReactNode }) {
  const [services, setServices] = useState<FirebaseContextState | null>(null);

  useEffect(() => {
    // Initialize services only on the client-side
    setServices(initializeFirebase());
  }, []);

  // While services are initializing, don't render children who might need them.
  // This is the key to preventing hydration errors.
  if (!services) {
    return null; 
  }
  
  // Once services are ready, provide them to the rest of the app.
  return (
    <FirebaseContext.Provider value={services}>
      <AuthProvider>{children}</AuthProvider>
    </FirebaseContext.Provider>
  );
}

// AuthProvider now becomes a child component that assumes FirebaseContext is available
function AuthProvider({ children }: { children: ReactNode }) {
  const { auth } = useFirebase(); // This will now safely get the auth instance
  
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (user) => setAuthState({ user, isLoading: false, error: null }),
      (error) => setAuthState({ user: null, isLoading: false, error })
    );
    return () => unsubscribe();
  }, [auth]);

  return (
    <AuthContext.Provider value={authState}>
      {children}
      <FirebaseErrorListener/>
    </AuthContext.Provider>
  );
}


// 4. Update the hooks to provide a clearer error message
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
    throw new Error('useAuth must be used within an AuthProvider, which is nested in FirebaseProvider');
  }
  return context;
}
