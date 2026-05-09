import React, { useState, useMemo, useEffect, useRef } from 'react';
import { InvoiceForm } from './components/InvoiceForm';
import { ResumeForm } from './components/ResumeForm';
import { TemplateGallery } from './components/TemplateGallery';
import { HomePage } from './components/HomePage';
import { Dashboard } from './components/Dashboard';
import { AdminPanel } from './components/AdminPanel';
import { LoginModal } from './components/LoginModal';
import { PremiumModal } from './components/PremiumModal';

import { ModernTemplate } from './components/templates/ModernTemplate';
import { ClassicTemplate } from './components/templates/ClassicTemplate';
import { MinimalTemplate } from './components/templates/MinimalTemplate';
import { MinimalistTemplate } from './components/templates/MinimalistTemplate';
import { ModernResume } from './components/templates/resume/ModernResume';
import { ClassicResume } from './components/templates/resume/ClassicResume';
import { TechResume, ExecutiveResume, CreativeResume, ScholarResume, TimelineResume, CompactResume, SwissResume, BoldResume } from './components/templates/resume/ResumeVariants';
import { StartupResume, ElegantResume, DeveloperResume, NeonResume, MinimalResume, CorporateResume, DesignerResume, VibrantResume, MonochromeResume, JournalResume, SidebarDarkResume } from './components/templates/resume/ResumeVariants2';

import { InvoiceData, ResumeData, TemplateType, ResumeTemplateType, User, SavedDocument } from './types';
import { INITIAL_INVOICE, INITIAL_RESUME } from './constants';
import { generatePDF } from './utils/pdfGenerator';
import { storage } from './utils/storage';
import { FileText, Download, LayoutTemplate, Printer, ChevronLeft, Edit2, User as UserIcon, LogOut, Cloud, ShieldCheck, Crown, Info, X } from 'lucide-react';

const App: React.FC = () => {
  // --- Auth State ---
  const [user, setUser] = useState<User | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isPremiumOpen, setIsPremiumOpen] = useState(false);

  // --- App Logic State ---
  const [appMode, setAppMode] = useState<'invoice' | 'resume'>('invoice');
  const [view, setView] = useState<'home' | 'gallery' | 'editor' | 'dashboard' | 'admin'>('home');

  // --- Data State ---
  const [invoiceData, setInvoiceData] = useState<InvoiceData>(INITIAL_INVOICE);
  const [resumeData, setResumeData] = useState<ResumeData>(INITIAL_RESUME);
  const [currentDocId, setCurrentDocId] = useState<string | null>(null); // To track if editing existing doc
  
  // --- Settings State ---
  const [activeInvoiceTemplate, setActiveInvoiceTemplate] = useState<TemplateType>(TemplateType.MODERN);
  const [activeResumeTemplate, setActiveResumeTemplate] = useState<ResumeTemplateType>(ResumeTemplateType.MODERN);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [mobilePreviewActive, setMobilePreviewActive] = useState(false);
  const [previewScale, setPreviewScale] = useState(1);
  
  const previewRef = useRef<HTMLDivElement>(null);

  // --- Initialization ---
  useEffect(() => {
      // 1. Check for OAuth Token in URL (Social Login Redirect)
      const params = new URLSearchParams(window.location.search);
      const token = params.get('token');
      const error = params.get('error');

      if (token) {
          localStorage.setItem('invoicify_token', token);
          // Force API mode if we just did a real login
          if (!storage.isApiEnabled()) {
              localStorage.setItem('invoicify_use_api_mode', 'true');
          }
          window.history.replaceState({}, document.title, "/");
          // Fetch user details immediately
          storage.getUser().then(u => {
              if (u) {
                  setUser(u);
                  setView('dashboard');
              }
          });
      } else if (error) {
          alert('Login failed. Please check your credentials or server configuration.');
          window.history.replaceState({}, document.title, "/");
      } else {
          // 2. Standard Init
          const initUser = async () => {
              const storedUser = await storage.getUser();
              if (storedUser) setUser(storedUser);
          };
          initUser();
      }
  }, []);

  // --- Derived State (Invoice Calculations) ---
  const subtotal = useMemo(() => {
    return invoiceData.items.reduce((acc, item) => acc + (item.quantity * item.price), 0);
  }, [invoiceData.items]);

  const taxAmount = useMemo(() => {
    return subtotal * (invoiceData.taxRate / 100);
  }, [subtotal, invoiceData.taxRate]);

  const total = useMemo(() => {
    return subtotal + taxAmount;
  }, [subtotal, taxAmount]);

  // --- Resize Handler ---
  useEffect(() => {
    const handleResize = () => {
      const containerPadding = 32; 
      const a4WidthPx = 794; 
      
      let availableWidth = window.innerWidth;
      if (window.innerWidth >= 1024) {
          availableWidth = window.innerWidth * 0.58; // Approx width of right column
      }

      if (availableWidth < a4WidthPx + containerPadding) {
        const scale = (availableWidth - containerPadding) / a4WidthPx;
        setPreviewScale(Math.max(scale, 0.3)); 
      } else {
        setPreviewScale(1);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); 

    return () => window.removeEventListener('resize', handleResize);
  }, [view, mobilePreviewActive]);

  // --- Actions ---

  const handleLogin = async (provider: string, isAdmin: boolean) => {
      try {
        const newUser = await storage.login(provider, isAdmin);
        setUser(newUser);
        setIsLoginOpen(false);
        if (view === 'home') setView('dashboard');
      } catch (e) {
        alert("Login failed. If using API mode, ensure server is running.");
      }
  };

  const handleLogout = async () => {
      await storage.logout();
      setUser(null);
      setView('home');
  };

  const handleUpgrade = async () => {
      try {
        const updatedUser = await storage.upgradeUser();
        if (updatedUser) {
            setUser(updatedUser);
            setIsPremiumOpen(false);
            alert("Successfully upgraded to Premium!");
        }
      } catch (e) {
         alert("Upgrade failed. Please try again.");
      }
  };

  const handleSaveToCloud = async () => {
      if (!user) {
          setIsLoginOpen(true);
          return;
      }
      
      if (user.plan !== 'premium' && user.role !== 'admin') {
          setIsPremiumOpen(true);
          return;
      }

      setIsSaving(true);
      try {
        const docId = currentDocId || Date.now().toString();
        const title = appMode === 'invoice' 
            ? `${invoiceData.type} #${invoiceData.id} - ${invoiceData.recipient.name}`
            : `${resumeData.personalInfo.fullName} Resume`;

        const doc: SavedDocument = {
            id: docId,
            type: appMode,
            title: title,
            lastModified: new Date().toISOString(),
            data: appMode === 'invoice' ? invoiceData : resumeData
        };

        await storage.saveDocument(doc);
        setCurrentDocId(docId);
        alert("Document saved successfully!");
      } catch (e) {
          alert("Failed to save document. Check your connection.");
      } finally {
        setIsSaving(false);
      }
  };

  const handleStartInvoice = () => {
      setAppMode('invoice');
      setInvoiceData(INITIAL_INVOICE); // Reset
      setCurrentDocId(null);
      setView('gallery');
  };

  const handleStartResume = () => {
      setAppMode('resume');
      setResumeData(INITIAL_RESUME); // Reset
      setCurrentDocId(null);
      setView('gallery'); 
  };

  const handleEditDocument = (doc: SavedDocument) => {
      if (doc.type === 'invoice') {
          setAppMode('invoice');
          setInvoiceData(doc.data as InvoiceData);
      } else {
          setAppMode('resume');
          setResumeData(doc.data as ResumeData);
      }
      setCurrentDocId(doc.id);
      setView('editor');
  };

  const handleTemplateSelect = (template: any) => {
    if (appMode === 'invoice') {
        setActiveInvoiceTemplate(template as TemplateType);
    } else {
        setActiveResumeTemplate(template as ResumeTemplateType);
    }
    setView('editor');
    setMobilePreviewActive(false); 
  };

  const handleDownload = async () => {
    if (window.innerWidth < 1024 && !mobilePreviewActive) {
        setMobilePreviewActive(true);
    }

    setIsGenerating(true);
    const fileName = appMode === 'invoice' 
        ? `${invoiceData.type}-${invoiceData.id}.pdf`
        : `Resume-${resumeData.personalInfo.fullName.replace(/\s+/g, '-')}.pdf`;

    await generatePDF('preview-container-target', fileName);
    setIsGenerating(false);
  };

  const handleBack = () => {
      if (view === 'editor') {
          // If came from dashboard, go back there
          if (currentDocId) {
             setView('dashboard');
          } else {
             setView('gallery');
          }
      } else if (view === 'gallery') {
          setView('home');
      } else if (view === 'dashboard' || view === 'admin') {
          setView('home');
      }
  };

  // --- Rendering ---

  const renderTemplate = () => {
    if (appMode === 'resume') {
        const props = { data: resumeData };
        switch (activeResumeTemplate) {
            case ResumeTemplateType.MODERN: return <ModernResume {...props} />;
            case ResumeTemplateType.CLASSIC: return <ClassicResume {...props} />;
            case ResumeTemplateType.TECH: return <TechResume {...props} />;
            case ResumeTemplateType.EXECUTIVE: return <ExecutiveResume {...props} />;
            case ResumeTemplateType.CREATIVE: return <CreativeResume {...props} />;
            case ResumeTemplateType.SCHOLAR: return <ScholarResume {...props} />;
            case ResumeTemplateType.TIMELINE: return <TimelineResume {...props} />;
            case ResumeTemplateType.COMPACT: return <CompactResume {...props} />;
            case ResumeTemplateType.SWISS: return <SwissResume {...props} />;
            case ResumeTemplateType.BOLD: return <BoldResume {...props} />;
            case ResumeTemplateType.STARTUP: return <StartupResume {...props} />;
            case ResumeTemplateType.ELEGANT: return <ElegantResume {...props} />;
            case ResumeTemplateType.DEVELOPER: return <DeveloperResume {...props} />;
            case ResumeTemplateType.NEON: return <NeonResume {...props} />;
            case ResumeTemplateType.MINIMAL: return <MinimalResume {...props} />;
            case ResumeTemplateType.CORPORATE: return <CorporateResume {...props} />;
            case ResumeTemplateType.DESIGNER: return <DesignerResume {...props} />;
            case ResumeTemplateType.VIBRANT: return <VibrantResume {...props} />;
            case ResumeTemplateType.MONOCHROME: return <MonochromeResume {...props} />;
            case ResumeTemplateType.JOURNAL: return <JournalResume {...props} />;
            case ResumeTemplateType.SIDEBAR_DARK: return <SidebarDarkResume {...props} />;
            default: return <ModernResume {...props} />;
        }
    }
    const props = { data: invoiceData, subtotal, taxAmount, total };
    switch (activeInvoiceTemplate) {
      case TemplateType.MODERN: return <ModernTemplate {...props} />;
      case TemplateType.CLASSIC: return <ClassicTemplate {...props} />;
      case TemplateType.MINIMAL: return <MinimalTemplate {...props} />;
      case TemplateType.MINIMALIST: return <MinimalistTemplate {...props} />;
      default: return <ModernTemplate {...props} />;
    }
  };

  // --- Views ---

  const renderNavbar = () => (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-6 z-30 no-print sticky top-0">
        <div className="flex items-center gap-4">
          {view !== 'home' && (
             <button 
                onClick={handleBack}
                className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
                title="Back"
             >
                <ChevronLeft size={20} />
             </button>
          )}
          
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
             <div className="p-1.5 rounded-lg bg-blue-600 text-white">
                <FileText size={18} />
             </div>
             <span className="text-lg font-bold text-gray-900">Invoicify</span>
          </div>

          {view === 'editor' && (
             <div className="hidden md:flex flex-col ml-4 pl-4 border-l border-gray-200">
                <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">{appMode}</span>
                <span className="text-sm font-semibold text-gray-700">
                  {appMode === 'invoice' ? activeInvoiceTemplate : activeResumeTemplate}
                </span>
             </div>
          )}
        </div>
        
        <div className="flex items-center gap-3">
           {view === 'editor' && (
               <>
                 <button 
                    onClick={handleSaveToCloud}
                    disabled={isSaving}
                    className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                 >
                    <Cloud size={16} />
                    <span className="hidden sm:inline">{isSaving ? 'Saving...' : 'Save'}</span>
                 </button>
                 <button 
                   onClick={() => window.print()}
                   className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                 >
                   <Printer size={16} />
                   <span className="hidden sm:inline">Print</span>
                 </button>
                 <button 
                   onClick={handleDownload}
                   disabled={isGenerating}
                   className={`flex items-center gap-2 px-3 py-2 text-sm font-medium text-white rounded-lg shadow-sm ${appMode === 'resume' ? 'bg-purple-600 hover:bg-purple-700' : 'bg-blue-600 hover:bg-blue-700'}`}
                 >
                   <Download size={16} />
                   <span className="hidden sm:inline">{isGenerating ? 'Generating...' : 'Download'}</span>
                 </button>
               </>
           )}

           {/* User Menu */}
           <div className="ml-2 pl-2 border-l border-gray-200 flex items-center gap-2">
               {user ? (
                   <>
                     {user.role === 'admin' && (
                         <button 
                            onClick={() => setView('admin')}
                            className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-full"
                            title="Admin Panel"
                         >
                             <ShieldCheck size={20} />
                         </button>
                     )}
                     <button 
                        onClick={() => setView('dashboard')}
                        className="flex items-center gap-2 hover:bg-gray-50 p-1 pr-3 rounded-full transition-all"
                     >
                        <img src={user.avatar} alt="Avatar" className="w-8 h-8 rounded-full border border-gray-200" />
                        <span className="text-sm font-medium hidden sm:block max-w-[100px] truncate">{user.name}</span>
                     </button>
                     <button 
                        onClick={handleLogout}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full"
                        title="Logout"
                     >
                        <LogOut size={18} />
                     </button>
                   </>
               ) : (
                   <button 
                      onClick={() => setIsLoginOpen(true)}
                      className="text-sm font-bold text-gray-700 hover:text-blue-600 px-3 py-2"
                   >
                      Login
                   </button>
               )}
           </div>
        </div>
    </header>
  );

  // --- Main View Switch ---
  
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-100">
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} onLogin={handleLogin} />
      <PremiumModal isOpen={isPremiumOpen} onClose={() => setIsPremiumOpen(false)} onUpgrade={handleUpgrade} />
      
      {renderNavbar()}

      <main className="flex-grow flex flex-col overflow-hidden relative no-print">
        {view === 'home' && (
            <div className="flex-grow overflow-y-auto custom-scrollbar">
                <HomePage onStartInvoice={handleStartInvoice} onStartResume={handleStartResume} />
            </div>
        )}

        {view === 'dashboard' && user && (
            <div className="flex-grow overflow-y-auto custom-scrollbar">
                <Dashboard 
                    user={user} 
                    onEdit={handleEditDocument} 
                    onCreateNew={(type) => {
                        if (type === 'invoice') handleStartInvoice();
                        else handleStartResume();
                    }} 
                />
            </div>
        )}

        {view === 'admin' && user?.role === 'admin' && (
            <div className="flex-grow overflow-y-auto custom-scrollbar">
                <AdminPanel />
            </div>
        )}

        {view === 'gallery' && (
             <div className="flex-grow overflow-y-auto custom-scrollbar">
                <TemplateGallery 
                    mode={appMode} 
                    onSelect={handleTemplateSelect} 
                    onBack={() => setView('home')} 
                />
             </div>
        )}

        {view === 'editor' && (
            <div className="flex flex-grow overflow-hidden relative">
                {/* Left: Editor */}
                <div className={`
                    w-full lg:w-1/2 xl:w-5/12 h-full overflow-y-auto bg-gray-50 border-r border-gray-200 no-print custom-scrollbar
                    ${mobilePreviewActive ? 'hidden lg:block' : 'block'}
                `}>
                    <div className="p-6 max-w-2xl mx-auto">
                        {appMode === 'invoice' ? (
                            <InvoiceForm data={invoiceData} onChange={setInvoiceData} />
                        ) : (
                            <ResumeForm data={resumeData} onChange={setResumeData} />
                        )}
                    </div>
                </div>

                {/* Right: Preview */}
                <div className={`
                    w-full lg:w-1/2 xl:w-7/12 bg-gray-200 h-full justify-center overflow-auto p-4 lg:p-8 relative custom-scrollbar no-print
                    ${mobilePreviewActive ? 'flex' : 'hidden lg:flex'}
                `}>
                    <div className="absolute top-4 right-8 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full opacity-60 pointer-events-none no-print z-20">
                        Live Preview
                    </div>
                    {/* 
                       Scaled Wrapper: 
                       We allow the height to be 'auto' when not generating to support multi-page content in preview.
                       We removed overflow-hidden to allow scrolling.
                    */}
                    <div 
                        className="relative drop-shadow-2xl transition-all duration-300 ease-in-out origin-top my-auto"
                        style={{ 
                            transform: `scale(${isGenerating ? 1 : previewScale})`,
                            // We allow height to grow naturally based on content (A4 min-height handles the minimum)
                            // This fixes the single-page preview issue.
                            width: isGenerating ? '210mm' : 'auto',
                            marginBottom: '4rem' // Extra space for scrolling at bottom
                        }}
                    >
                        {/* 
                            Inner Target: 
                            This has min-height: 297mm via css class. 
                            Removed overflow-hidden to ensure it doesn't clip content.
                        */}
                        <div id="preview-container-target" className="a4-screen-sized">
                            {renderTemplate()}
                        </div>
                    </div>
                </div>

                {/* Mobile Toggle */}
                <div className="lg:hidden fixed bottom-6 right-6 z-50 no-print">
                    <button 
                    onClick={() => setMobilePreviewActive(!mobilePreviewActive)}
                    className={`${appMode === 'resume' ? 'bg-purple-600' : 'bg-blue-600'} text-white p-4 rounded-full shadow-lg`}
                    >
                    {mobilePreviewActive ? <Edit2 size={24} /> : <LayoutTemplate size={24} />}
                    </button>
                </div>
            </div>
        )}
      </main>

      {/* Print Hidden Container */}
      <div className="hidden print-only">
         <div id="print-container" className="w-full h-full bg-white">
            {renderTemplate()}
         </div>
      </div>
    </div>
  );
};

export default App;