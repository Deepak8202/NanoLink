import React from 'react';
import { CheckCircle2, X } from 'lucide-react';

export const Toast = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-4 duration-200">
      <div className="bg-gray-900 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-gray-800">
        <CheckCircle2 size={18} className="text-blue-400 shrink-0" />
        <span className="text-xs font-medium pr-2">{message}</span>
        <button
          type="button"
          onClick={onClose}
          className="text-gray-400 hover:text-white p-1 rounded-md transition-colors"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
};
