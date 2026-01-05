import { initializeApp, getApps, getApp, FirebaseOptions } from 'firebase/app';
import { getFirestore } from 'firebase/firestore/lite';
import { firebaseConfig } from './config';

function initializeServerApp(config: FirebaseOptions) {
    const appName = 'server-app';
    const existingApp = getApps().find(app => app.name === appName);
    if (existingApp) {
        return existingApp;
    }
    return initializeApp(config, appName);
}


const firebaseApp = initializeServerApp(firebaseConfig);
export const firestore = getFirestore(firebaseApp);
