'use client';

// This file can serve as a barrel file for client-side Firebase utilities.
// However, to prevent circular dependencies and ensure clean architecture,
// providers and core client setup are kept in their own files.

// We re-export the key hooks and components from the new provider file.
export { FirebaseProvider, AuthProvider, useFirebase, useAuth } from './provider';

// We can also re-export other client-side utilities if we create them.
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './errors';
export * from './error-emitter';

// Note: The main initialization logic is now in `src/firebase/client.ts`
// and the provider setup is in `src/firebase/provider.tsx`. This keeps concerns separated.
