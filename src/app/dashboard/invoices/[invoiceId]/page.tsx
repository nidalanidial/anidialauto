
'use client';

import { PageHeader } from '@/components/page-header';
import { useFirebase, useDoc, useCollection } from '@/firebase';
import { doc, collection, query } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import type { Invoice, InvoiceItem, Customer } from '@/lib/types';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Printer } from 'lucide-react';
import { useMemo } from 'react';

export default function InvoiceDetailsPage({
  params,
}: {
  params: { invoiceId: string };
}) {
  const { firestore } = useFirebase();
  const { invoiceId } = params;

  // IMPORTANT: MOCK DATA - Replace with actual companyId and branchId
  const companyId = 'demo-company';
  const branchId = 'demo-branch';

  const invoiceRef = useMemo(() => {
    if (!firestore || !invoiceId) return null;
    return doc(firestore, `companies/${companyId}/branches/${branchId}/invoices`, invoiceId);
  }, [firestore, companyId, branchId, invoiceId]);

  const { data: invoice, isLoading: isInvoiceLoading } = useDoc<Invoice>(invoiceRef);

  const itemsRef = useMemo(() => {
    if (!invoiceRef) return null;
    return collection(invoiceRef, 'invoice_items');
  }, [invoiceRef]);

  const { data: items, isLoading: areItemsLoading } = useCollection<InvoiceItem>(itemsRef);
  
  const customerRef = useMemo(() => {
    if (!firestore || !invoice?.customerId) return null;
    return doc(firestore, `companies/${companyId}/customers`, invoice.customerId);
  }, [firestore, companyId, invoice?.customerId]);

  const { data: customer, isLoading: isCustomerLoading } = useDoc<Customer>(customerRef);

  const isLoading = isInvoiceLoading || areItemsLoading || isCustomerLoading;

  const getStatusBadge = (status: Invoice['status']) => {
    switch (status) {
      case 'Paid':
        return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300';
      case 'Sent':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300';
      case 'Overdue':
        return 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300';
      case 'Draft':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
      default:
        return 'bg-secondary text-secondary-foreground';
    }
  };
  
  if (isLoading) {
    return (
      <div>
        <PageHeader title="Invoice Details" />
        <Card className="p-6">
          <Skeleton className="h-8 w-1/3 mb-4" />
          <Skeleton className="h-6 w-1/4 mb-6" />
          <div className="grid grid-cols-3 gap-6">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
           <Skeleton className="h-40 w-full mt-6" />
        </Card>
      </div>
    );
  }

  if (!invoice) {
    return (
      <div>
        <PageHeader title="Invoice Not Found" />
        <p>The requested invoice could not be found.</p>
      </div>
    );
  }

  const subtotal = items?.reduce((acc, item) => acc + item.total, 0) || 0;
  // Mock tax and discount for now
  const tax = subtotal * 0.1;
  const grandTotal = subtotal + tax;

  return (
    <div>
        <PageHeader title={`Invoice #${invoice.id.substring(0,8)}`} description={`Generated on ${format(new Date(invoice.invoiceDate), 'PPP')}`}>
            <Button variant="outline" disabled><Printer className="mr-2"/> Print / PDF</Button>
        </PageHeader>
      
        <Card className="p-6">
            <div className="grid gap-6 md:grid-cols-3">
                <div className="grid gap-1">
                    <h3 className="font-semibold">Billed To</h3>
                    <p className="text-sm text-muted-foreground">
                        {customer?.fullname}<br/>
                        {customer?.address}<br/>
                        {customer?.city}
                    </p>
                </div>
                <div className="grid gap-1">
                    <h3 className="font-semibold">From</h3>
                    <p className="text-sm text-muted-foreground">
                        Demo Rental Company<br/>
                        123 Main St<br/>
                        Anytown, USA
                    </p>
                </div>
                <div className="grid gap-1 text-right">
                    <h3 className="font-semibold">Status</h3>
                     <Badge variant="outline" className={`ml-auto w-fit ${getStatusBadge(invoice.status)}`}>
                      {invoice.status}
                    </Badge>
                    <p className="text-sm text-muted-foreground mt-2">
                        <strong>Due Date:</strong> {format(new Date(invoice.dueDate), 'PPP')}
                    </p>
                </div>
            </div>
            
            <Separator className="my-6"/>

            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[100px]">Qty</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead className="text-right">Unit Price</TableHead>
                        <TableHead className="text-right">Total</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {items?.map(item => (
                         <TableRow key={item.id}>
                            <TableCell>{item.quantity}</TableCell>
                            <TableCell>{item.description}</TableCell>
                            <TableCell className="text-right">${item.amount.toFixed(2)}</TableCell>
                            <TableCell className="text-right">${item.total.toFixed(2)}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            
             <Separator className="my-6"/>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="md:col-start-3 grid gap-y-2 text-sm">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Subtotal:</span>
                        <span className="font-medium">${subtotal.toFixed(2)}</span>
                    </div>
                     <div className="flex justify-between">
                        <span className="text-muted-foreground">Tax (10%):</span>
                        <span className="font-medium">${tax.toFixed(2)}</span>
                    </div>
                     <div className="flex justify-between font-semibold text-base border-t pt-2 mt-2">
                        <span>Grand Total:</span>
                        <span>${grandTotal.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </Card>
    </div>
  );
}
