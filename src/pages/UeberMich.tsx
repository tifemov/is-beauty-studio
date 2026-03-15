import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';

export default function UeberMich() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="bg-black pt-28 pb-20">
      <PageMeta
        title="Über mich – Irina Schmidt | PMU-Spezialistin Hannover"
        description="Lernen Sie Irina Schmidt kennen – ausgebildete Visagistin und zertifizierte PMU-Spezialistin mit 6 Jahren Erfahrung im IS Beauty Studio Hannover."
      />
      <div className="container mx-auto px-4 max-w-6xl">

        {/* Oberer Bereich: Foto links, Geschichte rechts */}
        <div className="flex flex-col md:flex-row gap-12 md:gap-16 mb-20">
          <div className="w-full md:w-4/12">
            <div className="rounded-[2rem] overflow-hidden max-w-[280px] mx-auto md:mx-0">
              <img
                src="/images/irina-ueber-mich.jpg"
                alt="Irina Schmidt mit Zertifikaten im IS Beauty Studio Hannover"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="mt-6 text-center md:text-left">
              <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Über mich</p>
              <h1 className="text-3xl md:text-4xl font-heading font-light text-white mb-2">
                Irina Schmidt
              </h1>
              <p className="text-base font-light text-primary">
                Ausgebildete Visagistin &amp; PMU-Spezialistin · Hannover
              </p>
            </div>
          </div>

          <div className="w-full md:w-8/12">
            <h2 className="text-3xl md:text-4xl font-heading font-light text-primary mb-8">
              Meine Geschichte
            </h2>
            <div className="space-y-6 text-lg font-light text-gray-300 leading-relaxed">
              <p>
                Schon als kleines Mädchen wusste ich: Ich möchte Frauen dabei helfen, sich selbstbewusster zu fühlen. Dieses Gefühl
                hat mich nie losgelassen – und so begann mein Weg als ausgebildete Visagistin.
              </p>
              <p>
                Doch irgendwann spürte ich, dass ich noch mehr wollte. Mehr Beständigkeit,
                mehr Tiefe, mehr Wow-Momente. So kam ich zum Permanent Make-up – und habe meine
                wahre Leidenschaft gefunden. An der renommierten <span className="text-primary">Phi Brows Academy</span> habe
                ich meine Zertifizierung erhalten und bilde mich seitdem ständig weiter.
              </p>
              <p>
                Seit <span className="text-primary">6 Jahren</span> darf ich nun jeden Tag das tun,
                was ich am meisten liebe: Frauen ein Stück Selbstbewusstsein schenken – mit
                natürlichen Ergebnissen, die von innen strahlen lassen.
              </p>
            </div>
          </div>
        </div>

        {/* Ab hier volle Breite */}

        {/* Mein Antrieb */}
        <div className="mb-20 border-t border-primary/20 pt-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-light text-primary mb-8">
            Mein Antrieb
          </h2>
          <blockquote className="border-l-2 border-primary pl-6 md:pl-10 py-2 mb-8">
            <p className="text-xl md:text-2xl font-light text-white italic leading-relaxed">
              „Wenn ich meinen Kundinnen den Spiegel hinhalte – und ihre Augen anfangen zu
              leuchten. Dieses Lächeln ist mein Antrieb jeden Tag."
            </p>
          </blockquote>
          <div className="space-y-6 text-lg font-light text-gray-300 leading-relaxed">
            <p>
              Ich stehe selbst voll und ganz hinter meiner Arbeit – denn ich trage selbst
              Permanent Make-up. Meine Lippen und meine Wimpernkranzverdichtung habe ich mir
              bewusst machen lassen, weil ich weiß, welchen Unterschied es macht. Jeden Morgen
              aufzuwachen und sich sofort wohl zu fühlen – das wünsche ich jeder Frau.
            </p>
          </div>
        </div>

        {/* Meine Werte */}
        <div className="mb-20 border-t border-primary/20 pt-16">
          <h2 className="text-3xl md:text-4xl font-heading font-light text-primary mb-12 text-center">
            Meine Werte
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: "Vertrauen",
                desc: "Dein Wohlbefinden steht immer an erster Stelle",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "Zuverlässigkeit",
                desc: "Pünktlich, ehrlich und verbindlich",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                ),
                title: "Geduld",
                desc: "Ich nehme mir die Zeit, die du brauchst",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                ),
                title: "Perfektionismus",
                desc: "Jeder Strich sitzt – Präzision ist mein Standard",
              },
            ].map((v) => (
              <div key={v.title} className="border border-primary/20 rounded-xl p-6 text-center hover:border-primary/50 transition-colors duration-300">
                <div className="text-primary mb-4 flex justify-center">{v.icon}</div>
                <h3 className="font-heading text-white text-lg mb-2">{v.title}</h3>
                <p className="text-sm font-light text-gray-400">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Was mich unterscheidet */}
        <div className="mb-20 border-t border-primary/20 pt-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-light text-primary mb-8">
            Was mich unterscheidet
          </h2>
          <div className="space-y-6 text-lg font-light text-gray-300 leading-relaxed">
            <p>
              In Hannover gibt es viele Studios – aber nur wenige, die Erfahrung als
              Visagistin mit professionellem Permanent Make-up verbinden. Genau das ist
              mein Vorteil: Ich verstehe Gesichter. Ich sehe Proportionen, Hauttypen und
              Farbtöne mit dem geschulten Auge einer Visagistin – und setze sie mit der
              Präzision einer zertifizierten PMU-Spezialistin um.
            </p>
            <p>
              Mit <span className="text-primary">6 Jahren Erfahrung</span>, einer
              Zertifizierung der <span className="text-primary">Phi Brows Academy</span> und
              hunderten zufriedener Kundinnen stehe ich für Ergebnisse, die natürlich aussehen
              und langfristig begeistern. Bei mir bekommst du keine Schablone – du bekommst
              eine Behandlung, die zu <em>deinem</em> Gesicht passt.
            </p>
          </div>
        </div>

        {/* Call-to-Action */}
        <div className="border-t border-primary/20 pt-16 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-light text-primary mb-6">
            Bereit für dein neues Ich?
          </h2>
          <p className="text-lg font-light text-gray-300 mb-10 max-w-xl mx-auto">
            Ich freue mich darauf, dich kennenzulernen. Schreib mir und wir finden gemeinsam
            die perfekte Behandlung für dich.
          </p>
          <a
            href="https://wa.me/4915735235662"
            target="_blank"
            rel="noreferrer"
            className="inline-block bg-primary text-black px-10 py-4 rounded-md hover:bg-primary/80 transition-colors duration-200 font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary text-lg"
          >
            Jetzt Termin buchen
          </a>
          <div className="mt-6">
            <Link
              to="/"
              onClick={() => window.scrollTo(0, 0)}
              className="inline-block border border-primary text-primary px-8 py-3 rounded-md hover:bg-primary hover:text-black transition-colors duration-200 font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
            >
              Zurück zur Startseite
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
