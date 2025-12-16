"use client";

import { PropsWithChildren } from 'react';
import { FirebaseAppProvider, AuthProvider, FirestoreProvider, StorageProvider } from 'reactfire';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export function FirebaseAppProviderWrapper({ children }: PropsWithChildren) {
    return (
        <FirebaseAppProvider firebaseConfig={firebaseConfig}>
            <Providers>{children}</Providers>
        </FirebaseAppProvider>
    );
}

function Providers({ children }: PropsWithChildren) {
    const auth = getAuth();
    const firestore = getFirestore();
    const storage = getStorage();

    return (
        <AuthProvider sdk={auth}>
            <FirestoreProvider sdk={firestore}>
                <StorageProvider sdk={storage}>
                    {children}
                </StorageProvider>
            </FirestoreProvider>
        </AuthProvider>
    );
}
