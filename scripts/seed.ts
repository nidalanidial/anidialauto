import admin from 'firebase-admin';
import { serviceAccount } from './service-account';
import { subDays, addDays } from 'date-fns';

// Initialize Firebase Admin SDK
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

const COMPANY_ID = 'demo-company';
const BRANCH_ID = 'demo-branch';

async function seedDatabase() {
  console.log('Starting database seed...');

  // --- Clean Up Existing Data ---
  console.log('Cleaning existing demo data...');
  await deleteCollection(`companies/${COMPANY_ID}/vehicles`, 100);
  await deleteCollection(`companies/${COMPANY_ID}/customers`, 100);
  await deleteCollection(`companies/${COMPANY_ID}/reservations`, 100);
  await deleteCollection(`companies/${COMPANY_ID}/rental_agreements`, 100);
  await deleteCollection(`companies/${COMPANY_ID}/invoices`, 100);
  await deleteCollection(`companies/${COMPANY_ID}/payments`, 100);
  await db.doc(`companies/${COMPANY_ID}/branches/${BRANCH_ID}`).delete();
  await db.doc(`companies/${COMPANY_ID}`).delete();


  // --- Create Company and Branch ---
  console.log('Creating company and branch...');
  await db.doc(`companies/${COMPANY_ID}`).set({
    id: COMPANY_ID,
    name: 'Demo Rental Company',
    address: '123 Main St, Anytown, USA',
    contactEmail: 'contact@demorental.com',
    createdAt: new Date().toISOString(),
  });

  await db.doc(`companies/${COMPANY_ID}/branches/${BRANCH_ID}`).set({
    id: BRANCH_ID,
    companyId: COMPANY_ID,
    name: 'Main Branch',
    address: '123 Main St, Anytown, USA',
  });

  // --- Create Vehicles ---
  console.log('Creating vehicles...');
  const vehicles = [
    { id: 'veh-001', make: 'Toyota', model: 'Camry', year: 2023, licensePlate: 'DEMO-001', vin: 'VIN-DEMO-001', status: 'available', mileage: 15000 },
    { id: 'veh-002', make: 'Honda', model: 'CR-V', year: 2022, licensePlate: 'DEMO-002', vin: 'VIN-DEMO-002', status: 'available', mileage: 25000 },
    { id: 'veh-003', make: 'Ford', model: 'F-150', year: 2024, licensePlate: 'DEMO-003', vin: 'VIN-DEMO-003', status: 'maintenance', mileage: 5000 },
  ];
  for (const vehicle of vehicles) {
    await db.doc(`companies/${COMPANY_ID}/branches/${BRANCH_ID}/vehicles/${vehicle.id}`).set({ ...vehicle, companyId: COMPANY_ID, branchId: BRANCH_ID });
  }

  // --- Create Customers ---
  console.log('Creating customers...');
  const customers = [
    { id: 'cust-001', fullname: 'John Doe', email: 'john.doe@example.com', phone: '555-0101', blacklistStatus: 'none', rating: 5 },
    { id: 'cust-002', fullname: 'Jane Smith', email: 'jane.smith@example.com', phone: '555-0102', blacklistStatus: 'blocked', blacklistReason: 'Previous unpaid damages', rating: 2 },
  ];
  for (const customer of customers) {
    await db.doc(`companies/${COMPANY_ID}/customers/${customer.id}`).set({ ...customer, companyId: COMPANY_ID });
  }

  // --- Create Reservation & Agreement ---
  console.log('Creating reservation and agreement...');
  const reservation = {
    id: 'res-001',
    customerId: 'cust-001',
    vehicleId: 'veh-001',
    startDate: subDays(new Date(), 5).toISOString(),
    endDate: addDays(new Date(), 2).toISOString(),
    status: 'Active',
    companyId: COMPANY_ID,
    branchId: BRANCH_ID,
    rentalAgreementId: 'agr-001'
  };
   await db.doc(`companies/${COMPANY_ID}/branches/${BRANCH_ID}/reservations/${reservation.id}`).set(reservation);
   await db.doc(`companies/${COMPANY_ID}/branches/${BRANCH_ID}/vehicles/veh-001`).update({ status: 'rented' });


  const agreement = {
      id: 'agr-001',
      rentalAgreementId: 'agr-001',
      customerId: 'cust-001',
      vehicleId: 'veh-001',
      startDate: reservation.startDate,
      endDate: reservation.endDate,
      agreementDate: reservation.startDate,
      termsAndConditions: 'Standard terms apply.',
      totalAmount: 250,
      checkoutOdometerKm: 15000,
      checkoutFuelLevel: 80,
      companyId: COMPANY_ID,
      branchId: BRANCH_ID,
  };
  await db.doc(`companies/${COMPANY_ID}/branches/${BRANCH_ID}/rental_agreements/${agreement.id}`).set(agreement);


  // --- Create Invoice and Payment ---
  console.log('Creating invoice and payment...');
  const invoice = {
      id: 'inv-001',
      customerId: 'cust-001',
      rentalAgreementId: 'agr-001',
      invoiceDate: new Date().toISOString(),
      dueDate: addDays(new Date(), 15).toISOString(),
      totalAmount: 275,
      status: 'Sent',
      companyId: COMPANY_ID,
      branchId: BRANCH_ID,
  };
   await db.doc(`companies/${COMPANY_ID}/branches/${BRANCH_ID}/invoices/${invoice.id}`).set(invoice);

  const invoiceItems = [
      { id: 'item-001', description: 'Rental (5 days)', quantity: 5, amount: 50, total: 250 },
      { id: 'item-002', description: 'Damage Fee (Scratch)', quantity: 1, amount: 25, total: 25 },
  ];
  for (const item of invoiceItems) {
    await db.doc(`companies/${COMPANY_ID}/branches/${BRANCH_ID}/invoices/${invoice.id}/invoice_items/${item.id}`).set(item);
  }

  const payment = {
      id: 'pay-001',
      invoiceId: 'inv-001',
      customerId: 'cust-001',
      paymentDate: new Date().toISOString(),
      paymentMethod: 'Credit Card',
      amount: 275,
      reference: 'txn_12345'
  };
  await db.doc(`companies/${COMPANY_ID}/invoices/${invoice.id}/payments/${payment.id}`).set(payment);
  await db.doc(`companies/${COMPANY_ID}/branches/${BRANCH_ID}/invoices/${invoice.id}`).update({ status: 'Paid' });


  console.log('Database seed complete! ✅');
}

async function deleteCollection(collectionPath: string, batchSize: number) {
  const collectionRef = db.collection(collectionPath);
  const query = collectionRef.orderBy('__name__').limit(batchSize);

  return new Promise((resolve, reject) => {
    deleteQueryBatch(query, resolve).catch(reject);
  });
}

async function deleteQueryBatch(query: admin.firestore.Query, resolve: (value?: unknown) => void) {
  const snapshot = await query.get();

  if (snapshot.size === 0) {
    return resolve();
  }

  const batch = db.batch();
  snapshot.docs.forEach((doc) => {
    batch.delete(doc.ref);
  });
  await batch.commit();

  process.nextTick(() => {
    deleteQueryBatch(query, resolve);
  });
}


seedDatabase().catch((error) => {
  console.error('Error seeding database:', error);
  process.exit(1);
});
