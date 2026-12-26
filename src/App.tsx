/**
* @license
* SPDX-License-Identifier: Apache-2.0
*/

import { useState, useEffect, useRef, type ReactNode, type RefObject } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Mail, Menu, Plus, X } from 'lucide-react';
import MeshBackground from './components/MeshBackground';
import { openCookieSettings } from './components/CookieConsent';

// --- i18n ---
const translations = {
  nl: {
    nav: { work: 'Werk', services: 'Diensten', pricing: 'Prijzen', contact: 'Contact' },
    cta: 'Stuur een WhatsApp',
    hero: {
      title: 'Websites, apps en automatisatie voor je zaak.',
      text: 'Ik ontwerp en bouw ze zelf, vanuit Evergem, voor zelfstandigen en kmo’s in Gent en Oost-Vlaanderen.',
      work: 'Bekijk mijn werk',
      caption: 'Detailing Bros, car detailing in Evergem',
    },
    work: {
      title: 'Sites die nu online staan',
      visit: 'Bezoek de site',
      story: 'Wat ik bouwde',
      items: {
        'tuinen-piens': 'Tuinonderhoud in Gent. De voor-en-na foto verandert terwijl je scrolt.',
        pizzatruckherri: 'Pizzatruck en catering, met offerteaanvraag voor evenementen.',
        apoppa: 'Italiaans restaurant in Gent, met menu, afhaal en reservaties.',
        'kantara-international': 'B2B-handel tussen Europa en Afrika.',
      } as Record<string, string>,
    },
    services: {
      title: 'Wat ik voor je bouw',
      items: [
        { to: '/website-laten-maken', title: 'Website laten maken', text: 'Een ontwerp op maat, vlot op gsm en computer, met contactformulier of WhatsApp-knop.', price: 'Vanaf €545' },
        { to: '/automatisatie', title: 'Automatisatie', text: 'Formulieren, e-mail, agenda en CRM werken vanzelf samen. Je typt niets meer over.', price: 'Vanaf €575' },
        { to: '/app-laten-ontwikkelen', title: 'App laten ontwikkelen', text: 'Een iPhone-app van idee tot App Store, inclusief de goedkeuring door Apple.', price: 'Offerte op maat' },
      ],
    },
    prices: {
      title: 'Wat een website kost',
      once: 'Eenmalig kopen',
      sub: 'Abonnement',
      onceNote: 'Je bent vanaf dag één eigenaar van de volledige code.',
      subNote: 'Lagere opstartprijs. Het Growth-onderhoud zit in het maandbedrag.',
      month: 'per maand',
      start: 'bij de start, dan',
      from: 'vanaf',
      packages: ['1 pagina', 'Tot 5 pagina’s', '5+ pagina’s met CMS en database'],
      vat: 'Btw niet van toepassing (vrijstellingsregeling kleine onderneming). Premium is een richtprijs.',
      all: 'Alle prijzen en opties',
    },
    steps: {
      title: 'Zo werken we samen',
      items: [
        ['Kennismaking', 'Je vertelt wat je zaak doet en wie je klanten zijn.'],
        ['Offerte', 'Een duidelijke prijs vooraf, zonder verrassingen.'],
        ['Ontwerp en bouw', 'Je ziet de site groeien en geeft feedback.'],
        ['Lancering', 'De site gaat online op je eigen domeinnaam.'],
        ['Onderhoud', 'Met Care of Growth blijft alles veilig en up-to-date.'],
      ],
    },
    apps: { title: 'Owlog, mijn eigen app', desc: 'Een trading journal voor iPhone. Nu in de App Store.', discover: 'Ontdek Owlog', store: 'Open in de App Store' },
    faq: {
      title: 'Vaak gevraagd',
      items: [
        ['Is de website van mij?', 'Bij een eenmalige aankoop wel, volledig vanaf dag 1. Bij een abonnement krijg je een gebruiksrecht met de mogelijkheid om de website later over te nemen.'],
        ['Hoe lang duurt het?', 'Een eenvoudige website is meestal binnen enkele weken klaar. De planning start zodra de briefing en de inhoud binnen zijn.'],
        ['Doe je ook onderhoud en hosting?', 'Ja, via Care (€24 per maand) of Growth (€54 per maand). Bij een abonnement zit Growth inbegrepen.'],
        ['Werk je alleen in Gent?', 'Ik zit in Evergem en werk vooral voor zaken in Gent en Oost-Vlaanderen, maar samenwerken kan in heel Vlaanderen.'],
      ],
    },
    about: {
      title: 'Je praat met wie je site bouwt.',
      text: 'Ik ben Trim Tahirsylaj. Van het eerste gesprek tot de oplevering werk je rechtstreeks met mij.',
      slogan: 'Executie wint van ideeën.',
    },
    contact: { title: 'Een project in gedachten? Laten we praten.' },
    footer: 'Privacy & cookies',
  },
  en: {
    nav: { work: 'Work', services: 'Services', pricing: 'Pricing', contact: 'Contact' },
    cta: 'Send a WhatsApp',
    hero: {
      title: 'Websites, apps and automation for your business.',
      text: 'I design and build them myself, from Evergem, for independents and small businesses in Ghent and East Flanders.',
      work: 'See my work',
      caption: 'Detailing Bros, car detailing in Evergem',
    },
    work: {
      title: 'Sites that are live now',
      visit: 'Visit the site',
      story: 'What I built',
      items: {
        'tuinen-piens': 'Garden maintenance in Ghent. The before and after photo changes as you scroll.',
        pizzatruckherri: 'Pizza truck and catering, with quote requests for events.',
        apoppa: 'Italian restaurant in Ghent, with menu, takeaway and bookings.',
        'kantara-international': 'B2B trade between Europe and Africa.',
      } as Record<string, string>,
    },
    services: {
      title: 'What I build for you',
      items: [
        { to: '/website-laten-maken', title: 'Websites', text: 'A custom design that works well on phone and computer, with a contact form or WhatsApp button.', price: 'From €545' },
        { to: '/automatisatie', title: 'Automation', text: 'Forms, email, calendar and CRM work together on their own. No more retyping.', price: 'From €575' },
        { to: '/app-laten-ontwikkelen', title: 'iPhone apps', text: 'An iPhone app from idea to App Store, including Apple’s review.', price: 'Custom quote' },
      ],
    },
    prices: {
      title: 'What a website costs',
      once: 'Buy once',
      sub: 'Subscription',
      onceNote: 'You own the full source code from day one.',
      subNote: 'Lower starting price. Growth maintenance is included in the monthly fee.',
      month: 'per month',
      start: 'to start, then',
      from: 'from',
      packages: ['1 page', 'Up to 5 pages', '5+ pages with CMS and database'],
      vat: 'VAT not applicable (Belgian small business exemption). The Premium price is indicative.',
      all: 'All prices and options',
    },
    steps: {
      title: 'How we work together',
      items: [
        ['Introduction', 'You tell me what your business does and who your customers are.'],
        ['Quote', 'A clear price up front, without surprises.'],
        ['Design and build', 'You see the site grow and give feedback.'],
        ['Launch', 'The site goes online on your own domain name.'],
        ['Maintenance', 'With Care or Growth everything stays safe and up to date.'],
      ],
    },
    apps: { title: 'Owlog, my own app', desc: 'A trading journal for iPhone. Out now in the App Store.', discover: 'Discover Owlog', store: 'Open in the App Store' },
    faq: {
      title: 'Common questions',
      items: [
        ['Is the website mine?', 'With a one-time purchase, yes, fully from day one. With a subscription you get a right of use, with the option to take the site over later.'],
        ['How long does it take?', 'A simple website is usually ready within a few weeks. Planning starts once the briefing and content are in.'],
        ['Do you also do maintenance and hosting?', 'Yes, with Care (€24 per month) or Growth (€54 per month). A subscription includes Growth.'],
        ['Do you only work in Ghent?', 'I am based in Evergem and mostly work for businesses in Ghent and East Flanders, but we can work together anywhere in Flanders.'],
      ],
    },
    about: {
      title: 'You talk to the person who builds your site.',
      text: 'I am Trim Tahirsylaj. From the first talk to delivery you work directly with me.',
      slogan: 'Execution beats ideas.',
    },
    contact: { title: 'Got a project? Let’s talk.' },
    footer: 'Privacy & cookies',
  },
};

const WORK = [
  { img: 'tuinen-piens', title: 'Tuinen Piens', url: 'tuinonderhoudgent.be', video: true, story: '/realisaties/tuinen-piens' },
  { img: 'pizzatruckherri', title: 'Pizza Truck Herri', url: 'pizzatruckherri.com', story: '/realisaties/pizza-truck-herri' },
  { img: 'apoppa', title: 'A Poppa', url: 'apoppa.com', story: '/realisaties/a-poppa' },
  { img: 'kantara-international', title: 'Kantara International', url: 'kantara-international.com', video: true, story: '/realisaties/kantara-international' },
];
const HERO_WORK = { img: 'detailingbros', title: 'Detailing Bros', url: 'detailingbros.be', story: '/realisaties/detailing-bros' };

type Lang = keyof typeof translations;
type Copy = (typeof translations)['nl'];

// --- Smooth scroll utility ---
// Lazy images/videos can still load during the scroll and shift the target,
// so check again once the smooth scroll has settled and finish the move.
const smoothScrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  window.setTimeout(() => {
    if (Math.abs(el.getBoundingClientRect().top) > 4) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 900);
};

// --- Primitives ---

const WA = 'https://wa.me/32451130597';

const WhatsAppButton = ({ label, id }: { label: string; id?: string }) => (
  <a href={WA} target="_blank" rel="noopener noreferrer" id={id} className="btn btn-solid">
    <MessageSquare className="w-4 h-4" aria-hidden="true" />
    <span>{label}</span>
  </a>
);

// Phones get a floating WhatsApp button once the one in the opening has
// scrolled away.
const MobileWhatsApp = ({ label, show }: { label: string; show: boolean }) => (
  <div className={`lg:hidden fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-[calc(env(safe-area-inset-bottom)+1rem)] pointer-events-none transition-opacity duration-300 ${show ? 'opacity-100' : 'opacity-0 invisible'}`}>
    <a href={WA} target="_blank" rel="noopener noreferrer" className="pointer-events-auto btn btn-solid shadow-2xl shadow-black/50">
      <MessageSquare className="w-4 h-4" aria-hidden="true" />
      <span>{label}</span>
    </a>
  </div>
);

const Title = ({ children }: { children: ReactNode }) => (
  <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.08] text-balance">{children}</h2>
);

// --- Sections ---

const Navbar = ({ lang, setLang, t, visible, solid }: { lang: Lang; setLang: (l: Lang) => void; t: Copy; visible: boolean; solid: boolean }) => {
  const [open, setOpen] = useState(false);
  useEffect(() => { if (!visible) setOpen(false); }, [visible]);
  const go = (id: string) => { setOpen(false); smoothScrollTo(id); };
  const links = (cls: string) => (
    <>
      <button onClick={() => go('portfolio')} className={cls}>{t.nav.work}</button>
      <button onClick={() => go('diensten')} className={cls}>{t.nav.services}</button>
      <Link to="/pricing" onClick={() => setOpen(false)} className={cls}>{t.nav.pricing}</Link>
      <button onClick={() => go('contact')} className={cls}>{t.nav.contact}</button>
    </>
  );
  return (
    <nav
      id="main-nav"
      inert={!visible}
      className={`fixed top-0 inset-x-0 z-50 pt-[env(safe-area-inset-top)] transition-[transform,background-color] duration-300 ${visible ? '' : '-translate-y-full'} ${solid || open ? 'bg-[#0b242b]/95' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
        <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-3 font-semibold">
          <img src="/brand/logo.webp" alt="" className="w-11 h-11 object-contain" />
          <span className="hidden sm:inline">Trim Tahirsylaj</span>
        </Link>
        <div className="flex items-center gap-3 md:gap-7">
          <div className="hidden md:flex items-center gap-7">{links('text-[15px] text-white/80 hover:text-white')}</div>
          <div className="flex items-center rounded-full border border-white/15 p-1" role="group" aria-label="Taal / Language">
            {(['nl', 'en'] as const).map((l) => (
              <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`min-w-9 h-8 rounded-full text-xs font-semibold uppercase ${lang === l ? 'bg-white text-black' : 'text-white/70 hover:text-white'}`}>{l}</button>
            ))}
          </div>
          <button onClick={() => setOpen((v) => !v)} className="md:hidden flex items-center justify-center w-10 h-10 rounded-full border border-white/15" aria-label="Menu" aria-expanded={open}>
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>
      {open && <div className="md:hidden flex flex-col px-6 pb-4">{links('text-left py-3 text-lg border-t border-white/10')}</div>}
    </nav>
  );
};

// Desktop screenshot with the phone version overlapping its corner.
const Devices = ({ p, eager = false }: { p: { img: string; title: string; video?: boolean }; eager?: boolean }) => (
  <div className="relative pr-[7%] pb-[6%]">
    <div className="aspect-[16/10] overflow-hidden rounded-xl md:rounded-2xl border border-white/15 bg-black/40 shadow-2xl shadow-black/50">
      {p.video
        ? <LoopVideo src={`/work/${p.img}.mp4`} poster={`/work/${p.img}.webp`} className="w-full h-full object-cover object-top" />
        : <img src={`/work/${p.img}.webp`} alt={p.title} loading={eager ? 'eager' : 'lazy'} className="w-full h-full object-cover object-top" />}
    </div>
    <div className="absolute right-0 bottom-0 w-[22%] overflow-hidden rounded-[0.9rem] md:rounded-[1.6rem] border-[3px] border-white/20 bg-black shadow-2xl shadow-black/70">
      {p.video
        ? <LoopVideo src={`/work/${p.img}-m.mp4`} poster={`/work/${p.img}-m.webp`} className="w-full aspect-[390/844] object-cover object-top" />
        : <img src={`/work/${p.img}-m.webp`} alt="" loading={eager ? 'eager' : 'lazy'} className="w-full aspect-[390/844] object-cover object-top" />}
    </div>
  </div>
);

const Hero = ({ t }: { t: Copy }) => (
  <section id="hero-section" className="max-w-6xl mx-auto px-6 pt-28 md:pt-32 pb-16 md:pb-24 grid lg:grid-cols-[5fr_6fr] gap-12 lg:gap-14 items-center lg:min-h-[min(100svh,820px)]">
    <div>
      <h1 id="hero-headline" className="text-[2.15rem] leading-[1.08] md:text-6xl font-extrabold tracking-tight text-balance">{t.hero.title}</h1>
      <p className="mt-5 text-lg text-white/80 max-w-[34rem]">{t.hero.text}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <WhatsAppButton label={t.cta} id="whatsapp-cta" />
        <button onClick={() => smoothScrollTo('portfolio')} className="btn btn-line">{t.hero.work}</button>
      </div>
    </div>
    <figure>
      <a href={`https://${HERO_WORK.url}`} target="_blank" rel="noopener noreferrer" className="block">
        <Devices p={HERO_WORK} eager />
      </a>
      <figcaption className="mt-3 text-sm text-white/70">
        <Link to={HERO_WORK.story} className="underline underline-offset-4 decoration-white/30 hover:text-white">{t.hero.caption}</Link>
      </figcaption>
    </figure>
  </section>
);

// Muted looping clip of a client's hero; the screenshot is the poster, and
// reduced-motion users just get the still. Playback is driven by the card.
const stillMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// The poster (screenshot) is attached only when the card nears the screen,
// so the first load doesn't fetch every project's image.
const LoopVideo = ({ src, poster, className }: { src: string; poster: string; className: string }) => (
<video src={src} data-poster={poster} muted loop playsInline preload="none" className={className} />
);

// Plays a card's desktop + phone clips only while on screen, and keeps the
// phone clip locked to the desktop one so both show the same moment.
const useSyncedVideos = (card: RefObject<HTMLElement | null>) => {
useEffect(() => {
const el = card.current;
if (!el) return;
const vids = el.querySelectorAll<HTMLVideoElement>('video');
const main = vids[0], phone = vids[1];
if (!main) return;
const near = new IntersectionObserver(([e]) => {
if (!e.isIntersecting) return;
vids.forEach((v) => { if (v.dataset.poster) v.poster = v.dataset.poster; });
near.disconnect();
}, { rootMargin: '600px' });
near.observe(el);
if (stillMotion) return () => near.disconnect();
const sync = () => {
if (phone && Math.abs(phone.currentTime - main.currentTime) > 0.1) phone.currentTime = main.currentTime;
};
main.addEventListener('timeupdate', sync);
const io = new IntersectionObserver(([e]) => {
const vids = [main, phone].filter(Boolean) as HTMLVideoElement[];
if (e.isIntersecting) vids.forEach((v) => v.play().catch(() => {}));
else vids.forEach((v) => v.pause());
}, { rootMargin: '0px' });
io.observe(el);
return () => { near.disconnect(); io.disconnect(); main.removeEventListener('timeupdate', sync); };
}, [card]);
};

const ProjectLinks = ({ p, t }: { p: (typeof WORK)[number]; t: Copy }) => (
  <div className="mt-3 flex flex-wrap gap-x-5 text-[15px] font-medium">
    <a href={`https://${p.url}`} target="_blank" rel="noopener noreferrer" className="py-1 underline underline-offset-4 decoration-white/40 hover:decoration-white">{t.work.visit}<span className="sr-only">: {p.title}</span></a>
    <Link to={p.story} className="py-1 text-white/70 hover:text-white">{t.work.story}<span className="sr-only">: {p.title}</span></Link>
  </div>
);

// The first project is shown large, the others side by side.
const Portfolio = ({ t }: { t: Copy }) => {
  const [first, ...rest] = WORK;
  const firstRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  useSyncedVideos(firstRef);
  useSyncedVideos(gridRef);
  return (
    <section id="portfolio" className="max-w-6xl mx-auto px-6 py-16 md:py-24">
      <Title>{t.work.title}</Title>
      <article ref={firstRef} className="mt-10 grid lg:grid-cols-[2fr_1fr] gap-6 lg:gap-10 items-end">
        <Devices p={first} />
        <div className="lg:pb-8">
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight">{first.title}</h3>
          <p className="mt-2 text-white/75">{t.work.items[first.img]}</p>
          <ProjectLinks p={first} t={t} />
        </div>
      </article>
      <div ref={gridRef} className="mt-14 grid md:grid-cols-3 gap-10 md:gap-6">
        {rest.map((p) => (
          <article key={p.img}>
            <div className="aspect-[16/10] overflow-hidden rounded-xl border border-white/15 bg-black/40">
              {p.video
                ? <LoopVideo src={`/work/${p.img}.mp4`} poster={`/work/${p.img}.webp`} className="w-full h-full object-cover object-top" />
                : <img src={`/work/${p.img}.webp`} alt={p.title} loading="lazy" className="w-full h-full object-cover object-top" />}
            </div>
            <h3 className="mt-4 text-xl font-bold tracking-tight">{p.title}</h3>
            <p className="mt-1 text-white/75 text-[15px]">{t.work.items[p.img]}</p>
            <ProjectLinks p={p} t={t} />
          </article>
        ))}
      </div>
    </section>
  );
};

const Services = ({ t }: { t: Copy }) => (
  <section id="diensten" className="max-w-6xl mx-auto px-6 py-16 md:py-24">
    <Title>{t.services.title}</Title>
    <div className="mt-8 divide-y divide-white/15 border-y border-white/15">
      {t.services.items.map((sv) => (
        <Link key={sv.to} to={sv.to} className="group grid md:grid-cols-[4fr_5fr_2fr] gap-2 md:gap-8 py-7 md:items-baseline">
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight group-hover:underline underline-offset-4">{sv.title}</h3>
          <p className="text-white/75">{sv.text}</p>
          <p className="font-semibold md:text-right">{sv.price}</p>
        </Link>
      ))}
    </div>
  </section>
);

// Same amounts as /pricing and content/pages.ts.
const PRICES = [
  { name: 'Starter', once: 545, start: 195, monthly: 54 },
  { name: 'Advanced', once: 1290, start: 385, monthly: 69 },
  { name: 'Premium', once: 2350, start: 785, monthly: 115, from: true },
];
const euro = (n: number, lang: Lang) => `€${n.toLocaleString(lang === 'nl' ? 'nl-BE' : 'en-GB')}`;

const Prices = ({ t, lang }: { t: Copy; lang: Lang }) => {
  const [sub, setSub] = useState(false);
  return (
    <section id="prijzen" className="max-w-6xl mx-auto px-6 py-16 md:py-24">
      <div className="rounded-3xl bg-[#08171c]/85 p-5 md:p-12">
        <Title>{t.prices.title}</Title>
        <div className="mt-6 flex w-fit max-w-full rounded-full border border-white/20 p-1" role="group">
          {[false, true].map((v) => (
            <button key={String(v)} onClick={() => setSub(v)} aria-pressed={sub === v} className={`h-10 px-3 sm:px-5 whitespace-nowrap rounded-full text-sm font-semibold ${sub === v ? 'bg-white text-black' : 'text-white/80 hover:text-white'}`}>
              {v ? t.prices.sub : t.prices.once}
            </button>
          ))}
        </div>
        <p className="mt-3 text-white/75" aria-live="polite">{sub ? t.prices.subNote : t.prices.onceNote}</p>
        <div className="mt-8 divide-y divide-white/15 border-y border-white/15">
          {PRICES.map((p, i) => (
            <div key={p.name} className="grid grid-cols-[1fr_auto] gap-x-4 py-6 items-center">
              <div>
                <h3 className="text-xl font-bold">{p.name}</h3>
                <p className="text-white/70 text-[15px]">{t.prices.packages[i]}</p>
              </div>
              <p className="text-right">
                {p.from && !sub && <span className="text-white/70 text-sm mr-2">{t.prices.from}</span>}
                <span className="text-3xl md:text-4xl font-bold tabular-nums">{euro(sub ? p.start : p.once, lang)}</span>
                {sub && <span className="block max-w-[9rem] sm:max-w-none ml-auto text-sm text-white/75">{t.prices.start} {euro(p.monthly, lang)} {t.prices.month}</span>}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-white/65">{t.prices.vat}</p>
        <Link to="/pricing" className="mt-6 btn btn-line">{t.prices.all}</Link>
      </div>
    </section>
  );
};

const Steps = ({ t }: { t: Copy }) => (
  <section id="werkwijze" className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid lg:grid-cols-[2fr_3fr] gap-8 lg:gap-16">
    <Title>{t.steps.title}</Title>
    <ol className="space-y-7">
      {t.steps.items.map(([name, text]) => (
        <li key={name}>
          <h3 className="text-xl md:text-2xl font-bold tracking-tight">{name}</h3>
          <p className="mt-1 text-white/75">{text}</p>
        </li>
      ))}
    </ol>
  </section>
);

const AppCreator = ({ t }: { t: Copy }) => (
  <section id="apps" className="max-w-6xl mx-auto px-6 py-16 md:py-24">
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
      <div>
        <div className="flex items-center gap-4">
          <img src="/owlog/icon.webp" alt="" width={64} height={64} className="w-14 h-14 rounded-2xl" />
          <Title>{t.apps.title}</Title>
        </div>
        <p className="mt-3 text-white/75">{t.apps.desc}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link to="/owlog" className="btn btn-solid">{t.apps.discover}</Link>
        <a href="https://apps.apple.com/be/app/owlog/id6767484434" target="_blank" rel="noopener noreferrer" className="btn btn-line">{t.apps.store}</a>
      </div>
    </div>
    <div className="mt-10 grid md:grid-cols-3 gap-4">
      {['journal', 'stats', 'analytics'].map((s) => (
        <img key={s} src={`/owlog/duo/${s}.webp`} alt={`Owlog ${s}`} loading="lazy" width={1600} height={1150} className="w-full h-auto aspect-[1600/1150] object-cover rounded-2xl border border-white/10" />
      ))}
    </div>
  </section>
);

// Links to the Dutch articles (they carry the SEO text).
const ARTICLES = [
  { to: '/blog/wat-kost-een-website-laten-maken', title: 'Wat kost een website?' },
  { to: '/blog/veelgestelde-vragen-website-laten-maken', title: 'Veelgestelde vragen' },
  { to: '/blog/website-laten-maken-gent', title: 'Website laten maken in Gent' },
];

const Faq = ({ t }: { t: Copy }) => (
  <section id="vragen" className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid lg:grid-cols-[2fr_3fr] gap-8 lg:gap-16">
    <div>
      <Title>{t.faq.title}</Title>
      <ul className="mt-5 space-y-2 text-[15px]" lang="nl">
        {ARTICLES.map((a) => <li key={a.to}><Link to={a.to} className="text-white/75 hover:text-white underline underline-offset-4 decoration-white/30">{a.title}</Link></li>)}
      </ul>
    </div>
    <div className="divide-y divide-white/15 border-y border-white/15">
      {t.faq.items.map(([q, a]) => (
        <details key={q} className="group">
          <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {q}
            <Plus className="w-5 h-5 shrink-0 transition-transform group-open:rotate-45" aria-hidden="true" />
          </summary>
          <p className="pb-5 text-white/75">{a}</p>
        </details>
      ))}
    </div>
  </section>
);

const About = ({ t }: { t: Copy }) => (
  <section id="over" className="max-w-6xl mx-auto px-6 py-24 md:py-36">
    <p className="text-4xl md:text-7xl font-extrabold tracking-tight leading-[1.05] max-w-4xl text-balance">{t.about.title}</p>
    <p className="mt-6 text-lg text-white/80 max-w-xl">{t.about.text}</p>
    <p className="mt-2 text-lg font-semibold">{t.about.slogan}</p>
  </section>
);

const Contact = ({ t }: { t: Copy }) => (
  <section id="contact" className="max-w-6xl mx-auto px-6 py-20 md:py-32 border-t border-white/15">
    <Title>{t.contact.title}</Title>
    <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-start gap-3">
      <WhatsAppButton label={t.cta} />
      <a href="mailto:info@ttrim.studio" className="btn btn-line"><Mail className="w-4 h-4" aria-hidden="true" /> info@ttrim.studio</a>
      <a href="tel:+32451130597" className="btn btn-line">+32 451 13 05 97</a>
    </div>
  </section>
);

// --- App Root ---

export default function App() {
  const [lang, setLang] = useState<Lang>('nl');
  const [navVisible, setNavVisible] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  const last = useRef(0);
  const t = translations[lang];

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => { document.documentElement.style.scrollBehavior = ''; };
  }, []);

  useEffect(() => { document.documentElement.lang = lang; return () => { document.documentElement.lang = 'nl'; }; }, [lang]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setNavVisible(y < 50 || y < last.current);
      setScrollY(y);
      last.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip text-white selection:bg-brand/30">
      <MeshBackground />
      {/* Darkens the animated gradient so text stays readable over it. */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[#061418]/45" />

      <Navbar lang={lang} setLang={setLang} t={t} visible={navVisible} solid={scrollY > 50} />
      <MobileWhatsApp label={t.cta} show={scrollY > 500} />

      <main className="relative z-10">
        <Hero t={t} />
        <Portfolio t={t} />
        <Services t={t} />
        <Prices t={t} lang={lang} />
        <Steps t={t} />
        <AppCreator t={t} />
        <Faq t={t} />
        <About t={t} />
        <Contact t={t} />
      </main>

      <footer className="relative z-10 border-t border-white/15 pt-10 pb-28 lg:pb-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-sm text-white/70">
          <div className="flex items-center gap-4">
            <img src="/brand/logo.webp" alt="ttrim.studio" className="w-12 h-12 object-contain" />
            <p>&copy; {new Date().getFullYear()} Trim Tahirsylaj<br />BTW BE1036404220</p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/pricing" className="hover:text-white">{t.nav.pricing}</Link>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a>
            <Link to="/privacy" className="hover:text-white">{t.footer}</Link>
            <button onClick={openCookieSettings} className="hover:text-white">Cookies</button>
          </nav>
        </div>
      </footer>
    </div>
  );
}
