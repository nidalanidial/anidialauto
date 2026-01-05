export type Vehicle = {
  id: string;
  make: string;
  model: string;
  year: number;
  vin: string;
  licensePlate: string;
  status: 'available' | 'reserved' | 'rented' | 'maintenance' | 'out_of_service';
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

export type Customer = {
  id: string;
  companyId: string;
  fullname: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  idType: string;
  idNumber: string;
  driverLicenseNumber: string;
  driverLicenseExpiry: string; // Stored as ISO string
  driverLicenseIssueDate: string; // Stored as ISO string
  blacklistStatus: 'none' | 'blocked';
  blacklistReason: string;
  rating: number;
  notes: string;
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
