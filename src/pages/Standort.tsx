export default function Standort() {
  return (
    <main className="min-h-screen bg-black text-white pt-20">
      {/* Überschrift */}
      <section className="py-16 border-b border-primary/20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Wo du uns findest</p>
          <h1
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
            className="text-4xl md:text-5xl font-light text-white mb-6"
          >
            Standort
          </h1>
          <p className="text-gray-400 font-light text-lg">
            IS Beauty Studio · Irina Schmidt
          </p>
        </div>
      </section>

      {/* Karte + Adresse */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">

          {/* Google Maps Karte */}
          <div className="rounded-lg overflow-hidden border border-primary/20 mb-12" style={{ height: '450px' }}>
            <iframe
              title="IS Beauty Studio auf Google Maps"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              src="https://www.google.com/maps?q=Listerplatz+2,+30163+Hannover&output=embed"
            />
          </div>

          {/* Adressdetails */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Adresse</p>
              <p className="text-white font-light text-lg leading-relaxed">
                IS Beauty Studio<br />
                Irina Schmidt<br />
                Listerplatz 2<br />
                30163 Hannover
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Auf Google Maps öffnen</p>
              <a
                href="https://www.google.com/maps/search/Listerplatz+2,+30163+Hannover"
                target="_blank"
                rel="noreferrer"
                className="inline-block border border-primary text-primary px-8 py-3 rounded-md hover:bg-primary hover:text-black transition-colors duration-200 uppercase tracking-wider text-sm"
              >
                In Google Maps öffnen
              </a>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
