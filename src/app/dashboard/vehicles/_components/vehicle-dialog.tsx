
'use client';

import { useFormState } from 'react-dom';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Loader2 } from 'lucide-react';
import { createVehicleAction, updateVehicleAction, VehicleFormState, VehicleSchema } from '../actions';
import type { Vehicle } from '@/lib/types';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';

interface VehicleFormProps {
  formAction: (payload: FormData) => void;
  initialState: VehicleFormState;
  vehicle?: Vehicle | null;
}

function SubmitButton({ isEditing }: { isEditing: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          {isEditing ? 'Saving...' : 'Creating...'}
        </>
      ) : isEditing ? (
        'Save Changes'
      ) : (
        'Create Vehicle'
      )}
    </Button>
  );
}

function VehicleForm({ formAction, initialState, vehicle }: VehicleFormProps) {
  const isEditing = !!vehicle;

  return (
    <form action={formAction} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
            <Label htmlFor="make">Make</Label>
            <Input id="make" name="make" placeholder="e.g., Toyota" defaultValue={vehicle?.make} required />
            {initialState.errors?.make && <p className="text-sm font-medium text-destructive">{initialState.errors.make[0]}</p>}
        </div>
        <div className="space-y-2">
            <Label htmlFor="model">Model</Label>
            <Input id="model" name="model" placeholder="e.g., Camry" defaultValue={vehicle?.model} required />
            {initialState.errors?.model && <p className="text-sm font-medium text-destructive">{initialState.errors.model[0]}</p>}
        </div>
        <div className="space-y-2">
            <Label htmlFor="year">Year</Label>
            <Input id="year" name="year" type="number" placeholder="e.g., 2023" defaultValue={vehicle?.year} required />
            {initialState.errors?.year && <p className="text-sm font-medium text-destructive">{initialState.errors.year[0]}</p>}
        </div>
        <div className="space-y-2">
            <Label htmlFor="licensePlate">License Plate</Label>
            <Input id="licensePlate" name="licensePlate" placeholder="e.g., ABC-123" defaultValue={vehicle?.licensePlate} required />
            {initialState.errors?.licensePlate && <p className="text-sm font-medium text-destructive">{initialState.errors.licensePlate[0]}</p>}
        </div>
        <div className="space-y-2 md:col-span-2">
            <Label htmlFor="vin">VIN</Label>
            <Input id="vin" name="vin" placeholder="17-character Vehicle Identification Number" defaultValue={vehicle?.vin} required />
            {initialState.errors?.vin && <p className="text-sm font-medium text-destructive">{initialState.errors.vin[0]}</p>}
        </div>
        <div className="space-y-2">
            <Label htmlFor="mileage">Mileage (km)</Label>
            <Input id="mileage" name="mileage" type="number" defaultValue={vehicle?.mileage} required />
            {initialState.errors?.mileage && <p className="text-sm font-medium text-destructive">{initialState.errors.mileage[0]}</p>}
        </div>
        <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select name="status" defaultValue={vehicle?.status || 'available'}>
                <SelectTrigger id="status"><SelectValue placeholder="Select status" /></SelectTrigger>
                <SelectContent>
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="reserved">Reserved</SelectItem>
                    <SelectItem value="rented">Rented</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="out_of_service">Out of Service</SelectItem>
                </SelectContent>
            </Select>
            {initialState.errors?.status && <p className="text-sm font-medium text-destructive">{initialState.errors.status[0]}</p>}
        </div>
        <DialogFooter className="md:col-span-2">
            {initialState.message && <p className="text-sm font-medium text-destructive">{initialState.message}</p>}
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <SubmitButton isEditing={isEditing} />
        </DialogFooter>
    </form>
  );
}


export function VehicleDialog({ children, vehicles }: { children: React.ReactNode, vehicles?: Vehicle[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const showDialog = searchParams.get('showDialog') === 'true';
  const editVehicleId = searchParams.get('edit');

  const vehicleToEdit = editVehicleId ? vehicles?.find(v => v.id === editVehicleId) : undefined;
  const isEditing = !!vehicleToEdit;

  const [createState, createAction] = useFormState(createVehicleAction, { message: '', errors: {} });
  const [updateState, updateAction] = useFormState(updateVehicleAction.bind(null, editVehicleId || ''), { message: '', errors: {} });
  
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      router.back();
    }
  };

  useEffect(() => {
    // If the form submission is successful (no errors and no message), close the dialog.
    if (!createState.errors && !createState.message && showDialog && !isEditing) {
        handleOpenChange(false);
    }
    if (!updateState.errors && !updateState.message && showDialog && isEditing) {
        handleOpenChange(false);
    }
  }, [createState, updateState]);
  
  return (
    <>
      {React.cloneElement(children as React.ReactElement, {
        onClick: () => router.push('?showDialog=true'),
      })}
      <Dialog open={showDialog} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-[625px]">
          <DialogHeader>
            <DialogTitle>{isEditing ? 'Edit Vehicle' : 'Add New Vehicle'}</DialogTitle>
            <DialogDescription>
              {isEditing ? 'Update the details of the vehicle.' : 'Fill in the details to add a new vehicle to the fleet.'}
            </DialogDescription>
          </DialogHeader>
          <VehicleForm
            formAction={isEditing ? updateAction : createAction}
            initialState={isEditing ? updateState : createState}
            vehicle={vehicleToEdit}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
