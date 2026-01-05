
'use client';

import { PageHeader } from '@/components/page-header';
import { CustomerForm } from '../../_components/customer-form';
import { updateCustomerAction } from '../../actions';
import { useFormState } from 'react-dom';
import { useFirebase, useDoc } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import type { Customer } from '@/lib/types';
import { useMemo } from 'react';

export default function EditCustomerPage({
  params,
}: {
  params: { customerId: string };
}) {
  const { firestore } = useFirebase();
  const { customerId } = params;

  // IMPORTANT: MOCK DATA - Replace with actual companyId from session/auth
  const companyId = 'demo-company';

  const customerRef = useMemo(() => {
    if (!firestore || !customerId) return null;
    return doc(firestore, `companies/${companyId}/customers`, customerId);
  }, [firestore, companyId, customerId]);

  const { data: customer, isLoading } = useDoc<Customer>(customerRef);

  const updateActionWithId = updateCustomerAction.bind(null, customerId);
  const [state, formAction] = useFormState(updateActionWithId, {
    message: '',
    errors: {},
  });

  if (isLoading) {
    return (
      <div>
        <PageHeader title="Edit Customer" description="Update customer details." />
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
  
  if (!customer) {
    return (
      <div>
        <PageHeader title="Customer Not Found" description="Could not find the requested customer." />
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Edit Customer" description="Update the details of the customer." />
      <CustomerForm
        formAction={formAction}
        initialState={state}
        customer={customer}
      />
    </div>
  );
}
