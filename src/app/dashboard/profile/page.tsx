
'use client';

import { useAuth, useFirebase, useDoc } from '@/firebase';
import { doc } from 'firebase/firestore';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useMemo } from 'react';

export default function ProfilePage() {
  const { user, isLoading: isUserLoading } = useAuth();
  const { firestore } = useFirebase();

  // IMPORTANT: MOCK DATA - Replace with actual companyId and branchId
  const companyId = 'demo-company';
  const branchId = 'demo-branch';

  const userProfileRef = useMemo(() => {
    if (!firestore || !user) return null;
    // This path should match your Firestore structure
    return doc(firestore, `companies/${companyId}/branches/${branchId}/users`, user.uid);
  }, [firestore, user, companyId, branchId]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userProfileRef);

  if (isUserLoading || isProfileLoading) {
    return (
      <div>
        <PageHeader title="Profile" description="View and manage your profile." />
        <Card>
          <CardHeader>
            <CardTitle>Your Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-8 w-1/2" />
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-6 w-1/4" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!user) {
    return (
      <div>
        <PageHeader title="Profile" />
        <p>Please log in to view your profile.</p>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Profile" description="View and manage your profile." />
      <Card>
        <CardHeader>
          <CardTitle>Your Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {userProfile ? (
            <>
              <p><strong>Name:</strong> {userProfile.firstName} {userProfile.lastName}</p>
              <p><strong>Email:</strong> {userProfile.email}</p>
              <p><strong>UID:</strong> {user.uid}</p>
              <p><strong>Company ID:</strong> {userProfile.companyId}</p>
              <p><strong>Branch ID:</strong> {userProfile.branchId}</p>
            </>
          ) : (
             <p>Could not load user profile. It might not exist yet.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
