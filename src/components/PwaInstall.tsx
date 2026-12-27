import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Download, X } from 'lucide-react';

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

const DISMISS_KEY = 'cmh-pwa-banner-dismissed';

const isStandalone = () =>
  window.matchMedia('(display-mode: standalone)').matches || (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

const isIos = () => /iphone|ipad|ipod/i.test(window.navigator.userAgent);

export const usePwaInstall = () => {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [ios, setIos] = useState(false);

  useEffect(() => {
    setInstalled(isStandalone());
    setIos(isIos());
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferred) return false;
    await deferred.prompt();
    const choice = await deferred.userChoice;
    setDeferred(null);
    return choice.outcome === 'accepted';
  };

  return { deferred, installed, ios, canPrompt: !!deferred, install };
};

export const PwaInstallButton: React.FC<{ className?: string }> = ({ className }) => {
  const { installed, ios, canPrompt, install } = usePwaInstall();
  const [hint, setHint] = useState('');

  if (installed) {
    return <p className="text-sm text-gray-600">Coffee Machines Hub is already installed on this device.</p>;
  }

  const onClick = async () => {
    if (canPrompt) {
      await install();
      return;
    }
    setHint(ios
      ? 'On iPhone or iPad, tap Share, then Add to Home Screen.'
      : 'Use the browser menu and choose Install app or Add to Home Screen.');
  };

  return (
    <div className={className}>
      <button type="button" onClick={onClick} className="inline-flex items-center gap-2 bg-nomad-black text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-nomad-gold">
        <Download size={16} /> Add to Home Screen
      </button>
      {hint && <p className="text-sm text-gray-600 mt-3">{hint}</p>}
    </div>
  );
};

export const PwaInstallBanner: React.FC = () => {
  const { installed, ios, canPrompt, install } = usePwaInstall();
  const { pathname } = useLocation();
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    try {
      if (localStorage.getItem(DISMISS_KEY) === '1') return;
    } catch { /* ignore */ }
    if (!installed && (canPrompt || ios)) setHidden(false);
  }, [installed, canPrompt, ios]);

  if (hidden || installed || pathname === '/machine-care-tracker') return null;

  const dismiss = () => {
    setHidden(true);
    try { localStorage.setItem(DISMISS_KEY, '1'); } catch { /* ignore */ }
  };

  return (
    <div className="fixed bottom-24 left-4 right-4 md:left-auto md:right-6 md:w-96 z-[90] bg-nomad-black text-white rounded-2xl shadow-xl p-4 flex gap-3 items-start">
      <div className="flex-1">
        <p className="text-sm font-semibold mb-1">Install Coffee Machines Hub</p>
        <p className="text-xs text-white/70 mb-3">{ios ? 'Add CMH to your home screen for quicker café tools.' : 'Install the CMH web app for spare parts, care guides and the machine tracker.'}</p>
        <button
          type="button"
          onClick={async () => {
            if (canPrompt) await install();
            dismiss();
          }}
          className="text-[10px] font-bold uppercase tracking-widest bg-nomad-gold px-3 py-2 rounded-full"
        >
          {canPrompt ? 'Install' : 'Add to Home Screen'}
        </button>
      </div>
      <button type="button" onClick={dismiss} aria-label="Dismiss install prompt" className="text-white/60 hover:text-white"><X size={16} /></button>
    </div>
  );
};
