/**
 * Shared look of every page: background, header, footer, headings and the
 * WhatsApp button.
 */
import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MessageSquare, Menu, X } from 'lucide-react';
import MeshBackground from './MeshBackground';
import { openCookieSettings } from './CookieConsent';

export type Lang = 'nl' | 'en';
export const WA = 'https://wa.me/32451130597';

const labels = {
  nl: { work: 'Werk', services: 'Diensten', pricing: 'Prijzen', contact: 'Contact', privacy: 'Privacy & cookies' },
  en: { work: 'Work', services: 'Services', pricing: 'Pricing', contact: 'Contact', privacy: 'Privacy & cookies' },
};

/** The animated gradient, darkened so text stays readable over it. */
export const Backdrop = ({ dim = 'bg-[#061418]/45' }: { dim?: string }) => (
  <>
    <MeshBackground />
    <div className={`pointer-events-none absolute inset-0 z-[1] ${dim}`} />
  </>
);
/** Darker variant for pages that are mostly text. */
export const READING = 'bg-[#061418]/80';

export const Title = ({ children }: { children: ReactNode }) => (
  <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.08] text-balance">{children}</h2>
);

export const WhatsAppButton = ({ label, id }: { label: string; id?: string }) => (
  <a href={WA} target="_blank" rel="noopener noreferrer" id={id} className="btn btn-solid">
    <MessageSquare className="w-4 h-4" aria-hidden="true" />
    <span>{label}</span>
  </a>
);

export const LangSwitch = ({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) => (
  <div className="flex items-center rounded-full border border-white/15 p-1" role="group" aria-label="Taal / Language">
    {(['nl', 'en'] as const).map((l) => (
      <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={lang === l} className={`min-w-9 h-8 rounded-full text-xs font-semibold uppercase ${lang === l ? 'bg-white text-black' : 'text-white/70 hover:text-white'}`}>{l}</button>
    ))}
  </div>
);

export const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  // Lazy media can shift the target while scrolling, so finish the move.
  window.setTimeout(() => {
    if (Math.abs(el.getBoundingClientRect().top) > 4) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 900);
};

type HeaderProps = {
  lang?: Lang;
  setLang?: (l: Lang) => void;
  /** App pages (legal, support): logo and language only, no sales links. */
  minimal?: boolean;
  /** Replaces the logo link, e.g. with an app's own name. */
  brand?: ReactNode;
  action?: ReactNode;
};

export const SiteHeader = ({ lang = 'nl', setLang, minimal = false, brand, action }: HeaderProps) => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [solid, setSolid] = useState(false);
  const t = labels[lang];

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setVisible(y < 50 || y < last);
      setSolid(y > 50);
      if (y >= 50 && y > last) setOpen(false);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const section = (id: string, label: string, cls: string) =>
    pathname === '/'
      ? <button type="button" onClick={() => { setOpen(false); scrollToId(id); }} className={cls}>{label}</button>
      : <Link to={`/#${id}`} onClick={() => setOpen(false)} className={cls}>{label}</Link>;
  const links = (cls: string) => (
    <>
      {section('portfolio', t.work, cls)}
      {section('diensten', t.services, cls)}
      <Link to="/pricing" onClick={() => setOpen(false)} className={cls}>{t.pricing}</Link>
      {section('contact', t.contact, cls)}
    </>
  );

  return (
    <header
      id="main-nav"
      inert={!visible}
      className={`fixed top-0 inset-x-0 z-50 pt-[env(safe-area-inset-top)] transition-transform duration-300 ${visible ? '' : '-translate-y-full'}`}
      style={solid || open ? { backgroundColor: '#0b242b' } : undefined}
    >
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
        {brand ?? (
          <Link to="/" aria-label="ttrim.studio" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-3 font-semibold">
            <img src="/brand/logo.webp" alt="" className="w-11 h-11 object-contain" />
            <span className="hidden sm:inline">Trim Tahirsylaj</span>
          </Link>
        )}
        <div className="flex items-center gap-3 md:gap-7">
          {!minimal && <nav className="hidden md:flex items-center gap-7">{links('text-[15px] text-white/80 hover:text-white')}</nav>}
          {setLang && <LangSwitch lang={lang} setLang={setLang} />}
          {action}
          {!minimal && (
            <button type="button" onClick={() => setOpen((v) => !v)} className="md:hidden flex items-center justify-center w-10 h-10 rounded-full border border-white/15" aria-label="Menu" aria-expanded={open}>
              {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          )}
        </div>
      </div>
      {open && <nav className="md:hidden flex flex-col px-6 pb-4">{links('text-left py-3 text-lg border-t border-white/10')}</nav>}
    </header>
  );
};

export const SiteFooter = ({ lang = 'nl', minimal = false, children }: { lang?: Lang; minimal?: boolean; children?: ReactNode }) => {
  const t = labels[lang];
  return (
    <footer className="relative z-10 border-t border-white/15 pt-10 pb-28 lg:pb-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-sm text-white/70">
        <div className="flex items-center gap-4">
          <img src="/brand/logo.webp" alt="ttrim.studio" className="w-12 h-12 object-contain" />
          <p>&copy; {new Date().getFullYear()} Trim Tahirsylaj<br />BTW BE1036404220</p>
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          {children}
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {!minimal && (
              <>
                <Link to="/pricing" className="py-1 hover:text-white">{t.pricing}</Link>
                <Link to="/webdesign-gent" className="py-1 hover:text-white">Webdesign Gent</Link>
                <Link to="/webdesign-evergem" className="py-1 hover:text-white">Webdesign Evergem</Link>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="py-1 hover:text-white">WhatsApp</a>
              </>
            )}
            <Link to="/privacy" className="py-1 hover:text-white">{t.privacy}</Link>
            <button type="button" onClick={openCookieSettings} className="py-1 hover:text-white">Cookies</button>
          </nav>
        </div>
      </div>
    </footer>
  );
};
