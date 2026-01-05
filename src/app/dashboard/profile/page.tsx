'use client';

import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  // IMPORTANT: MOCK DATA - Replace with actual companyId and branchId
  const companyId = 'acme-company-123';
  const branchId = 'main-branch-456';

  const userProfileRef = useMemoFirebase(() => {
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
