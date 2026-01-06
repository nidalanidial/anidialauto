
'use client';

import { initializeApp, getApps, getApp, FirebaseApp, FirebaseOptions } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

// This file serves as a barrel file for client-side Firebase utilities.
// We re-export the key hooks and components from the new provider file.
export { AuthProvider, FirebaseProvider, useAuth, useFirebase } from './provider';

// We can also re-export other client-side utilities if we create them.
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';

let firebaseApp: FirebaseApp;
let auth: Auth;
let firestore: Firestore;

// Initialize Firebase on the client side only
function initializeFirebase() {
  if (typeof window !== 'undefined') {
    if (!getApps().length) {
      firebaseApp = initializeApp(firebaseConfig);
    } else {
      firebaseApp = getApp();
    }
    auth = getAuth(firebaseApp);
    firestore = getFirestore(firebaseApp);
    return { firebaseApp, auth, firestore };
  }
  // This part should not be reached in the browser.
  // We throw an error to make it clear that this should only run on the client.
  throw new Error('Firebase can only be initialized on the client side.');
}

export { initializeFirebase };
