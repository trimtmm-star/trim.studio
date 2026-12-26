/**
 * Dutch SEO pages (services, case studies, articles). One entry = one route.
 * Shared by the router, the build-time prerender and the sitemap, so a page
 * added here is automatically routed, prerendered and listed.
 */

export type Block =
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'links'; items: { to: string; label: string; text: string }[] }
  | { type: 'table'; head: string[]; rows: string[][] };

export type Section = { h2: string; blocks: Block[] };

export type ContentPage = {
  path: string;
  kind: 'service' | 'case' | 'article';
  /** <title> — keyword first, brand last */
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  /** Screenshot / clip under the intro (case studies) */
  media?: { img: string; video?: boolean; url: string };
  sections: Section[];
  faq?: { q: string; a: string }[];
  /** Related internal links shown at the bottom */
  related: string[];
  updated: string;
};

const CTA_NOTE = 'Btw niet van toepassing (kleine onderneming, vrijstellingsregeling).';

export const PAGES: ContentPage[] = [
  // ─── Services ────────────────────────────────────────────────────────────
  {
    path: '/website-laten-maken',
    kind: 'service',
    title: 'Website laten maken in Gent en Oost-Vlaanderen | ttrim.studio',
    description:
      'Een snelle, moderne website op maat voor je zaak, vanaf €545. Ontwerp, bouw, hosting en onderhoud door Trim Tahirsylaj uit Evergem.',
    eyebrow: 'Diensten · Website',
    h1: 'Website laten maken',
    intro:
      'Ik ontwerp en bouw websites op maat voor zelfstandigen en kmo’s in Gent en Oost-Vlaanderen: snel, mobielvriendelijk en klaar om klanten binnen te halen. Vanaf €545, of met een abonnement vanaf €195 opstart.',
    sections: [
      {
        h2: 'Wat je krijgt',
        blocks: [
          {
            type: 'list',
            items: [
              'Een ontwerp op maat, geen standaardsjabloon',
              'Responsive: perfect leesbaar op gsm, tablet en computer',
              'Een SEO-vriendelijke structuur, zodat Google je pagina’s begrijpt',
              'Contactformulier of WhatsApp-knop, zodat klanten je meteen bereiken',
              'Snelle laadtijd en een veilige HTTPS-verbinding',
            ],
          },
        ],
      },
      {
        h2: 'Prijzen',
        blocks: [
          { type: 'p', text: 'Je kiest voor een eenmalige aankoop, of voor een abonnement met een lagere opstartprijs waarin het Growth-onderhoud al zit.' },
          {
            type: 'table',
            head: ['Pakket', 'Omvang', 'Eenmalig', 'Abonnement'],
            rows: [
              ['Starter', '1 pagina', '€545', '€195 + €54/maand'],
              ['Advanced', "Tot 5 pagina's + CMS", '€1.290', '€385 + €69/maand'],
              ['Premium', "5+ pagina's, CMS, database", 'vanaf €2.350', '€785 + €115/maand'],
            ],
          },
          { type: 'p', text: CTA_NOTE },
        ],
      },
      {
        h2: 'Wat een site voor jouw zaak moet doen',
        blocks: [
          { type: 'p', text: 'Een restaurant heeft andere noden dan een tuinman. Daarom vertrek ik van wat je bezoeker wil doen: reserveren, een offerte vragen, je prijzen bekijken of je meteen bellen. Die actie krijgt de duidelijkste plek op de pagina.' },
          {
            type: 'links',
            items: [
              { to: '/realisaties/tuinen-piens', label: 'Tuinen Piens', text: 'tuinonderhoud in Gent, met offerteknoppen en de diensten op een rij.' },
              { to: '/realisaties/a-poppa', label: 'A Poppa', text: 'Italiaans restaurant in Gent, met menu, afhaalmenu en reserveren.' },
              { to: '/realisaties/detailing-bros', label: 'Detailing Bros', text: 'car detailing in Evergem, met prijzen en een offerteformulier.' },
              { to: '/realisaties/pizza-truck-herri', label: 'Pizza Truck Herri', text: 'pizzatruck en catering, met aanvragen voor evenementen.' },
            ],
          },
        ],
      },
      {
        h2: 'Gevonden worden in je buurt',
        blocks: [
          { type: 'p', text: 'Elke pagina krijgt een eigen titel en beschrijving met je activiteit en regio. Elke dienst verdient een eigen pagina, zodat Google weet waarvoor je gevonden wil worden. Daarnaast raad ik een Google Bedrijfsprofiel aan met openingsuren, foto’s en reviews. Een eerste plaats in Google kan niemand garanderen.' },
          {
            type: 'links',
            items: [
              { to: '/webdesign-gent', label: 'Webdesign in Gent', text: 'voorbeelden van zaken uit de stad.' },
              { to: '/webdesign-evergem', label: 'Webdesign in Evergem en Eeklo', text: 'dicht bij huis, ten noorden van Gent.' },
            ],
          },
        ],
      },
      {
        h2: 'Zo werken we samen',
        blocks: [
          {
            type: 'list',
            items: [
              'Kennismaking: je vertelt wat je zaak doet en wie je klanten zijn.',
              'Offerte: een duidelijke prijs vooraf, zonder verrassingen.',
              'Ontwerp en bouw: je ziet de site groeien en geeft feedback.',
              'Lancering: de site gaat online op je eigen domeinnaam.',
              'Onderhoud: met Care of Growth blijft alles veilig en up-to-date.',
            ],
          },
        ],
      },
    ],
    faq: [
      { q: 'Wat kost een website laten maken?', a: 'Bij mij vanaf €545 voor een website van één pagina, €1.290 tot 5 pagina’s en vanaf €2.350 voor grotere sites met CMS en database. Btw is niet van toepassing.' },
      { q: 'Hoe lang duurt het?', a: 'Een eenvoudige website is meestal binnen enkele weken klaar. De planning start zodra de briefing en de inhoud binnen zijn. Twee revisierondes zijn inbegrepen.' },
      { q: 'Wie doet het onderhoud?', a: 'Ik, als je dat wil: Care (€24/maand) of Growth (€54/maand), met hosting, SSL, back-ups en updates. Bij een abonnement zit Growth inbegrepen.' },
      { q: 'Is de website van mij?', a: 'Bij een eenmalige aankoop ben je vanaf dag één eigenaar van de volledige broncode.' },
      { q: 'Werk je alleen in Gent?', a: 'Ik zit in Evergem en werk vooral voor zaken in Gent en Oost-Vlaanderen, maar samenwerken kan in heel Vlaanderen.' },
    ],
    related: ['/webdesign-gent', '/webdesign-evergem', '/blog/wat-kost-een-website-laten-maken', '/pricing'],
    updated: '2026-12-26',
  },
  {
    path: '/automatisatie',
    kind: 'service',
    title: 'Bedrijfsprocessen automatiseren voor kmo’s | ttrim.studio',
    description:
      'Minder handwerk: e-mail, formulieren en CRM automatisch gekoppeld, vanaf €575. Ook AI-chatbots op maat. Trim Tahirsylaj, Evergem.',
    eyebrow: 'Diensten · Automatisatie',
    h1: 'Automatisatie voor je zaak',
    intro:
      'Herhaal je elke week dezelfde taken? Ik koppel je formulieren, e-mail, agenda en CRM zodat ze vanzelf samenwerken. Vanaf €575, meestal binnen enkele dagen klaar.',
    sections: [
      {
        h2: 'Wat ik voor je automatiseer',
        blocks: [
          {
            type: 'list',
            items: [
              'Aanvragen via je website komen meteen in je mailbox, agenda of CRM',
              'Automatische bevestigingsmails en opvolging van offertes',
              'Gegevens die je nu overtypt van het ene programma naar het andere',
              'Een AI-chatbot of assistent die vragen van klanten beantwoordt (vanaf €1.475)',
            ],
          },
          { type: 'p', text: 'Ik werk met n8n, een flexibel automatisatieplatform. Zo zit je niet vast aan dure maandabonnementen per koppeling.' },
        ],
      },
      {
        h2: 'Een voorbeeld',
        blocks: [
          { type: 'p', text: 'Op deze website vult een bezoeker de offertecalculator in. De aanvraag gaat automatisch naar mijn systeem, met het gekozen pakket, de opties en de richtprijs. Geen enkele aanvraag gaat verloren en ik hoef niets over te typen.' },
        ],
      },
      {
        h2: 'Prijzen',
        blocks: [
          {
            type: 'table',
            head: ['Dienst', 'Prijs'],
            rows: [
              ['Automatisatie (e-mail, formulieren, CRM)', 'vanaf €575'],
              ['Chatbot of AI-assistent', 'vanaf €1.475'],
            ],
          },
          { type: 'p', text: CTA_NOTE },
        ],
      },
    ],
    faq: [
      { q: 'Wat kost een automatisatie?', a: 'Vanaf €575 voor een koppeling tussen je formulieren, e-mail en CRM. Een AI-chatbot start vanaf €1.475.' },
      { q: 'Moet ik nieuwe software kopen?', a: 'Meestal niet. Ik koppel de programma’s die je al gebruikt.' },
    ],
    related: ['/website-laten-maken', '/app-laten-ontwikkelen', '/pricing'],
    updated: '2026-11-04',
  },
  {
    path: '/app-laten-ontwikkelen',
    kind: 'service',
    title: 'App laten ontwikkelen voor iPhone | ttrim.studio',
    description:
      'Een eigen iPhone-app, van idee tot App Store. Gebouwd door de maker van Owlog, een trading journal die live staat in de App Store.',
    eyebrow: 'Diensten · App',
    h1: 'App laten ontwikkelen',
    intro:
      'Ik ontwikkel iPhone-apps van idee tot publicatie in de App Store. Mijn eigen app Owlog, een trading journal, staat live in de App Store: ik ken dus het hele traject, ook de goedkeuring door Apple.',
    sections: [
      {
        h2: 'Wat je krijgt',
        blocks: [
          {
            type: 'list',
            items: [
              'Een native iPhone-app met een ontwerp op maat',
              'Publicatie in de App Store, inclusief de goedkeuringsprocedure',
              'Optioneel: abonnementen of aankopen in de app',
              'Updates en onderhoud na de lancering',
            ],
          },
        ],
      },
      {
        h2: 'Bewijs: Owlog',
        blocks: [
          { type: 'p', text: 'Owlog helpt traders hun trades bij te houden en patronen te herkennen, met statistieken en grafieken. De app heeft een gratis versie en een Pro-abonnement via de App Store.' },
        ],
      },
      {
        h2: 'Prijs',
        blocks: [
          { type: 'p', text: 'Elke app is anders. Je krijgt een offerte op maat na een korte kennismaking. ' + CTA_NOTE },
        ],
      },
    ],
    faq: [
      { q: 'Wat kost een app laten ontwikkelen?', a: 'Dat hangt af van de functies. Na een gesprek krijg je een vaste offerte, zodat je vooraf weet waar je aan toe bent.' },
      { q: 'Kan de app ook op Android?', a: 'Mijn specialiteit is iPhone. Heb je ook Android nodig, dan bespreken we samen de beste aanpak.' },
    ],
    related: ['/owlog', '/automatisatie', '/website-laten-maken'],
    updated: '2026-11-04',
  },

  {
    path: '/webdesign-gent',
    kind: 'service',
    title: 'Webdesign Gent: websites voor lokale zaken | ttrim.studio',
    description: 'Webdesign voor zelfstandigen en kmo’s in Gent. Bekijk wat ik bouwde voor Gentse zaken: een restaurant en een tuinbedrijf. Vanaf €545.',
    eyebrow: 'Webdesign · Gent',
    h1: 'Webdesign in Gent',
    intro: 'Heb je een zaak in Gent en wil je een website die klanten tot actie brengt? Ik ontwerp en bouw ze zelf, vanuit Evergem. Je spreekt dus rechtstreeks met de persoon die je site maakt.',
    sections: [
      {
        h2: 'Gebouwd voor Gentse zaken',
        blocks: [
          {
            type: 'links',
            items: [
              { to: '/realisaties/a-poppa', label: 'A Poppa, Eilanderskaai', text: 'een Italiaans restaurant. Gasten zien de openingsuren, bekijken het menu en het afhaalmenu, en reserveren.' },
              { to: '/realisaties/tuinen-piens', label: 'Tuinen Piens', text: 'tuinonderhoud, afsluitingen, snoeiwerk en terrassen. De voor-en-na foto toont meteen het verschil.' },
            ],
          },
        ],
      },
      {
        h2: 'Wat een bezoeker uit Gent wil weten',
        blocks: [
          {
            type: 'list',
            items: [
              'Wat doe je, en doe je het ook in mijn buurt?',
              'Wanneer ben je open of bereikbaar?',
              'Wat kost het ongeveer, of hoe vraag ik een offerte?',
              'Hebben anderen er goede ervaringen mee?',
            ],
          },
          { type: 'p', text: 'Ik zorg dat die antwoorden snel te vinden zijn, ook op een gsm.' },
        ],
      },
      {
        h2: 'Prijs',
        blocks: [{ type: 'p', text: 'Een website van één pagina kost €545, tot 5 pagina’s €1.290 en een grotere site met CMS en database vanaf €2.350. Een abonnement start vanaf €195 opstart. ' + CTA_NOTE }],
      },
    ],
    faq: [
      { q: 'Werk je alleen voor zaken in Gent?', a: 'Nee. Ik zit in Evergem en werk vooral voor zaken in Gent en Oost-Vlaanderen, maar samenwerken kan in heel Vlaanderen.' },
      { q: 'Kan ik zelf teksten aanpassen?', a: 'Ja, als je een pakket met CMS kiest (Advanced of Premium).' },
    ],
    related: ['/website-laten-maken', '/webdesign-evergem', '/blog/website-laten-maken-gent', '/pricing'],
    updated: '2026-12-26',
  },
  {
    path: '/webdesign-evergem',
    kind: 'service',
    title: 'Webdesign Evergem en Eeklo: website laten maken | ttrim.studio',
    description: 'Website laten maken in Evergem of Eeklo? Ik zit in Evergem en bouwde onder meer de site van Detailing Bros. Vaste prijzen vanaf €545.',
    eyebrow: 'Webdesign · Evergem en Eeklo',
    h1: 'Webdesign in Evergem en Eeklo',
    intro: 'ttrim.studio is gevestigd in de Schoonstraat in Evergem. Ik ontwerp en bouw websites voor zelfstandigen en kmo’s in Evergem, Eeklo en de dorpen ten noorden van Gent.',
    sections: [
      {
        h2: 'Uit Evergem: Detailing Bros',
        blocks: [
          { type: 'p', text: 'Detailing Bros heeft een werkplaats in Evergem en komt ook aan huis in Gent, Eeklo en omstreken. Zo’n werkgebied moet een bezoeker meteen zien. Op de site staat het daarom bovenaan, met een knop voor een offerte en een knop naar de prijzen.' },
          { type: 'links', items: [{ to: '/realisaties/detailing-bros', label: 'Bekijk de realisatie', text: 'wat ik voor Detailing Bros bouwde.' }] },
        ],
      },
      {
        h2: 'Voor zaken die bij de klant werken',
        blocks: [
          { type: 'p', text: 'Werk je bij klanten thuis of in meerdere gemeenten? Dan zet ik dit duidelijk op je site:' },
          {
            type: 'list',
            items: [
              'In welke gemeenten je werkt',
              'Welke diensten je daar aanbiedt',
              'Wat een verplaatsing kost, als je die aanrekent',
              'Hoe iemand snel een offerte vraagt of je belt',
            ],
          },
        ],
      },
      {
        h2: 'Prijs',
        blocks: [{ type: 'p', text: 'Een website van één pagina kost €545, tot 5 pagina’s €1.290 en een grotere site met CMS en database vanaf €2.350. Een abonnement start vanaf €195 opstart. ' + CTA_NOTE }],
      },
    ],
    faq: [
      { q: 'Waar ben je gevestigd?', a: 'Schoonstraat 175A, 9940 Evergem.' },
      { q: 'Werk je ook buiten Evergem en Eeklo?', a: 'Ja, vooral in Gent en Oost-Vlaanderen, en samenwerken kan in heel Vlaanderen.' },
    ],
    related: ['/website-laten-maken', '/webdesign-gent', '/pricing'],
    updated: '2026-12-26',
  },

  // ─── Case studies ────────────────────────────────────────────────────────
  {
    path: '/realisaties/tuinen-piens',
    kind: 'case',
    title: 'Tuinen Piens: website voor tuinonderhoud in Gent | ttrim.studio',
    description: 'Realisatie: website voor Tuinen Piens, tuinman in Gent, met een voor-en-na foto die verandert terwijl je scrolt.',
    eyebrow: 'Realisatie · Tuinonderhoud',
    h1: 'Tuinen Piens',
    intro: 'Een website voor Tuinen Piens, het tuinbedrijf van Filip Piens uit Gent: tuinonderhoud, snoeien en vellen, afsluitingen, opritten en terrassen.',
    media: { img: 'tuinen-piens', video: true, url: 'tuinonderhoudgent.be' },
    sections: [
      {
        h2: 'De opdracht',
        blocks: [{ type: 'p', text: 'Bezoekers moesten in één oogopslag zien wat een goed onderhouden tuin oplevert, en meteen een offerte kunnen vragen.' }],
      },
      {
        h2: 'Wat ik bouwde',
        blocks: [
          {
            type: 'list',
            items: [
              'Een homepage met een grote voor-en-na foto: terwijl je scrolt verandert een verwaarloosde tuin in een strak gazon',
              'Duidelijke knoppen voor een offerte en de diensten, bovenaan de pagina',
              'De vier diensten duidelijk op een rij: tuinonderhoud, afsluitingen, snoeien en vellen, opritten en terrassen',
              'Een SEO-titel en -beschrijving gericht op tuinonderhoud in Gent en de regio',
            ],
          },
        ],
      },
      {
        h2: 'Op de site vandaag',
        blocks: [
          { type: 'p', text: 'Een bezoeker met tuinwerk kan er meteen aan de slag:' },
          {
            type: 'list',
            items: [
              'De diensten bekijken, van onderhoud tot opritten en terrassen',
              'Bij afsluitingen de materialen vergelijken: hout, composiet en PVC, draad, steenkorven en tuinmuren',
              'Een offerte aanvragen vanaf de dienst die hij zoekt',
            ],
          },
        ],
      },
      {
        h2: 'Handig voor jouw zaak?',
        blocks: [
          { type: 'p', text: 'Verkoop je werk dat je kan zien? Dan overtuigt een foto van voor en na vaak sneller dan een lange uitleg.' },
          { type: 'links', items: [{ to: '/webdesign-gent', label: 'Webdesign in Gent', text: 'meer voorbeelden uit de stad.' }] },
        ],
      },
    ],
    related: ['/website-laten-maken', '/webdesign-gent', '/realisaties/detailing-bros'],
    updated: '2026-12-26',
  },
  {
    path: '/realisaties/detailing-bros',
    kind: 'case',
    title: 'Detailing Bros: website voor car detailing in Evergem | ttrim.studio',
    description: 'Realisatie: een premium website met boekingen en prijzen voor Detailing Bros, car detailing in Evergem.',
    eyebrow: 'Realisatie · Car detailing',
    h1: 'Detailing Bros',
    intro: 'Een website voor Detailing Bros, een car-detailingzaak in Evergem: reiniging, herstel en bescherming van auto’s, in de werkplaats of bij de klant thuis.',
    media: { img: 'detailingbros', url: 'detailingbros.be' },
    sections: [
      {
        h2: 'De opdracht',
        blocks: [{ type: 'p', text: 'De zaak wilde een uitstraling die past bij premium werk aan dure wagens, en een snelle manier voor klanten om een offerte te vragen.' }],
      },
      {
        h2: 'Wat ik bouwde',
        blocks: [
          {
            type: 'list',
            items: [
              'Een heldere, rustige homepage met de boodschap meteen bovenaan: reiniging, herstel en bescherming',
              'De Google-score en reviews zichtbaar op de homepage, als bewijs voor nieuwe klanten',
              'Duidelijke knoppen voor offerte aanvragen en prijzen bekijken, en het telefoonnummer altijd in beeld',
              'Pagina’s voor de diensten, de prijzen en een blog',
            ],
          },
        ],
      },
      {
        h2: 'Op de site vandaag',
        blocks: [
          { type: 'p', text: 'Een klant vindt er het antwoord op de vragen die anders per telefoon komen:' },
          {
            type: 'list',
            items: [
              'Welke behandelingen er zijn: detailing, polijsten, coatings en werk voor wagenparken',
              'Hoe lang een behandeling ongeveer duurt, in de veelgestelde vragen',
              'Of de zaak aan huis komt, met die keuze in het contactformulier',
              'Waar de werkplaats is en welke streek ze bedient',
            ],
          },
        ],
      },
      {
        h2: 'Handig voor jouw zaak?',
        blocks: [
          { type: 'p', text: 'Krijg je telkens dezelfde vragen? Zet de antwoorden op je site. Dan vraagt een klant meteen een offerte met de juiste informatie.' },
          { type: 'links', items: [{ to: '/webdesign-evergem', label: 'Webdesign in Evergem en Eeklo', text: 'voor zaken in de buurt.' }] },
        ],
      },
    ],
    related: ['/website-laten-maken', '/webdesign-evergem', '/realisaties/pizza-truck-herri'],
    updated: '2026-12-26',
  },
  {
    path: '/realisaties/pizza-truck-herri',
    kind: 'case',
    title: 'Pizza Truck Herri: website voor pizzatruck en catering | ttrim.studio',
    description: 'Realisatie: website voor Pizza Truck Herri, met menu, catering en offerteaanvragen voor evenementen.',
    eyebrow: 'Realisatie · Food truck',
    h1: 'Pizza Truck Herri',
    intro: 'Een website voor Pizza Truck Herri: authentieke pizza uit een mobiele oven, voor feesten, bedrijfsevents en catering.',
    media: { img: 'pizzatruckherri', url: 'pizzatruckherri.com' },
    sections: [
      {
        h2: 'De opdracht',
        blocks: [{ type: 'p', text: 'Klanten moesten in een paar seconden zien wat Herri aanbiedt en meteen een offerte kunnen vragen voor hun evenement.' }],
      },
      {
        h2: 'Wat ik bouwde',
        blocks: [
          {
            type: 'list',
            items: [
              'Een homepage met een sfeerfoto van de verlichte pizzatruck bij nacht',
              'Een vaste balk “Vraag een offerte aan” bovenaan elke pagina, en een infobalk voor grotere bestellingen',
              'Pagina’s voor het pizzamenu, catering en events, en foto’s',
              'Een WhatsApp-knop om de zaak direct te contacteren',
            ],
          },
        ],
      },
      {
        h2: 'Op de site vandaag',
        blocks: [
          { type: 'p', text: 'De site bedient twee soorten klanten, wie pizza wil bestellen en wie een feest plant:' },
          {
            type: 'list',
            items: [
              'Het pizzamenu',
              'Catering en events, van kleine feesten tot bedrijfsevenementen',
              'Een galerij met sfeerbeelden',
              'Info over grotere bestellingen: de dag ervoor bestellen, afhalen of laten leveren tegen meerprijs',
            ],
          },
        ],
      },
      {
        h2: 'Handig voor jouw zaak?',
        blocks: [
          { type: 'p', text: 'Heb je twee soorten klanten? Geef elk een eigen weg op je site, zodat niemand moet zoeken.' },
          { type: 'links', items: [{ to: '/website-laten-maken', label: 'Website laten maken', text: 'zo werken we samen.' }] },
        ],
      },
    ],
    related: ['/website-laten-maken', '/realisaties/a-poppa', '/pricing'],
    updated: '2026-12-26',
  },
  {
    path: '/realisaties/a-poppa',
    kind: 'case',
    title: 'A Poppa: website voor Italiaans restaurant in Gent | ttrim.studio',
    description: 'Realisatie: website voor A Poppa, Italiaans restaurant in Gent, met menu, afhaal, galerij en reservaties.',
    eyebrow: 'Realisatie · Restaurant',
    h1: 'A Poppa',
    intro: 'Een elegante website voor A Poppa, een Italiaans restaurant in Gent: “een smaak van thuis”.',
    media: { img: 'apoppa', url: 'apoppa.com' },
    sections: [
      {
        h2: 'De opdracht',
        blocks: [{ type: 'p', text: 'Het restaurant wilde online dezelfde warme, verfijnde sfeer als in de zaak, en gasten makkelijk laten reserveren of afhalen.' }],
      },
      {
        h2: 'Wat ik bouwde',
        blocks: [
          {
            type: 'list',
            items: [
              'Een rustig, klassiek ontwerp met sfeerfoto’s van gerechten',
              'Knoppen voor reserveren, het menu, afhaal, route en bellen',
              'Een nieuwsbalk bovenaan voor uitzonderlijke sluitingsdagen',
            ],
          },
        ],
      },
      {
        h2: 'Op de site vandaag',
        blocks: [
          { type: 'p', text: 'Een gast die vanavond wil eten, hoeft niet te zoeken:' },
          {
            type: 'list',
            items: [
              'Bovenaan staat of het restaurant open is en wanneer het opent',
              'Het menu en een apart afhaalmenu',
              'Openingsuren en het adres op de Eilanderskaai, met een knop voor de route',
              'Een galerij die de sfeer van de zaak toont',
            ],
          },
        ],
      },
      {
        h2: 'Handig voor jouw zaak?',
        blocks: [
          { type: 'p', text: 'Heb je een restaurant of winkel? Openingsuren, adres en de knop om te reserveren horen zichtbaar te zijn zonder te zoeken.' },
          { type: 'links', items: [{ to: '/webdesign-gent', label: 'Webdesign in Gent', text: 'meer voorbeelden uit de stad.' }] },
        ],
      },
    ],
    related: ['/website-laten-maken', '/webdesign-gent', '/realisaties/detailing-bros'],
    updated: '2026-12-26',
  },
  {
    path: '/realisaties/kantara-international',
    kind: 'case',
    title: 'Kantara International: B2B-website Europa–Afrika | ttrim.studio',
    description: 'Realisatie: B2B-portaal voor Kantara International, dat Europese fabrikanten verbindt met Afrikaanse markten.',
    eyebrow: 'Realisatie · B2B',
    h1: 'Kantara International',
    intro: 'Een B2B-website voor Kantara International, dat Europese fabrikanten helpt om de Afrikaanse markt te betreden.',
    media: { img: 'kantara-international', video: true, url: 'kantara-international.com' },
    sections: [
      {
        h2: 'De opdracht',
        blocks: [{ type: 'p', text: 'Een internationaal publiek moest meteen begrijpen wat Kantara doet en vertrouwen krijgen in een partner voor markttoegang en regelgeving.' }],
      },
      {
        h2: 'Wat ik bouwde',
        blocks: [
          {
            type: 'list',
            items: [
              'Een openingsbeeld met een brug tussen twee werelden, als symbool voor wat Kantara doet',
              'Een lichte, rustige stijl in goud- en natuurtinten, met een zwevende navigatie',
              'Pagina’s voor de diensten, het bedrijf en contact',
            ],
          },
        ],
      },
      {
        h2: 'Op de site vandaag',
        blocks: [
          { type: 'p', text: 'De doelgroep is internationaal, en dat zie je in de opbouw:' },
          {
            type: 'list',
            items: [
              'De site bestaat in het Engels, Frans en Arabisch',
              'De diensten staan uitgelegd, onder meer juridisch advies, contractbeheer en openbare aanbestedingen in Afrikaanse landen',
              'Een bezoeker kan contact opnemen via een formulier, e-mail of telefoon',
            ],
          },
        ],
      },
      {
        h2: 'Handig voor jouw zaak?',
        blocks: [
          { type: 'p', text: 'Werk je met klanten in meerdere landen? Een site in hun taal neemt een eerste drempel weg. Een extra taal kost bij mij €195.' },
          { type: 'links', items: [{ to: '/website-laten-maken', label: 'Website laten maken', text: 'zo werken we samen.' }] },
        ],
      },
    ],
    related: ['/website-laten-maken', '/automatisatie', '/pricing'],
    updated: '2026-12-26',
  },

  // ─── Articles ────────────────────────────────────────────────────────────
  {
    path: '/blog/wat-kost-een-website-laten-maken',
    kind: 'article',
    title: 'Wat kost een website laten maken in België? (2026) | ttrim.studio',
    description:
      'Een website laten maken kost bij mij tussen €545 en €2.350+, of vanaf €195 met een abonnement. Zo zie je waar de prijs van afhangt.',
    eyebrow: 'Blog · Prijzen',
    h1: 'Wat kost een website laten maken in België?',
    intro:
      'Kort antwoord: bij mij kost een website tussen €545 (één pagina) en €2.350 of meer (grote site met CMS en database). Wil je minder in één keer betalen, dan start een abonnement vanaf €195 plus een maandbedrag. Hieronder lees je waar de prijs van afhangt.',
    sections: [
      {
        h2: 'Mijn prijzen op een rij',
        blocks: [
          {
            type: 'table',
            head: ['Pakket', 'Wat je krijgt', 'Eenmalig', 'Abonnement'],
            rows: [
              ['Starter', '1 pagina, responsive, contactformulier', '€545', '€195 + €54/maand'],
              ['Advanced', "Tot 5 pagina's + CMS", '€1.290', '€385 + €69/maand'],
              ['Premium', "5+ pagina's, CMS, database, animaties", 'vanaf €2.350', '€785 + €115/maand'],
            ],
          },
          { type: 'p', text: CTA_NOTE },
        ],
      },
      {
        h2: 'Waar hangt de prijs van af?',
        blocks: [
          {
            type: 'list',
            items: [
              "Het aantal pagina's: een one-pager is sneller klaar dan een site met tien pagina's.",
              'Of je zelf teksten wil aanpassen: dan heb je een CMS nodig.',
              'Extra functies: een database, een klantenlogin, automatische koppelingen of een chatbot.',
              'Meertaligheid: elke extra taal kost bij mij €195.',
              'Het ontwerp: een uniek ontwerp met animaties vraagt meer werk dan een eenvoudige opmaak.',
            ],
          },
        ],
      },
      {
        h2: 'Eenmalig of abonnement?',
        blocks: [
          { type: 'p', text: 'Bij een eenmalige aankoop betaal je de volledige prijs en ben je eigenaar van de code. Daarna kies je zelf voor onderhoud: Care (€24/maand) of Growth (€54/maand).' },
          { type: 'p', text: 'Met een abonnement betaal je een lagere opstartprijs en een vast maandbedrag. Het Growth-onderhoud zit er dan al in: hosting, aanpassingen tot een uur per maand, een maandelijks Google-rapport en SEO-advies.' },
        ],
      },
      {
        h2: 'Vergeet de vaste kosten niet',
        blocks: [
          { type: 'p', text: 'Een website heeft ook doorlopende kosten: je domeinnaam, hosting, een SSL-certificaat en updates. Bij Care en Growth zitten hosting, SSL en updates inbegrepen. Je domeinnaam blijft op jouw naam.' },
        ],
      },
    ],
    faq: [
      { q: 'Is een goedkope website een goed idee?', a: 'Een goedkope sjabloon kan volstaan om te starten. Wil je dat klanten je vinden en contact opnemen, dan loont een snelle site op maat met een duidelijke structuur.' },
      { q: 'Komt er btw bij?', a: 'Nee. Ik werk onder de vrijstellingsregeling voor kleine ondernemingen, dus de prijzen zijn de prijzen die je betaalt.' },
    ],
    related: ['/website-laten-maken', '/pricing', '/automatisatie'],
    updated: '2026-11-04',
  },
  {
    path: '/blog/veelgestelde-vragen-website-laten-maken',
    kind: 'article',
    title: 'Website laten maken in Gent: veelgestelde vragen | ttrim.studio',
    description:
      'Antwoorden op de meest gestelde vragen over een website laten maken in Gent en Oost-Vlaanderen: kostprijs, doorlooptijd, eigendom, onderhoud, apps en automatisatie.',
    eyebrow: 'Blog · Veelgestelde vragen',
    h1: 'Website laten maken: veelgestelde vragen',
    intro:
      'Je overweegt een website voor je zaak in Gent, Evergem of Oost-Vlaanderen? Dit zijn de vragen die zelfstandigen en kmo’s me het vaakst stellen, met een eerlijk antwoord.',
    sections: [
      {
        h2: 'Voor wie bouw ik websites?',
        blocks: [{ type: 'p', text: 'Voor zelfstandigen en kmo’s in Gent, Evergem en Oost-Vlaanderen: aannemers, horeca, tuinbedrijven, dienstverleners en meer. Ik werk persoonlijk, van eerste gesprek tot oplevering.' }],
      },
      {
        h2: 'Hoe lang duurt het om een website te laten maken?',
        blocks: [{ type: 'p', text: 'Een eenvoudige website is meestal binnen enkele weken klaar. De planning start zodra de briefing en de inhoud binnen zijn, en je krijgt vooraf een duidelijke timing. Inbegrepen zijn twee revisierondes.' }],
      },
      {
        h2: 'Is mijn website na oplevering echt van mij?',
        blocks: [{ type: 'p', text: 'Bij een eenmalige aankoop wel: de website is volledig van jou vanaf dag 1, inclusief je domeinnaam. Bij een abonnement krijg je een gebruiksrecht, met de mogelijkheid om de website later over te nemen.' }],
      },
      {
        h2: 'Doe je ook onderhoud en hosting?',
        blocks: [{ type: 'p', text: 'Ja. Hosting, SSL, beveiliging, back-ups en updates zitten in het onderhoudsplan Care (€24/maand) of Growth (€54/maand). Bij een abonnement is Growth inbegrepen.' }],
      },
      {
        h2: 'Maak je ook apps, chatbots of automatisaties?',
        blocks: [{ type: 'p', text: 'Ja. Naast websites bouw ik iPhone-apps, chatbots en AI-assistenten, en automatiseer ik terugkerend werk zoals formulieren, e-mail en offertes.' }],
      },
    ],
    faq: [
      { q: 'Voor wie bouw je websites?', a: 'Voor zelfstandigen en kmo’s in Gent, Evergem en Oost-Vlaanderen: aannemers, horeca, tuinbedrijven, dienstverleners en meer.' },
      { q: 'Hoeveel kost een website?', a: 'Dat hangt af van het aantal pagina’s en de functies. Je kiest tussen een eenmalige prijs of een abonnement met lage opstartkost. Alle prijzen staan op de prijzenpagina.' },
      { q: 'Hoe lang duurt het om een website te laten maken?', a: 'Een eenvoudige website is meestal binnen enkele weken klaar. De planning start zodra de briefing en de inhoud binnen zijn.' },
      { q: 'Is mijn website na oplevering echt van mij?', a: 'Bij een eenmalige aankoop wel, volledig vanaf dag 1. Bij een abonnement krijg je een gebruiksrecht met de mogelijkheid om de website later over te nemen.' },
      { q: 'Doe je ook onderhoud en hosting?', a: 'Ja, via Care (€24/maand) of Growth (€54/maand). Bij een abonnement zit het onderhoud inbegrepen.' },
      { q: 'Maak je ook apps of automatisaties?', a: 'Ja: iPhone-apps, chatbots, AI-assistenten en automatisaties voor formulieren, e-mail en offertes.' },
    ],
    related: ['/website-laten-maken', '/pricing', '/blog/wat-kost-een-website-laten-maken'],
    updated: '2026-11-20',
  },
  {
    path: '/blog/website-laten-maken-gent',
    kind: 'article',
    title: 'Website laten maken in Gent: waar op letten? | ttrim.studio',
    description:
      'Een website laten maken in Gent of Oost-Vlaanderen? Dit zijn de 6 dingen waarop je best let: prijs, eigendom, snelheid, vindbaarheid, onderhoud en wie je aanspreekpunt is.',
    eyebrow: 'Blog · Gids',
    h1: 'Website laten maken in Gent: waar op letten?',
    intro:
      'Een website laten maken lijkt eenvoudig, tot je offertes naast elkaar legt en elk bedrijf iets anders belooft. Dit zijn de zes punten waarop je als zelfstandige of kmo in Gent en Oost-Vlaanderen best let, voor je tekent.',
    sections: [
      {
        h2: '1. Vraag wat de prijs precies omvat',
        blocks: [
          { type: 'p', text: 'Twee offertes kunnen er even goedkoop uitzien en toch niet hetzelfde bevatten. Check of hosting, je domeinnaam, SSL, een contactformulier en aanpassingen na de oplevering erin zitten. En kijk of de prijs met of zonder btw is: dat verschilt snel 21%.' },
          { type: 'p', text: 'Bij mij zijn de prijzen eindprijzen, omdat ik onder de vrijstellingsregeling voor kleine ondernemingen werk. Je vindt ze op de prijzenpagina.' },
        ],
      },
      {
        h2: '2. Wees zeker dat de website van jou is',
        blocks: [
          { type: 'p', text: 'Sommige bureaus houden de website in eigendom en verhuren hem aan je. Stop je, dan sta je met niets. Vraag dus uitdrukkelijk: wie is eigenaar van de code, van het ontwerp en van de domeinnaam?' },
          { type: 'p', text: 'Bij een eenmalige aankoop is de website bij mij volledig van jou. Bij een abonnement krijg je een gebruiksrecht, met de mogelijkheid om de website later over te nemen.' },
        ],
      },
      {
        h2: '3. Snelheid telt, vooral op je gsm',
        blocks: [
          { type: 'p', text: 'De meeste bezoekers komen via hun telefoon. Een trage website kost je klanten voor ze je aanbod gezien hebben, en Google houdt rekening met laadsnelheid. Test je huidige of voorgestelde website gratis met PageSpeed Insights en vraag naar de score op mobiel.' },
        ],
      },
      {
        h2: '4. Zorg dat klanten je ook vinden',
        blocks: [
          {
            type: 'list',
            items: [
              'Een duidelijke titel en beschrijving per pagina, met je activiteit en regio.',
              'Aparte pagina’s per dienst, zodat Google weet waarvoor je gevonden wil worden.',
              'Een Google Bedrijfsprofiel met je openingstijden, foto’s en reviews.',
              'Gestructureerde gegevens (zoals bedrijfsgegevens), zodat Google je correct toont.',
            ],
          },
        ],
      },
      {
        h2: '5. Wie houdt de website up-to-date?',
        blocks: [
          { type: 'p', text: 'Een website is nooit af. Software moet bijgewerkt worden, je openingsuren of prijzen veranderen, en een beveiligingsprobleem moet snel opgelost worden. Spreek dus vooraf af wie dat doet en wat het kost, bijvoorbeeld via een vast maandbedrag voor hosting en onderhoud.' },
        ],
      },
      {
        h2: '6. Wie is je aanspreekpunt?',
        blocks: [
          { type: 'p', text: 'Bij een grote speler praat je met een accountmanager die jouw verhaal doorgeeft aan een ontwerper en een ontwikkelaar. Bij een kleine studio spreek je rechtstreeks met de persoon die je website bouwt. Dat scheelt misverstanden, tijd en heen-en-weer mails.' },
        ],
      },
      {
        h2: 'Een voorbeeld uit de regio',
        blocks: [
          { type: 'p', text: 'Wil je zien hoe dat er in de praktijk uitziet? Bekijk de realisaties voor een tuinbedrijf uit Gent, een detailingbedrijf en een pizzatruck. Elke website is op maat gebouwd en werkt vlot op telefoon en computer.' },
        ],
      },
    ],
    faq: [
      { q: 'Wat kost een website laten maken in Gent?', a: 'Dat hangt af van het aantal pagina’s en de functies. Je kiest tussen een eenmalige prijs of een abonnement met lage opstartkost. Op de prijzenpagina zie je alle bedragen.' },
      { q: 'Is een lokale webdesigner beter dan een groot bureau?', a: 'Dat hangt van je project af. Een kleine, lokale studio werkt persoonlijk en direct, een groot bureau heeft meer capaciteit voor omvangrijke projecten.' },
      { q: 'Hoe vind ik klanten uit mijn regio via Google?', a: 'Combineer een snelle website met duidelijke dienstenpagina’s, een volledig Google Bedrijfsprofiel en reviews van tevreden klanten.' },
    ],
    related: ['/website-laten-maken', '/pricing', '/blog/wat-kost-een-website-laten-maken', '/blog/veelgestelde-vragen-website-laten-maken'],
    updated: '2026-11-20',
  },
];

export const pageByPath = (path: string) => PAGES.find((p) => p.path === path);

/** Short labels for internal links */
export const LINK_LABELS: Record<string, string> = {
  '/website-laten-maken': 'Website laten maken',
  '/webdesign-gent': 'Webdesign in Gent',
  '/webdesign-evergem': 'Webdesign in Evergem en Eeklo',
  '/automatisatie': 'Automatisatie',
  '/app-laten-ontwikkelen': 'App laten ontwikkelen',
  '/realisaties/tuinen-piens': 'Realisatie: Tuinen Piens',
  '/realisaties/detailing-bros': 'Realisatie: Detailing Bros',
  '/realisaties/pizza-truck-herri': 'Realisatie: Pizza Truck Herri',
  '/realisaties/a-poppa': 'Realisatie: A Poppa',
  '/realisaties/kantara-international': 'Realisatie: Kantara International',
  '/blog/wat-kost-een-website-laten-maken': 'Wat kost een website laten maken?',
  '/blog/veelgestelde-vragen-website-laten-maken': 'Veelgestelde vragen',
  '/blog/website-laten-maken-gent': 'Website laten maken in Gent: waar op letten?',
  '/pricing': 'Alle prijzen',
  '/owlog': 'Owlog',
};
