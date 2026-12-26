import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Play } from 'lucide-react';
import { Backdrop, READING, SiteHeader, SiteFooter, Title } from '../components/Site';

export const APP_STORE_URL = 'https://apps.apple.com/be/app/owlog/id6767484434';

type Lang = 'en' | 'nl';

const copy = {
  en: {
    title1: 'Your trading journal,',
    title2: 'finally clean.',
    sub: 'Log a trade in seconds, review it with the chart in front, and let the numbers show you what actually works.',
    download: 'Download on the',
    store: 'App Store',
    watch: 'See it in action',
    facts: ['Free to download', 'Your data stays on your iPhone', '8 languages', 'Made for iPhone Duo'],
    featuresTitle: 'Everything a trader needs. Nothing in the way.',
    features: [
      { title: 'Calendar journal', text: 'Every day coloured by its result, with weekly, monthly and yearly goals at a glance.' },
      { title: 'Chart-first review', text: 'Open a day and go through its trades one at a time: your screenshot first, then the numbers, then your own words.' },
      { title: 'Logged in seconds', text: 'Market, symbol, session and duration are taps and sliders — no menus. Your time goes into your notes.' },
      { title: 'Analytics that matter', text: 'Equity curve, win/loss split, long vs short, activity heatmap and session P&L to find your real edge.' },
      { title: 'Position size calculator', text: 'Type the stop in pips, points or price. Live ECB exchange rates, pip values that match Myfxbook to the cent.' },
      { title: 'Private by design', text: 'Everything is stored on your device, with optional sync through your own iCloud. No ads, no tracking.' },
    ],
    videosTitle: 'Watch it work',
    videos: [
      { src: 'review', title: 'Review your day', text: 'Swipe through each trade with the chart in front.' },
      { src: 'stats', title: 'Read your numbers', text: 'Switch periods and watch every metric update.' },
      { src: 'calc', title: 'Size it before you click', text: 'Change risk or market, the lot size follows instantly.' },
    ],
    galleryTitle: 'A closer look',
    gallery: ['Journal', 'Day review', 'Statistics', 'Recent trades', 'Analytics', 'Charts', 'Calculator', 'New trade'],
    duoTitle: 'Unfold it. Two columns.',
    duoText: 'On iPhone Duo, Owlog opens up into two columns: the calendar stays on the left while the day’s trades fill the right; your balance stays put while the charts scroll. The navigation bar moves to the side — left, right or bottom, you choose. Fold it, and it’s the iPhone app you know.',
    duoPoints: ['Two columns on every screen', 'Navigation bar on the left, right or bottom', 'Full landscape support'],
    duoTabs: ['Journal', 'Statistics', 'Analytics'],
    plansTitle: 'Start free. Go Pro when you’re ready.',
    free: 'Free',
    freeItems: ['Forex journal & calendar', 'Analytics for the last 7 days', 'Position calculator for every market', 'iCloud sync & 8 languages'],
    pro: 'Owlog Pro',
    proItems: ['Every market: indices, stocks, crypto, futures, commodities', 'Analytics across your full history', 'Multiple accounts', 'More screenshots and links per trade', 'PDF & CSV export'],
    proNote: 'Monthly or yearly subscription via the App Store. New users get a free 14-day full-access trial that does not auto-renew.',
    ctaTitle: 'Your next trade deserves a better journal.',
    legal: { support: 'Support', privacy: 'Privacy Policy', terms: 'Terms of Use', disclaimer: 'Risk Disclaimer' },
    risk: 'Trading involves significant risk. Owlog is a journaling and analysis tool, not financial advice.',
    madeBy: 'Designed and built by Trim Tahirsylaj',
  },
  nl: {
    title1: 'Je tradingjournal,',
    title2: 'eindelijk overzichtelijk.',
    sub: 'Log een trade in een paar seconden, bekijk hem met de grafiek voorop en laat de cijfers tonen wat echt werkt.',
    download: 'Download in de',
    store: 'App Store',
    watch: 'Bekijk het in actie',
    facts: ['Gratis te downloaden', 'Je gegevens blijven op je iPhone', '8 talen', 'Gemaakt voor iPhone Duo'],
    featuresTitle: 'Alles wat een trader nodig heeft. Niets dat in de weg zit.',
    features: [
      { title: 'Kalenderjournal', text: 'Elke dag gekleurd volgens het resultaat, met week-, maand- en jaardoelen in één oogopslag.' },
      { title: 'Review met grafiek', text: 'Open een dag en loop de trades één voor één door: eerst je screenshot, dan de cijfers, dan je eigen woorden.' },
      { title: 'In seconden gelogd', text: 'Markt, symbool, sessie en duur zijn tikken en schuifregelaars — geen menu’s. Je tijd gaat naar je notities.' },
      { title: 'Analyses die tellen', text: 'Equitycurve, winst/verlies, long vs short, activiteitenkaart en P&L per sessie om je echte edge te vinden.' },
      { title: 'Positiecalculator', text: 'Typ de stop in pips, punten of prijs. Live ECB-wisselkoersen, pipwaarden tot op de cent gelijk aan Myfxbook.' },
      { title: 'Privé vanaf de basis', text: 'Alles staat op je toestel, met optionele synchronisatie via je eigen iCloud. Geen advertenties, geen tracking.' },
    ],
    videosTitle: 'Zie het werken',
    videos: [
      { src: 'review', title: 'Review je dag', text: 'Swipe door elke trade met de grafiek voorop.' },
      { src: 'stats', title: 'Lees je cijfers', text: 'Wissel van periode en zie elke statistiek meebewegen.' },
      { src: 'calc', title: 'Bepaal je positie vooraf', text: 'Pas risico of markt aan, de lotgrootte volgt meteen.' },
    ],
    galleryTitle: 'Van dichterbij',
    gallery: ['Journal', 'Dagreview', 'Statistieken', 'Recente trades', 'Analyses', 'Grafieken', 'Calculator', 'Nieuwe trade'],
    duoTitle: 'Open hem. Twee kolommen.',
    duoText: 'Op iPhone Duo opent Owlog zich in twee kolommen: de kalender blijft links terwijl de trades van de dag rechts staan; je saldo blijft staan terwijl de grafieken scrollen. De navigatiebalk schuift naar de zijkant — links, rechts of onderaan, jij kiest. Klap hem dicht en het is de iPhone-app die je kent.',
    duoPoints: ['Twee kolommen op elk scherm', 'Navigatiebalk links, rechts of onderaan', 'Volledige ondersteuning voor liggend'],
    duoTabs: ['Journal', 'Statistieken', 'Analyses'],
    plansTitle: 'Begin gratis. Ga Pro wanneer je klaar bent.',
    free: 'Gratis',
    freeItems: ['Forexjournal & kalender', 'Analyses van de laatste 7 dagen', 'Positiecalculator voor elke markt', 'iCloud-sync & 8 talen'],
    pro: 'Owlog Pro',
    proItems: ['Elke markt: indices, aandelen, crypto, futures, grondstoffen', 'Analyses over je volledige geschiedenis', 'Meerdere accounts', 'Meer screenshots en links per trade', 'Export naar PDF & CSV'],
    proNote: 'Maand- of jaarabonnement via de App Store. Nieuwe gebruikers krijgen een gratis proefperiode van 14 dagen met volledige toegang, zonder automatische verlenging.',
    ctaTitle: 'Je volgende trade verdient een beter journal.',
    legal: { support: 'Support', privacy: 'Privacybeleid', terms: 'Gebruiksvoorwaarden', disclaimer: 'Risicodisclaimer' },
    risk: 'Trading brengt aanzienlijke risico’s met zich mee. Owlog is een journal- en analysetool, geen financieel advies.',
    madeBy: 'Ontworpen en gebouwd door Trim Tahirsylaj',
  },
} as const;

const galleryFiles = ['01-journal', '02-day-review', '03-statistics', '04-recent', '05-analytics', '06-charts', '07-calculator', '08-editor'];
const duoFiles = ['journal', 'stats', 'analytics'];

function AppleLogo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 384 512" className={className} fill="currentColor" aria-hidden="true">
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  );
}

function StoreButton({ t, large = false }: { t: (typeof copy)[Lang]; large?: boolean }) {
  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-3 rounded-2xl bg-white text-black transition-transform hover:scale-[1.03] active:scale-[0.98] ${large ? 'px-7 py-4' : 'px-5 py-3'}`}
    >
      <AppleLogo className={large ? 'h-8 w-8' : 'h-6 w-6'} />
      <span className="flex flex-col text-left leading-tight">
        <span className="text-[11px] font-medium opacity-70">{t.download}</span>
        <span className={`${large ? 'text-2xl' : 'text-lg'} font-semibold tracking-tight`}>{t.store}</span>
      </span>
    </a>
  );
}

/** CSS iPhone frame around a screenshot or video. */
function Phone({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-[2.9rem] bg-gradient-to-b from-zinc-700 via-zinc-900 to-zinc-800 p-[3px] shadow-2xl shadow-black/60 ${className}`}>
      <div className="relative rounded-[2.75rem] bg-black p-[9px]">
        <div className="relative overflow-hidden rounded-[2.2rem] bg-black aspect-[1206/2622]">
          {children}
          <div className="pointer-events-none absolute left-1/2 top-[1.4%] h-[3.3%] w-[30%] -translate-x-1/2 rounded-full bg-black" />
        </div>
      </div>
    </div>
  );
}

/** Book-style foldable frame with a visible hinge down the middle. */
function Duo({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative rounded-[2.4rem] bg-gradient-to-br from-zinc-600 via-zinc-900 to-zinc-700 p-[3px] shadow-2xl shadow-black/60">
      <div className="relative rounded-[2.25rem] bg-black p-3 md:p-4">
        <div className="relative overflow-hidden rounded-[1.6rem] bg-black aspect-[1914/1376]">
          <AnimatePresence mode="wait">
            <motion.img
              key={src}
              src={src}
              alt={alt}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
          </AnimatePresence>
          {/* Fold crease */}
          <div className="pointer-events-none absolute inset-y-0 left-1/2 w-10 -translate-x-1/2 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-black/50" />
        </div>
        <div className="absolute right-[24%] top-[3%] h-2.5 w-2.5 rounded-full bg-zinc-900 ring-1 ring-white/10" />
      </div>
      {/* Hinge on the frame edge */}
      <div className="absolute -bottom-1 left-1/2 h-2 w-24 -translate-x-1/2 rounded-full bg-zinc-800" />
    </div>
  );
}

function Video({ name }: { name: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  // React doesn't reliably set the `muted` attribute, and browsers only
  // autoplay muted video — so mute and start it by hand.
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {});
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      src={`/owlog/videos/${name}.mp4`}
      poster={`/owlog/videos/${name}-poster.jpg`}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
    />
  );
}

export default function OwlogPage() {
  const [lang, setLang] = useState<Lang>('nl');
  // Start in Dutch like the prerendered HTML, then follow the browser language
  useEffect(() => {
    if (!navigator.language.toLowerCase().startsWith('nl')) setLang('en');
  }, []);
  const [duoTab, setDuoTab] = useState(0);
  const t = copy[lang];

  useEffect(() => {
    document.title = 'Owlog — Trading journal for iPhone';
    window.scrollTo(0, 0);
    return () => {
      document.title = 'Trim Tahirsylaj — Sites. Apps. Automation.';
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip text-white">
      <Backdrop dim={READING} />
      <SiteHeader
        lang={lang}
        setLang={setLang}
        action={
          <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="hidden lg:inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white text-black text-sm font-semibold">
            <AppleLogo className="h-3.5 w-3.5" /> {t.store}
          </a>
        }
      />

      <main className="relative z-10">
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 pb-20 pt-32 md:grid-cols-[1.1fr_0.9fr] md:pt-40">
          <div>
            <img src="/owlog/icon.webp" alt="Owlog app icon" className="mb-6 h-20 w-20 rounded-[1.4rem]" />
            <h1 className="text-[2.15rem] font-extrabold leading-[1.08] tracking-tight md:text-6xl text-balance">{t.title1} {t.title2}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{t.sub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <StoreButton t={t} large />
              <a href="#videos" className="btn btn-line"><Play className="h-4 w-4" aria-hidden="true" /> {t.watch}</a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-white/75">
              {t.facts.map((fact) => <li key={fact} className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0" aria-hidden="true" />{fact}</li>)}
            </ul>
          </div>
          <div className="relative mx-auto w-[260px] md:w-[300px]">
            <Phone><Video name="review" /></Phone>
            <img src="/owlog/mascot.png" alt="" className="absolute -bottom-8 -left-10 w-28 drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)] md:-bottom-10 md:-left-28 md:w-44" />
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-3xl"><Title>{t.featuresTitle}</Title></div>
          <div className="mt-10 grid gap-x-12 md:grid-cols-2">
            {t.features.map((feature) => (
              <div key={feature.title} className="border-t border-white/15 py-6">
                <h3 className="text-xl font-bold tracking-tight">{feature.title}</h3>
                <p className="mt-2 leading-relaxed text-white/75">{feature.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="videos" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
          <Title>{t.videosTitle}</Title>
          <div className="mt-10 grid gap-12 md:grid-cols-3">
            {t.videos.map((video) => (
              <div key={video.src}>
                <Phone className="mx-auto w-[230px]"><Video name={video.src} /></Phone>
                <h3 className="mt-6 text-xl font-bold">{video.title}</h3>
                <p className="mt-1 text-white/75">{video.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <Title>{t.duoTitle}</Title>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/80">{t.duoText}</p>
          <div className="mx-auto mt-10 max-w-4xl">
            <div className="mb-6 flex flex-wrap justify-center gap-2" role="group">
              {t.duoTabs.map((tab, i) => (
                <button key={tab} type="button" onClick={() => setDuoTab(i)} aria-pressed={duoTab === i}
                  className={`h-10 rounded-full px-5 text-sm font-semibold ${duoTab === i ? 'bg-white text-black' : 'border border-white/25 text-white/80 hover:text-white'}`}>
                  {tab}
                </button>
              ))}
            </div>
            <Duo src={`/owlog/duo/${duoFiles[duoTab]}.webp`} alt={`Owlog on iPhone Duo — ${t.duoTabs[duoTab]}`} />
          </div>
          <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-x-8 gap-y-2 text-white/80">
            {t.duoPoints.map((point) => <li key={point} className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0" aria-hidden="true" />{point}</li>)}
          </ul>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-6xl px-6"><Title>{t.galleryTitle}</Title></div>
          {/* Endless marquee: the list is rendered twice and shifted by
              exactly half its width, so the loop has no visible seam. */}
          <div className="marquee mt-10 overflow-hidden pb-8 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className="marquee-track flex w-max gap-8">
              {[0, 1].map((copy) =>
                galleryFiles.map((file, i) => (
                  <figure key={`${copy}-${file}`} aria-hidden={copy === 1} className="w-[220px] shrink-0 md:w-[250px]">
                    <Phone><img src={`/owlog/screens/${file}.jpg`} alt={copy === 0 ? t.gallery[i] : ''} loading="lazy" className="absolute inset-0 h-full w-full object-cover" /></Phone>
                    <figcaption className="mt-5 text-center text-sm font-semibold text-white/75">{t.gallery[i]}</figcaption>
                  </figure>
                ))
              )}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <Title>{t.plansTitle}</Title>
          <div className="mt-8 grid rounded-3xl bg-[#08171c]/85 divide-y md:grid-cols-2 md:divide-x md:divide-y-0 divide-white/15">
            {[
              { name: t.free, icon: '/owlog/mascot.png', items: t.freeItems, note: '' },
              { name: t.pro, icon: '/owlog/mascot-pro.png', items: t.proItems, note: t.proNote },
            ].map((plan) => (
              <div key={plan.name} className="p-6 md:p-8">
                <div className="flex items-center gap-4">
                  <img src={plan.icon} alt="" className="h-16 w-16 object-contain" />
                  <h3 className="text-2xl font-bold tracking-tight">{plan.name}</h3>
                </div>
                <ul className="mt-6 space-y-3">
                  {plan.items.map((item) => <li key={item} className="flex gap-3 text-white/85"><Check className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />{item}</li>)}
                </ul>
                {plan.note && <p className="mt-6 text-sm text-white/65">{plan.note}</p>}
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-2xl"><Title>{t.ctaTitle}</Title></div>
          <div className="mt-8"><StoreButton t={t} large /></div>
          <p className="mt-12 max-w-2xl text-sm text-white/65">{t.risk}</p>
          <p className="mt-1 text-sm text-white/65">{t.madeBy}</p>
        </section>
      </main>

      <SiteFooter lang={lang}>
        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Owlog">
          <Link to="/owlog/support" className="py-1 hover:text-white">{t.legal.support}</Link>
          <Link to="/owlog/privacy" className="py-1 hover:text-white">Owlog {t.legal.privacy}</Link>
          <Link to="/owlog/terms" className="py-1 hover:text-white">{t.legal.terms}</Link>
          <Link to="/owlog/disclaimer" className="py-1 hover:text-white">{t.legal.disclaimer}</Link>
        </nav>
      </SiteFooter>
    </div>
  );
}
