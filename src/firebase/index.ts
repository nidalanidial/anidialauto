
'use client';

import { initializeApp, getApps, getApp, FirebaseApp, FirebaseOptions } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

// Re-export the key hooks and components from the new provider file.
export * from './provider';

// We can also re-export other client-side utilities if we create them.
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';


// This function is the single source of truth for initializing Firebase on the client.
// It ensures that Firebase is initialized only once.
export function initializeFirebase() {
    if (getApps().length > 0) {
        const app = getApp();
        const auth = getAuth(app);
        const firestore = getFirestore(app);
        return { firebaseApp: app, auth, firestore };
    }

    const firebaseApp = initializeApp(firebaseConfig);
    const auth = getAuth(firebaseApp);
    const firestore = getFirestore(firebaseApp);
    return { firebaseApp, auth, firestore };
}
