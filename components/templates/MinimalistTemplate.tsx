import React from 'react';
import { TemplateProps } from '../../types';

export const MinimalistTemplate: React.FC<TemplateProps> = ({ data, subtotal, taxAmount, total }) => {
  return (
    <div className="relative w-full h-full p-16 bg-white text-slate-800 font-sans flex flex-col">
       {/* Watermark */}
      {data.watermark && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
           <span className="text-[10rem] font-bold text-gray-100 opacity-60 transform -rotate-45 uppercase whitespace-nowrap select-none">
             {data.watermark}
           </span>
        </div>
      )}

      {/* Top Bar: Type and ID */}
      <div className="flex justify-between items-start mb-20 relative z-10">
         <div className="flex items-center gap-6">
             {data.sender.logo && (
                 <img src={data.sender.logo} alt="Company Logo" className="h-12 w-auto object-contain grayscale" />
             )}
             <h1 className="text-sm font-bold tracking-[0.2em] uppercase text-gray-400 pt-1">{data.type}</h1>
         </div>
         <div className="text-right">
            <span className="block text-sm font-bold tracking-[0.2em] uppercase text-gray-400">No.</span>
            <span className="block text-xl font-light">{data.id}</span>
         </div>
      </div>

      {/* Addresses */}
      <div className="grid grid-cols-2 gap-12 mb-20 relative z-10">
        <div>
           <span className="block text-xs font-bold tracking-wider uppercase text-gray-400 mb-4">From</span>
           <h2 className="text-lg font-semibold mb-2">{data.sender.name}</h2>
           <div className="text-sm text-gray-500 leading-relaxed">
             <p>{data.sender.address}</p>
             <p>{data.sender.email}</p>
             <p>{data.sender.phone}</p>
           </div>
        </div>
        <div>
           <span className="block text-xs font-bold tracking-wider uppercase text-gray-400 mb-4">To</span>
           <h2 className="text-lg font-semibold mb-2">{data.recipient.name}</h2>
           <div className="text-sm text-gray-500 leading-relaxed">
             <p>{data.recipient.address}</p>
             <p>{data.recipient.email}</p>
             <p>{data.recipient.phone}</p>
           </div>
        </div>
      </div>

      {/* Dates */}
      <div className="flex gap-16 mb-20 relative z-10">
         <div>
            <span className="block text-xs font-bold tracking-wider uppercase text-gray-400 mb-1">Issued</span>
            <span className="text-sm">{data.date}</span>
         </div>
         <div>
            <span className="block text-xs font-bold tracking-wider uppercase text-gray-400 mb-1">Due</span>
            <span className="text-sm">{data.dueDate}</span>
         </div>
      </div>

      {/* Line Items */}
      <div className="flex-grow relative z-10">
         <div className="mb-4 text-xs font-bold tracking-wider uppercase text-gray-400 grid grid-cols-12 gap-4 pb-2 border-b border-gray-100">
            <div className="col-span-6">Description</div>
            <div className="col-span-2 text-right">Qty</div>
            <div className="col-span-2 text-right">Price</div>
            <div className="col-span-2 text-right">Total</div>
         </div>
         <div className="space-y-4">
            {data.items.map((item, i) => (
               <div key={item.id || i} className="grid grid-cols-12 gap-4 text-sm py-2 border-b border-gray-50 last:border-0">
                  <div className="col-span-6 font-medium">{item.description}</div>
                  <div className="col-span-2 text-right text-gray-500">{item.quantity}</div>
                  <div className="col-span-2 text-right text-gray-500">{data.currency}{item.price.toFixed(2)}</div>
                  <div className="col-span-2 text-right">{data.currency}{(item.quantity * item.price).toFixed(2)}</div>
               </div>
            ))}
         </div>
      </div>

      {/* Totals - Big Typography */}
      <div className="mt-12 pt-12 border-t border-gray-100 flex flex-col items-end relative z-10">
         <div className="w-full md:w-1/2 flex justify-between mb-2 text-sm">
            <span className="text-gray-500">Subtotal</span>
            <span>{data.currency}{subtotal.toFixed(2)}</span>
         </div>
         <div className="w-full md:w-1/2 flex justify-between mb-6 text-sm">
            <span className="text-gray-500">Tax ({data.taxRate}%)</span>
            <span>{data.currency}{taxAmount.toFixed(2)}</span>
         </div>
         <div className="w-full md:w-1/2 flex justify-between items-baseline pt-6 border-t border-black">
            <span className="text-sm font-bold tracking-wider uppercase">Total Due</span>
            <span className="text-4xl font-light">{data.currency}{total.toFixed(2)}</span>
         </div>
      </div>
      
       {/* Notes */}
      <div className="mt-20 text-xs text-gray-400 max-w-md relative z-10">
         <p>{data.notes}</p>
      </div>
    </div>
  );
};