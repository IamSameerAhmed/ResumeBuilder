import React from 'react';
import { TemplateType, ResumeTemplateType } from '../types';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import { ModernTemplate } from './templates/ModernTemplate';
import { ClassicTemplate } from './templates/ClassicTemplate';
import { MinimalTemplate } from './templates/MinimalTemplate';
import { MinimalistTemplate } from './templates/MinimalistTemplate';
import { ModernResume } from './templates/resume/ModernResume';
import { ClassicResume } from './templates/resume/ClassicResume';
import { TechResume, ExecutiveResume, CreativeResume, ScholarResume, TimelineResume, CompactResume, SwissResume, BoldResume } from './templates/resume/ResumeVariants';
import { StartupResume, ElegantResume, DeveloperResume, NeonResume, MinimalResume, CorporateResume, DesignerResume, VibrantResume, MonochromeResume, JournalResume, SidebarDarkResume } from './templates/resume/ResumeVariants2';
import { INITIAL_INVOICE, INITIAL_RESUME } from '../constants';

interface TemplateGalleryProps {
  mode: 'invoice' | 'resume';
  onSelect: (template: any) => void;
  onBack: () => void;
}

const INVOICE_TEMPLATES = [
  {
    id: TemplateType.MODERN,
    name: 'Modern',
    description: 'Clean, professional design with a bold header.',
    features: ['Bold Header', 'Color Accents', 'Clean Grid']
  },
  {
    id: TemplateType.CLASSIC,
    name: 'Classic',
    description: 'Traditional serif typography for formal billing.',
    features: ['Serif Font', 'Formal Layout', 'Print Friendly']
  },
  {
    id: TemplateType.MINIMAL,
    name: 'Minimal',
    description: 'Elegant whitespace focusing on content.',
    features: ['Simple', 'Whitespace', 'Elegant']
  },
  {
    id: TemplateType.MINIMALIST,
    name: 'Minimalist',
    description: 'High-end aesthetic with sophisticated typography.',
    features: ['Ultra Clean', 'Big Type', 'Structured']
  }
];

const RESUME_TEMPLATES = [
    {
        id: ResumeTemplateType.MODERN,
        name: 'Modern',
        description: 'Contemporary split-column layout with photo header.',
        features: ['Photo Header', 'Split Layout', 'Clean']
    },
    {
        id: ResumeTemplateType.CLASSIC,
        name: 'Classic',
        description: 'Timeless single-column design using serif typography.',
        features: ['Formal', 'Serif', 'Text Heavy']
    },
    {
        id: ResumeTemplateType.TECH,
        name: 'Tech',
        description: 'Dark mode inspired design for developers.',
        features: ['Dark Theme', 'Monospace', 'Code Style']
    },
    {
        id: ResumeTemplateType.EXECUTIVE,
        name: 'Executive',
        description: 'Commanding header with a formal structure.',
        features: ['Header Bar', 'Professional', 'Structured']
    },
    {
        id: ResumeTemplateType.CREATIVE,
        name: 'Creative',
        description: 'Bold colors and sidebar for creative roles.',
        features: ['Colorful', 'High Contrast', 'Visual']
    },
    {
        id: ResumeTemplateType.SCHOLAR,
        name: 'Scholar',
        description: 'Academic focus perfect for CVs and research.',
        features: ['Academic', 'Education First', 'Serif']
    },
    {
        id: ResumeTemplateType.TIMELINE,
        name: 'Timeline',
        description: 'Visual timeline of your career progression.',
        features: ['Timeline Viz', 'Modern', 'Connected']
    },
    {
        id: ResumeTemplateType.COMPACT,
        name: 'Compact',
        description: 'Optimized to fit maximum info on one page.',
        features: ['Dense', 'One Page', 'Grid']
    },
    {
        id: ResumeTemplateType.SWISS,
        name: 'Swiss',
        description: 'Grid-based Helvetica style design.',
        features: ['Grid', 'Typography', 'Bold']
    },
    {
        id: ResumeTemplateType.BOLD,
        name: 'Bold',
        description: 'Massive typography for making a statement.',
        features: ['Big Type', 'High Impact', 'Minimal']
    },
    {
        id: ResumeTemplateType.STARTUP,
        name: 'Startup',
        description: 'Fun, rounded headers with bright colors.',
        features: ['Rounded', 'Friendly', 'Modern']
    },
    {
        id: ResumeTemplateType.ELEGANT,
        name: 'Elegant',
        description: 'Serif font with high-end, luxury spacing.',
        features: ['Serif', 'Luxury', 'Spaced']
    },
    {
        id: ResumeTemplateType.DEVELOPER,
        name: 'Developer',
        description: 'Looks like code execution for devs.',
        features: ['Code', 'Creative', 'Nerd']
    },
    {
        id: ResumeTemplateType.NEON,
        name: 'Neon',
        description: 'Dark mode with bright neon accents.',
        features: ['Neon', 'Dark Mode', 'Cyber']
    },
    {
        id: ResumeTemplateType.MINIMAL,
        name: 'Minimal',
        description: 'Bare bones typography focus.',
        features: ['Basic', 'Typography', 'White']
    },
    {
        id: ResumeTemplateType.CORPORATE,
        name: 'Corporate',
        description: 'Strict lines and hierarchy for enterprise.',
        features: ['Strict', 'Blue', 'Clear']
    },
    {
        id: ResumeTemplateType.DESIGNER,
        name: 'Designer',
        description: 'Giant brutalist graphics and unique layout.',
        features: ['Brutalist', 'Graphics', 'Bold']
    },
    {
        id: ResumeTemplateType.VIBRANT,
        name: 'Vibrant',
        description: 'Gradients and frosted glass effects.',
        features: ['Gradient', 'Sleek', 'Colors']
    },
    {
        id: ResumeTemplateType.MONOCHROME,
        name: 'Monochrome',
        description: 'Black and white maximalist.',
        features: ['Maximal', 'B&W', 'Borders']
    },
    {
        id: ResumeTemplateType.JOURNAL,
        name: 'Journal',
        description: 'Lined paper with editorial type style.',
        features: ['Lined', 'Unique', 'Editorial']
    },
    {
        id: ResumeTemplateType.SIDEBAR_DARK,
        name: 'Dark Sidebar',
        description: 'Two column layout with a dark sidebar.',
        features: ['Dark Sidebar', 'Professional', 'Two Column']
    }
];

// Mock data calculations for preview
const INVOICE_PREVIEW = INITIAL_INVOICE;
const SUBTOTAL = INVOICE_PREVIEW.items.reduce((acc, item) => acc + (item.quantity * item.price), 0);
const TAX = SUBTOTAL * (INVOICE_PREVIEW.taxRate / 100);
const TOTAL = SUBTOTAL + TAX;

const RESUME_PREVIEW = INITIAL_RESUME;

const TemplatePreview = ({ type, mode }: { type: string, mode: 'invoice' | 'resume' }) => {
    
    if (mode === 'invoice') {
        const props = { data: INVOICE_PREVIEW, subtotal: SUBTOTAL, taxAmount: TAX, total: TOTAL };
        switch (type) {
            case TemplateType.MODERN: return <ModernTemplate {...props} />;
            case TemplateType.CLASSIC: return <ClassicTemplate {...props} />;
            case TemplateType.MINIMAL: return <MinimalTemplate {...props} />;
            case TemplateType.MINIMALIST: return <MinimalistTemplate {...props} />;
            default: return null;
        }
    } else {
        const props = { data: RESUME_PREVIEW };
        switch (type) {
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
            default: return null;
        }
    }
}

export const TemplateGallery: React.FC<TemplateGalleryProps> = ({ mode, onSelect, onBack }) => {
  const templates = mode === 'invoice' ? INVOICE_TEMPLATES : RESUME_TEMPLATES;
  const title = mode === 'invoice' ? 'Choose invoice template' : 'Choose resume template';

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-8 px-4 md:py-16 md:px-6 relative">
      
      {/* Back Button */}
      <div className="absolute top-6 left-6 md:top-10 md:left-10 z-10">
        <button 
            onClick={onBack}
            className="flex items-center gap-2 text-gray-500 hover:text-slate-900 font-medium transition-colors bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm hover:shadow-md border border-gray-200"
        >
            <ArrowLeft size={18} />
            <span className="hidden sm:inline">Back to Home</span>
        </button>
      </div>

      <div className="text-center max-w-2xl mb-10 md:mb-16 mt-8 md:mt-0">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 md:mb-4 tracking-tight">{title}</h1>
        <p className="text-base md:text-lg text-gray-500">
          Select a design to start with. You can change it later or customize the details in the editor.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 max-w-7xl w-full">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => onSelect(template.id)}
            className="group relative flex flex-col bg-white rounded-2xl shadow-sm hover:shadow-2xl border border-gray-200 hover:border-blue-500 transition-all duration-300 overflow-hidden text-left"
          >
            {/* Visual Preview Container */}
            <div className="relative w-full h-64 sm:h-72 md:h-80 bg-gray-100 overflow-hidden border-b border-gray-100 group-hover:opacity-100 transition-opacity">
                {/* 
                   We scale the A4 sized component down to fit in the card.
                */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[210mm] min-h-[297mm] origin-top transform scale-[0.35] sm:scale-[0.4] md:scale-[0.45] shadow-lg pointer-events-none select-none bg-white">
                    <TemplatePreview type={template.id} mode={mode} />
                </div>
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-blue-900/0 group-hover:bg-blue-900/10 transition-colors duration-300"></div>
            </div>
            
            <div className="p-5 md:p-6 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-2">
                 <h3 className="text-lg md:text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {template.name}
                </h3>
              </div>
              
              <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                {template.description}
              </p>

              <div className="mt-auto space-y-2">
                 {template.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-medium text-gray-400">
                        <CheckCircle size={12} className="text-blue-500" />
                        {feature}
                    </div>
                 ))}
              </div>
            </div>

            <div className="absolute bottom-6 right-6">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                    Select
                </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};