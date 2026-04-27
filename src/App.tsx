const homeServices = [
  {
    number: "⁄01",
    title: "Komplette\nGebäudereinigung",
    text: "Wir bieten professionellen Pflege- und Reinigungsservice",
  },
  {
    number: "⁄02",
    title: "Grund- und\nBauendreinigung",
    text: "Überlassen Sie die Reinigung unserem Fachpersonal.",
  },
  {
    number: "⁄03",
    title: "Fenster- und\nGlasfassaden",
    text: "Unser Tagesgeschäft...\nzuverlässig und fachgerecht.",
  },
  {
    number: "⁄04",
    title: "Industrie- und\nHallenreinigung",
    text: "Gerade gewerblich ist eine gepflegte Umgebung wichtig.",
  },
];

const serviceDetails = [
  {
    number: "⁄01",
    title: "Gebäudereinigung",
    text: "Wir bieten einen kompletten und professionellen Reinigungsservice rund um ihre Immobilie. Die Gebäudereinigung umfasst ebenso viele Teilbereiche, wie die Glasreinigung, Fassadenreinigung, Büroreinigung, Fußbodenreinigung oder Spezialreinigung für besondere Bereiche.",
  },
  {
    number: "⁄02",
    title: "Grund- und Bauendreinigung",
    text: "Nicht nur große Baustellen hinterlassen oftmals großes Chaos und viel Dreck. Wir übernehmen die Bauendreinigung für Sie. Diese umfasst auch das Säubern aller Sanitäranlagen, Türen, Leisten sowie Steckdosen und Lichtschalter usw.",
  },
  {
    number: "⁄03",
    title: "Fenster- und Glasfassaden",
    text: "Durch jahrelange Erfahrung und das Know-how unserer Fachkräfte können wir stets und zuverlässig auch anspruchsvolle und schwer Zugänglich Objekte profesisionell reinigen. Bei der Glasreinigung werden die Fensterrahmen und Falzen selbbstverständlich von uns mit gereinigt.",
  },
  {
    number: "⁄04",
    title: "Industrie- und Hallenreinigung",
    text: "Produktionsanlagen erzeugen immer wiederkehrende Verunreinigungen. Öle, Fette und andere Schmutzablagerungen entstehen als Abfallprodukte nahezu aller Produktionsprozesse und werden von uns fachgerecht und mit entsprechenden Geräten beseitigt.",
  },
  {
    number: "⁄05",
    title: "Teppich-\nPolsterreinigung",
    text: "Auf Polstermöbeln wie Sofas oder Sesseln, auf Teppichen oder Autositzen sammelt sich mit der Zeit Schmutz an. Je nach Art des Schmutzes kann dieser tief in die Polster eindringen und hartnäckig sein. Ein effektives Reinigungsergebnis entsteht nur durch die Unterstützung von geeigneten Reinigungsmitteln.",
  },
  {
    number: "⁄06",
    title: "Und vieles mehr ...",
    text: "Sauberkeit ist unsere Leistung. Wir bieten sehr viele und umfangreiche Reinigungs- und Hygienearbeiten an. Ob zur Werterhaltung bzw. Steigerung oder sogar zu Vorbeugung von Krankheiten, Sauberkeit ist dabei immer wichtig. Gerne können wir ihr Vorhaben persönlich und individuell besprechen.",
  },
];

const projectImages = [
  {
    alt: "Lamellenreinigung",
    src: "https://akkus-gebaeudereinigung.de/wp-content/uploads/2021/02/Lamellenreinigung.png",
  },
  {
    alt: "Fachgerechte_Reinigung",
    src: "https://akkus-gebaeudereinigung.de/wp-content/uploads/2021/02/Fachgerechte_Reinigung.png",
  },
  {
    alt: "Akkus_Fensterreinigung",
    src: "https://akkus-gebaeudereinigung.de/wp-content/uploads/2021/02/Akkus_Fensterreinigung.png",
  },
  {
    alt: "Fensterrahmenreinigung",
    src: "https://akkus-gebaeudereinigung.de/wp-content/uploads/2021/02/Fensterrahmenreinigung.png",
  },
  {
    alt: "Professionelle_Reinigung",
    src: "https://akkus-gebaeudereinigung.de/wp-content/uploads/2021/02/Professionelle_Reinigung.png",
  },
  {
    alt: "Treppenreinigung",
    src: "https://akkus-gebaeudereinigung.de/wp-content/uploads/2021/02/Treppenreinigung.png",
  },
  {
    alt: "Wintergartenreinigung",
    src: "https://akkus-gebaeudereinigung.de/wp-content/uploads/2021/02/Wintergartenreinigung.png",
  },
  {
    alt: "Geaeudereinigung_gewerblich_Kassel",
    src: "https://akkus-gebaeudereinigung.de/wp-content/uploads/2021/03/Geaeudereinigung_gewerblich_Kassel.png",
  },
];

const ctaLabel = "Kostenloses Angebot anfordern";
const whatsappLink =
  "https://wa.me/?text=Hallo%20Akkus%20Gebäudereinigung%2C%20ich%20möchte%20ein%20kostenloses%20Angebot%20anfordern.";

export default function App() {
  return (
    <div className="bg-white text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#top" className="text-sm font-semibold tracking-wide text-slate-900 sm:text-base">
            Akkus Gebäudereinigung
          </a>
          <a
            href="#kontakt"
            className="rounded-md bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-700 sm:px-4 sm:text-sm"
          >
            {ctaLabel}
          </a>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden border-b border-slate-200 bg-slate-950 text-white">
          <img
            src="https://akkus-gebaeudereinigung.de/wp-content/uploads/2021/02/Akkus_Gebaeudereinigung_Kassel.png"
            alt="Akkus_Gebaeudereinigung_Kassel"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
            loading="eager"
          />
          <div className="absolute inset-0 bg-slate-950/70" />
          <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
            <div className="space-y-6">
              <p className="text-sm font-medium tracking-[0.2em] text-slate-300">Akkus Gebäudereinigung</p>
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">Sauberkeit ist unsere Leistung.</h1>
              <div className="max-w-2xl space-y-3 text-base leading-relaxed text-slate-200 sm:text-lg">
                <p>
                  Im Jahr 2019 gründeten wir unsere Firma in Fritzlar. Mit mehr als 6 Jahren Berufserfahrung
                  agieren wir nun schon bundesweit im Bereich Gebäudereinigung.
                </p>
                <p>Wir sind kompetenter Ansprechpartner und Dienstleister rund um das Thema Sauberkeit.</p>
                <p>
                  Unser Haupttättigkeitsfeld umfasst die Reinigung und Pflege von Fenstern, Immobilien und
                  Außenanlagen. Für unsere Kunden legen wir sehr großen Wert auf Zuverlässigkeit und ein optimales
                  Preis-/Leistungsverhältnis.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="#kontakt"
                  className="rounded-md bg-white px-5 py-3 text-center text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
                >
                  {ctaLabel}
                </a>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md border border-white/40 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  WhatsApp Kontakt
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
              <div className="border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-300">Adresse</p>
                <p className="mt-2 text-sm text-white">Wolfhager Str. 1 | 34560 Fritzlar</p>
              </div>
              <div className="border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-300">kontakt</p>
                <a
                  href="mailto:info@akkus-gebaeudereinigung.de"
                  className="mt-2 block text-sm text-white underline-offset-4 hover:underline"
                >
                  info@akkus-gebaeudereinigung.de
                </a>
              </div>
              <div className="border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-300">Anrufen</p>
                <p className="mt-2 text-sm text-white">Anrufen</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20" id="leistungen-home">
          <div className="mb-10 flex items-end justify-between gap-4">
            <p className="text-xl font-semibold text-slate-900 sm:text-2xl">über uns ...</p>
            <a href="#kontakt" className="text-sm font-semibold text-slate-700 underline-offset-4 hover:underline">
              {ctaLabel}
            </a>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            {homeServices.map((service) => (
              <article key={service.number} className="border-t border-slate-200 pt-5">
                <p className="text-xl font-semibold text-slate-900">{service.number}</p>
                <h2 className="mt-3 whitespace-pre-line text-2xl font-semibold leading-tight text-slate-900">
                  {service.title}
                </h2>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">{service.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-50 py-14 sm:py-20" id="projekte">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">Sauberkeit</p>
            <div className="mt-2 mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">Projekte</h2>
              <a
                href="https://akkus-gebaeudereinigung.de/projekte/"
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold text-slate-700 underline-offset-4 hover:underline"
              >
                Zu allen Bildern
              </a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {projectImages.map((image) => (
                <img
                  key={image.alt}
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="h-56 w-full object-cover"
                />
              ))}
            </div>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#kontakt"
                className="rounded-md bg-slate-900 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                {ctaLabel}
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-slate-300 px-5 py-3 text-center text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
              >
                WhatsApp Anfrage senden
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20" id="ueber-uns">
          <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">Über uns</h2>
          <div className="mt-8 max-w-4xl space-y-4 text-base leading-relaxed text-slate-700">
            <p>
              Seit dem Jahr 2019 sind wir im klassischen Dienstleistungshandwerk, der Gebäudereinigung, in Fritzlar
              und Umgebung tätig. Unser Standort befindet sich mitten im Herzen von Fritzlar, direkt am historischen
              Marktplatz.
            </p>
            <p>
              Wir bieten ein sehr umfangreiches Leistungsspektrum und ein faires Preis- Leistungsverhältnis. Auf
              qualifiziertes und freundliches Personal legen wir großen Wert. Die Verwendung gesundheits- und
              umweltverträglicher Reinigungsmittel ist für uns selbstverständlich.
            </p>
            <p className="text-slate-900">"Sauberkeit ist unsere Leistung"</p>
            <p className="text-slate-900">"Kompetenter Servicepartner für Gebäudereinigung und Werterhalt."</p>
            <h3 className="pt-4 text-2xl font-semibold text-slate-900">Der erste Eindruck zählt!</h3>
            <p>
              Profesionelle Reinigung und Pflege von Gebäuden und Immobilien verleiht diesen einen repräsentativen
              Charakter und dient deren Werterhaltung. Wir haben unseren Kunden neben fachlich qualifizierter und
              zuverlässiger Durchführung aller Leistungen, auch ein hohes Maß an Service zu bieten.
            </p>
            <p>
              Wir bieten umfassende Leistungen rund um Sauberkeit und Hygiene. Von der Glas- und Innenreinigung von
              Gebäuden über die Reinigung von gewerblichen Objekten jeglicher Art bis hin zu Spezial- und
              Sonderaufträgen.
            </p>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-50 py-14 sm:py-20" id="leistungen">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">Leistungen</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {serviceDetails.map((service) => (
                <article key={service.number} className="border-t border-slate-300 pt-5">
                  <p className="text-xl font-semibold text-slate-900">{service.number}</p>
                  <h3 className="mt-2 whitespace-pre-line text-2xl font-semibold text-slate-900">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20" id="kontakt">
          <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">Kontakt</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Adresse</p>
              <p className="mt-2 text-slate-900">Wolfhager Str. 1 | 34560 Fritzlar</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">kontakt</p>
              <a
                href="mailto:info@akkus-gebaeudereinigung.de"
                className="mt-2 block text-slate-900 underline-offset-4 hover:underline"
              >
                info@akkus-gebaeudereinigung.de
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Anrufen</p>
              <p className="mt-2 text-slate-900">Anrufen</p>
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-md bg-emerald-600 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              WhatsApp Kontakt starten
            </a>
            <a
              href="mailto:info@akkus-gebaeudereinigung.de"
              className="rounded-md bg-slate-900 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              {ctaLabel}
            </a>
          </div>
        </section>
      </main>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp Kontakt"
        className="fixed right-4 bottom-20 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-900/20 transition hover:bg-emerald-700 sm:bottom-6"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.174-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.1-.198.05-.372-.024-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51h-.57c-.198 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.29.173-1.413-.074-.124-.272-.198-.57-.347M12.004 2.003a9.94 9.94 0 0 0-8.527 15.05L2 22l5.097-1.335a9.96 9.96 0 0 0 4.907 1.29h.004c5.515 0 9.997-4.48 9.997-9.997 0-2.67-1.04-5.18-2.928-7.067a9.93 9.93 0 0 0-7.073-2.888m0 18.17h-.003a8.3 8.3 0 0 1-4.223-1.152l-.303-.18-3.024.793.807-2.948-.198-.304a8.29 8.29 0 0 1-1.277-4.445c.003-4.58 3.73-8.307 8.313-8.307a8.25 8.25 0 0 1 5.88 2.438 8.25 8.25 0 0 1 2.433 5.884c-.002 4.58-3.73 8.307-8.305 8.307" />
        </svg>
      </a>

      <div className="fixed right-0 bottom-0 left-0 z-40 border-t border-slate-300 bg-white p-3 sm:hidden">
        <a
          href="#kontakt"
          className="block rounded-md bg-slate-900 px-4 py-3 text-center text-sm font-semibold text-white"
        >
          {ctaLabel}
        </a>
      </div>
    </div>
  );
}
