import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';

export default function Datenschutz() {
  return (
    <div className="pt-20 min-h-screen bg-black text-white">
      <PageMeta
        title="Datenschutzerklärung – IS Beauty Studio Hannover"
        description="Datenschutzerklärung des IS Beauty Studio Hannover. Informationen zur Verarbeitung personenbezogener Daten gemäß DSGVO."
      />
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-heading font-light text-primary mb-4 text-center">Datenschutz</h1>
          <div className="text-center mb-16">
            <Link to="/" onClick={() => window.scrollTo(0, 0)} className="text-xs uppercase tracking-widest text-primary/50 hover:text-primary transition-colors duration-200">
              ← Zurück zur Startseite
            </Link>
          </div>

          <div className="space-y-10 text-gray-300 font-light leading-relaxed">

            <div>
              <h2 className="text-lg text-primary mb-4">1. Verantwortliche Stelle</h2>
              <p>Irina Schmidt<br />Kosmetik<br />Listerplatz 2<br />30163 Hannover<br />
                E-Mail: <a href="mailto:irinaswork@gmx.net" className="text-primary hover:text-white transition-colors">irinaswork@gmx.net</a><br />
                Telefon: <a href="tel:+4915735235662" className="text-primary hover:text-white transition-colors">+49 1573 5235662</a>
              </p>
            </div>

            <div>
              <h2 className="text-lg text-primary mb-4">2. Erhebung und Speicherung personenbezogener Daten</h2>
              <p>
                Beim Besuch dieser Website werden durch den Hosting-Anbieter automatisch Informationen in sogenannten Server-Log-Dateien gespeichert, die Ihr Browser automatisch übermittelt. Dies sind:
              </p>
              <ul className="list-disc list-inside mt-4 space-y-1">
                <li>Browsertyp und -version</li>
                <li>Verwendetes Betriebssystem</li>
                <li>Referrer-URL (die zuvor besuchte Seite)</li>
                <li>IP-Adresse des zugreifenden Rechners</li>
                <li>Uhrzeit der Serveranfrage</li>
              </ul>
              <p className="mt-4">
                Diese Daten sind nicht bestimmten Personen zuordenbar. Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen. Die Erfassung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem fehlerfreien Betrieb der Website).
              </p>
            </div>

            <div>
              <h2 className="text-lg text-primary mb-4">3. Kontakt über WhatsApp</h2>
              <p>
                Auf dieser Website bieten wir die Möglichkeit, uns über WhatsApp zu kontaktieren. WhatsApp ist ein Dienst der Meta Platforms Ireland Ltd. Wenn Sie uns über WhatsApp kontaktieren, werden Ihre Nachricht, Ihr Name und Ihre Telefonnummer an uns übermittelt und von WhatsApp verarbeitet.
              </p>
              <p className="mt-4">
                Bitte beachten Sie, dass WhatsApp Daten in die USA übermittelt. Weitere Informationen zum Datenschutz bei WhatsApp finden Sie in der {' '}
                <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noreferrer" className="text-primary hover:text-white transition-colors">Datenschutzerklärung von WhatsApp</a>.
              </p>
              <p className="mt-4">
                Die Nutzung von WhatsApp erfolgt auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO (Einwilligung). Sie können Ihre Einwilligung jederzeit widerrufen.
              </p>
            </div>

            <div>
              <h2 className="text-lg text-primary mb-4">4. Google Maps</h2>
              <p>
                Diese Website nutzt Google Maps zur Darstellung des Standorts. Beim Laden der Karte werden Daten an Google übermittelt. Anbieter ist die Google Ireland Limited. Weitere Informationen finden Sie in der {' '}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="text-primary hover:text-white transition-colors">Datenschutzerklärung von Google</a>.
              </p>
              <p className="mt-4">
                Die Nutzung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer ansprechenden Darstellung unseres Standorts).
              </p>
            </div>

            <div>
              <h2 className="text-lg text-primary mb-4">5. Cookies</h2>
              <p>
                Diese Website verwendet ausschließlich technisch notwendige Cookies, die für den Betrieb der Seite erforderlich sind (z. B. Cookie-Consent-Einstellung). Es werden keine Marketing- oder Tracking-Cookies eingesetzt.
              </p>
              <p className="mt-4">
                Technisch notwendige Cookies werden auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO gespeichert. Sie können Ihren Browser so einstellen, dass Sie über das Setzen von Cookies informiert werden und diese im Einzelfall ablehnen können.
              </p>
            </div>

            <div>
              <h2 className="text-lg text-primary mb-4">6. Lokale Schriftarten</h2>
              <p>
                Diese Website verwendet Schriftarten, die lokal auf dem Server gehostet werden. Es findet keine Verbindung zu externen Servern (z. B. Google Fonts) statt. Damit werden keine personenbezogenen Daten an Dritte übertragen.
              </p>
            </div>

            <div>
              <h2 className="text-lg text-primary mb-4">7. Ihre Rechte</h2>
              <p>Sie haben jederzeit das Recht auf:</p>
              <ul className="list-disc list-inside mt-4 space-y-1">
                <li>Auskunft über Ihre bei uns gespeicherten Daten (Art. 15 DSGVO)</li>
                <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
                <li>Löschung Ihrer Daten (Art. 17 DSGVO)</li>
                <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
                <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
                <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
              </ul>
              <p className="mt-4">
                Zur Ausübung Ihrer Rechte können Sie sich jederzeit an uns wenden unter: <a href="mailto:irinaswork@gmx.net" className="text-primary hover:text-white transition-colors">irinaswork@gmx.net</a>
              </p>
            </div>

            <div>
              <h2 className="text-lg text-primary mb-4">8. Beschwerderecht</h2>
              <p>
                Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde über die Verarbeitung Ihrer personenbezogenen Daten zu beschweren. Zuständige Aufsichtsbehörde ist die Landesbeauftragte für den Datenschutz Niedersachsen.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
