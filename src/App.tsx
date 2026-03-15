import { useState, useEffect } from 'react';
import { Routes, Route, Link, NavLink, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Preise from './pages/Preise';
import FAQ from './pages/FAQ';
import UeberMich from './pages/UeberMich';
import Impressum from './pages/Impressum';
import Datenschutz from './pages/Datenschutz';
import NotFound from './pages/NotFound';
import CookieBanner, { resetCookieConsent } from './components/CookieBanner';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded uppercase tracking-wider text-sm ${isActive ? 'text-white' : 'hover:text-white'}`;

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dienstOpen, setDienstOpen] = useState(false);
  const [mobileDienstOpen, setMobileDienstOpen] = useState(false);
  const close = () => { setMenuOpen(false); setDienstOpen(false); setMobileDienstOpen(false); };
  const location = useLocation();

  // Scroll to hash element after navigation (e.g. /#standort from another page)
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      // Small delay to let the page render first
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location]);

  return (
    <div className="font-sans bg-black text-white selection:bg-primary selection:text-black">

      {/* Schema.org – Strukturierte Daten für Google */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BeautySalon",
        "name": "IS Beauty Studio",
        "alternateName": "IS Beauty Studio Hannover",
        "description": "Permanent Make-up Studio in Hannover – Microblading, Powder Brows, Lippenpigmentierung und Wimpernkranzverdichtung von zertifizierter PMU-Spezialistin Irina Schmidt.",
        "url": "https://isbeautystudio.de",
        "telephone": "+4915735235662",
        "email": "irinaswork@gmx.net",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Listerplatz 2",
          "addressLocality": "Hannover",
          "postalCode": "30163",
          "addressCountry": "DE"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 52.3376,
          "longitude": 9.8029
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "09:00",
          "closes": "18:00"
        },
        "priceRange": "€€",
        "image": "https://isbeautystudio.de/images/irina-portrait.jpg",
        "founder": {
          "@type": "Person",
          "name": "Irina Schmidt",
          "jobTitle": "PMU-Spezialistin & Visagistin"
        },
        "areaServed": {
          "@type": "City",
          "name": "Hannover"
        },
        "knowsAbout": ["Permanent Make-up", "Microblading", "Powder Brows", "Lippenpigmentierung", "Wimpernkranzverdichtung", "Eyeliner Schattierung"]
      })}} />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md text-primary border-b border-primary/20">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3" onClick={close}>
            <img src="/images/is-logo.png" alt="IS Beauty Studio Logo" className="h-11 w-auto" />
            <span style={{ fontFamily: '"Cormorant Garamond", serif' }} className="text-2xl md:text-3xl font-light tracking-widest uppercase text-primary">
              IS Beauty Studio
            </span>
          </Link>

          {/* Desktop-Navigation */}
          <nav className="hidden lg:flex space-x-8">
            <div className="relative">
              <button
                onClick={() => setDienstOpen(!dienstOpen)}
                className="transition-colors duration-200 cursor-pointer hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded uppercase tracking-wider text-sm flex items-center gap-1"
              >
                Dienstleistungen
                <svg className="w-3 h-3 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>
              {dienstOpen && (
              <div className="absolute top-full left-0 bg-black border border-primary/20 rounded-md py-2 min-w-[220px] shadow-xl z-50">
                <a href="/#augenbrauen" onClick={close} className="block px-5 py-2.5 text-xs uppercase tracking-wider text-primary hover:text-white hover:bg-white/5 transition-colors">Microblading</a>
                <a href="/#augenbrauen" onClick={close} className="block px-5 py-2.5 text-xs uppercase tracking-wider text-primary hover:text-white hover:bg-white/5 transition-colors">Pudrige Schattierung</a>
                <a href="/#augenbrauen" onClick={close} className="block px-5 py-2.5 text-xs uppercase tracking-wider text-primary hover:text-white hover:bg-white/5 transition-colors">Kombitechnik</a>
                <div className="border-t border-primary/20 my-1" />
                <a href="/#lippen" onClick={close} className="block px-5 py-2.5 text-xs uppercase tracking-wider text-primary hover:text-white hover:bg-white/5 transition-colors">Lippenpigmentierung</a>
                <div className="border-t border-primary/20 my-1" />
                <a href="/#wimpern" onClick={close} className="block px-5 py-2.5 text-xs uppercase tracking-wider text-primary hover:text-white hover:bg-white/5 transition-colors">Wimpernkranzverdichtung</a>
                <a href="/#wimpern" onClick={close} className="block px-5 py-2.5 text-xs uppercase tracking-wider text-primary hover:text-white hover:bg-white/5 transition-colors">Eyeliner Schattierung</a>
              </div>
              )}
            </div>
            <NavLink to="/ueber-mich" className={navLinkClass}>Über mich</NavLink>
            <NavLink to="/preise" className={navLinkClass}>Preise</NavLink>
            <NavLink to="/faq" className={navLinkClass}>FAQ</NavLink>
            <a href="/#standort" className="transition-colors duration-200 cursor-pointer hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded uppercase tracking-wider text-sm">Standort</a>
            <a href="https://wa.me/4915735235662" target="_blank" rel="noreferrer" className="transition-colors duration-200 cursor-pointer hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded uppercase tracking-wider text-sm">Kontakt</a>
          </nav>

          {/* Desktop: Jetzt buchen */}
          <a
            href="https://wa.me/4915735235662"
            target="_blank"
            rel="noreferrer"
            className="hidden lg:inline-block bg-primary text-black px-6 py-2 rounded-md hover:bg-primary/80 transition-colors duration-200 uppercase text-sm font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
          >
            Jetzt buchen
          </a>

          {/* Mobil: Hamburger-Button */}
          <button
            className="lg:hidden text-primary p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobil-Menü Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-black flex flex-col pt-20 pb-10 overflow-y-auto lg:hidden">
          <nav className="flex flex-col items-center justify-center flex-1 gap-2 px-6 py-8">

            {/* Dienstleistungen */}
            <button
              onClick={() => setMobileDienstOpen(!mobileDienstOpen)}
              className="text-xl uppercase tracking-widest font-light text-primary hover:text-white transition-colors py-2 flex items-center gap-2 cursor-pointer"
            >
              Dienstleistungen
              <svg className={`w-4 h-4 opacity-60 transition-transform duration-300 ${mobileDienstOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
            {mobileDienstOpen && (
              <div className="flex flex-col items-center gap-1">
                <a href="/#augenbrauen" onClick={close} className="text-lg font-light text-primary hover:text-white transition-colors py-2">Microblading</a>
                <a href="/#augenbrauen" onClick={close} className="text-lg font-light text-primary hover:text-white transition-colors py-2">Pudrige Schattierung</a>
                <a href="/#augenbrauen" onClick={close} className="text-lg font-light text-primary hover:text-white transition-colors py-2">Kombitechnik</a>
                <a href="/#lippen" onClick={close} className="text-lg font-light text-primary hover:text-white transition-colors py-2">Lippenpigmentierung</a>
                <a href="/#wimpern" onClick={close} className="text-lg font-light text-primary hover:text-white transition-colors py-2">Wimpernkranzverdichtung</a>
                <a href="/#wimpern" onClick={close} className="text-lg font-light text-primary hover:text-white transition-colors py-2">Eyeliner Schattierung</a>
              </div>
            )}

            <NavLink to="/ueber-mich" onClick={close} className="text-xl uppercase tracking-widest font-light text-primary hover:text-white transition-colors py-2">Über mich</NavLink>
            <NavLink to="/preise" onClick={close} className="text-xl uppercase tracking-widest font-light text-primary hover:text-white transition-colors py-2">Preise</NavLink>
            <NavLink to="/faq" onClick={close} className="text-xl uppercase tracking-widest font-light text-primary hover:text-white transition-colors py-2">FAQ</NavLink>
            <a href="/#standort" onClick={close} className="text-xl uppercase tracking-widest font-light text-primary hover:text-white transition-colors py-2">Standort</a>
            <a href="https://wa.me/4915735235662" target="_blank" rel="noreferrer" onClick={close} className="text-xl uppercase tracking-widest font-light text-primary hover:text-white transition-colors py-2">Kontakt</a>

            <div className="mt-8">
              <a
                href="https://wa.me/4915735235662"
                target="_blank"
                rel="noreferrer"
                onClick={close}
                className="inline-block bg-primary text-black px-10 py-4 rounded-md hover:bg-primary/80 transition-colors duration-200 uppercase text-sm font-medium cursor-pointer"
              >
                Jetzt buchen
              </a>
            </div>
          </nav>
        </div>
      )}

      {/* Seiteninhalt */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ueber-mich" element={<UeberMich />} />
        <Route path="/preise" element={<Preise />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/impressum" element={<Impressum />} />
        <Route path="/datenschutz" element={<Datenschutz />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* WhatsApp – auf allen Seiten */}
      <section className="py-16 bg-black text-primary border-t border-primary/20">
        <div className="container mx-auto px-4 text-center flex flex-col items-center">
          <svg className="w-12 h-12 mb-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
          <h3 className="text-2xl font-heading font-light mb-6">Fragen? Schreib uns direkt.</h3>
          <a
            href="https://wa.me/4915735235662"
            target="_blank"
            rel="noreferrer"
            aria-label="IS Beauty Studio auf WhatsApp kontaktieren"
            className="inline-block bg-primary text-black px-8 py-4 rounded-md hover:bg-primary/80 transition-colors duration-200 font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
          >
            Nachricht auf WhatsApp
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16 border-t border-primary/20">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h4 className="text-xl font-heading text-primary mb-6">IS Beauty Studio</h4>
            <p className="font-light text-gray-400 mb-2">Irina Schmidt</p>
            <p className="font-light text-gray-400 mb-2">Listerplatz 2</p>
            <p className="font-light text-gray-400">30163 Hannover</p>
          </div>
          <div className="flex flex-col space-y-3 font-light text-gray-400">
            <a href="/#augenbrauen" className="hover:text-primary transition-colors duration-200 cursor-pointer">Dienstleistungen</a>
            <Link to="/ueber-mich" className="hover:text-primary transition-colors duration-200 cursor-pointer">Über mich</Link>
            <Link to="/preise" className="hover:text-primary transition-colors duration-200 cursor-pointer">Preise</Link>
            <Link to="/faq" className="hover:text-primary transition-colors duration-200 cursor-pointer">FAQ</Link>
          </div>
          <div className="flex flex-col space-y-3 font-light text-gray-400">
            <Link to="/impressum" className="hover:text-primary transition-colors duration-200 cursor-pointer">Impressum</Link>
            <Link to="/datenschutz" className="hover:text-primary transition-colors duration-200 cursor-pointer">Datenschutz</Link>
            <button onClick={resetCookieConsent} className="text-left hover:text-primary transition-colors duration-200 cursor-pointer">Cookie-Einstellungen</button>
            <div className="pt-6">
              <a
                href="https://wa.me/4915735235662"
                target="_blank"
                rel="noreferrer"
                className="inline-block border border-primary text-primary px-6 py-2 rounded-md hover:bg-primary hover:text-black transition-colors duration-200 cursor-pointer"
              >
                Jetzt buchen
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Cookie-Banner */}
      <CookieBanner />

    </div>
  );
}
