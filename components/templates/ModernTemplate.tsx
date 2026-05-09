import React from 'react';
import { TemplateProps } from '../../types';

export const ModernTemplate: React.FC<TemplateProps> = ({ data, subtotal, taxAmount, total }) => {
  return (
    <div className="relative w-full h-full p-10 bg-white text-slate-800 flex flex-col font-sans">
      
      {/* Watermark */}
      {data.watermark && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
           <span className="text-[10rem] font-black text-gray-200 opacity-50 transform -rotate-45 uppercase whitespace-nowrap select-none">
             {data.watermark}
           </span>
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-start mb-12 relative z-10">
        <div className="flex flex-col gap-4">
          {data.sender.logo && (
             <img src={data.sender.logo} alt="Company Logo" className="h-16 w-auto object-contain self-start" />
          )}
          <div>
            <h1 className="text-4xl font-extrabold text-blue-600 tracking-tight">{data.sender.name}</h1>
            <div className="mt-4 text-sm text-gray-500 space-y-1">
                <p>{data.sender.address}</p>
                <p>{data.sender.email}</p>
                <p>{data.sender.phone}</p>
            </div>
          </div>
        </div>
        <div className="text-right">
          <h2 className="text-6xl font-black text-gray-100 uppercase tracking-wider">{data.type}</h2>
          <div className="mt-4 flex flex-col gap-2 items-end">
            <div className="flex gap-4 border-b border-gray-100 pb-1">
              <span className="font-bold text-gray-400">#</span>
              <span className="font-medium">{data.id}</span>
            </div>
            <div className="flex gap-4 border-b border-gray-100 pb-1">
              <span className="font-bold text-gray-400">Date</span>
              <span className="font-medium">{data.date}</span>
            </div>
            <div className="flex gap-4 border-b border-gray-100 pb-1">
              <span className="font-bold text-gray-400">Due</span>
              <span className="font-medium">{data.dueDate}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bill To */}
      <div className="mb-12 bg-gray-50 p-6 rounded-lg border-l-4 border-blue-500 relative z-10">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Bill To</h3>
        <p className="text-xl font-bold text-gray-900">{data.recipient.name}</p>
        <div className="text-sm text-gray-600 mt-2 space-y-1">
          <p>{data.recipient.address}</p>
          <p>{data.recipient.email}</p>
          <p>{data.recipient.phone}</p>
        </div>
      </div>

      {/* Items Table */}
      <div className="flex-grow relative z-10">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b-2 border-gray-800">
              <th className="py-3 font-bold uppercase text-xs tracking-wider">Item Description</th>
              <th className="py-3 text-right font-bold uppercase text-xs tracking-wider w-20">Qty</th>
              <th className="py-3 text-right font-bold uppercase text-xs tracking-wider w-32">Price</th>
              <th className="py-3 text-right font-bold uppercase text-xs tracking-wider w-32">Total</th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((item, i) => (
              <tr key={item.id || i} className="border-b border-gray-200">
                <td className="py-4 text-sm font-medium">{item.description}</td>
                <td className="py-4 text-right text-sm text-gray-600">{item.quantity}</td>
                <td className="py-4 text-right text-sm text-gray-600">{data.currency}{item.price.toFixed(2)}</td>
                <td className="py-4 text-right text-sm font-bold text-gray-900">
                  {data.currency}{(item.quantity * item.price).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="flex justify-end mt-8 relative z-10">
        <div className="w-1/2">
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="font-medium text-gray-500">Subtotal</span>
            <span className="font-bold text-gray-900">{data.currency}{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="font-medium text-gray-500">Tax ({data.taxRate}%)</span>
            <span className="font-bold text-gray-900">{data.currency}{taxAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-4 text-xl">
            <span className="font-bold text-blue-600">Total</span>
            <span className="font-bold text-blue-600">{data.currency}{total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Footer / Notes */}
      <div className="mt-12 pt-8 border-t border-gray-200 relative z-10">
        <h4 className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-2">Notes</h4>
        <p className="text-sm text-gray-600 leading-relaxed">{data.notes}</p>
      </div>
    </div>
  );
};