import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[60] bg-black/95 backdrop-blur-md border-t border-primary/20 p-4 md:p-6">
      <div className="container mx-auto max-w-4xl flex flex-col md:flex-row items-start md:items-center gap-4">
        <div className="flex-1">
          <p className="text-sm font-light text-gray-300">
            Diese Website verwendet nur technisch notwendige Cookies für den Betrieb der Seite.
            Keine Marketing- oder Tracking-Cookies.{' '}
            <Link to="/datenschutz" className="text-primary hover:text-white transition-colors underline">
              Mehr erfahren
            </Link>
          </p>
        </div>
        <div className="flex gap-3 shrink-0">
          <button
            onClick={decline}
            className="px-5 py-2 border border-primary/40 text-primary rounded-md hover:bg-primary/10 transition-colors duration-200 text-sm cursor-pointer"
          >
            Ablehnen
          </button>
          <button
            onClick={accept}
            className="px-5 py-2 bg-primary text-black rounded-md hover:bg-primary/80 transition-colors duration-200 text-sm font-medium cursor-pointer"
          >
            Akzeptieren
          </button>
        </div>
      </div>
    </div>
  );
}

// Funktion um Cookie-Einstellungen zurückzusetzen (für Footer-Link)
export function resetCookieConsent() {
  localStorage.removeItem('cookie-consent');
  window.location.reload();
}
