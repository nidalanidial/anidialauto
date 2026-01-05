// Simple "Test" Runner

type Reservation = {
    id: string;
    startDate: Date;
    endDate: Date;
};

type InvoiceItem = {
    total: number;
}

/**
 * Checks for overlapping time ranges.
 * In a real scenario, this would be a Firestore query.
 */
function checkAvailabilityOverlap(
    existingReservations: Reservation[],
    newReservation: Reservation
): boolean {
    console.log(`\n--- Testing Availability Overlap for New Reservation ${newReservation.id} ---`);
    for (const existing of existingReservations) {
        const existingStart = existing.startDate.getTime();
        const existingEnd = existing.endDate.getTime();
        const newStart = newReservation.startDate.getTime();
        const newEnd = newReservation.endDate.getTime();

        // Overlap condition: (StartA <= EndB) and (EndA >= StartB)
        if (newStart < existingEnd && newEnd > existingStart) {
            console.log(`[FAIL] ❌ Overlap detected with existing reservation ${existing.id}.`);
            console.log(`  - New: ${newReservation.startDate.toISOString()} to ${newReservation.endDate.toISOString()}`);
            console.log(`  - Existing: ${existing.startDate.toISOString()} to ${existing.endDate.toISOString()}`);
            return true; // Found an overlap
        }
    }
    console.log('[PASS] ✅ No overlap found. Vehicle is available.');
    return false; // No overlaps
}


/**
 * Calculates the total for an invoice based on its items.
 */
function calculateInvoiceTotal(items: InvoiceItem[], taxRate: number, discount: number): number {
    console.log(`\n--- Testing Invoice Total Calculation ---`);
    const subtotal = items.reduce((acc, item) => acc + item.total, 0);
    console.log(`  - Subtotal: $${subtotal.toFixed(2)}`);

    const taxAmount = subtotal * taxRate;
    console.log(`  - Tax (${taxRate * 100}%): $${taxAmount.toFixed(2)}`);

    const total = subtotal + taxAmount - discount;
    console.log(`  - Discount: $${discount.toFixed(2)}`);
    console.log(`  - Final Total: $${total.toFixed(2)}`);
    return total;
}

function runTests() {
    console.log('Running simple business logic tests...\n');

    // --- Availability Test ---
    const vehicleReservations: Reservation[] = [
        { id: 'RES-001', startDate: new Date('2024-08-10T14:00:00Z'), endDate: new Date('2024-08-15T10:00:00Z') },
        { id: 'RES-002', startDate: new Date('2024-08-20T14:00:00Z'), endDate: new Date('2024-08-25T10:00:00Z') },
    ];

    // Test Case 1: No overlap
    checkAvailabilityOverlap(vehicleReservations, {
        id: 'NEW-001',
        startDate: new Date('2024-08-16T14:00:00Z'),
        endDate: new Date('2024-08-19T10:00:00Z'),
    });

    // Test Case 2: Direct overlap
    checkAvailabilityOverlap(vehicleReservations, {
        id: 'NEW-002',
        startDate: new Date('2024-08-12T14:00:00Z'),
        endDate: new Date('2024-08-14T10:00:00Z'),
    });
    
    // Test Case 3: Overlap start
    checkAvailabilityOverlap(vehicleReservations, {
        id: 'NEW-003',
        startDate: new Date('2024-08-09T14:00:00Z'),
        endDate: new Date('2024-08-11T10:00:00Z'),
    });

    // --- Invoice Total Test ---
    const invoiceItems: InvoiceItem[] = [
        { total: 150.00 }, // 3 days at $50
        { total: 25.50 },  // Insurance
        { total: 10.00 },  // GPS
    ];
    const expectedTotal = (150 + 25.50 + 10.00) * 1.08; // 8% tax
    const calculatedTotal = calculateInvoiceTotal(invoiceItems, 0.08, 0);

    console.log(`\n  - Expected Total: $${expectedTotal.toFixed(2)}`);
    if(Math.abs(calculatedTotal - expectedTotal) < 0.01) {
        console.log('[PASS] ✅ Invoice total matches expected value.');
    } else {
        console.log('[FAIL] ❌ Invoice total does not match expected value.');
    }
}

runTests();
