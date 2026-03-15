import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';

const faqData = [
  {
    category: 'Augenbrauen',
    items: [
      {
        q: 'Was ist Microblading genau?',
        a: 'Microblading ist eine manuelle Methode, bei der mit einer sehr feinen Klinge haarfeine Striche in die oberste Hautschicht eingezeichnet werden. Diese Striche imitieren natürliche Augenbrauen-Härchen und wirken täuschend echt – individuell abgestimmt auf Form, Farbe und Gesichtszüge.',
      },
      {
        q: 'Wie lange hält Microblading?',
        a: 'In der Regel 1–2 Jahre, je nach Hauttyp, Pflegeroutine und Sonneneinwirkung. Fettige Haut kann die Haltbarkeit etwas verkürzen. Eine Auffrischung nach ca. 12–18 Monaten ist empfehlenswert.',
      },
      {
        q: 'Tut Microblading weh?',
        a: 'Die meisten Kundinnen empfinden die Behandlung als gut verträglich. Ein leichtes Kribbeln oder Kratzen ist möglich, aber insgesamt wird es als sehr angenehm beschrieben. In einem Vorgespräch besprechen wir alles, damit du dich sicher und wohl fühlst.',
      },
      {
        q: 'Was ist der Unterschied zwischen Microblading und Pudrige Schattierung?',
        a: 'Microblading erzeugt einzelne, natürlich wirkende Haarstriche per Hand. Die Pudrige Schattierung hingegen erzeugt mit der Maschine einen gleichmäßig gepuderten Effekt – wie dezent aufgetragenes Brauenpuder. Die Kombitechnik verbindet beide Methoden für maximale Tiefe und Natürlichkeit.',
      },
      {
        q: 'Wie sieht die Nachsorge aus?',
        a: 'In den ersten 7–10 Tagen bitte: keine Sonne, kein Schwimmbad, kein Sauna, keine Cremes oder Make-up auf der behandelten Stelle. Die Augenbrauen müssen trocken bleiben. Genaue Pflegehinweise erhältst du nach der Behandlung von mir persönlich.',
      },
    ],
  },
  {
    category: 'Lippen',
    items: [
      {
        q: 'Wie lange hält eine Lippenpigmentierung?',
        a: 'Ca. 2–3 Jahre, je nach Hauttyp und Sonneneinstrahlung. Lippen regenerieren sich stärker als andere Hautpartien, daher kann die Farbe etwas früher verblassen. Eine Auffrischung hält das Ergebnis dauerhaft frisch.',
      },
      {
        q: 'Kann ich die Farbe selbst wählen?',
        a: 'Ja, auf jeden Fall. In einem ausführlichen Beratungsgespräch vor der Behandlung wählen wir gemeinsam den Farbton, der am besten zu deinem Teint und deinen Wünschen passt. Das Ergebnis soll perfekt zu dir passen – nicht von der Stange.',
      },
      {
        q: 'Schwillt die Lippe nach der Behandlung an?',
        a: 'Eine leichte Schwellung und Rötung direkt nach der Behandlung ist völlig normal. Sie klingt innerhalb von 1–2 Tagen vollständig ab. In den ersten Tagen wirkt die Farbe auch etwas intensiver – nach der Abheilzeit zeigt sich das endgültige, natürliche Ergebnis.',
      },
      {
        q: 'Was muss ich vor der Behandlung beachten?',
        a: 'Bitte komm ohne Lippenstift oder Lippenprodukte. Vermeide am Tag davor Alkohol sowie blutverdünnende Medikamente (nach Rücksprache mit deinem Arzt). Bei Lippenherpes-Neigung empfiehlt sich eine vorbeugende Behandlung – sprich mich gerne darauf an.',
      },
    ],
  },
  {
    category: 'Augen',
    items: [
      {
        q: 'Was ist der Unterschied zwischen Wimpernkranzverdichtung und Eyeliner Schattierung?',
        a: 'Bei der Wimpernkranzverdichtung werden feine Pigmentpunkte direkt zwischen die Wimpernwurzeln gesetzt – der Effekt ist sehr natürlich und kaum als Make-up erkennbar. Die Eyeliner Schattierung erzeugt eine sichtbare, weich-schattige Linie für mehr Kontur und einen definierten Blick.',
      },
      {
        q: 'Ist eine Behandlung so nah am Auge sicher?',
        a: 'Ja. Ich arbeite ausschließlich mit zertifizierten Techniken und sterilen Einmalmaterialien. Deine Augen sind während der gesamten Behandlung sicher geschützt. Alle Pigmente sind dermatologisch getestet und speziell für den sensiblen Augenbereich zugelassen.',
      },
      {
        q: 'Wie lange hält die Wimpernkranzverdichtung?',
        a: 'In der Regel 1–2 Jahre. Da der Bereich direkt an der Wimpernlinie liegt und häufig mit Reinigungsprodukten in Berührung kommt, kann die Haltbarkeit variieren. Eine Auffrischung nach ca. 12–18 Monaten ist empfehlenswert.',
      },
      {
        q: 'Kann ich danach direkt Make-up auftragen?',
        a: 'Nein – in den ersten 7 Tagen sollte der behandelte Bereich frei von Make-up, Wimperntusche und Augenpflege bleiben. Danach kannst du wie gewohnt weitermachen. Genaue Pflegehinweise bekommst du nach der Behandlung.',
      },
    ],
  },
  {
    category: 'Allgemeines',
    items: [
      {
        q: 'Wie läuft eine Behandlung bei IS Beauty Studio ab?',
        a: 'Jede Behandlung beginnt mit einem persönlichen Beratungsgespräch, in dem wir Form, Farbe und deine Wünsche besprechen. Dann folgt die eigentliche Behandlung. Abschließend erhältst du alle Pflegehinweise für zu Hause. Du bist zu keiner Zeit allein gelassen.',
      },
      {
        q: 'Wie buche ich einen Termin?',
        a: 'Am einfachsten per WhatsApp – schreib mir direkt eine Nachricht und wir finden gemeinsam einen passenden Termin. Der Button „Jetzt buchen" auf der Website führt dich direkt zu meinem WhatsApp.',
      },
      {
        q: 'Gibt es eine Nachsorge-Sitzung?',
        a: 'Ja. Nach ca. 4–6 Wochen empfehle ich eine Auffrischungs-Sitzung, um das Ergebnis zu perfektionieren. Eventuell verblasste Stellen werden nachgearbeitet, sodass du lange Freude am Ergebnis hast.',
      },
      {
        q: 'Für wen ist Permanent Make-up nicht geeignet?',
        a: 'Permanent Make-up ist nicht empfohlen bei Schwangerschaft, Stillzeit, aktiven Hauterkrankungen im Behandlungsbereich, starker Blutungsneigung oder bestimmten Vorerkrankungen. Im Beratungsgespräch klären wir gemeinsam, ob eine Behandlung für dich geeignet ist.',
      },
    ],
  },
];

function AccordionItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-primary/15">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center py-5 text-left gap-6 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
      >
        <span className="text-base font-light text-white group-hover:text-primary transition-colors duration-200">
          {q}
        </span>
        <svg
          className={`w-4 h-4 shrink-0 text-primary transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-96 pb-5' : 'max-h-0'}`}
      >
        <p className="text-gray-400 font-light leading-relaxed text-sm">{a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <div className="pt-20 min-h-screen bg-black text-white">
      <PageMeta
        title="FAQ – Häufige Fragen zu Permanent Make-up | IS Beauty Studio Hannover"
        description="Antworten auf häufige Fragen zu Microblading, Lippenpigmentierung und Wimpernkranzverdichtung im IS Beauty Studio Hannover. Alles über Ablauf, Heilung und Nachsorge."
      />
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-heading font-light text-primary mb-4 text-center">
            FAQ
          </h1>
          <p className="text-center text-gray-400 font-light mb-6">
            Häufige Fragen zu meinen Behandlungen – ehrlich beantwortet.
          </p>
          <div className="text-center mb-16">
            <Link to="/" className="text-xs uppercase tracking-widest text-primary/50 hover:text-primary transition-colors duration-200">
              ← Zurück zur Startseite
            </Link>
          </div>

          <div className="space-y-16">
            {faqData.map((group) => (
              <div key={group.category}>
                <h2 className="text-xs uppercase tracking-[0.3em] text-primary/70 mb-2">
                  {group.category}
                </h2>
                <div>
                  {group.items.map((item) => (
                    <AccordionItem key={item.q} q={item.q} a={item.a} />
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
