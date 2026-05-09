import React from 'react';
import { TemplateProps } from '../../types';

export const MinimalTemplate: React.FC<TemplateProps> = ({ data, subtotal, taxAmount, total }) => {
  return (
    <div className="relative w-full h-full p-12 bg-white text-gray-900 font-sans flex flex-col">
      
       {/* Watermark */}
      {data.watermark && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
           <span className="text-[10rem] font-bold text-gray-100 opacity-50 transform -rotate-45 uppercase whitespace-nowrap select-none">
             {data.watermark}
           </span>
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-start mb-16 border-b border-gray-100 pb-8 relative z-10">
        <div className="flex flex-col">
          {data.sender.logo && (
             <img src={data.sender.logo} alt="Company Logo" className="h-14 w-auto object-contain mb-4 self-start" />
          )}
          <h1 className="text-3xl font-light tracking-tight text-gray-900 mb-4">{data.sender.name}</h1>
          <div className="text-sm text-gray-500 leading-relaxed">
            <p>{data.sender.address}</p>
            <p>{data.sender.email}</p>
            <p>{data.sender.phone}</p>
          </div>
        </div>
        <div className="text-right pt-2">
          <p className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-1">{data.type}</p>
          <p className="text-xl font-medium">{data.id}</p>
          <p className="text-sm text-gray-500 mt-1">{data.date}</p>
        </div>
      </div>

      {/* Recipient */}
      <div className="mb-16 relative z-10">
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Invoiced To</p>
        <h2 className="text-xl font-medium mb-2">{data.recipient.name}</h2>
        <div className="text-sm text-gray-500">
           <p>{data.recipient.address}</p>
           <p>{data.recipient.email}</p>
           <p>{data.recipient.phone}</p>
        </div>
      </div>

      {/* Items */}
      <div className="flex-grow relative z-10">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-100 text-xs text-gray-400 uppercase tracking-wider">
              <th className="py-3 font-medium">Description</th>
              <th className="py-3 text-right font-medium">Qty</th>
              <th className="py-3 text-right font-medium">Price</th>
              <th className="py-3 text-right font-medium">Total</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {data.items.map((item, i) => (
              <tr key={item.id || i} className="border-b border-gray-50 last:border-0">
                <td className="py-4 text-gray-900">{item.description}</td>
                <td className="py-4 text-right text-gray-500">{item.quantity}</td>
                <td className="py-4 text-right text-gray-500">{data.currency}{item.price.toFixed(2)}</td>
                <td className="py-4 text-right font-medium text-gray-900">
                  {data.currency}{(item.quantity * item.price).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="flex justify-end mt-8 border-t border-gray-100 pt-8 relative z-10">
        <div className="w-64 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Subtotal</span>
            <span className="font-medium">{data.currency}{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Tax ({data.taxRate}%)</span>
            <span className="font-medium">{data.currency}{taxAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-medium pt-3 border-t border-gray-100">
            <span>Total</span>
            <span>{data.currency}{total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-16 text-xs text-gray-400 relative z-10">
        <p>{data.notes}</p>
      </div>
    </div>
  );
};