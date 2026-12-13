'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { FaShareAlt, FaTimes, FaLink, FaCheck } from 'react-icons/fa';
import { SITE_URL } from '@/utils/constants';

export default function ShareDialog({ className = '' }) {
  const [open, setOpen] = useState(false);
  const [svg, setSvg] = useState('');
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const pathname = usePathname();
  const closeRef = useRef(null);
  const openerRef = useRef(null);
  const url = `${SITE_URL}${pathname === '/' ? '' : pathname}`;

  useEffect(() => {
    setCanShare(typeof navigator !== 'undefined' && !!navigator.share);
  }, []);

  useEffect(() => {
    if (!open) return;
    let alive = true;
    import('qrcode')
      .then((QR) => QR.toString(url, { type: 'svg', margin: 1, width: 208, color: { dark: '#0b1220', light: '#ffffff' } }))
      .then((out) => alive && setSvg(out))
      .catch(() => alive && setSvg(''));
    setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      alive = false;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, url]);

  const close = () => {
    setOpen(false);
    setCopied(false);
    openerRef.current?.focus();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      window.prompt('Copy this link:', url);
    }
  };

  return (
    <>
      <button
        ref={openerRef}
        type="button"
        onClick={() => setOpen(true)}
        className={`inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-cyan-400 transition-colors ${className}`}
      >
        <FaShareAlt className="w-3.5 h-3.5" /> Share
      </button>

      {open && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4" onClick={close}>
          <div className="absolute inset-0 bg-dark-950/80 backdrop-blur-sm" />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Share this portfolio"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-2xl border border-dark-700/60 bg-dark-900 p-6 shadow-2xl text-center"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-cyan-400"
            >
              <FaTimes />
            </button>
            <h2 className="text-lg font-bold text-white mb-1">Share this portfolio</h2>
            <p className="text-sm text-gray-400 mb-4">Scan with a phone camera, or copy the link.</p>
            <div
              className="mx-auto mb-4 w-[208px] h-[208px] rounded-xl bg-white overflow-hidden flex items-center justify-center"
              role="img"
              aria-label={`QR code for ${url}`}
            >
              {svg ? <div className="w-full h-full [&>svg]:w-full [&>svg]:h-full" dangerouslySetInnerHTML={{ __html: svg }} /> : <span className="text-xs text-gray-500">Loading…</span>}
            </div>
            <p className="text-xs text-gray-500 break-all mb-4">{url}</p>
            <div className="flex gap-2 justify-center">
              <button type="button" onClick={copy} className="btn-primary text-sm !px-5 !py-2.5 inline-flex items-center gap-2">
                {copied ? <FaCheck className="w-3.5 h-3.5" /> : <FaLink className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy link'}
              </button>
              {canShare && (
                <button
                  type="button"
                  onClick={() => navigator.share({ title: 'Jaswanth Ram Nagabhyrava | Data Analyst', url }).catch(() => {})}
                  className="text-sm px-5 py-2.5 rounded-lg border border-dark-700/60 text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors"
                >
                  More…
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
