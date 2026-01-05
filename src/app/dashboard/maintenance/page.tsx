'use client';

import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Wrench } from 'lucide-react';

export default function MaintenancePage() {
  return (
    <div>
      <PageHeader
        title="Maintenance"
        description="Manage vehicle maintenance, work orders, and parts inventory."
      >
        <Button disabled>
            <Wrench className="mr-2" />
            Create Work Order
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Maintenance Module</CardTitle>
          <CardDescription>
            This section is under construction. Future features will include:
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
            <li>Maintenance Plans & Tasks</li>
            <li>Service Reminders (by KM or date)</li>
            <li>Work Order Management</li>
            <li>Parts Inventory</li>
            <li>Vendor Management</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
