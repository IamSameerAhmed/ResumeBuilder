import React, { useEffect, useState } from 'react';
import { storage } from '../utils/storage';
import { AdminStats, User } from '../types';
import { Users, CreditCard, Activity, TrendingUp, ArrowUpRight, Trash2, Edit, Check, X, Plus, Server, Database } from 'lucide-react';
import { Input } from './ui/Input';

export const AdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'users'>('dashboard');
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  
  // User Management State
  const [users, setUsers] = useState<User[]>([]);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isSavingUser, setIsSavingUser] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'user', plan: 'free' });

  const isLive = storage.isApiEnabled();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const s = await storage.getAdminStats();
    setStats(s);
    try {
        const u = await storage.adminGetUsers();
        setUsers(u);
    } catch(e) { console.error(e); }
    setLoading(false);
  };

  const handleCreateUser = async (e: React.FormEvent) => {
      e.preventDefault();
      setIsSavingUser(true);
      try {
          await storage.adminCreateUser(newUser);
          setIsCreateOpen(false);
          setNewUser({ name: '', email: '', password: '', role: 'user', plan: 'free' });
          loadData();
          alert("User created successfully!");
      } catch(err: any) {
          alert("Error creating user: " + err.message);
      } finally {
          setIsSavingUser(false);
      }
  };

  const handleDeleteUser = async (id: string) => {
      if(!confirm("Delete this user?")) return;
      try {
          await storage.adminDeleteUser(id);
          setUsers(users.filter(u => u.id !== id));
      } catch(err) { alert("Failed to delete"); }
  };

  const handleTogglePremium = async (user: User) => {
      const newPlan = user.plan === 'free' ? 'premium' : 'free';
      try {
          await storage.adminUpdateUser(user.id, { plan: newPlan });
          setUsers(users.map(u => u.id === user.id ? { ...u, plan: newPlan } : u));
      } catch(err) { alert("Failed to update"); }
  };

  if (loading && !stats) {
      return <div className="p-10 text-center text-gray-500">Loading analytics...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header with Tabs */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
                <div className="flex items-center gap-3">
                    <h1 className="text-3xl font-bold text-gray-900 mb-1">Admin Dashboard</h1>
                    <span className={`text-xs font-mono px-2 py-1 rounded border flex items-center gap-1 ${isLive ? 'bg-green-50 border-green-200 text-green-700' : 'bg-gray-100 border-gray-200 text-gray-500'}`}>
                        {isLive ? <><Server size={10} /> Live Server</> : <><Database size={10} /> Local Mock</>}
                    </span>
                </div>
                <p className="text-gray-500">Overview of platform performance and user metrics.</p>
            </div>
            <div className="bg-white p-1 rounded-lg border border-gray-200 flex">
                <button 
                    onClick={() => setActiveTab('dashboard')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'dashboard' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                    Overview
                </button>
                <button 
                    onClick={() => setActiveTab('users')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'users' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                    User Management
                </button>
            </div>
        </div>

        {activeTab === 'dashboard' && stats && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 animate-fade-in">
                {/* Total Users */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                            <Users size={24} />
                        </div>
                    </div>
                    <h3 className="text-gray-500 text-sm font-medium mb-1">Total Users</h3>
                    <p className="text-3xl font-bold text-gray-900">{stats.totalUsers.toLocaleString()}</p>
                </div>

                {/* Revenue */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-green-50 text-green-600 rounded-xl">
                            <CreditCard size={24} />
                        </div>
                    </div>
                    <h3 className="text-gray-500 text-sm font-medium mb-1">Est. Revenue</h3>
                    <p className="text-3xl font-bold text-gray-900">${stats.revenue.toLocaleString()}</p>
                </div>

                {/* Active Premium */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                            <Activity size={24} />
                        </div>
                    </div>
                    <h3 className="text-gray-500 text-sm font-medium mb-1">Premium Users</h3>
                    <p className="text-3xl font-bold text-gray-900">{stats.activePremium.toLocaleString()}</p>
                </div>
                
                 {/* Active Free */}
                 <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
                            <Users size={24} />
                        </div>
                    </div>
                    <h3 className="text-gray-500 text-sm font-medium mb-1">Free Tier Users</h3>
                    <p className="text-3xl font-bold text-gray-900">{stats.activeFree.toLocaleString()}</p>
                </div>
            </div>
        )}

        {activeTab === 'users' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                    <div>
                        <h3 className="font-bold text-gray-900 text-lg">System Users</h3>
                        <p className="text-sm text-gray-500">Manage access and billing plans.</p>
                    </div>
                    <button 
                        onClick={() => setIsCreateOpen(true)}
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-sm text-sm font-bold"
                    >
                        <Plus size={16} /> Create User
                    </button>
                </div>
                
                {isCreateOpen && (
                    <div className="p-6 border-b border-gray-100 bg-blue-50/30">
                        <form onSubmit={handleCreateUser} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                            <Input label="Name" value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} required />
                            <Input label="Email" type="email" value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} required />
                            <Input label="Password" type="password" value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} required />
                            <div className="flex flex-col gap-1 w-full">
                                <label className="text-xs font-bold text-gray-600 uppercase">Role</label>
                                <select value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value})} className="border border-gray-300 rounded-md p-2 text-sm">
                                    <option value="user">User</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                            <div className="flex flex-col gap-1 w-full">
                                <label className="text-xs font-bold text-gray-600 uppercase">Plan</label>
                                <select value={newUser.plan} onChange={e => setNewUser({...newUser, plan: e.target.value})} className="border border-gray-300 rounded-md p-2 text-sm">
                                    <option value="free">Free</option>
                                    <option value="premium">Premium</option>
                                </select>
                            </div>
                            <div className="flex gap-2 pb-0.5">
                                <button disabled={isSavingUser} type="submit" className="bg-green-600 text-white p-2 rounded hover:bg-green-700 w-full font-semibold disabled:opacity-50">
                                    {isSavingUser ? 'Saving...' : 'Save'}
                                </button>
                                <button type="button" onClick={() => setIsCreateOpen(false)} className="bg-gray-200 text-gray-600 p-2 rounded hover:bg-gray-300 w-full">Cancel</button>
                            </div>
                        </form>
                    </div>
                )}

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-xs uppercase text-gray-500 font-semibold border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4">Role</th>
                                <th className="px-6 py-4">Plan</th>
                                <th className="px-6 py-4">Provider</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {users.map((u) => (
                                <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <img src={u.avatar} className="w-8 h-8 rounded-full bg-gray-200 object-cover" alt="" />
                                            <div>
                                                <div className="font-medium text-gray-900">{u.name}</div>
                                                <div className="text-xs text-gray-500">{u.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${u.role === 'admin' ? 'bg-slate-100 text-slate-800' : 'bg-gray-100 text-gray-600'}`}>
                                            {u.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <button 
                                            onClick={() => handleTogglePremium(u)}
                                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium border transition-colors ${u.plan === 'premium' ? 'bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100' : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'}`}
                                            title="Click to toggle plan"
                                        >
                                            {u.plan === 'premium' ? <><Activity size={10} /> Premium</> : 'Free'}
                                        </button>
                                    </td>
                                    <td className="px-6 py-4 text-xs text-gray-500 uppercase">
                                        {/* @ts-ignore */}
                                        {u.provider || 'oauth'}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button onClick={() => handleDeleteUser(u.id)} className="text-gray-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-colors">
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {users.length === 0 && (
                        <div className="p-8 text-center text-gray-500">
                           {isLive 
                             ? "No users found in database. Create one above." 
                             : "No users in mock storage. Switch to Live mode for real data."
                           }
                        </div>
                    )}
                </div>
            </div>
        )}

      </div>
    </div>
  );
};