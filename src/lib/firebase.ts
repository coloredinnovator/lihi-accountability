import { initializeApp } from 'firebase/app';
import { 
  getFirestore, collection, addDoc, getDocs, query, 
  orderBy, serverTimestamp, onSnapshot 
} from 'firebase/firestore';

// ── Firebase Project Configuration ──
// Replace these placeholder values with your actual Firebase project config.
const firebaseConfig = {
  apiKey:            "YOUR_API_KEY",
  authDomain:       "YOUR_PROJECT_ID.firebaseapp.com",
  projectId:        "YOUR_PROJECT_ID",
  storageBucket:    "YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId:            "YOUR_APP_ID"
};

// ── Initialize Firebase ──
// We check if we are in the browser to avoid SSR issues if we were doing SSR, 
// though we are doing static export.
const app = initializeApp(firebaseConfig);
const db  = getFirestore(app);

export interface IntakeReport {
  facility: string;
  incidentDate: string;
  category: string;
  description: string;
  contact?: string;
  userAgent?: string;
  submittedAt: string;
}

/**
 * Submit an intake report to Firestore
 */
export async function submitReport(report: IntakeReport) {
  const docRef = await addDoc(collection(db, 'intake_reports'), {
    ...report,
    status: 'new',
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

/**
 * Check if Firebase is properly configured
 */
export function isFirebaseConfigured() {
  return firebaseConfig.apiKey !== "YOUR_API_KEY" 
      && firebaseConfig.projectId !== "YOUR_PROJECT_ID";
}

export { app, db };
