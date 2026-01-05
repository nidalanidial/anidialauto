
'use client';

import { PageHeader } from '@/components/page-header';
import { VehicleForm } from '../../_components/vehicle-form';
import { updateVehicleAction } from '../../actions';
import { useFormState } from 'react-dom';
import { useFirebase, useDoc } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import type { Vehicle } from '@/lib/types';
import { useMemo } from 'react';

export default function EditVehiclePage({
  params,
}: {
  params: { vehicleId: string };
}) {
  const { firestore } = useFirebase();
  const { vehicleId } = params;

  // IMPORTANT: MOCK DATA - Replace with actual companyId and branchId
  const companyId = 'demo-company';
  const branchId = 'demo-branch';

  const vehicleRef = useMemo(() => {
    if (!firestore || !vehicleId) return null;
    return doc(
      firestore,
      `companies/${companyId}/branches/${branchId}/vehicles`,
      vehicleId
    );
  }, [firestore, companyId, branchId, vehicleId]);

  const { data: vehicle, isLoading } = useDoc<Vehicle>(vehicleRef);

  const updateActionWithId = updateVehicleAction.bind(null, vehicleId);
  const [state, formAction] = useFormState(updateActionWithId, {
    message: '',
    errors: {},
  });

  if (isLoading) {
    return (
      <div>
        <PageHeader
          title="Edit Vehicle"
          description="Update the details of the vehicle."
        />
        <Card>
            <CardContent className="pt-6">
                <div className="space-y-6">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </div>
            </CardContent>
        </Card>
      </div>
    );
  }
  
  if (!vehicle) {
    return (
        <div>
            <PageHeader title="Vehicle Not Found" description="Could not find the requested vehicle." />
        </div>
    )
  }

  return (
    <div>
      <PageHeader
        title="Edit Vehicle"
        description="Update the details of the vehicle."
      />
      <VehicleForm
        formAction={formAction}
        initialState={state}
        vehicle={vehicle}
      />
    </div>
  );
}
