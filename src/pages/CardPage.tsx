import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { UserPlus, MessageSquare, Mail, Phone } from 'lucide-react';
import { Backdrop } from '../components/Site';

/**
 * CardPage — digital business card, the target of the printed QR code
 * (ttrim.studio/card?utm_source=qr...). Save-to-contacts first, then the
 * direct channels and three strong projects.
 */
const PHONE = '+32451130597';
const PHONE_LABEL = '+32 451 13 05 97';

const PROJECTS = [
  { title: 'Tuinen Piens', url: 'tuinonderhoudgent.be', img: 'tuinen-piens', video: true },
  { title: 'Kantara International', url: 'kantara-international.com', img: 'kantara-international', video: true },
  { title: 'Detailing Bros', url: 'detailingbros.be', img: 'detailingbros', video: false },
  { title: 'Pizza Truck Herri', url: 'pizzatruckherri.com', img: 'pizzatruckherri', video: false },
];

// The client's moving hero (desktop recording) in a loop, played only while
// on screen. Reduced-motion users get the screenshot instead.
const still = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function HeroClip({ name, alt, video }: { name: string; alt: string; video: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => { e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }, { rootMargin: '0px' });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  const cls = 'w-full aspect-[16/10] object-cover object-top';
  if (still || !video) return <img src={`/work/${name}.webp`} alt={alt} loading="lazy" width={1440} height={900} className={cls} />;
  return <video ref={ref} src={`/work/${name}.mp4`} poster={`/work/${name}.webp`} muted loop playsInline preload="none" aria-label={alt} className={cls} />;
}

export default function CardPage() {
  useEffect(() => {
    document.title = 'Trim Tahirsylaj — Card';
    return () => {
      document.title = 'Trim Tahirsylaj — Sites. Apps. Automation.';
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip text-white">
      <Backdrop />

      <main className="relative z-10 max-w-md mx-auto px-5 pt-[calc(env(safe-area-inset-top)+3rem)] pb-16 flex flex-col items-center text-center">
        <img
          src="/brand/logo.webp"
          alt="ttrim.studio"
          referrerPolicy="no-referrer"
          className="w-20 h-20 object-contain"
        />
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight">
          Trim Tahirsylaj
        </h1>
        <p className="mt-2 text-white/70 text-base">
          Websites, apps en automatisatie
        </p>

        <div className="mt-10 w-full flex flex-col gap-3">
          <a
            href="/trim-tahirsylaj.vcf"
            download="Trim-Tahirsylaj.vcf"
            className="btn btn-solid w-full min-h-14 text-base"
          >
            <UserPlus className="w-5 h-5" /> Contact opslaan
          </a>
          <div className="grid grid-cols-3 gap-3">
            <a
              href={`https://wa.me/${PHONE.slice(1)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 rounded-2xl bg-[#08171c]/80 border border-white/20 py-4 text-sm font-semibold active:scale-[0.98] transition-transform"
            >
              <MessageSquare className="w-5 h-5" /> WhatsApp
            </a>
            <a
              href={`tel:${PHONE}`}
              className="flex flex-col items-center gap-2 rounded-2xl bg-[#08171c]/80 border border-white/20 py-4 text-sm font-semibold active:scale-[0.98] transition-transform"
            >
              <Phone className="w-5 h-5" /> Bellen
            </a>
            <a
              href="mailto:info@ttrim.studio"
              className="flex flex-col items-center gap-2 rounded-2xl bg-[#08171c]/80 border border-white/20 py-4 text-sm font-semibold active:scale-[0.98] transition-transform"
            >
              <Mail className="w-5 h-5" /> E-mail
            </a>
          </div>
          <p className="mt-1 text-sm text-white/70">{PHONE_LABEL} · info@ttrim.studio</p>
        </div>

        <div className="mt-14 w-full text-left">
          <h2 className="text-2xl font-bold tracking-tight mb-4">Recent werk</h2>
          <div className="flex flex-col gap-4">
            {PROJECTS.map((p) => (
              <a
                key={p.url}
                href={`https://${p.url}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl overflow-hidden border border-white/10 bg-black/30"
              >
                <HeroClip name={p.img} alt={p.title} video={p.video} />
                <span className="block px-4 py-3 font-bold">{p.title}</span>
              </a>
            ))}
          </div>
        </div>

        <Link to="/" className="mt-10 btn btn-line">ttrim.studio</Link>
      </main>
    </div>
  );
}
