'use client';

import { FaLeaf } from 'react-icons/fa';
import { usePrefs } from './Providers';

export default function CalmToggle({ className = '', label = false }) {
  const { calm, toggleCalm } = usePrefs();

  return (
    <button
      type="button"
      onClick={toggleCalm}
      aria-pressed={calm}
      aria-label={calm ? 'Calm mode is on. Turn off to restore animations' : 'Turn on calm mode to reduce motion'}
      title={calm ? 'Calm mode on (C)' : 'Calm mode: reduce motion (C)'}
      className={`flex items-center justify-center gap-2 rounded-lg border transition-colors ${
        calm ? 'text-cyan-400 border-cyan-500/40 bg-cyan-500/10' : 'text-gray-400 hover:text-cyan-400 border-dark-700/50'
      } ${label ? 'px-4 h-10 text-sm font-medium' : 'w-10 h-10'} ${className}`}
    >
      <FaLeaf className="w-4 h-4" />
      {label && <span>{calm ? 'Calm mode: on' : 'Calm mode'}</span>}
    </button>
  );
}
