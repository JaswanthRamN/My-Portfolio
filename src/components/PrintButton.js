'use client';

import { FaPrint } from 'react-icons/fa';

export default function PrintButton({ className = '' }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={`print:hidden inline-flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-cyan-400 transition-colors ${className}`}
    >
      <FaPrint className="w-3.5 h-3.5" /> Print or save as PDF
    </button>
  );
}
