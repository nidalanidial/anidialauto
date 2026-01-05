'use client';

import { useFormStatus } from 'react-dom';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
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
import type { VehicleFormState } from '../actions';
import type { Vehicle } from '@/lib/types';
import Link from 'next/link';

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

export function VehicleForm({
  formAction,
  initialState,
  vehicle,
}: VehicleFormProps) {
  const isEditing = !!vehicle;

  return (
    <form action={formAction}>
      <Card>
        <CardHeader>
          <CardTitle>
            {isEditing ? 'Vehicle Information' : 'New Vehicle Details'}
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="make">Make</Label>
            <Input
              id="make"
              name="make"
              placeholder="e.g., Toyota"
              defaultValue={vehicle?.make}
              required
            />
            {initialState.errors?.make && (
              <p className="text-sm font-medium text-destructive">
                {initialState.errors.make[0]}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="model">Model</Label>
            <Input
              id="model"
              name="model"
              placeholder="e.g., Camry"
              defaultValue={vehicle?.model}
              required
            />
            {initialState.errors?.model && (
              <p className="text-sm font-medium text-destructive">
                {initialState.errors.model[0]}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="year">Year</Label>
            <Input
              id="year"
              name="year"
              type="number"
              placeholder="e.g., 2023"
              defaultValue={vehicle?.year}
              required
            />
             {initialState.errors?.year && (
              <p className="text-sm font-medium text-destructive">
                {initialState.errors.year[0]}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="licensePlate">License Plate</Label>
            <Input
              id="licensePlate"
              name="licensePlate"
              placeholder="e.g., ABC-123"
              defaultValue={vehicle?.licensePlate}
              required
            />
             {initialState.errors?.licensePlate && (
              <p className="text-sm font-medium text-destructive">
                {initialState.errors.licensePlate[0]}
              </p>
            )}
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="vin">VIN</Label>
            <Input
              id="vin"
              name="vin"
              placeholder="17-character Vehicle Identification Number"
              defaultValue={vehicle?.vin}
              required
            />
             {initialState.errors?.vin && (
              <p className="text-sm font-medium text-destructive">
                {initialState.errors.vin[0]}
              </p>
            )}
          </div>
           <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select name="status" defaultValue={vehicle?.status || 'available'}>
              <SelectTrigger id="status">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="reserved">Reserved</SelectItem>
                <SelectItem value="rented">Rented</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="out_of_service">Out of Service</SelectItem>
              </SelectContent>
            </Select>
             {initialState.errors?.status && (
              <p className="text-sm font-medium text-destructive">
                {initialState.errors.status[0]}
              </p>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
            <div className="flex gap-2">
                <SubmitButton isEditing={isEditing} />
                <Button variant="outline" asChild>
                    <Link href="/dashboard/vehicles">Cancel</Link>
                </Button>
            </div>
            {initialState.message && !initialState.errors && (
                 <p className="text-sm font-medium text-green-600">{initialState.message}</p>
            )}
            {initialState.message && initialState.errors && (
                 <p className="text-sm font-medium text-destructive">{initialState.message}</p>
            )}
        </CardFooter>
      </Card>
    </form>
  );
}
