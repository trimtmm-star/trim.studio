import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Backdrop, READING, SiteHeader, SiteFooter, Title, WhatsAppButton } from '../components/Site';
import { pageByPath, LINK_LABELS, type Block, type ContentPage as Page } from '../content/pages';

/**
 * ContentPage — renders one entry of src/content/pages.ts (service, case
 * study or article). Plain markup, no entrance animations, so the
 * prerendered HTML is exactly what Google and the visitor see first.
 */
function BlockView({ b }: { b: Block; key?: number }) {
  if (b.type === 'p') return <p className="text-white/75 text-base md:text-lg leading-relaxed">{b.text}</p>;
  if (b.type === 'list')
    return (
      <ul className="list-disc space-y-2.5 pl-5 marker:text-white/50">
        {b.items.map((it) => <li key={it} className="text-white/85 text-base md:text-lg leading-relaxed">{it}</li>)}
      </ul>
    );
  if (b.type === 'links')
    return (
      <ul className="space-y-3">
        {b.items.map((it) => (
          <li key={it.to} className="text-white/85 text-base md:text-lg leading-relaxed">
            <Link to={it.to} className="font-semibold text-white underline underline-offset-4 decoration-white/30 hover:decoration-white">{it.label}</Link>: {it.text}
          </li>
        ))}
      </ul>
    );
  return (
    <div className="overflow-x-auto rounded-2xl bg-[#08171c]/85">
      <table className="w-full text-left text-sm md:text-base">
        <thead>
          <tr>{b.head.map((h) => <th key={h} className="px-4 py-3 font-semibold text-white/70">{h}</th>)}</tr>
        </thead>
        <tbody>
          {b.rows.map((r) => (
            <tr key={r.join()} className="border-t border-white/15">
              {r.map((c, i) => <td key={i} className={`px-4 py-3 ${i === 0 ? 'font-semibold text-white' : 'text-white/80'}`}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Desktop recording or screenshot with the phone version on its corner. */
function CaseMedia({ media, name }: { media: NonNullable<Page['media']>; name: string }) {
  const shot = (suffix: string, cls: string, alt: string) =>
    media.video
      ? <video src={`/work/${media.img}${suffix}.mp4`} poster={`/work/${media.img}${suffix}.webp`} muted loop autoPlay playsInline className={cls} aria-label={alt || undefined} />
      : <img src={`/work/${media.img}${suffix}.webp`} alt={alt} className={cls} />;
  return (
    <figure className="mt-12">
      <a href={`https://${media.url}`} target="_blank" rel="noopener noreferrer" className="relative block pr-[7%] pb-[6%]">
        <div className="aspect-[16/10] overflow-hidden rounded-xl md:rounded-2xl border border-white/15 bg-black/40 shadow-2xl shadow-black/50">
          {shot('', 'w-full h-full object-cover object-top', `Website ${name}`)}
        </div>
        <div className="absolute right-0 bottom-0 w-[22%] overflow-hidden rounded-[0.9rem] md:rounded-[1.6rem] border-[3px] border-white/20 bg-black shadow-2xl shadow-black/70">
          {shot('-m', 'w-full aspect-[390/844] object-cover object-top', '')}
        </div>
      </a>
      <figcaption className="mt-3 text-sm text-white/70">{media.url}</figcaption>
    </figure>
  );
}

export function ContentView({ page }: { page: Page }) {
  return (
    <div className="relative min-h-screen overflow-x-clip text-white selection:bg-brand/30">
      <Backdrop dim={READING} />
      <SiteHeader />

      <main className="relative z-10 max-w-3xl mx-auto px-6 pt-32 md:pt-40 pb-20">
        <article>
          <h1 className="text-[2.15rem] md:text-6xl font-extrabold tracking-tight leading-[1.08] text-balance">{page.h1}</h1>
          <p className="mt-6 text-lg md:text-xl text-white/85 leading-relaxed">{page.intro}</p>
          <div className="mt-8"><WhatsAppButton label="Stuur een WhatsApp" /></div>

          {page.media && <CaseMedia media={page.media} name={page.h1} />}

          {page.sections.map((s) => (
            <section key={s.h2} className="mt-16">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-5">{s.h2}</h2>
              <div className="space-y-4">{s.blocks.map((b, i) => <BlockView key={i} b={b} />)}</div>
            </section>
          ))}

          {page.faq && (
            <section className="mt-16">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-5">Veelgestelde vragen</h2>
              <div className="divide-y divide-white/15 border-y border-white/15">
                {page.faq.map((f) => (
                  <details key={f.q} className="group">
                    <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none text-lg font-semibold [&::-webkit-details-marker]:hidden">
                      <h3>{f.q}</h3>
                      <Plus className="w-5 h-5 shrink-0 transition-transform group-open:rotate-45" aria-hidden="true" />
                    </summary>
                    <p className="pb-5 text-white/80 leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          <nav className="mt-16" aria-label="Gerelateerd">
            <h2 className="text-xl font-bold tracking-tight mb-3">Lees ook</h2>
            <ul className="space-y-1">
              {page.related.map((r) => (
                <li key={r}><Link to={r} className="inline-block py-1 text-white/85 underline underline-offset-4 decoration-white/30 hover:decoration-white">{LINK_LABELS[r] ?? r}</Link></li>
              ))}
            </ul>
          </nav>

          <section className="mt-20 border-t border-white/15 pt-12">
            <Title>Een project in gedachten?</Title>
            <p className="mt-3 text-white/80">Stuur me een bericht. Je krijgt snel een antwoord en een duidelijke prijs.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <WhatsAppButton label="Stuur een WhatsApp" />
              <Link to="/pricing" className="btn btn-line">Bekijk alle prijzen</Link>
            </div>
          </section>

          <p className="mt-12 text-sm text-white/60">Laatst bijgewerkt op {page.updated.split('-').reverse().join('/')}</p>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

export default function ContentPage() {
  const { pathname } = useLocation();
  const page = pageByPath(pathname.replace(/\/$/, '') || '/');
  useEffect(() => {
    if (page) document.title = page.title;
  }, [page]);
  if (!page) return null;
  return <ContentView page={page} />;
}
