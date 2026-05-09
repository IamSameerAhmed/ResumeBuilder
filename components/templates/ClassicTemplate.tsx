import React from 'react';
import { TemplateProps } from '../../types';

export const ClassicTemplate: React.FC<TemplateProps> = ({ data, subtotal, taxAmount, total }) => {
  return (
    <div className="relative w-full h-full p-12 bg-white text-black font-serif flex flex-col">
      
       {/* Watermark */}
      {data.watermark && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
           <span className="text-[10rem] font-bold text-gray-200 opacity-50 transform -rotate-45 uppercase whitespace-nowrap select-none font-sans">
             {data.watermark}
           </span>
        </div>
      )}

      {/* Header */}
      <div className="text-center border-b-2 border-black pb-6 mb-8 flex flex-col items-center relative z-10">
        {data.sender.logo && (
             <img src={data.sender.logo} alt="Company Logo" className="h-20 w-auto object-contain mb-4" />
        )}
        <h1 className="text-3xl font-bold uppercase tracking-widest mb-2">{data.sender.name}</h1>
        <p className="text-sm italic">{data.sender.address} | {data.sender.phone}</p>
        <p className="text-sm italic">{data.sender.email}</p>
      </div>

      {/* Info Grid */}
      <div className="flex justify-between mb-8 relative z-10">
        <div className="w-1/2">
          <h3 className="font-bold uppercase text-sm border-b border-black inline-block mb-2">Recipient</h3>
          <p className="font-bold text-lg">{data.recipient.name}</p>
          <p>{data.recipient.address}</p>
          <p>{data.recipient.email}</p>
          <p>{data.recipient.phone}</p>
        </div>
        <div className="w-1/3 text-right">
          <h2 className="text-2xl font-bold mb-4">{data.type}</h2>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <span className="font-bold">Invoice #:</span>
            <span>{data.id}</span>
            <span className="font-bold">Date:</span>
            <span>{data.date}</span>
            <span className="font-bold">Due Date:</span>
            <span>{data.dueDate}</span>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="flex-grow relative z-10">
        <table className="w-full border-collapse border border-black mb-8">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-black p-2 text-left w-1/2">Description</th>
              <th className="border border-black p-2 text-right">Quantity</th>
              <th className="border border-black p-2 text-right">Unit Price</th>
              <th className="border border-black p-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((item, i) => (
              <tr key={item.id || i}>
                <td className="border border-black p-2">{item.description}</td>
                <td className="border border-black p-2 text-right">{item.quantity}</td>
                <td className="border border-black p-2 text-right">{data.currency}{item.price.toFixed(2)}</td>
                <td className="border border-black p-2 text-right font-bold">
                  {data.currency}{(item.quantity * item.price).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary */}
      <div className="flex justify-end relative z-10">
        <div className="w-1/3 border border-black p-4 bg-white">
          <div className="flex justify-between mb-2">
            <span>Subtotal:</span>
            <span>{data.currency}{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span>Tax ({data.taxRate}%):</span>
            <span>{data.currency}{taxAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t border-black pt-2">
            <span>TOTAL:</span>
            <span>{data.currency}{total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 text-sm text-center italic text-gray-600 relative z-10">
        <p>{data.notes}</p>
      </div>
    </div>
  );
};