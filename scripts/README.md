# Scripts

This directory contains utility scripts for managing the application's data.

## Prerequisites

Before running any scripts, you need to set up authentication for the Firebase Admin SDK.

1.  **Generate a Service Account Key:**
    *   Go to your Firebase Project Settings.
    *   Navigate to the "Service accounts" tab.
    *   Click "Generate new private key". A JSON file will be downloaded.

2.  **Set Environment Variable:**
    *   Rename the downloaded JSON file to `service-account.json` and place it in the root of this project.
    *   **IMPORTANT:** Add `service-account.json` to your `.gitignore` file to prevent committing it to version control.
    *   The scripts are configured to automatically look for this file.

## Seeding the Database

The seed script populates your Firestore database with initial demo data, including a company, branch, users, vehicles, etc.

**Command:**

```bash
npm run seed
```

This will delete existing data in the specified collections and create new demo data.

## Running Tests

The test script runs simple checks against the business logic, such as reservation overlaps.

**Command:**

```bash
npm run test
```
