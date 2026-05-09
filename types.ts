
export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  price: number;
}

export interface InvoiceData {
  id: string;
  date: string;
  dueDate: string;
  type: 'Invoice' | 'Quotation' | 'Credit Note';
  currency: string;
  taxRate: number;
  notes: string;
  watermark?: string;
  sender: {
    name: string;
    address: string;
    email: string;
    phone: string;
    logo?: string;
  };
  recipient: {
    name: string;
    address: string;
    email: string;
    phone: string;
    logo?: string;
  };
  items: LineItem[];
}

export enum TemplateType {
  MODERN = 'Modern',
  CLASSIC = 'Classic',
  MINIMAL = 'Minimal',
  MINIMALIST = 'Minimalist'
}

export enum ResumeTemplateType {
  MODERN = 'Modern',
  CLASSIC = 'Classic',
  TECH = 'Tech',
  EXECUTIVE = 'Executive',
  CREATIVE = 'Creative',
  SCHOLAR = 'Scholar',
  TIMELINE = 'Timeline',
  COMPACT = 'Compact',
  SWISS = 'Swiss',
  BOLD = 'Bold',
  STARTUP = 'Startup',
  ELEGANT = 'Elegant',
  DEVELOPER = 'Developer',
  NEON = 'Neon',
  MINIMAL = 'Minimal',
  CORPORATE = 'Corporate',
  DESIGNER = 'Designer',
  VIBRANT = 'Vibrant',
  MONOCHROME = 'Monochrome',
  JOURNAL = 'Journal',
  SIDEBAR_DARK = 'Sidebar Dark'
}

export interface TemplateProps {
  data: InvoiceData;
  subtotal: number;
  taxAmount: number;
  total: number;
}

// Resume Types
export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  useBullets?: boolean;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  year: string;
}

export interface ResumeData {
  personalInfo: {
    fullName: string;
    title: string;
    email: string;
    phone: string;
    address: string;
    website: string;
    summary: string;
    avatar?: string;
  };
  experience: Experience[];
  education: Education[];
  skills: string[]; // Comma separated string for simplicity in UI, split for render
}

export interface ResumeTemplateProps {
    data: ResumeData;
}

// Auth & User Types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  plan: 'free' | 'premium';
  role: 'user' | 'admin';
  joinedDate: string;
}

export interface SavedDocument {
  id: string;
  type: 'invoice' | 'resume';
  title: string;
  lastModified: string;
  data: InvoiceData | ResumeData;
}

export interface AdminStats {
  totalUsers: number;
  activePremium: number;
  activeFree: number;
  revenue: number;
}