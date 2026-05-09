import React, { useEffect, useState } from 'react';
import { SavedDocument, User } from '../types';
import { storage } from '../utils/storage';
import { FileText, User as UserIcon, Calendar, Trash2, Edit2, Plus, Clock, Server, Database } from 'lucide-react';

interface DashboardProps {
  user: User;
  onEdit: (doc: SavedDocument) => void;
  onCreateNew: (type: 'invoice' | 'resume') => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onEdit, onCreateNew }) => {
  const [documents, setDocuments] = useState<SavedDocument[]>([]);
  const [activeTab, setActiveTab] = useState<'all' | 'invoice' | 'resume'>('all');
  const [loading, setLoading] = useState(true);

  const isLive = storage.isApiEnabled();

  useEffect(() => {
    const loadDocuments = async () => {
      try {
        const docs = await storage.getDocuments();
        // Ensure docs is an array before setting state to avoid crashes
        if (Array.isArray(docs)) {
            setDocuments(docs);
        } else {
            console.error("Expected documents to be an array", docs);
            setDocuments([]);
        }
      } catch (e) {
        console.error("Failed to load documents", e);
        setDocuments([]);
      } finally {
        setLoading(false);
      }
    };
    loadDocuments();
  }, []);

  const handleDelete = async (e: React.MouseEvent, id: string) => {
      e.stopPropagation();
      if(confirm('Are you sure you want to delete this document?')) {
          await storage.deleteDocument(id);
          setDocuments(documents.filter(d => d.id !== id));
      }
  };

  // Safe check for filter in case state gets corrupted
  const filteredDocs = Array.isArray(documents) 
    ? (activeTab === 'all' ? documents : documents.filter(d => d.type === activeTab))
    : [];

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">My Dashboard</h1>
                <p className="text-gray-500 mt-1">Manage your saved documents and account settings.</p>
            </div>
            <div className="flex gap-3">
                <button 
                    onClick={() => onCreateNew('invoice')}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors shadow-sm"
                >
                    <Plus size={18} /> New Invoice
                </button>
                <button 
                    onClick={() => onCreateNew('resume')}
                    className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors shadow-sm"
                >
                    <Plus size={18} /> New Resume
                </button>
            </div>
        </div>

        {/* User Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mb-10 flex items-center justify-between gap-6 relative overflow-hidden">
            <div className="flex items-center gap-6 relative z-10">
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-gray-100">
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
                    <div className="flex items-center gap-3 mt-1">
                        <span className="text-gray-500 text-sm">{user.email}</span>
                        {user.plan === 'premium' ? (
                            <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">Premium</span>
                        ) : (
                            <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">Free Plan</span>
                        )}
                    </div>
                </div>
            </div>

            <div className="absolute right-6 top-6">
                <span className={`text-xs font-mono px-2 py-1 rounded border flex items-center gap-1 ${isLive ? 'bg-green-50 border-green-200 text-green-700' : 'bg-gray-50 border-gray-200 text-gray-500'}`}>
                    {isLive ? <><Server size={10} /> Live Server</> : <><Database size={10} /> Local Mock</>}
                </span>
            </div>
        </div>

        {/* Documents Section */}
        <div>
            <div className="flex items-center gap-6 border-b border-gray-200 mb-6">
                <button 
                    onClick={() => setActiveTab('all')}
                    className={`pb-3 text-sm font-medium transition-colors relative ${activeTab === 'all' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    All Documents
                    {activeTab === 'all' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-t-full"></span>}
                </button>
                <button 
                    onClick={() => setActiveTab('invoice')}
                    className={`pb-3 text-sm font-medium transition-colors relative ${activeTab === 'invoice' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    Invoices
                    {activeTab === 'invoice' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-t-full"></span>}
                </button>
                <button 
                    onClick={() => setActiveTab('resume')}
                    className={`pb-3 text-sm font-medium transition-colors relative ${activeTab === 'resume' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    Resumes
                    {activeTab === 'resume' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-t-full"></span>}
                </button>
            </div>

            {loading ? (
                <div className="py-20 text-center text-gray-500">Loading documents...</div>
            ) : filteredDocs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredDocs.map((doc) => (
                        <div 
                            key={doc.id} 
                            onClick={() => onEdit(doc)}
                            className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg hover:border-blue-300 transition-all cursor-pointer group relative"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className={`p-3 rounded-lg ${doc.type === 'invoice' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'}`}>
                                    {doc.type === 'invoice' ? <FileText size={24} /> : <UserIcon size={24} />}
                                </div>
                                <button 
                                    onClick={(e) => handleDelete(e, doc.id)}
                                    className="text-gray-300 hover:text-red-500 p-2 hover:bg-red-50 rounded-full transition-colors"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                            <h3 className="font-bold text-gray-900 mb-1 truncate pr-4">{doc.title}</h3>
                            <p className="text-xs text-gray-500 mb-4 uppercase tracking-wider font-semibold">{doc.type}</p>
                            
                            <div className="flex items-center text-xs text-gray-400 gap-2 mt-auto pt-4 border-t border-gray-50">
                                <Clock size={12} />
                                <span>Edited {new Date(doc.lastModified).toLocaleDateString()}</span>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-300 mb-4">
                        <FileText size={24} />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900">No documents found</h3>
                    <p className="text-gray-500 max-w-sm mx-auto mt-2">
                        {isLive 
                           ? "Nothing here yet. Documents saved while you are connected will appear here." 
                           : "Nothing in local storage. Switch to Live mode to see cloud documents."}
                    </p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};