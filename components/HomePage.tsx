import React, { useState } from 'react';
import { ArrowRight, CheckCircle, FileText, Download, Shield, Sparkles, User, Terminal } from 'lucide-react';
import { BackendGuide } from './BackendGuide';

interface HomePageProps {
  onStartInvoice: () => void;
  onStartResume: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onStartInvoice, onStartResume }) => {
  const [showBackendGuide, setShowBackendGuide] = useState(false);

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-slate-800">
      <BackendGuide isOpen={showBackendGuide} onClose={() => setShowBackendGuide(false)} />
      
      {/* Navigation */}
      <nav className="w-full px-6 py-4 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <FileText size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight">Invoicify</span>
        </div>
        <div className="flex gap-4">
            <a 
                href="https://github.com" 
                target="_blank" 
                rel="noreferrer"
                className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors"
            >
                GitHub
            </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="flex-grow flex flex-col items-center justify-center text-center px-4 py-12 bg-gradient-to-b from-white to-gray-50">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6">
          <Sparkles size={14} />
          <span>New: Resume Builder Added</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 max-w-4xl">
          Free Tools for <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Professionals.</span>
        </h1>
        
        <p className="text-lg text-gray-500 max-w-2xl mb-12 leading-relaxed">
          Create invoices or build a professional resume in seconds. <br className="hidden md:block"/> 
          No sign-up required. Runs entirely in your browser.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl px-4">
            {/* Invoice Card */}
            <button 
                onClick={onStartInvoice}
                className="group relative bg-white p-8 rounded-2xl shadow-md hover:shadow-xl border border-gray-100 hover:border-blue-500 transition-all text-left flex flex-col h-full"
            >
                <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                    <FileText size={28} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Invoice Generator</h3>
                <p className="text-gray-500 mb-6 flex-grow">Create professional invoices, quotes, and credit notes with automatic calculations.</p>
                <div className="flex items-center text-blue-600 font-bold">
                    Start Invoicing <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
            </button>

            {/* Resume Card */}
            <button 
                onClick={onStartResume}
                className="group relative bg-white p-8 rounded-2xl shadow-md hover:shadow-xl border border-gray-100 hover:border-purple-500 transition-all text-left flex flex-col h-full"
            >
                <div className="bg-purple-100 w-14 h-14 rounded-xl flex items-center justify-center text-purple-600 mb-6 group-hover:scale-110 transition-transform">
                    <User size={28} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Resume Builder</h3>
                <p className="text-gray-500 mb-6 flex-grow">Build a clean, modern resume to land your next job. Simple drag-and-drop experience.</p>
                <div className="flex items-center text-purple-600 font-bold">
                    Build Resume <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
            </button>
        </div>
      </header>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4 text-center md:text-left">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mx-auto md:mx-0">
                    <CheckCircle size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Professional Templates</h3>
                <p className="text-gray-500 leading-relaxed">
                    Handcrafted designs that look great on screen and even better when printed.
                </p>
            </div>
            <div className="space-y-4 text-center md:text-left">
                <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 mx-auto md:mx-0">
                    <Shield size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Privacy First</h3>
                <p className="text-gray-500 leading-relaxed">
                    All data is processed locally in your browser. No databases, no tracking.
                </p>
            </div>
            <div className="space-y-4 text-center md:text-left">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center text-teal-600 mx-auto md:mx-0">
                    <Download size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Instant PDF Export</h3>
                <p className="text-gray-500 leading-relaxed">
                    Download high-quality A4 PDFs instantly. No watermarks on your creations.
                </p>
            </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-gray-100 text-center text-gray-400 text-sm">
        <p className="mb-4">&copy; {new Date().getFullYear()} Invoicify. Open Source Project.</p>
        <button 
            onClick={() => setShowBackendGuide(true)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-800 transition-colors border border-slate-200 px-3 py-1.5 rounded-full hover:bg-slate-50"
        >
            <Terminal size={12} />
            Developer & API Setup
        </button>
      </footer>
    </div>
  );
};