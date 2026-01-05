'use client';

import { useFormState, useFormStatus } from 'react-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { PageHeader } from '@/components/page-header';
import { Sparkles, Loader2 } from 'lucide-react';
import { createInspectionAction } from './actions';
import { vehicles } from '@/lib/mock-data';
import { useState } from 'react';

const initialState = {
  message: '',
  errors: null,
  checklist: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Checklist
        </>
      )}
    </Button>
  );
}

export default function AiInspectionsPage() {
  const [state, formAction] = useFormState(createInspectionAction, initialState);
  const [selectedVehicle, setSelectedVehicle] = useState('');
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-6">
        <PageHeader
          title="Automated Inspections"
          description="Use AI to generate a detailed vehicle inspection checklist."
        />
        <form action={formAction}>
          <Card>
            <CardHeader>
              <CardTitle>Inspection Details</CardTitle>
              <CardDescription>
                Select a vehicle and provide its prior damage history to create a tailored inspection.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="vehicleId">Vehicle</Label>
                <Select name="vehicleId" value={selectedVehicle} onValueChange={setSelectedVehicle} required>
                  <SelectTrigger id="vehicleId">
                    <SelectValue placeholder="Select a vehicle" />
                  </SelectTrigger>
                  <SelectContent>
                    {vehicles.map((vehicle) => (
                      <SelectItem key={vehicle.id} value={vehicle.id}>
                        {vehicle.make} {vehicle.model} ({vehicle.licensePlate})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                 {state.errors?.vehicleId && <p className="text-sm font-medium text-destructive">{state.errors.vehicleId}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="priorDamageHistory">Prior Damage History</Label>
                <Textarea
                  id="priorDamageHistory"
                  name="priorDamageHistory"
                  placeholder="e.g., Scratches on the right passenger door, small dent on the front bumper."
                  className="min-h-[120px]"
                  required
                />
                 {state.errors?.priorDamageHistory && <p className="text-sm font-medium text-destructive">{state.errors.priorDamageHistory}</p>}
              </div>
            </CardContent>
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </Card>
        </form>
      </div>

      <div className="space-y-6">
          <Card className="min-h-full lg:mt-16">
            <CardHeader>
              <CardTitle>Generated Checklist</CardTitle>
              <CardDescription>The AI-generated checklist will appear below.</CardDescription>
            </CardHeader>
            <CardContent>
              {state.checklist ? (
                <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap rounded-md border bg-muted p-4">
                  <p>{state.checklist}</p>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/50 p-12 text-center h-[300px]">
                  <Sparkles className="mx-auto h-12 w-12 text-muted-foreground/50" />
                  <p className="mt-4 text-sm text-muted-foreground">
                    Your generated checklist is waiting.
                  </p>
                </div>
              )}
               {state.message && !state.errors && !state.checklist && (
                <p className="mt-2 text-sm font-medium text-destructive">{state.message}</p>
              )}
            </CardContent>
          </Card>
      </div>
    </div>
  );
}
