import * as Realm from "realm-web";
import { Project, Task, Invoice, Expense } from '../types';

// OBLISK REALM APP CONFIGURATION
// TODO: Replace 'oblisk-app-id' with your actual MongoDB Realm App ID
const REALM_APP_ID = "oblisk-app-id";
const API_KEY = "AQ.Ab8RN6JtIkJssBOfJj0jOyNF1nOrrvBFgplIV3HQ9Mw1_wqyew";

const app = new Realm.App({ id: REALM_APP_ID });

const getRealmUser = async () => {
  if (app.currentUser) return app.currentUser;
  try {
    const credentials = Realm.Credentials.apiKey(API_KEY);
    return await app.logIn(credentials);
  } catch (err) {
    console.error("Failed to log in to Realm", err);
    throw err;
  }
};

const getCollection = async (collectionName: string) => {
  const user = await getRealmUser();
  const mongo = user.mongoClient("mongodb-atlas");
  return mongo.db("oblisk_db").collection(collectionName);
};

// Helper for LocalStorage Fallback (only used if Realm fails or is offline)
const ls = {
  get: (key: string) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (e) { return null; }
  },
  set: (key: string, val: any) => localStorage.setItem(key, JSON.stringify(val)),
  remove: (key: string) => localStorage.removeItem(key)
};

export const dbService = {
  // --- Settings (Business Details, Rates, etc.) ---
  async getSettings(key: string): Promise<any | undefined> {
    try {
      const collection = await getCollection('site_settings');
      const data = await collection.findOne({ id: key });

      if (data) {
        return data.content;
      }
    } catch (e) {
      console.warn(`Realm fetch error for ${key}:`, e);
    }
    // Fallback
    return ls.get(`setting_${key}`);
  },

  async saveSettings(key: string, data: any): Promise<void> {
    try {
      const collection = await getCollection('site_settings');
      await collection.updateOne(
        { id: key },
        { $set: { id: key, content: data } },
        { upsert: true }
      );
    } catch (e) {
      console.error(`Realm save error for ${key}:`, e);
    }
    // Backup to local
    ls.set(`setting_${key}`, data);
  },

  // --- Projects ---
  async getAllProjects(): Promise<Project[]> {
    try {
      const collection = await getCollection('projects');
      const data = await collection.find({});

      if (data) {
        // Ensure strictly typed return (remove _id if needed, or map)
        return data.map((d: any) => ({ ...d, _id: undefined })) as Project[];
      }
    } catch (e) {
      console.error("Realm project fetch error", e);
    }
    return ls.get('projects') || [];
  },

  async getProject(id: string): Promise<Project | undefined> {
    try {
      const collection = await getCollection('projects');
      const data = await collection.findOne({ id: id });

      if (data) return { ...data, _id: undefined } as Project;
    } catch (e) {
      console.error("Realm project fetch error", e);
    }
    const projects = ls.get('projects') || [];
    return projects.find((p: Project) => p.id === id);
  },

  async saveProject(project: Project): Promise<string> {
    try {
      const collection = await getCollection('projects');
      await collection.updateOne(
        { id: project.id },
        { $set: project },
        { upsert: true }
      );
    } catch (e) {
      console.error("Realm project save error", e);
    }

    // Local Backup
    const projects = ls.get('projects') || [];
    const index = projects.findIndex((p: Project) => p.id === project.id);
    if (index >= 0) projects[index] = project;
    else projects.push(project);
    ls.set('projects', projects);

    return project.id;
  },

  async deleteProject(id: string): Promise<void> {
    try {
      const collection = await getCollection('projects');
      await collection.deleteOne({ id: id });
    } catch (e) {
      console.error("Realm delete error", e);
    }
    const projects = ls.get('projects') || [];
    ls.set('projects', projects.filter((p: Project) => p.id !== id));
  },

  // --- Tasks ---
  async getAllTasks(): Promise<Task[]> {
    try {
      const collection = await getCollection('tasks');
      const data = await collection.find({});
      if (data) return data.map((d: any) => ({ ...d, _id: undefined })) as Task[];
    } catch (e) { }
    return ls.get('tasks') || [];
  },

  async saveTask(task: Task): Promise<void> {
    try {
      const collection = await getCollection('tasks');
      await collection.updateOne({ id: task.id }, { $set: task }, { upsert: true });
    } catch (e) { }
    const tasks = ls.get('tasks') || [];
    const idx = tasks.findIndex((t: Task) => t.id === task.id);
    if (idx >= 0) tasks[idx] = task; else tasks.push(task);
    ls.set('tasks', tasks);
  },

  async deleteTask(id: string): Promise<void> {
    try {
      const collection = await getCollection('tasks');
      await collection.deleteOne({ id: id });
    } catch (e) { }
    const tasks = ls.get('tasks') || [];
    ls.set('tasks', tasks.filter((t: Task) => t.id !== id));
  },

  // --- Invoices ---
  async getAllInvoices(): Promise<Invoice[]> {
    try {
      const collection = await getCollection('invoices');
      const data = await collection.find({});
      if (data) return data.map((d: any) => ({ ...d, _id: undefined })) as Invoice[];
    } catch (e) { }
    return ls.get('invoices') || [];
  },

  async saveInvoice(invoice: Invoice): Promise<void> {
    try {
      const collection = await getCollection('invoices');
      await collection.updateOne({ id: invoice.id }, { $set: invoice }, { upsert: true });
    } catch (e) { }
    const invoices = ls.get('invoices') || [];
    const idx = invoices.findIndex((i: Invoice) => i.id === invoice.id);
    if (idx >= 0) invoices[idx] = invoice; else invoices.push(invoice);
    ls.set('invoices', invoices);
  },

  async deleteInvoice(id: string): Promise<void> {
    try {
      const collection = await getCollection('invoices');
      await collection.deleteOne({ id: id });
    } catch (e) { }
    const invoices = ls.get('invoices') || [];
    ls.set('invoices', invoices.filter((i: Invoice) => i.id !== id));
  },

  // --- Expenses ---
  async getAllExpenses(): Promise<Expense[]> {
    try {
      const collection = await getCollection('expenses');
      const data = await collection.find({});
      if (data) return data.map((d: any) => ({ ...d, _id: undefined })) as Expense[];
    } catch (e) { }
    return ls.get('expenses') || [];
  },

  async saveExpense(expense: Expense): Promise<void> {
    try {
      const collection = await getCollection('expenses');
      await collection.updateOne({ id: expense.id }, { $set: expense }, { upsert: true });
    } catch (e) { }
    const expenses = ls.get('expenses') || [];
    const idx = expenses.findIndex((e: Expense) => e.id === expense.id);
    if (idx >= 0) expenses[idx] = expense; else expenses.push(expense);
    ls.set('expenses', expenses);
  },

  async saveAllProjects(projects: Project[]): Promise<void> {
    // Bulk save not typically needed with individual upserts, but kept for compatibility
    ls.set('projects', projects);
  }
};
