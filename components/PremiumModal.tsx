import React, { useState } from 'react';
import { X, CheckCircle, Star, Cloud } from 'lucide-react';

interface PremiumModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgrade: () => void;
}

export const PremiumModal: React.FC<PremiumModalProps> = ({ isOpen, onClose, onUpgrade }) => {
  const [processing, setProcessing] = useState(false);

  if (!isOpen) return null;

  const handleUpgrade = () => {
    setProcessing(true);
    // Parent handles the actual logic and simulated delay
    onUpgrade();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden relative grid grid-cols-1 md:grid-cols-2">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 text-gray-400 hover:text-gray-600 transition-colors bg-white/50 rounded-full p-1"
        >
          <X size={24} />
        </button>

        {/* Left: Features */}
        <div className="p-8 bg-slate-900 text-white flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-purple-500 rounded-full blur-3xl opacity-20"></div>
            
            <div className="relative z-10">
                <div className="inline-flex items-center gap-2 bg-yellow-400/20 text-yellow-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                    <Star size={12} fill="currentColor" /> Premium
                </div>
                <h2 className="text-3xl font-bold mb-4">Unlock the full power of Invoicify.</h2>
                <p className="text-slate-300 mb-8 leading-relaxed">Stop losing your work. Save your invoices and resumes to the cloud and access them from any device.</p>
                
                <ul className="space-y-4">
                    <li className="flex items-center gap-3">
                        <CheckCircle className="text-green-400" size={20} />
                        <span>Cloud Storage for Documents</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <CheckCircle className="text-green-400" size={20} />
                        <span>Unlimited Invoices</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <CheckCircle className="text-green-400" size={20} />
                        <span>Premium Templates</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <CheckCircle className="text-green-400" size={20} />
                        <span>Priority Support</span>
                    </li>
                </ul>
            </div>
        </div>

        {/* Right: Action */}
        <div className="p-8 flex flex-col justify-center items-center text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
                <Cloud size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Cloud Save</h3>
            <p className="text-gray-500 mb-8">Save your work securely and never lose progress again.</p>
            
            <div className="w-full bg-gray-50 rounded-xl p-4 mb-6 border border-gray-100">
                <div className="text-sm text-gray-500 mb-1">Monthly Plan</div>
                <div className="flex items-end justify-center gap-1">
                    <span className="text-3xl font-bold text-gray-900">$9</span>
                    <span className="text-gray-400 mb-1">/month</span>
                </div>
            </div>

            <button 
                onClick={handleUpgrade}
                disabled={processing}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-70 flex items-center justify-center gap-2"
            >
                {processing ? (
                    <>Processing...</>
                ) : (
                    <>Upgrade to Premium</>
                )}
            </button>
            <p className="text-xs text-gray-400 mt-4">No credit card required for this demo.</p>
        </div>
      </div>
    </div>
  );
};