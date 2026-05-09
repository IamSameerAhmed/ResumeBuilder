import { SavedDocument, User, AdminStats } from '../types';
import { api } from './api';

const STORAGE_KEYS = {
  USER: 'invoicify_user',
  DOCUMENTS: 'invoicify_documents',
  USE_API: 'invoicify_use_api_mode',
  MOCK_USERS: 'invoicify_mock_users_list'
};

// Simulate API delay for mock mode
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// CHANGED: Default to TRUE (Realtime) if the key is missing or explicitly set to true.
// Only return false if it is explicitly set to 'false'.
const isApiMode = () => {
    const val = localStorage.getItem(STORAGE_KEYS.USE_API);
    return val !== 'false'; 
};

// --- MOCK IMPLEMENTATION (LocalStorage) ---
const mockStorage = {
  getUser: (): User | null => {
    const data = localStorage.getItem(STORAGE_KEYS.USER);
    return data ? JSON.parse(data) : null;
  },

  login: async (provider: string, isAdmin = false): Promise<User> => {
    await delay(800);
    const mockUser: User = {
      id: `user_${Date.now()}`,
      name: isAdmin ? 'Admin User' : 'Alex Morgan',
      email: isAdmin ? 'admin@invoicify.com' : 'alex@example.com',
      avatar: isAdmin 
        ? 'https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff'
        : 'https://ui-avatars.com/api/?name=Alex+Morgan&background=random',
      plan: 'free',
      role: isAdmin ? 'admin' : 'user',
      joinedDate: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(mockUser));
    return mockUser;
  },

  logout: async () => {
    await delay(300);
    localStorage.removeItem(STORAGE_KEYS.USER);
  },

  upgradeUser: async (): Promise<User | null> => {
    await delay(1000);
    const user = mockStorage.getUser();
    if (user) {
      const updated = { ...user, plan: 'premium' as const };
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updated));
      return updated;
    }
    return null;
  },

  saveDocument: async (doc: SavedDocument) => {
    await delay(500);
    const docs = mockStorage.getDocuments();
    const existingIndex = docs.findIndex(d => d.id === doc.id);
    
    let newDocs;
    if (existingIndex >= 0) {
      newDocs = [...docs];
      newDocs[existingIndex] = doc;
    } else {
      newDocs = [doc, ...docs];
    }
    
    localStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify(newDocs));
    return doc;
  },

  getDocuments: (): SavedDocument[] => {
    const data = localStorage.getItem(STORAGE_KEYS.DOCUMENTS);
    return data ? JSON.parse(data) : [];
  },
  
  deleteDocument: async (id: string) => {
      await delay(300);
      const docs = mockStorage.getDocuments();
      const newDocs = docs.filter(d => d.id !== id);
      localStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify(newDocs));
  },

  getAdminStats: async (): Promise<AdminStats> => {
    await delay(600);
    return {
      totalUsers: 1245,
      activePremium: 302,
      activeFree: 943,
      revenue: 15400
    };
  },

  // --- Mock Admin User Management ---
  adminGetUsers: async (): Promise<User[]> => {
      await delay(400);
      const data = localStorage.getItem(STORAGE_KEYS.MOCK_USERS);
      if (data) return JSON.parse(data);
      
      // Seed initial mock data if empty
      const seeds: User[] = [
          { id: '1', name: 'Admin User', email: 'admin@invoicify.com', role: 'admin', plan: 'premium', avatar: 'https://ui-avatars.com/api/?name=Admin&background=000&color=fff', joinedDate: new Date().toISOString() },
          { id: '2', name: 'Demo User', email: 'demo@example.com', role: 'user', plan: 'free', avatar: 'https://ui-avatars.com/api/?name=Demo+User&background=random', joinedDate: new Date(Date.now() - 86400000).toISOString() }
      ];
      localStorage.setItem(STORAGE_KEYS.MOCK_USERS, JSON.stringify(seeds));
      return seeds;
  },

  adminCreateUser: async (userData: any): Promise<User> => {
      await delay(600);
      const users = await mockStorage.adminGetUsers();
      if (users.find(u => u.email === userData.email)) {
          throw new Error("User with this email already exists (Mock)");
      }

      const newUser: User = {
          id: `mock_${Date.now()}`,
          name: userData.name,
          email: userData.email,
          role: userData.role || 'user',
          plan: userData.plan || 'free',
          avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&background=random`,
          joinedDate: new Date().toISOString()
      };
      
      users.unshift(newUser);
      localStorage.setItem(STORAGE_KEYS.MOCK_USERS, JSON.stringify(users));
      return newUser;
  },

  adminUpdateUser: async (id: string, updates: any): Promise<void> => {
      await delay(400);
      const users = await mockStorage.adminGetUsers();
      const index = users.findIndex(u => u.id === id);
      if (index !== -1) {
          users[index] = { ...users[index], ...updates };
          localStorage.setItem(STORAGE_KEYS.MOCK_USERS, JSON.stringify(users));
      }
  },

  adminDeleteUser: async (id: string): Promise<void> => {
      await delay(400);
      let users = await mockStorage.adminGetUsers();
      users = users.filter(u => u.id !== id);
      localStorage.setItem(STORAGE_KEYS.MOCK_USERS, JSON.stringify(users));
  }
};

// --- HYBRID EXPORT ---
export const storage = {
  isApiEnabled: isApiMode,
  
  toggleApiMode: (enabled: boolean) => {
      localStorage.setItem(STORAGE_KEYS.USE_API, String(enabled));
      window.location.reload(); // Reload to reset state
  },

  getUser: async (): Promise<User | null> => {
      if (isApiMode()) {
          try {
             return await api.getUser();
          } catch(e) {
             console.error("API connection failed. Ensure server is running at http://localhost:3001", e);
             return null;
          }
      }
      return mockStorage.getUser();
  },

  login: async (provider: string, isAdmin = false) => {
      if (isApiMode()) {
          const user = await api.login(provider, isAdmin);
          localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
          return user;
      }
      return mockStorage.login(provider, isAdmin);
  },

  loginLocal: async (email: string, pass: string) => {
      if (!isApiMode()) throw new Error("Local Login only available in API Mode. Toggle it in the Footer.");
      const user = await api.loginLocal(email, pass);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      return user;
  },

  logout: async () => {
      localStorage.removeItem('invoicify_token');
      localStorage.removeItem(STORAGE_KEYS.USER);
      if (!isApiMode()) return mockStorage.logout();
  },

  upgradeUser: async () => {
      if (isApiMode()) {
          const user = await api.upgradeUser();
          localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
          return user;
      }
      return mockStorage.upgradeUser();
  },

  saveDocument: async (doc: SavedDocument) => {
      if (isApiMode()) return api.saveDocument(doc);
      return mockStorage.saveDocument(doc);
  },

  getDocuments: async (): Promise<SavedDocument[]> => {
      if (isApiMode()) return api.getDocuments();
      return mockStorage.getDocuments();
  },

  deleteDocument: async (id: string) => {
      if (isApiMode()) return api.deleteDocument(id);
      return mockStorage.deleteDocument(id);
  },

  getAdminStats: async () => {
      if (isApiMode()) return api.getAdminStats();
      return mockStorage.getAdminStats();
  },
  
  // Admin Methods (Hybrid)
  adminGetUsers: async () => {
      if(isApiMode()) return api.adminGetUsers();
      return mockStorage.adminGetUsers();
  },
  adminCreateUser: async (data: any) => {
      if(isApiMode()) return api.adminCreateUser(data);
      return mockStorage.adminCreateUser(data);
  },
  adminUpdateUser: async (id: string, data: any) => {
      if(isApiMode()) return api.adminUpdateUser(id, data);
      return mockStorage.adminUpdateUser(id, data);
  },
  adminDeleteUser: async (id: string) => {
      if(isApiMode()) return api.adminDeleteUser(id);
      return mockStorage.adminDeleteUser(id);
  }
};