import { PAGES } from './pages';

/** Head data for every indexable route; used by the prerender and the sitemap. */
export const SITE = 'https://ttrim.studio';

export type RouteMeta = { path: string; title: string; description: string; priority: number };

export const ROUTES: RouteMeta[] = [
  {
    path: '/',
    title: 'Trim Tahirsylaj — Websites, apps en automatisatie | ttrim.studio',
    description:
      'Websites op maat, iPhone-apps en automatisatie voor zelfstandigen en kmo’s in Gent en Oost-Vlaanderen. Bekijk mijn realisaties en prijzen.',
    priority: 1,
  },
  {
    path: '/pricing',
    title: 'Prijzen website laten maken: pakketten vanaf €545 | ttrim.studio',
    description:
      'Transparante prijzen: Starter €545, Advanced €1.290, Premium vanaf €2.350, of een abonnement. Onderhoud Care €24 en Growth €54 per maand.',
    priority: 0.9,
  },
  {
    path: '/owlog',
    title: 'Owlog — Trading journal voor iPhone',
    description: 'Owlog is een trading journal voor iPhone: houd je trades bij, bekijk statistieken en herken je patronen.',
    priority: 0.6,
  },
  { path: '/10k/supporto', title: 'Supporto — First to 10K', description: 'Aiuto e contatti per First to 10K, il gioco tra amici a chi arriva primo a 10K.', priority: 0.3 },
  { path: '/10k/privacy', title: 'Informativa privacy — First to 10K', description: 'Quali dati usa First to 10K, dove sono conservati e quali sono i tuoi diritti (GDPR).', priority: 0.2 },
  { path: '/10k/termini', title: 'Termini di servizio — First to 10K', description: 'Le regole di First to 10K: nessun soldo passa dall’app, importi auto-dichiarati, solo maggiorenni.', priority: 0.2 },
  { path: '/10k/en/support', title: 'Support — First to 10K', description: 'Help and contact for First to 10K, the game between friends: who gets to 10K first.', priority: 0.3 },
  { path: '/10k/en/privacy', title: 'Privacy policy — First to 10K', description: 'What data First to 10K uses, where it is stored and what your rights are (GDPR).', priority: 0.2 },
  { path: '/10k/en/terms', title: 'Terms of service — First to 10K', description: 'The rules of First to 10K: no money goes through the app, self-declared amounts, adults only.', priority: 0.2 },
  { path: '/10k/nl/ondersteuning', title: 'Ondersteuning — First to 10K', description: 'Hulp en contact voor First to 10K, het spel tussen vrienden: wie haalt als eerste 10K.', priority: 0.3 },
  { path: '/10k/nl/privacy', title: 'Privacybeleid — First to 10K', description: 'Welke gegevens First to 10K gebruikt, waar ze bewaard worden en welke rechten je hebt (AVG).', priority: 0.2 },
  { path: '/10k/nl/voorwaarden', title: 'Gebruiksvoorwaarden — First to 10K', description: 'De regels van First to 10K: er gaat geen geld door de app, zelf opgegeven bedragen, alleen volwassenen.', priority: 0.2 },
  {
    path: '/privacy',
    title: 'Privacy & cookies | ttrim.studio',
    description: 'Hoe ttrim.studio omgaat met je gegevens en cookies.',
    priority: 0.2,
  },
  ...PAGES.map((p) => ({
    path: p.path,
    title: p.title,
    description: p.description,
    priority: p.kind === 'service' ? 0.9 : p.kind === 'article' ? 0.7 : 0.6,
  })),
];

/** Organization data, on every page */
export const LOCAL_BUSINESS = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'ttrim.studio',
  alternateName: 'Trim Tahirsylaj',
  url: SITE,
  logo: `${SITE}/brand/icon-512.png`,
  image: `${SITE}/work/detailingbros.webp`,
  telephone: '+32451130597',
  email: 'info@ttrim.studio',
  vatID: 'BE1036404220',
  priceRange: '€€',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Schoonstraat 175A',
    postalCode: '9940',
    addressLocality: 'Evergem',
    addressRegion: 'Oost-Vlaanderen',
    addressCountry: 'BE',
  },
  areaServed: ['Gent', 'Evergem', 'Oost-Vlaanderen', 'Vlaanderen'],
  knowsAbout: ['Webdesign', 'Website laten maken', 'Automatisatie', 'iOS-apps'],
};
