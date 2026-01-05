
'use client';

import { useFormState } from 'react-dom';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PageHeader } from '@/components/page-header';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import type { Reservation, Vehicle, Customer } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { checkoutAction } from './actions';
import { SubmitButton } from './submit-button';
import Link from 'next/link';

export default function CheckoutPage({
  params,
}: {
  params: { reservationId: string };
}) {
  const firestore = useFirestore();
  const { reservationId } = params;
  
  const [state, formAction] = useFormState(checkoutAction, { message: '', errors: {} });

  // IMPORTANT: MOCK DATA - Replace with actual companyId and branchId from session
  const companyId = 'acme-company-123';
  const branchId = 'main-branch-456';

  const reservationRef = useMemoFirebase(() => {
    if (!firestore || !reservationId) return null;
    return doc(firestore, `companies/${companyId}/branches/${branchId}/reservations`, reservationId);
  }, [firestore, companyId, branchId, reservationId]);

  const { data: reservation, isLoading: isReservationLoading } = useDoc<Reservation>(reservationRef);
  
  const vehicleRef = useMemoFirebase(() => {
    if (!firestore || !reservation?.vehicleId) return null;
    return doc(firestore, `companies/${companyId}/branches/${branchId}/vehicles`, reservation.vehicleId);
  }, [firestore, companyId, branchId, reservation?.vehicleId]);

  const { data: vehicle, isLoading: isVehicleLoading } = useDoc<Vehicle>(vehicleRef);

  const customerRef = useMemoFirebase(() => {
    if (!firestore || !reservation?.customerId) return null;
    return doc(firestore, `companies/${companyId}/customers`, reservation.customerId);
  }, [firestore, companyId, reservation?.customerId]);

  const { data: customer, isLoading: isCustomerLoading } = useDoc<Customer>(customerRef);
  
  const isLoading = isReservationLoading || isVehicleLoading || isCustomerLoading;


  if (isLoading) {
    return (
      <div>
        <PageHeader title="Vehicle Hand-off" description="Checking reservation details..." />
        <Card>
          <CardHeader><Skeleton className="h-8 w-1/2" /></CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </CardContent>
          <CardFooter>
             <Skeleton className="h-10 w-24" />
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (!reservation || !vehicle || !customer) {
    return <PageHeader title="Error" description="Could not load reservation details." />;
  }

  return (
    <div className="max-w-3xl mx-auto">
      <PageHeader title="Vehicle Hand-off" description={`From Reservation: ${reservation.id}`} />
       <form action={formAction}>
        {/* Hidden inputs to pass necessary IDs to the server action */}
        <input type="hidden" name="reservationId" value={reservation.id} />
        <input type="hidden" name="customerId" value={reservation.customerId} />
        <input type="hidden" name="vehicleId" value={reservation.vehicleId} />
        <input type="hidden" name="startDate" value={reservation.startDate} />
        <input type="hidden" name="endDate" value={reservation.endDate} />

        <Card>
          <CardHeader>
            <CardTitle>Checkout Details</CardTitle>
            <CardDescription>
                Confirm the vehicle's current state and enter pricing information to create the rental agreement.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
             {/* Display Reservation Info */}
            <div className="md:col-span-2 space-y-2 p-4 border rounded-lg bg-muted/50">
              <h4 className="font-semibold text-lg">Reservation Summary</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <p><strong>Customer:</strong> {customer.fullname}</p>
                <p><strong>Vehicle:</strong> {vehicle.make} {vehicle.model}</p>
                <p><strong>Start Date:</strong> {new Date(reservation.startDate).toLocaleDateString()}</p>
                <p><strong>End Date:</strong> {new Date(reservation.endDate).toLocaleDateString()}</p>
              </div>
            </div>
          
            <div className="md:col-span-2">
                <h3 className="text-lg font-medium mt-4 border-b pb-2">Vehicle State</h3>
            </div>
            <div className="space-y-2">
              <Label htmlFor="checkoutOdometerKm">Current Odometer (km)</Label>
              <Input
                id="checkoutOdometerKm"
                name="checkoutOdometerKm"
                type="number"
                defaultValue={vehicle.mileage}
                required
              />
              {state.errors?.checkoutOdometerKm && <p className="text-sm font-medium text-destructive">{state.errors.checkoutOdometerKm[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="checkoutFuelLevel">Current Fuel Level (%)</Label>
              <Input
                id="checkoutFuelLevel"
                name="checkoutFuelLevel"
                type="number"
                min="0"
                max="100"
                placeholder="e.g., 75"
                required
              />
              {state.errors?.checkoutFuelLevel && <p className="text-sm font-medium text-destructive">{state.errors.checkoutFuelLevel[0]}</p>}
            </div>

            <div className="md:col-span-2">
                <h3 className="text-lg font-medium mt-4 border-b pb-2">Pricing & Agreement</h3>
            </div>
            <div className="space-y-2">
              <Label htmlFor="dailyRate">Daily Rate ($)</Label>
              <Input id="dailyRate" name="dailyRate" type="number" step="0.01" placeholder="e.g., 55.00" required />
              {state.errors?.dailyRate && <p className="text-sm font-medium text-destructive">{state.errors.dailyRate[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="depositAmount">Security Deposit ($)</Label>
              <Input id="depositAmount" name="depositAmount" type="number" step="0.01" placeholder="e.g., 200.00" required />
              {state.errors?.depositAmount && <p className="text-sm font-medium text-destructive">{state.errors.depositAmount[0]}</p>}
            </div>
             <div className="md:col-span-2 space-y-2">
              <Label htmlFor="termsAndConditions">Terms & Conditions</Label>
              <textarea
                id="termsAndConditions"
                name="termsAndConditions"
                rows={4}
                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="Enter any specific terms for this rental..."
                defaultValue="Standard rental terms apply."
              />
               {state.errors?.termsAndConditions && <p className="text-sm font-medium text-destructive">{state.errors.termsAndConditions[0]}</p>}
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <div className="flex gap-2">
              <SubmitButton />
               <Button variant="outline" asChild>
                  <Link href="/dashboard/reservations">Cancel</Link>
               </Button>
            </div>
            {state.message && <p className={`text-sm font-medium ${state.errors ? 'text-destructive' : 'text-green-600'}`}>{state.message}</p>}
          </CardFooter>
        </Card>
       </form>
    </div>
  );
}

    