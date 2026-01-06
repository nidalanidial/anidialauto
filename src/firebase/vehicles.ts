
'use server';

import { firestore } from '@/firebase/server';
import type { Vehicle } from '@/lib/types';
import {
  collection,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  getDocs,
  doc,
  writeBatch,
  serverTimestamp,
  DocumentSnapshot,
  FieldValue,
} from 'firebase/firestore/lite';

const PAGE_SIZE = 10;

/**
 * Fetches a paginated, filtered, and sorted list of vehicles.
 * @param companyId The company ID.
 * @param branchId The branch ID.
 * @param options Filtering, sorting, and pagination options.
 * @returns A promise that resolves to an array of vehicles.
 */
export async function listVehicles({
  companyId,
  branchId,
  q,
  status,
  page = 1,
  lastVisible,
}: {
  companyId: string;
  branchId: string;
  q?: string;
  status?: string;
  page?: number;
  lastVisible?: DocumentSnapshot;
}) {
    if (!companyId || !branchId) {
        throw new Error("Company ID and Branch ID are required.");
    }
    
    const vehiclesRef = collection(firestore, `companies/${companyId}/branches/${branchId}/vehicles`);
    let qConstraints = [orderBy('createdAt', 'desc')];

    if (status) {
        qConstraints.push(where('status', '==', status));
    }

    // Note: Firestore does not support full-text search on multiple fields natively.
    // The query below will only search by licensePlate. For a multi-field search,
    // a third-party service like Algolia or a more complex data structure is needed.
    // We are simplifying here to use what's available.
    if (q) {
        qConstraints.push(where('licensePlate', '>=', q));
        qConstraints.push(where('licensePlate', '<=', q + '\uf8ff'));
    }
    
    if (lastVisible) {
        qConstraints.push(startAfter(lastVisible));
    }
    
    qConstraints.push(limit(PAGE_SIZE));

    const finalQuery = query(vehiclesRef, ...qConstraints);
    const snapshot = await getDocs(finalQuery);

    const vehicles = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Vehicle));
    const newLastVisible = snapshot.docs[snapshot.docs.length - 1];

    return { vehicles, lastVisible: newLastVisible };
}

/**
 * Creates a new vehicle document in Firestore.
 * @param companyId The company ID.
 * @param branchId The branch ID.
 * @param vehicleData The data for the new vehicle.
 */
export async function createVehicle(companyId: string, branchId: string, vehicleData: Omit<Vehicle, 'id' | 'companyId' | 'branchId' | 'createdAt'>) {
    const newVehicleRef = doc(collection(firestore, `companies/${companyId}/branches/${branchId}/vehicles`));
    await writeBatch(firestore)
        .set(newVehicleRef, {
            id: newVehicleRef.id,
            companyId,
            branchId,
            ...vehicleData,
            createdAt: serverTimestamp(),
        })
        .commit();
}

/**
 * Updates an existing vehicle document.
 * @param companyId The company ID.
 * @param branchId The branch ID.
 * @param vehicleId The ID of the vehicle to update.
 * @param data The data to update.
 */
export async function updateVehicle(companyId: string, branchId: string, vehicleId: string, data: Partial<Vehicle>) {
    const vehicleRef = doc(firestore, `companies/${companyId}/branches/${branchId}/vehicles`, vehicleId);
    await writeBatch(firestore).update(vehicleRef, data).commit();
}

/**
 * Deletes a vehicle document.
 * @param companyId The company ID.
 * @param branchId The branch ID.
 * @param vehicleId The ID of the vehicle to delete.
 */
export async function deleteVehicle(companyId: string, branchId: string, vehicleId: string) {
    const vehicleRef = doc(firestore, `companies/${companyId}/branches/${branchId}/vehicles`, vehicleId);
    await writeBatch(firestore).delete(vehicleRef).commit();
}
