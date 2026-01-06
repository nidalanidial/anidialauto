'use client';

import { FirebaseProvider } from '@/firebase/provider';
import { Toaster } from '@/components/ui/toaster';

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <FirebaseProvider>
      {children}
      <Toaster />
    </FirebaseProvider>
  );
}
