'use client';

import dynamic from 'next/dynamic';

// Loaded after the page is interactive, so they do not add to the first load.
const ChatBot = dynamic(() => import('./ChatBot'), { ssr: false });
const CommandPalette = dynamic(() => import('./CommandPalette'), { ssr: false });

export default function Lazy() {
  return (
    <>
      <ChatBot />
      <CommandPalette />
    </>
  );
}
