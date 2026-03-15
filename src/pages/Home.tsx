const BeforeAfterSection = ({
  imageSrc,
  imageAlt,
  headline,
  text,
  ctaText,
  imageLeft = false,
  bgColor = "bg-white",
  textColor = "text-black",
  headlineColor = "text-primary",
}: {
  imageSrc: string;
  imageAlt: string;
  headline: string;
  text: React.ReactNode;
  ctaText: string;
  imageLeft?: boolean;
  bgColor?: string;
  textColor?: string;
  headlineColor?: string;
}) => {
  const imgBlock = (
    <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 lg:p-24">
      <div className="relative w-full rounded-[2rem] overflow-hidden h-[65vh] md:h-[75vh] max-h-[800px]">
        <img src={imageSrc} alt={imageAlt} loading="lazy" className="w-full h-full object-cover" />
        <div className="absolute top-4 left-4">
          <span className="text-[0.6rem] font-light tracking-[0.3em] uppercase text-white bg-black/50 px-3 py-1 rounded-full backdrop-blur-sm">Vorher</span>
        </div>
        <div className="absolute bottom-4 left-4">
          <span className="text-[0.6rem] font-light tracking-[0.3em] uppercase text-white bg-black/50 px-3 py-1 rounded-full backdrop-blur-sm">Nachher</span>
        </div>
      </div>
    </div>
  );

  return (
    <section className={`flex flex-col md:flex-row min-h-[80vh] ${bgColor} ${textColor}`}>
      {imageLeft && imgBlock}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 lg:p-24">
        <div className="max-w-xl">
          <h2 className={`text-4xl md:text-5xl mb-6 font-heading font-light ${headlineColor}`}>{headline}</h2>
          <div className="space-y-4 mb-10 text-lg font-light leading-relaxed">{text}</div>
          <a href="https://wa.me/4915735235662" target="_blank" rel="noreferrer"
            className="inline-block px-8 py-4 rounded-md transition-colors duration-200 font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-black bg-black text-white hover:bg-gray-800">
            {ctaText}
          </a>
        </div>
      </div>
      {!imageLeft && imgBlock}
    </section>
  );
};

const SplitSection = ({
  imageSrc,
  imageAlt,
  headline,
  text,
  ctaText,
  imageLeft = false,
  bgColor = "bg-white",
  textColor = "text-black",
  headlineColor = "text-primary",
  imageClass = "w-full h-[65vh] md:h-[75vh] max-h-[800px] object-cover rounded-[2rem]",
  imageStyle,
}: {
  imageSrc: string;
  imageAlt: string;
  headline: string;
  text: React.ReactNode;
  ctaText: string;
  imageLeft?: boolean;
  bgColor?: string;
  textColor?: string;
  headlineColor?: string;
  imageClass?: string;
  imageStyle?: React.CSSProperties;
}) => {
  return (
    <section className={`flex flex-col md:flex-row min-h-[80vh] ${bgColor} ${textColor}`}>
      {imageLeft && (
        <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 lg:p-24">
          <img src={imageSrc} alt={imageAlt} loading="lazy" className={imageClass} style={imageStyle} referrerPolicy="no-referrer" />
        </div>
      )}
      <div className={`w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 lg:p-24 ${!imageLeft ? 'order-2 md:order-1' : ''}`}>
        <div className="max-w-xl">
          <h2 className={`text-4xl md:text-5xl mb-6 font-heading font-light ${headlineColor}`}>{headline}</h2>
          <div className="space-y-4 mb-10 text-lg font-light leading-relaxed">{text}</div>
          <a href="https://wa.me/4915735235662" target="_blank" rel="noreferrer"
            className="inline-block px-8 py-4 rounded-md transition-colors duration-200 font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-black bg-black text-white hover:bg-gray-800">
            {ctaText}
          </a>
        </div>
      </div>
      {!imageLeft && (
        <div className="w-full md:w-1/2 order-1 md:order-2 flex items-center justify-center p-8 md:p-16 lg:p-24">
          <img src={imageSrc} alt={imageAlt} loading="lazy" className={imageClass} style={imageStyle} referrerPolicy="no-referrer" />
        </div>
      )}
    </section>
  );
};

import PageMeta from '../components/PageMeta';

export default function Home() {
  return (
    <>
      <PageMeta
        title="IS Beauty Studio | Permanent Make-up & Microblading Hannover"
        description="IS Beauty Studio von Irina Schmidt in Hannover – Permanent Make-up, Microblading, Powder Brows, Lippenpigmentierung und Wimpernkranzverdichtung. Jetzt Termin buchen!"
      />
      {/* Hero */}
      <section className="pt-20 flex flex-col md:flex-row min-h-screen bg-black text-white relative">
        {/* Text – auf Handy unten, auf Desktop links */}
        <div className="w-full md:w-1/2 order-2 md:order-1 flex items-center justify-center p-8 md:p-16 lg:p-24">
          <div className="max-w-xl">
            <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 font-heading font-light text-primary">
              Deine Schönheit, dauerhaft in Szene gesetzt.
            </h1>
            <p className="text-xl mb-10 font-light leading-relaxed text-gray-300">
              IS Beauty Studio von Irina Schmidt – am Listerplatz 2 in Hannover.
              Spezialisiert auf Permanent Make-up, Microblading und feine Pigmentierungen,
              die deinen Alltag erleichtern und deinen natürlichen Ausdruck unterstreichen.
            </p>
            <a href="https://wa.me/4915735235662" target="_blank" rel="noreferrer"
              className="inline-block bg-primary text-black px-8 py-4 rounded-md hover:bg-primary/80 transition-colors duration-200 text-lg font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary">
              Jetzt buchen
            </a>
          </div>
        </div>
        {/* Bild – auf Handy oben, auf Desktop rechts */}
        <div className="w-full md:w-1/2 order-1 md:order-2 flex items-center justify-center p-8 md:p-16 lg:p-24">
          <img src="/images/irina-portrait.jpg" alt="Irina Schmidt – Inhaberin IS Beauty Studio Hannover"
            className="w-full h-[50vh] md:h-[75vh] max-h-[800px] object-cover rounded-[2rem]"
            style={{ objectPosition: 'center 20%' }} referrerPolicy="no-referrer" />
        </div>

        {/* Scroll-Pfeil */}
        <a href="/#augenbrauen" aria-label="Nach unten scrollen"
          className="absolute bottom-6 left-1/2 -translate-x-1/2">
          <svg className="w-6 h-6 text-primary animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
          </svg>
        </a>
      </section>

      {/* Augenbrauen */}
      <div id="augenbrauen">
        <BeforeAfterSection
          imageSrc="/images/WhatsApp%20Image%202026-03-09%20at%2017.40.31.jpeg"
          imageAlt="Augenbrauen – Microblading und Schattierung bei IS Beauty Studio Hannover"
          headline="Augenbrauen-Behandlungen"
          text={
            <>
              <p>
                <strong>Microblading</strong><br/>
                Die asiatische Handmethode für täuschend echte Augenbrauen. Feinste Härchen werden direkt in die Haut eingezeichnet – individuell abgestimmt auf Form, Farbe und Gesichtszüge.
              </p>
              <p>
                <strong>Pudrige Schattierung</strong><br/>
                Maschinell gesetzte Farbpunkte erzeugen einen weichen, gepuderten Brauenlook – gleichmäßig, symmetrisch und natürlich. Ideal für alle, die ein sanftes Finish bevorzugen.
              </p>
              <p>
                <strong>Kombitechnik</strong><br/>
                Härchen-Zeichnung und Schattierung in Einem. Das Ergebnis: strukturierte, voluminöse Augenbrauen mit echter Tiefe – der Look, der alles kann.
              </p>
            </>
          }
          ctaText="Augenbrauen-Termin buchen"
          imageLeft={true}
          bgColor="bg-white"
          textColor="text-black"
          headlineColor="text-primary"
        />
      </div>

      {/* Lippenpigmentierung */}
      <div id="lippen">
      <SplitSection
        imageSrc="/images/lips-pmu.jpg"
        imageAlt="Lippenpigmentierung Ergebnis – IS Beauty Studio Hannover"
        headline="Lippenpigmentierung"
        text={
          <>
            <p>
              Ungleichmäßige Konturen, blasse Farbe oder eine schwer erkennbare Lippenform – eine Lippenpigmentierung schafft dauerhaft Abhilfe. Die Lippen werden klarer definiert, die Farbe harmonischer und das Gesamtbild ausgeglichener.
            </p>
            <p>
              In einem persönlichen Gespräch wählen wir gemeinsam den Farbton und die Form, die am besten zu dir passen. Das Ergebnis: volle, ausdrucksstarke Lippen – ganz ohne Lippenstift.
            </p>
          </>
        }
        ctaText="Lippenpigmentierung buchen"
        imageLeft={false}
        bgColor="bg-primary"
        textColor="text-black"
        headlineColor="text-black"
        imageClass="w-full h-[50vh] md:h-[75vh] max-h-[800px] object-cover rounded-[2rem]"
        imageStyle={{ objectPosition: 'center top' }}
      />
      </div>

      {/* Wimpernkranz & Eyeliner */}
      <div id="wimpern">
      <BeforeAfterSection
        imageSrc="/images/WhatsApp%20Image%202026-03-09%20at%2018.21.48.jpeg"
        imageAlt="Wimpernkranz und Eyeliner Schattierung – IS Beauty Studio Hannover"
        headline="Wimpernkranz & Eyeliner"
        text={
          <>
            <p>
              <strong>Wimpernkranzverdichtung</strong><br/>
              Eine feine Pigmentierung entlang der Wimpernlinie lässt die Augen dichter, ausdrucksstärker und tiefer wirken – ohne sichtbaren Eyeliner. Der Blick wird betont, der Effekt bleibt natürlich.
            </p>
            <p>
              <strong>Eyeliner Schattierung</strong><br/>
              Eine weiche, schattierte Eyelinerlinie gibt den Augen mehr Kontur und Ausdruck. Morgens aufwachen und bereits fertig aussehen – diese Technik macht es möglich.
            </p>
          </>
        }
        ctaText="Termin vereinbaren"
        imageLeft={true}
        bgColor="bg-white"
        textColor="text-black"
        headlineColor="text-primary"
      />
      </div>

      {/* Warum IS Beauty Studio */}
      <section className="py-24 bg-primary text-black">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-4xl md:text-5xl mb-10 font-heading font-light text-black">
            Worauf du bei einem guten Studio achten solltest
          </h2>
          <p className="text-xl mb-8 font-light">
            Ein Studio, dem du dein Gesicht anvertraust, sollte diese Punkte erfüllen:
          </p>
          <ol className="space-y-4 mb-12 text-lg font-light list-decimal list-inside text-left inline-block">
            <li>Nachgewiesene Ausbildung und Erfahrung der Artistin</li>
            <li>Hygienische Arbeitsweise und gepflegte Räumlichkeiten</li>
            <li>Transparente Aufklärung über Ablauf, Risiken und Nachsorge</li>
            <li>Eine ehrliche Beratung, die deine Wünsche in den Vordergrund stellt</li>
          </ol>
          <p className="text-xl mb-12 font-light">
            Im IS Beauty Studio am Listerplatz 2 in Hannover findest du genau das –
            und eine Artistin, die mit echter Leidenschaft arbeitet.<br/>
            Überzeug dich selbst.
          </p>
          <a href="https://wa.me/4915735235662" target="_blank" rel="noreferrer"
            className="inline-block bg-black text-white px-8 py-4 rounded-md hover:bg-gray-800 transition-colors duration-200 text-lg font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-black">
            Termin bei IS Beauty Studio buchen
          </a>
        </div>
      </section>

      {/* Standort */}
      <section id="standort" className="py-20 bg-black border-t border-primary/20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Wo du uns findest</p>
            <h2 className="text-4xl md:text-5xl font-heading font-light text-white mb-4">
              Standort
            </h2>
            <p className="text-gray-400 font-light">IS Beauty Studio · Listerplatz 2 · 30163 Hannover</p>
          </div>

          {/* Karte */}
          <div className="rounded-lg overflow-hidden border border-primary/20 mb-10" style={{ height: '420px' }}>
            <iframe
              title="IS Beauty Studio auf Google Maps"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              src="https://maps.google.com/maps?q=Listerplatz+2,+30163+Hannover,+Germany&t=&z=17&ie=UTF8&iwloc=&output=embed"
            />
          </div>

          {/* Button */}
          <div className="text-center">
            <a
              href="https://www.google.com/maps?q=Listerplatz+2,+30163+Hannover"
              target="_blank"
              rel="noreferrer"
              className="inline-block border border-primary text-primary px-8 py-3 rounded-md hover:bg-primary hover:text-black transition-colors duration-200 uppercase tracking-wider text-sm"
            >
              In Google Maps öffnen
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
