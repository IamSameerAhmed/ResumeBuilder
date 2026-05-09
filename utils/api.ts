import { User, SavedDocument, AdminStats } from '../types';

const API_URL = 'http://localhost:3001/api';

const getHeaders = () => {
  const token = localStorage.getItem('invoicify_token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

export const api = {
  // Auth
  login: async (provider: string, isAdmin: boolean): Promise<User> => {
    // Legacy support for mock logic via API call structure if needed, but handled in storage usually
    // This method is primarily for the 'demo' button hitting /api/auth/login with provider=admin
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ provider, isAdmin })
    });
    if (!res.ok) throw new Error('Login failed');
    const data = await res.json();
    localStorage.setItem('invoicify_token', data.token);
    return data.user;
  },

  loginLocal: async (email: string, password: string): Promise<User> => {
      const res = await fetch(`${API_URL}/auth/login-local`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
      });
      if (!res.ok) throw new Error('Invalid credentials');
      const data = await res.json();
      localStorage.setItem('invoicify_token', data.token);
      return data.user;
  },

  getUser: async (): Promise<User | null> => {
    try {
        const token = localStorage.getItem('invoicify_token');
        if (!token) return null;
        
        const res = await fetch(`${API_URL}/user/me`, { headers: getHeaders() });
        if (!res.ok) return null;
        return await res.json();
    } catch (e) {
        return null;
    }
  },

  upgradeUser: async (): Promise<User> => {
    const res = await fetch(`${API_URL}/user/upgrade`, {
        method: 'POST',
        headers: getHeaders()
    });
    if (!res.ok) throw new Error('Upgrade failed');
    return await res.json();
  },

  // Documents
  getDocuments: async (): Promise<SavedDocument[]> => {
    const res = await fetch(`${API_URL}/documents`, { headers: getHeaders() });
    if (!res.ok) return [];
    return await res.json();
  },

  saveDocument: async (doc: SavedDocument): Promise<SavedDocument> => {
    const res = await fetch(`${API_URL}/documents`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(doc)
    });
    if (!res.ok) throw new Error('Failed to save');
    return await res.json();
  },

  deleteDocument: async (id: string): Promise<void> => {
    await fetch(`${API_URL}/documents/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
  },

  // Admin
  getAdminStats: async (): Promise<AdminStats> => {
    const res = await fetch(`${API_URL}/admin/stats`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch stats');
    return await res.json();
  },

  adminGetUsers: async (): Promise<User[]> => {
      const res = await fetch(`${API_URL}/admin/users`, { headers: getHeaders() });
      if (!res.ok) throw new Error('Failed to fetch users');
      return await res.json();
  },

  adminCreateUser: async (userData: any): Promise<User> => {
      const res = await fetch(`${API_URL}/admin/users`, {
          method: 'POST',
          headers: getHeaders(),
          body: JSON.stringify(userData)
      });
      if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || 'Failed to create user');
      }
      return await res.json();
  },

  adminUpdateUser: async (id: string, userData: any): Promise<void> => {
      const res = await fetch(`${API_URL}/admin/users/${id}`, {
          method: 'PUT',
          headers: getHeaders(),
          body: JSON.stringify(userData)
      });
      if (!res.ok) throw new Error('Failed to update user');
  },

  adminDeleteUser: async (id: string): Promise<void> => {
      const res = await fetch(`${API_URL}/admin/users/${id}`, {
          method: 'DELETE',
          headers: getHeaders()
      });
      if (!res.ok) throw new Error('Failed to delete user');
  }
};