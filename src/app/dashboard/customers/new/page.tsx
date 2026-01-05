
'use client';

import { PageHeader } from '@/components/page-header';
import { CustomerForm } from '../_components/customer-form';
import { createCustomerAction } from '../actions';
import { useFormState } from 'react-dom';

export default function NewCustomerPage() {
  const [state, formAction] = useFormState(createCustomerAction, { message: '', errors: {} });

  return (
    <div>
      <PageHeader
        title="Add New Customer"
        description="Fill in the details to add a new customer to the database."
      />
      <CustomerForm formAction={formAction} initialState={state} />
    </div>
  );
}
