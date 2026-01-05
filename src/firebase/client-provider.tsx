'use client';

import React, { useState, useEffect, type ReactNode } from 'react';
import { FirebaseProvider, FirebaseContextState } from '@/firebase/provider';
import { initializeFirebase } from '@/firebase';
import { FirebaseApp } from 'firebase/app';
import { Auth } from 'firebase/auth';
import { Firestore } from 'firebase/firestore';

interface FirebaseClientProviderProps {
  children: ReactNode;
}

type FirebaseServices = {
  firebaseApp: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
};

export function FirebaseClientProvider({ children }: FirebaseClientProviderProps) {
  const [services, setServices] = useState<FirebaseServices | null>(null);

  useEffect(() => {
    // This code will only run on the client side, after the component has mounted.
    if (typeof window !== 'undefined') {
      setServices(initializeFirebase());
    }
  }, []);

  if (!services) {
    // While services are being initialized, you can show a loader or nothing.
    // This prevents children from trying to access Firebase context before it's ready.
    return null; 
  }

  return (
    <FirebaseProvider
      firebaseApp={services.firebaseApp}
      auth={services.auth}
      firestore={services.firestore}
    >
      {children}
    </FirebaseProvider>
  );
}
