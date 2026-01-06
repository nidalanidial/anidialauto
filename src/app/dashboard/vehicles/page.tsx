
import { Suspense } from 'react';
import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/page-header';
import { VehiclesToolbar } from './_components/vehicles-toolbar';
import { VehiclesTable } from './_components/vehicles-table';
import { VehicleDialog } from './_components/vehicle-dialog';
import { Skeleton } from '@/components/ui/skeleton';

export default function VehiclesPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const q = typeof searchParams.q === 'string' ? searchParams.q : undefined;
  const status = typeof searchParams.status === 'string' ? searchParams.status : undefined;
  const page = typeof searchParams.page === 'string' ? Number(searchParams.page) : 1;

  // IMPORTANT: MOCK DATA - Replace with actual companyId and branchId from user's session
  const companyId = 'demo-company';
  const branchId = 'demo-branch';

  return (
    <VehicleDialog>
      <PageHeader
        title="Vehicles"
        description="Manage your fleet of vehicles."
      >
        <Button asChild>
          <PlusCircle className="mr-2" />
          Add Vehicle
        </Button>
      </PageHeader>
      
      <div className="space-y-4">
        <VehiclesToolbar />
        <Suspense fallback={<TableSkeleton />}>
          <VehiclesTable
            companyId={companyId}
            branchId={branchId}
            q={q}
            status={status}
            page={page}
          />
        </Suspense>
      </div>
    </VehicleDialog>
  );
}

function TableSkeleton() {
    return (
        <div className="space-y-4">
            <div className="grid grid-cols-6 gap-4">
                <Skeleton className="h-10 col-span-2"/>
                <Skeleton className="h-10 col-span-1"/>
                <Skeleton className="h-10 col-span-1"/>
                <Skeleton className="h-10 col-span-2"/>
            </div>
             <div className="border rounded-md">
                <div className="space-y-2 p-4">
                     {Array.from({ length: 10 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-4">
                           <Skeleton className="h-12 w-12 rounded-md" />
                           <div className="flex-1 space-y-2">
                             <Skeleton className="h-4 w-1/2" />
                             <Skeleton className="h-3 w-1/3" />
                           </div>
                           <Skeleton className="h-6 w-20 rounded-full" />
                           <Skeleton className="h-8 w-8" />
                        </div>
                     ))}
                </div>
             </div>
        </div>
    )
}
