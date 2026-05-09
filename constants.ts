import { InvoiceData, ResumeData } from './types';

export const INITIAL_INVOICE: InvoiceData = {
  id: 'INV-001',
  date: new Date().toISOString().split('T')[0],
  dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  type: 'Invoice',
  currency: '$',
  taxRate: 10,
  notes: 'Thank you for your business. Payment is due within 30 days.',
  watermark: '',
  sender: {
    name: 'Acme Corp',
    address: '123 Innovation Dr, Tech City, TC 90210',
    email: 'billing@acme.com',
    phone: '+1 (555) 123-4567',
    logo: '',
  },
  recipient: {
    name: 'Client Company LLC',
    address: '456 Market St, Businessville, BV 10101',
    email: 'accounts@client.com',
    phone: '+1 (555) 987-6543',
  },
  items: [
    {
      id: '1',
      description: 'Web Development Services',
      quantity: 40,
      price: 150,
    },
    {
      id: '2',
      description: 'Server Setup & Configuration',
      quantity: 1,
      price: 500,
    },
  ],
};

export const INITIAL_RESUME: ResumeData = {
  personalInfo: {
    fullName: 'Alex Morgan',
    title: 'Senior Product Designer',
    email: 'alex.morgan@example.com',
    phone: '+1 (555) 012-3456',
    address: 'San Francisco, CA',
    website: 'www.alexmorgan.design',
    summary: 'Creative and detail-oriented Product Designer with over 5 years of experience in building user-centric digital products. Passionate about solving complex problems through elegant design solutions.',
    avatar: ''
  },
  experience: [
    {
      id: '1',
      company: 'TechFlow Solutions',
      position: 'Senior UI/UX Designer',
      startDate: '2021-03',
      endDate: '',
      current: true,
      description: 'Leading the design team in revamping the core product suite. Increased user engagement by 40% through intuitive interface improvements.'
    },
    {
      id: '2',
      company: 'Creative Pulse Agency',
      position: 'Product Designer',
      startDate: '2018-06',
      endDate: '2021-02',
      current: false,
      description: 'Collaborated with cross-functional teams to deliver high-quality web applications for fintech clients.'
    }
  ],
  education: [
    {
      id: '1',
      institution: 'Design Institute of California',
      degree: 'Bachelor of Arts in Interaction Design',
      year: '2018'
    }
  ],
  skills: ['Figma', 'React', 'TypeScript', 'User Research', 'Prototyping', 'Adobe CC', 'HTML/CSS']
};

export const CURRENCIES = [
  { label: 'USD ($)', value: '$' },
  { label: 'EUR (€)', value: '€' },
  { label: 'GBP (£)', value: '£' },
  { label: 'INR (₹)', value: '₹' },
  { label: 'JPY (¥)', value: '¥' },
  { label: 'CAD ($)', value: 'CA$' },
];