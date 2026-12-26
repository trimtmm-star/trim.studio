/** Layout of the privacy, terms and support pages. The text comes from the page. */
import type { ReactNode } from 'react';
import { Mail } from 'lucide-react';
import { Backdrop, READING, SiteHeader, SiteFooter, type Lang } from './Site';

type Section = { h: string; body: (string | string[])[] };

export default function LegalLayout({ lang, setLang, shellLang = 'nl', htmlLang, icon, kicker, title, updated, intro, email, emailSubject, sections, after, nav }: {
  lang?: Lang;
  setLang?: (l: Lang) => void;
  shellLang?: Lang;
  htmlLang?: string;
  icon?: string;
  kicker?: ReactNode;
  title: string;
  updated: string;
  intro?: string;
  email?: string;
  emailSubject?: string;
  sections: Section[];
  /** Extra content under one section (e.g. the cookie table). */
  after?: (s: Section) => ReactNode;
  nav?: ReactNode;
}) {
  return (
    <div className="relative min-h-screen overflow-x-clip text-white">
      <Backdrop dim={READING} />
      <SiteHeader minimal lang={lang ?? shellLang} setLang={setLang} />
      <main className="relative z-10 mx-auto max-w-3xl px-6 pt-32 md:pt-40 pb-16" lang={htmlLang}>
        <div className="flex items-center gap-4">
          {icon && <img src={icon} alt="" className="h-14 w-14 rounded-2xl" />}
          <div>
            {kicker && <p className="text-white/70">{kicker}</p>}
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-[1.08]">{title}</h1>
          </div>
        </div>
        <p className="mt-3 text-sm text-white/70">{updated}</p>
        {nav}
        {intro && <p className="mt-8 leading-relaxed text-white/85">{intro}</p>}
        {email && (
          <a href={`mailto:${email}?subject=${emailSubject}`} className="mt-8 btn btn-solid">
            <Mail className="h-5 w-5" aria-hidden="true" /> {email}
          </a>
        )}
        {sections.map((s) => (
          <section key={s.h} className="mt-10 border-t border-white/15 pt-6">
            <h2 className="text-xl font-bold tracking-tight">{s.h}</h2>
            {s.body.map((block, i) => Array.isArray(block)
              ? <ul key={i} className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-white/80">{block.map((item) => <li key={item}>{item}</li>)}</ul>
              : <p key={i} className="mt-3 leading-relaxed text-white/80">{block}</p>)}
            {after?.(s)}
          </section>
        ))}
      </main>
      <SiteFooter minimal lang={lang ?? shellLang} />
    </div>
  );
}
