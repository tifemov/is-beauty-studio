import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';

export default function Impressum() {
  return (
    <div className="pt-20 min-h-screen bg-black text-white">
      <PageMeta
        title="Impressum – IS Beauty Studio Hannover"
        description="Impressum des IS Beauty Studio Hannover. Inhaberin: Irina Schmidt, Listerplatz 2, 30163 Hannover."
      />
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-heading font-light text-primary mb-4 text-center">Impressum</h1>
          <div className="text-center mb-16">
            <Link to="/" onClick={() => window.scrollTo(0, 0)} className="text-xs uppercase tracking-widest text-primary/50 hover:text-primary transition-colors duration-200">
              ← Zurück zur Startseite
            </Link>
          </div>

          <div className="space-y-10 text-gray-300 font-light leading-relaxed">

            <div>
              <h2 className="text-xs uppercase tracking-[0.3em] text-primary/70 mb-4">Angaben gemäß § 5 TMG</h2>
              <p>Irina Schmidt<br />Kosmetik<br />Listerplatz 2<br />30163 Hannover</p>
            </div>

            <div>
              <h2 className="text-xs uppercase tracking-[0.3em] text-primary/70 mb-4">Kontakt</h2>
              <p>
                Telefon: <a href="tel:+4915735235662" className="text-primary hover:text-white transition-colors">+49 1573 5235662</a><br />
                E-Mail: <a href="mailto:irinaswork@gmx.net" className="text-primary hover:text-white transition-colors">irinaswork@gmx.net</a>
              </p>
            </div>

            <div>
              <h2 className="text-xs uppercase tracking-[0.3em] text-primary/70 mb-4">Steuernummer</h2>
              <p>24/141/16476</p>
              <p className="mt-2">Kleinunternehmerin gemäß § 19 UStG – es wird keine Umsatzsteuer ausgewiesen.</p>
            </div>

            <div>
              <h2 className="text-xs uppercase tracking-[0.3em] text-primary/70 mb-4">Berufsbezeichnung</h2>
              <p>Kosmetikerin / Permanent Make-up Artistin<br />Zertifiziert durch die Phi Brows Academy</p>
            </div>

            <div>
              <h2 className="text-xs uppercase tracking-[0.3em] text-primary/70 mb-4">Streitbeilegung</h2>
              <p>
                Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:
                {' '}<a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noreferrer" className="text-primary hover:text-white transition-colors break-all">https://ec.europa.eu/consumers/odr/</a>
              </p>
              <p className="mt-2">
                Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
