'use client';

import { useEffect, useState } from 'react';
import { SKINS, getSkin, setSkin } from '@/utils/skin';

export default function StyleSwitch() {
  const [skin, setLocal] = useState('notebook');
  useEffect(() => {
    const sync = () => setLocal(getSkin());
    sync();
    window.addEventListener('portfolio:skin', sync);
    return () => window.removeEventListener('portfolio:skin', sync);
  }, []);
  return (
    <label className="inline-flex items-center gap-2 text-sm">
      <span>Style</span>
      <select
        value={skin}
        onChange={(e) => setSkin(e.target.value)}
        className="bg-transparent border border-dark-700/60 rounded px-2 py-1 text-sm text-gray-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-500"
      >
        {SKINS.map((s) => (
          <option key={s.id} value={s.id} className="bg-dark-900 text-white">{s.label}</option>
        ))}
      </select>
    </label>
  );
}
