export type Vehicle = {
  id: string;
  make: string;
  model: string;
  year: number;
  vin: string;
  licensePlate: string;
  status: 'Available' | 'Rented' | 'In Maintenance';
  imageUrl: string;
  imageHint: string;
};

export type Reservation = {
  id: string;
  customerName: string;
  vehicle: string;
  startDate: Date;
  endDate: Date;
  status: 'Confirmed' | 'Active' | 'Completed' | 'Cancelled';
};

export type DashboardCard = {
  title: string;
  value: string;
  change: string;
  icon: React.ElementType;
};

export type Rental = {
  name: string;
  month: string;
  value: number;
};
