
import { initializeApp } from "firebase/app";
import { 
  getFirestore, collection, getDocs, doc, setDoc, deleteDoc, getDoc 
} from "firebase/firestore";
import { Project, Task, Invoice, Expense } from "../types";

// 1. TODO: Replace the following config with your actual Firebase project configuration
// Get this from: https://console.firebase.google.com/
const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};

// Initialize Firebase only if config is valid (prevents crashing in demo mode)
let db: any;
try {
    const app = initializeApp(firebaseConfig);
    db = getFirestore(app);
} catch (e) {
    console.warn("Firebase not initialized. Using local IDB fallback.");
}

// Helper to convert Firestore snapshots to arrays
const snapshotToArray = (snapshot: any) => {
    const arr: any[] = [];
    snapshot.forEach((doc: any) => {
        arr.push(doc.data());
    });
    return arr;
};

export const firebaseService = {
  // Projects
  async getAllProjects(): Promise<Project[]> {
    if (!db) return [];
    const col = collection(db, 'projects');
    const snapshot = await getDocs(col);
    return snapshotToArray(snapshot);
  },

  async saveProject(project: Project): Promise<void> {
    if (!db) return;
    await setDoc(doc(db, 'projects', project.id), project);
  },

  async deleteProject(id: string): Promise<void> {
    if (!db) return;
    await deleteDoc(doc(db, 'projects', id));
  },

  // Tasks
  async getAllTasks(): Promise<Task[]> {
    if (!db) return [];
    const col = collection(db, 'tasks');
    const snapshot = await getDocs(col);
    return snapshotToArray(snapshot);
  },

  async saveTask(task: Task): Promise<void> {
    if (!db) return;
    await setDoc(doc(db, 'tasks', task.id), task);
  },

  async deleteTask(id: string): Promise<void> {
    if (!db) return;
    await deleteDoc(doc(db, 'tasks', id));
  },

  // Invoices
  async getAllInvoices(): Promise<Invoice[]> {
    if (!db) return [];
    const col = collection(db, 'invoices');
    const snapshot = await getDocs(col);
    return snapshotToArray(snapshot);
  },

  async saveInvoice(invoice: Invoice): Promise<void> {
    if (!db) return;
    await setDoc(doc(db, 'invoices', invoice.id), invoice);
  },

  // Expenses
  async getAllExpenses(): Promise<Expense[]> {
    if (!db) return [];
    const col = collection(db, 'expenses');
    const snapshot = await getDocs(col);
    return snapshotToArray(snapshot);
  },

  async saveExpense(expense: Expense): Promise<void> {
    if (!db) return;
    await setDoc(doc(db, 'expenses', expense.id), expense);
  },

  // Settings
  async getSettings(key: string): Promise<any | undefined> {
    if (!db) return undefined;
    const docRef = doc(db, 'settings', key);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
        return docSnap.data()[key];
    }
    return undefined;
  },

  async saveSettings(key: string, data: any): Promise<void> {
    if (!db) return;
    await setDoc(doc(db, 'settings', key), { [key]: data }, { merge: true });
  }
};
