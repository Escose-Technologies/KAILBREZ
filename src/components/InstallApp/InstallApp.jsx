import { useEffect, useState } from 'react';
import { FaDownload, FaTimes, FaShareSquare } from 'react-icons/fa';
import './InstallApp.css';

const DISMISS_KEY = 'kailbrez-install-dismissed';

const isIos = () =>
  /iphone|ipad|ipod/i.test(window.navigator.userAgent) && !window.MSStream;

const isStandalone = () =>
  window.matchMedia('(display-mode: standalone)').matches ||
  window.navigator.standalone === true;

const InstallApp = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [visible, setVisible] = useState(false);
  const [showIosHint, setShowIosHint] = useState(false);

  useEffect(() => {
    if (isStandalone()) return undefined;

    const onBeforeInstall = (event) => {
      event.preventDefault();
      setDeferredPrompt(event);
      if (!sessionStorage.getItem(DISMISS_KEY)) {
        setVisible(true);
      }
    };
    const onInstalled = () => {
      setVisible(false);
      setDeferredPrompt(null);
    };
    const onManualRequest = () => {
      if (isStandalone()) return;
      setShowIosHint(isIos());
      setVisible(true);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    window.addEventListener('kailbrez-install', onManualRequest);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
      window.removeEventListener('kailbrez-install', onManualRequest);
    };
  }, []);

  const dismiss = () => {
    sessionStorage.setItem(DISMISS_KEY, '1');
    setVisible(false);
  };

  const install = async () => {
    if (!deferredPrompt) {
      setShowIosHint(isIos());
      return;
    }
    deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setVisible(false);
    }
    setDeferredPrompt(null);
  };

  if (!visible) return null;

  return (
    <div className="install-banner" role="dialog" aria-label="Install KailBrez app">
      <img src="/icons/icon-192.png" alt="" width="48" height="48" />
      <div className="install-text">
        <strong>Install KailBrez App</strong>
        {showIosHint && !deferredPrompt ? (
          <span>
            Tap <FaShareSquare aria-hidden="true" /> Share, then <b>Add to Home Screen</b>.
          </span>
        ) : (
          <span>One-tap call, WhatsApp and enquiry from your home screen.</span>
        )}
      </div>
      {!showIosHint && (
        <button type="button" className="install-btn" onClick={install}>
          <FaDownload aria-hidden="true" /> Install
        </button>
      )}
      <button type="button" className="install-close" onClick={dismiss} aria-label="Not now">
        <FaTimes aria-hidden="true" />
      </button>
    </div>
  );
};

export default InstallApp;
