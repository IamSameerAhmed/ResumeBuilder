import React from 'react';
import { InvoiceData, LineItem } from '../types';
import { Input, TextArea } from './ui/Input';
import { Plus, Trash2, Upload, X } from 'lucide-react';
import { CURRENCIES } from '../constants';

interface InvoiceFormProps {
  data: InvoiceData;
  onChange: (data: InvoiceData) => void;
}

export const InvoiceForm: React.FC<InvoiceFormProps> = ({ data, onChange }) => {
  
  const updateSender = (field: keyof InvoiceData['sender'], value: string) => {
    onChange({ ...data, sender: { ...data.sender, [field]: value } });
  };

  const updateRecipient = (field: keyof InvoiceData['recipient'], value: string) => {
    onChange({ ...data, recipient: { ...data.recipient, [field]: value } });
  };

  const updateItem = (index: number, field: keyof LineItem, value: any) => {
    const newItems = [...data.items];
    newItems[index] = { ...newItems[index], [field]: value };
    onChange({ ...data, items: newItems });
  };

  const addItem = () => {
    const newItem: LineItem = {
      id: Date.now().toString(),
      description: '',
      quantity: 1,
      price: 0,
    };
    onChange({ ...data, items: [...data.items, newItem] });
  };

  const removeItem = (index: number) => {
    const newItems = data.items.filter((_, i) => i !== index);
    onChange({ ...data, items: newItems });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateSender('logo', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    updateSender('logo', '');
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Document Details */}
      <section className="space-y-4 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-bold text-gray-800 border-b pb-2 mb-4">Document Details</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">Type</label>
            <select 
              value={data.type} 
              onChange={(e) => onChange({...data, type: e.target.value as any})}
              className="bg-white text-gray-900 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Invoice">Invoice</option>
              <option value="Quotation">Quotation</option>
              <option value="Credit Note">Credit Note</option>
            </select>
          </div>
          <Input label="Invoice #" value={data.id} onChange={(e) => onChange({ ...data, id: e.target.value })} />
          <Input label="Date" type="date" value={data.date} onChange={(e) => onChange({ ...data, date: e.target.value })} />
          <Input label="Due Date" type="date" value={data.dueDate} onChange={(e) => onChange({ ...data, dueDate: e.target.value })} />
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">Currency</label>
             <select 
              value={data.currency} 
              onChange={(e) => onChange({...data, currency: e.target.value})}
              className="bg-white text-gray-900 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {CURRENCIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
          </div>
          <div className="col-span-2">
             <Input 
                label="Watermark Status (Optional)" 
                placeholder="e.g. PAID, DRAFT, VOID"
                value={data.watermark || ''} 
                onChange={(e) => onChange({ ...data, watermark: e.target.value })} 
             />
             <div className="flex gap-2 mt-2">
                {['PAID', 'PENDING', 'DRAFT', 'VOID'].map(status => (
                    <button 
                        key={status}
                        onClick={() => onChange({ ...data, watermark: status })}
                        className="text-xs px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded border border-gray-300 text-gray-600 transition-colors"
                    >
                        {status}
                    </button>
                ))}
                {data.watermark && (
                     <button 
                        onClick={() => onChange({ ...data, watermark: '' })}
                        className="text-xs px-2 py-1 bg-red-50 hover:bg-red-100 rounded border border-red-200 text-red-600 transition-colors"
                    >
                        Clear
                    </button>
                )}
             </div>
          </div>
        </div>
      </section>

      {/* From / To */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 border-b pb-2 mb-4">From (Sender)</h3>
          
          {/* Logo Upload */}
          <div className="mb-4">
            <label className="text-xs font-bold text-gray-600 uppercase tracking-wider block mb-2">Company Logo</label>
            <div className="flex items-center gap-4">
                {data.sender.logo ? (
                    <div className="relative w-16 h-16 border rounded overflow-hidden group">
                        <img src={data.sender.logo} alt="Logo" className="w-full h-full object-contain" />
                        <button 
                            onClick={removeLogo}
                            className="absolute inset-0 bg-black/50 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                            <X size={16} />
                        </button>
                    </div>
                ) : (
                    <div className="w-16 h-16 border-2 border-dashed border-gray-300 rounded flex items-center justify-center text-gray-400">
                        <Upload size={20} />
                    </div>
                )}
                <div className="flex-1">
                    <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleLogoUpload} 
                        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    />
                    <p className="text-xs text-gray-400 mt-1">Recommended: Square or landscape PNG/JPG</p>
                </div>
            </div>
          </div>

          <Input label="Company Name" value={data.sender.name} onChange={(e) => updateSender('name', e.target.value)} />
          <Input label="Email" value={data.sender.email} onChange={(e) => updateSender('email', e.target.value)} />
          <Input label="Address" value={data.sender.address} onChange={(e) => updateSender('address', e.target.value)} />
          <Input label="Phone" value={data.sender.phone} onChange={(e) => updateSender('phone', e.target.value)} />
        </div>
        <div className="space-y-4 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 border-b pb-2 mb-4">To (Client)</h3>
          <Input label="Client Name" value={data.recipient.name} onChange={(e) => updateRecipient('name', e.target.value)} />
          <Input label="Email" value={data.recipient.email} onChange={(e) => updateRecipient('email', e.target.value)} />
          <Input label="Address" value={data.recipient.address} onChange={(e) => updateRecipient('address', e.target.value)} />
          <Input label="Phone" value={data.recipient.phone} onChange={(e) => updateRecipient('phone', e.target.value)} />
        </div>
      </section>

      {/* Line Items */}
      <section className="space-y-4 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex justify-between items-center border-b pb-2 mb-4">
            <h3 className="text-lg font-bold text-gray-800">Line Items</h3>
            <button onClick={addItem} className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700">
                <Plus size={16} /> Add Item
            </button>
        </div>
        
        <div className="space-y-3">
          {data.items.map((item, index) => (
            <div key={item.id} className="flex gap-2 items-start p-3 bg-gray-50 rounded-md group hover:bg-gray-100 transition-colors">
              <div className="flex-grow">
                 <Input 
                    placeholder="Description" 
                    value={item.description} 
                    onChange={(e) => updateItem(index, 'description', e.target.value)} 
                    className="bg-white"
                 />
              </div>
              <div className="w-20">
                <Input 
                    type="number" 
                    placeholder="Qty" 
                    min="0"
                    value={item.quantity} 
                    onChange={(e) => updateItem(index, 'quantity', parseFloat(e.target.value))} 
                    className="bg-white text-right"
                />
              </div>
              <div className="w-28">
                <Input 
                    type="number" 
                    placeholder="Price" 
                    min="0"
                    step="0.01"
                    value={item.price} 
                    onChange={(e) => updateItem(index, 'price', parseFloat(e.target.value))} 
                    className="bg-white text-right"
                />
              </div>
              <button 
                onClick={() => removeItem(index)}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors mt-0.5"
                title="Remove Item"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Totals & Notes */}
      <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
                <TextArea label="Notes / Terms" value={data.notes} onChange={(e) => onChange({...data, notes: e.target.value})} />
            </div>
            <div className="space-y-4">
                <Input 
                    label="Tax Rate (%)" 
                    type="number" 
                    min="0" 
                    max="100" 
                    value={data.taxRate} 
                    onChange={(e) => onChange({...data, taxRate: parseFloat(e.target.value)})} 
                />
            </div>
         </div>
      </section>
    </div>
  );
};