'use client';

import { PageHeader } from '@/components/page-header';
import { VehicleForm } from '../_components/vehicle-form';
import { createVehicleAction } from '../actions';
import { useFormState } from 'react-dom';

export default function NewVehiclePage() {
  const [state, formAction] = useFormState(createVehicleAction, { message: '', errors: {} });

  return (
    <div>
      <PageHeader
        title="Add New Vehicle"
        description="Fill in the details to add a new vehicle to the fleet."
      />
      <VehicleForm formAction={formAction} initialState={state} />
    </div>
  );
}
