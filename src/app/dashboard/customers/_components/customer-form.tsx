
'use client';

import { useFormStatus } from 'react-dom';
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
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Loader2 } from 'lucide-react';
import type { CustomerFormState } from '../actions';
import type { Customer } from '@/lib/types';
import Link from 'next/link';

interface CustomerFormProps {
  formAction: (payload: FormData) => void;
  initialState: CustomerFormState;
  customer?: Customer | null;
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
        'Create Customer'
      )}
    </Button>
  );
}

export function CustomerForm({ formAction, initialState, customer }: CustomerFormProps) {
  const isEditing = !!customer;

  return (
    <form action={formAction}>
      <Card>
        <CardHeader>
          <CardTitle>{isEditing ? 'Customer Information' : 'New Customer Details'}</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Personal Information */}
          <div className="md:col-span-2">
            <h3 className="text-lg font-medium mb-4 border-b pb-2">Personal Information</h3>
          </div>
          <div className="space-y-2">
            <Label htmlFor="fullname">Full Name</Label>
            <Input id="fullname" name="fullname" defaultValue={customer?.fullname} required />
            {initialState.errors?.fullname && <p className="text-sm font-medium text-destructive">{initialState.errors.fullname[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" defaultValue={customer?.email} required />
            {initialState.errors?.email && <p className="text-sm font-medium text-destructive">{initialState.errors.email[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" name="phone" type="tel" defaultValue={customer?.phone} required />
            {initialState.errors?.phone && <p className="text-sm font-medium text-destructive">{initialState.errors.phone[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Input id="address" name="address" defaultValue={customer?.address} />
            {initialState.errors?.address && <p className="text-sm font-medium text-destructive">{initialState.errors.address[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="city">City</Label>
            <Input id="city" name="city" defaultValue={customer?.city} />
             {initialState.errors?.city && <p className="text-sm font-medium text-destructive">{initialState.errors.city[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="rating">Rating (1-5)</Label>
            <Input id="rating" name="rating" type="number" min="1" max="5" defaultValue={customer?.rating || 5} required />
            {initialState.errors?.rating && <p className="text-sm font-medium text-destructive">{initialState.errors.rating[0]}</p>}
          </div>

          {/* Identification */}
          <div className="md:col-span-2 mt-4">
            <h3 className="text-lg font-medium mb-4 border-b pb-2">Identification</h3>
          </div>
          <div className="space-y-2">
            <Label htmlFor="idType">ID Type</Label>
            <Input id="idType" name="idType" placeholder="e.g., National ID" defaultValue={customer?.idType} />
            {initialState.errors?.idType && <p className="text-sm font-medium text-destructive">{initialState.errors.idType[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="idNumber">ID Number</Label>
            <Input id="idNumber" name="idNumber" defaultValue={customer?.idNumber} />
             {initialState.errors?.idNumber && <p className="text-sm font-medium text-destructive">{initialState.errors.idNumber[0]}</p>}
          </div>

          {/* Driver's License */}
          <div className="md:col-span-2 mt-4">
            <h3 className="text-lg font-medium mb-4 border-b pb-2">Driver's License</h3>
          </div>
          <div className="space-y-2">
            <Label htmlFor="driverLicenseNumber">License Number</Label>
            <Input id="driverLicenseNumber" name="driverLicenseNumber" defaultValue={customer?.driverLicenseNumber} />
             {initialState.errors?.driverLicenseNumber && <p className="text-sm font-medium text-destructive">{initialState.errors.driverLicenseNumber[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="driverLicenseIssueDate">Issue Date</Label>
            <Input id="driverLicenseIssueDate" name="driverLicenseIssueDate" type="date" defaultValue={customer?.driverLicenseIssueDate?.substring(0, 10)} />
            {initialState.errors?.driverLicenseIssueDate && <p className="text-sm font-medium text-destructive">{initialState.errors.driverLicenseIssueDate[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="driverLicenseExpiry">Expiry Date</Label>
            <Input id="driverLicenseExpiry" name="driverLicenseExpiry" type="date" defaultValue={customer?.driverLicenseExpiry?.substring(0, 10)} />
             {initialState.errors?.driverLicenseExpiry && <p className="text-sm font-medium text-destructive">{initialState.errors.driverLicenseExpiry[0]}</p>}
          </div>
          
           {/* Status & Notes */}
          <div className="md:col-span-2 mt-4">
            <h3 className="text-lg font-medium mb-4 border-b pb-2">Status & Notes</h3>
          </div>
          <div className="space-y-2">
            <Label htmlFor="blacklistStatus">Blacklist Status</Label>
            <Select name="blacklistStatus" defaultValue={customer?.blacklistStatus || 'none'}>
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None</SelectItem>
                <SelectItem value="blocked">Blocked</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="blacklistReason">Blacklist Reason</Label>
            <Input id="blacklistReason" name="blacklistReason" defaultValue={customer?.blacklistReason} placeholder="Reason if blocked" />
          </div>
           <div className="space-y-2 md:col-span-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea id="notes" name="notes" placeholder="Any relevant notes about the customer." defaultValue={customer?.notes} />
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <div className="flex gap-2">
            <SubmitButton isEditing={isEditing} />
            <Button variant="outline" asChild>
              <Link href="/dashboard/customers">Cancel</Link>
            </Button>
          </div>
          {initialState.message && !initialState.errors && <p className="text-sm font-medium text-green-600">{initialState.message}</p>}
          {initialState.message && initialState.errors && <p className="text-sm font-medium text-destructive">{initialState.message}</p>}
        </CardFooter>
      </Card>
    </form>
  );
}
