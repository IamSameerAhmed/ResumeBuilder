import React, { useState } from 'react';
import { X, Server, Code, Terminal, ToggleLeft, ToggleRight, CheckCircle, AlertCircle, Key } from 'lucide-react';
import { storage } from '../utils/storage';

interface BackendGuideProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BackendGuide: React.FC<BackendGuideProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'intro' | 'code' | 'settings'>('intro');
  const [isApiMode, setIsApiMode] = useState(storage.isApiEnabled());

  if (!isOpen) return null;

  const handleToggle = () => {
    const newState = !isApiMode;
    setIsApiMode(newState);
    storage.toggleApiMode(newState);
  };

  const CodeBlock = ({ label, content }: { label: string, content: string }) => (
      <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-bold text-gray-700 uppercase tracking-wider">{label}</span>
            <button 
                onClick={() => navigator.clipboard.writeText(content)}
                className="text-xs text-blue-600 hover:text-blue-800 font-semibold"
            >
                Copy Code
            </button>
          </div>
          <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto text-xs font-mono border border-slate-700">
              {content}
          </pre>
      </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden animate-fade-in">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
            <div className="flex items-center gap-3">
                <div className="bg-slate-900 text-white p-2 rounded-lg">
                    <Server size={24} />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-gray-900">Backend API Setup</h2>
                    <p className="text-sm text-gray-500">Take Invoicify to production with a real server.</p>
                </div>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
            </button>
        </div>

        {/* Content Layout */}
        <div className="flex flex-grow overflow-hidden">
            
            {/* Sidebar */}
            <div className="w-64 bg-gray-50 border-r border-gray-200 p-4 flex flex-col gap-2">
                <button 
                    onClick={() => setActiveTab('intro')}
                    className={`text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors flex items-center gap-3 ${activeTab === 'intro' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                    <CheckCircle size={18} /> Getting Started
                </button>
                <button 
                    onClick={() => setActiveTab('code')}
                    className={`text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors flex items-center gap-3 ${activeTab === 'code' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                    <Code size={18} /> Server Code
                </button>
                <button 
                    onClick={() => setActiveTab('settings')}
                    className={`text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors flex items-center gap-3 ${activeTab === 'settings' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                    <Terminal size={18} /> Connection Settings
                </button>
            </div>

            {/* Main Pane */}
            <div className="flex-1 overflow-y-auto p-8 bg-white custom-scrollbar">
                
                {activeTab === 'intro' && (
                    <div className="max-w-2xl">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">How to setup the backend</h3>
                        <div className="space-y-8">
                            <div className="flex gap-4">
                                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold shrink-0">1</span>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Download Server Files</h4>
                                    <p className="text-gray-600 text-sm">
                                        You can find the <code className="bg-gray-100 px-1 rounded">server.js</code> and <code className="bg-gray-100 px-1 rounded">package.json</code> in the project files list, or copy them from the "Server Code" tab.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold shrink-0">2</span>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Install Dependencies</h4>
                                    <p className="text-gray-600 text-sm mb-2">Create a folder named <code>server</code>, place the files inside, and run:</p>
                                    <pre className="bg-gray-800 text-gray-100 p-3 rounded-md text-sm font-mono inline-block">
                                        npm install
                                    </pre>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <span className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold shrink-0">3</span>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Configure .env (Important)</h4>
                                    <p className="text-gray-600 text-sm mb-2">Create a file named <code>.env</code> in the server folder and add your API keys:</p>
                                    <pre className="bg-gray-800 text-gray-100 p-3 rounded-md text-sm font-mono block mb-2 overflow-x-auto">
GOOGLE_CLIENT_ID=your_id_here
GOOGLE_CLIENT_SECRET=your_secret_here
FACEBOOK_APP_ID=your_id_here
FACEBOOK_APP_SECRET=your_secret_here
JWT_SECRET=my_secure_secret
                                    </pre>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold shrink-0">4</span>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Run the Server</h4>
                                    <p className="text-gray-600 text-sm mb-2">Start the local server. It will run on port 3001 by default.</p>
                                    <pre className="bg-gray-800 text-gray-100 p-3 rounded-md text-sm font-mono inline-block">
                                        node server.js
                                    </pre>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold shrink-0">5</span>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Connect App</h4>
                                    <p className="text-gray-600 text-sm">
                                        Go to the <strong>Connection Settings</strong> tab in this window and toggle "Connect to Local API".
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'code' && (
                    <div className="space-y-8">
                        <div>
                             <h3 className="text-xl font-bold text-gray-900 mb-2">Server Implementation</h3>
                             <p className="text-gray-500 mb-6">A production-ready Express.js server with SQLite database integration and Passport.js for OAuth.</p>
                        </div>
                        
                        <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mb-6 flex gap-3">
                             <Key className="text-yellow-600 shrink-0" size={20} />
                             <p className="text-sm text-yellow-700">
                                This server code supports Google and Facebook login. You <strong>MUST</strong> provide valid keys in a <code>.env</code> file for social login to work. If keys are missing, the server will log a warning and disable that login method.
                             </p>
                        </div>

                        <CodeBlock label="server/package.json" content={`{
  "name": "invoicify-server",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": { "start": "node server.js" },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "sqlite3": "^5.1.6",
    "jsonwebtoken": "^9.0.0",
    "body-parser": "^1.20.2",
    "uuid": "^9.0.0",
    "passport": "^0.6.0",
    "passport-google-oauth20": "^2.0.0",
    "passport-facebook": "^3.0.0",
    "express-session": "^1.17.3",
    "dotenv": "^16.3.1"
  }
}`} />
                        <CodeBlock label="server/server.js" content={`// Please see the 'server.js' file in the main project file list for the full source code.
// It includes Express, Passport strategies, and SQLite database handling.`} />
                    </div>
                )}

                {activeTab === 'settings' && (
                    <div className="max-w-xl">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">Connection Settings</h3>
                        
                        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <h4 className="font-bold text-gray-900">Connect to Local API</h4>
                                    <p className="text-sm text-gray-500 mt-1">
                                        Switch from browser storage (Mock) to real server.
                                    </p>
                                </div>
                                <button 
                                    onClick={handleToggle}
                                    className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${isApiMode ? 'bg-blue-600' : 'bg-gray-300'}`}
                                >
                                    <span className={`${isApiMode ? 'translate-x-7' : 'translate-x-1'} inline-block h-6 w-6 transform rounded-full bg-white transition`}/>
                                </button>
                            </div>
                            
                            <div className={`text-xs font-mono p-3 rounded-lg border ${isApiMode ? 'bg-green-50 border-green-200 text-green-700' : 'bg-gray-50 border-gray-200 text-gray-500'}`}>
                                Status: {isApiMode ? 'Targeting http://localhost:3001' : 'Using LocalStorage (Browser)'}
                            </div>

                            {isApiMode && (
                                <div className="mt-4 text-sm text-yellow-600 bg-yellow-50 p-3 rounded-lg flex gap-2">
                                    <AlertCircle size={16} className="mt-0.5" />
                                    <span>Ensure your server is running on port 3001 before using the app, otherwise login and save will fail.</span>
                                </div>
                            )}
                        </div>

                         <div className="mt-8">
                             <h4 className="font-bold text-gray-900 mb-2">Endpoint Configuration</h4>
                             <p className="text-sm text-gray-500 mb-4">The client is currently configured to look for the API at:</p>
                             <code className="block bg-gray-100 p-3 rounded text-gray-800 font-mono text-sm border border-gray-200">
                                 http://localhost:3001/api
                             </code>
                             <p className="text-xs text-gray-400 mt-2">To change this, edit <code>utils/api.ts</code>.</p>
                         </div>
                    </div>
                )}

            </div>
        </div>
      </div>
    </div>
  );
};