import PageMeta from '../components/PageMeta';

export default function Preise() {
  const priceItem = (name: string, description: string, price: string) => (
    <div className="flex justify-between items-start border-b border-primary/20 pb-6">
      <div>
        <p className="text-lg font-light">{name}</p>
        <p className="text-sm text-gray-400 font-light mt-1">{description}</p>
      </div>
      <p className="text-xl text-primary font-light ml-8 shrink-0">{price}</p>
    </div>
  );

  return (
    <div className="pt-20 min-h-screen bg-black text-white">
      <PageMeta
        title="Preise – Permanent Make-up Hannover | IS Beauty Studio"
        description="Preise für Microblading, Powder Brows, Lippenpigmentierung und Wimpernkranzverdichtung im IS Beauty Studio Hannover. Alle Preise inkl. Erstberatung."
      />
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-heading font-light text-primary mb-4 text-center">Preise</h1>
          <p className="text-center text-gray-400 font-light mb-20">Alle Preise inkl. Erstberatung und Nachsorge-Hinweise.</p>

          {/* Augenbrauen */}
          <div className="mb-16">
            <h2 className="text-xs uppercase tracking-[0.3em] text-primary/70 mb-8">Augenbrauen</h2>
            <div className="space-y-6">
              {priceItem("Microblading", "Täuschend echte Härchen per asiatischer Handmethode", "300 €")}
              {priceItem("Pudrige Schattierung", "Weicher, gepuderter Brauenlook – maschinell gesetzt", "250 €")}
              {priceItem("Kombitechnik", "Härchen-Zeichnung und Schattierung in Einem", "350 €")}
            </div>
          </div>

          {/* Lippen */}
          <div className="mb-16">
            <h2 className="text-xs uppercase tracking-[0.3em] text-primary/70 mb-8">Lippen</h2>
            <div className="space-y-6">
              {priceItem("Lippenpigmentierung", "Klare Konturen und harmonische Farbe – dauerhaft", "300 €")}
            </div>
          </div>

          {/* Augen */}
          <div className="mb-16">
            <h2 className="text-xs uppercase tracking-[0.3em] text-primary/70 mb-8">Augen</h2>
            <div className="space-y-6">
              {priceItem("Wimpernkranzverdichtung", "Feine Pigmentierung entlang der Wimpernlinie", "200 €")}
              {priceItem("Eyeliner Schattierung", "Weiche, schattierte Linie für mehr Kontur und Ausdruck", "250 €")}
            </div>
          </div>

          <div className="text-center mt-16 pt-16 border-t border-primary/20">
            <p className="text-gray-400 font-light mb-8">Termin gewünscht? Schreib uns einfach auf WhatsApp.</p>
            <a
              href="https://wa.me/4915735235662"
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-primary text-black px-8 py-4 rounded-md hover:bg-primary/80 transition-colors duration-200 text-lg font-medium cursor-pointer"
            >
              Termin buchen
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
