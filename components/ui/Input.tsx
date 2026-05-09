import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, className, ...props }) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && <label className="text-xs font-bold text-gray-600 uppercase tracking-wider">{label}</label>}
      <input
        className={`bg-white text-gray-900 placeholder-gray-400 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm ${className}`}
        {...props}
      />
    </div>
  );
};

export const TextArea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }> = ({ label, className, ...props }) => {
    return (
      <div className="flex flex-col gap-1 w-full">
        {label && <label className="text-xs font-bold text-gray-600 uppercase tracking-wider">{label}</label>}
        <textarea
          className={`bg-white text-gray-900 placeholder-gray-400 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none shadow-sm ${className}`}
          rows={3}
          {...props}
        />
      </div>
    );
  };