/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Check, Minus } from 'lucide-react';
import PricingConfigurator from '../components/PricingConfigurator';
import { Backdrop, READING, SiteHeader, SiteFooter, Title, WhatsAppButton } from '../components/Site';

// --- i18n (self-contained, mirrors App.tsx pattern) ---
const copy = {
  nl: {
    title: 'Website Pakketten & Prijzen',
    subtitle:
      'Kies eenmalige aankoop voor volledige eigendom vanaf dag 1, of een abonnement voor een lagere instapprijs met alle diensten inbegrepen.',
    oneTime: 'Eenmalige aankoop',
    oneTimeDesc:
      'Koop je website één keer aan. Je bezit de volledige broncode vanaf de eerste dag.',
    popular: 'Meest gekozen',
    perMonth: '/maand',
    vatNote: 'Btw niet van toepassing',
    orSub: 'Of abonnement · Growth inbegrepen',
    packages: [
      { tier: 'Premium', desc: "5+ pagina's · CMS · DB", price: '€2.350*', sub: '€785 + €115/maand', features: [true, true, true, true, true, true] },
      { tier: 'Advanced', desc: "Tot 5 pagina's", price: '€1.290', sub: '€385 + €69/maand', features: [true, true, true, true, false, false], popular: true },
      { tier: 'Starter', desc: "1 pagina", price: '€545', sub: '€195 + €54/maand', features: [true, true, true, false, false, false] },
    ],
    featureLabels: ['Responsive design', 'SEO-vriendelijke structuur', 'Contactformulier', 'CMS-integratie', 'Database', 'Custom animaties'],
    footnote: '* Premiumprijs is indicatief. Definitieve offerte na briefing. Kleine onderneming onderworpen aan de vrijstellingsregeling: btw niet van toepassing.',
    b2bBox:
      'B2B & maatwerkprojecten — Voor projecten met complexe integraties (klantenportalen, CRM-koppelingen, marktplaatsen) is Premium een startpunt, geen plafond. Definitieve offerte volgt na een discovery call.',
    addonsTitle: 'Uitbreidingen',
    addonsSubtitle: 'Los toevoegbaar aan elk pakket — de kern van wat TTMM onderscheidt.',
    addons: [
      { name: 'Chatbot / AI-assistent', price: 'Vanaf €1.475', desc: 'Van scripted FAQ-bot tot AI-assistent gekoppeld aan een kennisbank.' },
      { name: 'Automatisering', price: 'Vanaf €575', desc: 'E-mail, CRM en formulieren gekoppeld — minder handwerk, snellere opvolging.' },
      { name: 'Meertaligheid', price: '€195 / taal', desc: 'Volledige vertaling en lokalisatie per extra taal.' },
      { name: 'iOS-app', price: 'Op aanvraag', desc: 'Een eigen app voor iPhone, van idee tot App Store.' },
    ],
    careTitle: 'Care & Growth',
    careSubtitle: 'Na de lancering blijft je site veilig, up-to-date en groeiend. Bij een abonnement zit Growth er al in.',
    carePlans: [
      { name: 'Care', price: '€24', features: ['Hosting, SSL & beveiliging', 'Back-ups & updates', 'Kleine aanpassingen tot 15 min/maand'] },
      { name: 'Growth', price: '€54', popular: true, features: ['Alles van Care', 'Kleine aanpassingen tot 1 uur/maand', 'Maandelijks Google-rapport', 'Reviews & prijzen up-to-date', 'SEO-tip van de maand + 1 verbetering'] },
    ],
    configuratorTitle: 'Stel je eigen offerte samen',
    configuratorSubtitle:
      'Kies je pakket en add-ons — je krijgt direct een richtprijs, en wij ontvangen je aanvraag automatisch.',
  },
  en: {
    title: 'Website Packages & Pricing',
    subtitle:
      'Choose a one-time purchase for full ownership from day one, or a subscription for a lower entry price with everything included.',
    oneTime: 'One-time purchase',
    oneTimeDesc: 'Buy your website once. You own the full source code from day one.',
    popular: 'Most chosen',
    perMonth: '/month',
    vatNote: 'VAT not applicable',
    orSub: 'Or subscription · Growth included',
    packages: [
      { tier: 'Premium', desc: '5+ pages · CMS · DB', price: '€2,350*', sub: '€785 + €115/month', features: [true, true, true, true, true, true] },
      { tier: 'Advanced', desc: 'Up to 5 pages', price: '€1,290', sub: '€385 + €69/month', features: [true, true, true, true, false, false], popular: true },
      { tier: 'Starter', desc: '1 page', price: '€545', sub: '€195 + €54/month', features: [true, true, true, false, false, false] },
    ],
    featureLabels: ['Responsive design', 'SEO-friendly structure', 'Contact form', 'CMS integration', 'Database', 'Custom animations'],
    footnote: '* Premium price is indicative. Final quote after briefing. Small business under the Belgian VAT exemption scheme: VAT not applicable.',
    b2bBox:
      'B2B & custom projects — For projects with complex integrations (client portals, CRM, marketplaces), Premium is a starting point, not a ceiling. Final quote follows a discovery call.',
    addonsTitle: 'Extensions',
    addonsSubtitle: 'Add these to any package — the core of what sets TTMM apart.',
    addons: [
      { name: 'Chatbot / AI assistant', price: 'From €1,475', desc: 'From a scripted FAQ bot to an AI assistant tied to a knowledge base.' },
      { name: 'Automation', price: 'From €575', desc: 'Email, CRM and forms connected — less manual work, faster follow-up.' },
      { name: 'Multilingual', price: '€195 / language', desc: 'Full translation and localization per extra language.' },
      { name: 'iOS app', price: 'On request', desc: 'Your own iPhone app, from idea to App Store.' },
    ],
    careTitle: 'Care & Growth',
    careSubtitle: 'After launch your site stays safe, up to date and growing. With a subscription, Growth is already included.',
    carePlans: [
      { name: 'Care', price: '€24', features: ['Hosting, SSL & security', 'Backups & updates', 'Small changes up to 15 min/month'] },
      { name: 'Growth', price: '€54', popular: true, features: ['Everything in Care', 'Small changes up to 1 hour/month', 'Monthly Google report', 'Reviews & prices kept up to date', 'SEO tip of the month + 1 improvement'] },
    ],
    configuratorTitle: 'Build your own quote',
    configuratorSubtitle:
      "Pick your package and add-ons — get an instant estimate, and we'll receive your request automatically.",
  },
};

export default function PricingPage() {
  const [lang, setLang] = useState<'nl' | 'en'>('nl');
  const t = copy[lang];

  // Cheapest first, like the home page.
  const packages = [...t.packages].reverse();

  return (
    <div className="relative min-h-screen overflow-x-clip text-white selection:bg-brand/30">
      <Backdrop dim={READING} />
      <SiteHeader lang={lang} setLang={setLang} />

      <main className="relative z-10 pt-32 md:pt-40 pb-20 max-w-6xl mx-auto px-6">
        <h1 className="text-[2.15rem] md:text-6xl font-extrabold tracking-tight leading-[1.08] text-balance">{t.title}</h1>
        <p className="mt-6 text-lg text-white/85 max-w-2xl">{t.subtitle}</p>

        <section className="mt-12">
          <h2 className="text-2xl font-bold tracking-tight">{t.oneTime}</h2>
          <p className="mt-1 text-white/75 max-w-2xl">{t.oneTimeDesc}</p>

          <div className="mt-6 grid md:grid-cols-3 rounded-3xl bg-[#08171c]/85 divide-y md:divide-y-0 md:divide-x divide-white/15">
            {packages.map((pkg) => (
              <div key={pkg.tier} className="p-6 md:p-8">
                <h3 className="text-xl font-bold">{pkg.tier}</h3>
                <p className="text-white/70 text-[15px]">{pkg.desc}</p>
                <p className="mt-4 text-4xl font-bold tabular-nums">{pkg.price}</p>
                <p className="text-sm text-white/65">{t.vatNote}</p>
                <p className="mt-4 text-sm text-white/65">{t.orSub}</p>
                <p className="font-semibold">{pkg.sub}</p>
                <p className="mt-3 text-sm font-semibold text-brand min-h-5">{pkg.popular ? t.popular : ''}</p>
                <ul className="mt-4 space-y-2.5 border-t border-white/15 pt-5">
                  {t.featureLabels.map((label, idx) => (
                    <li key={label} className="flex items-center gap-3 text-[15px]">
                      {pkg.features[idx]
                        ? <Check className="w-4 h-4 shrink-0" aria-label={lang === 'nl' ? 'inbegrepen' : 'included'} />
                        : <Minus className="w-4 h-4 text-white/40 shrink-0" aria-label={lang === 'nl' ? 'niet inbegrepen' : 'not included'} />}
                      <span className={pkg.features[idx] ? 'text-white/90' : 'text-white/55'}>{label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-white/65 max-w-3xl">{t.footnote}</p>
          <p className="mt-6 text-white/85 max-w-3xl">{t.b2bBox}</p>
        </section>

        <section className="mt-24">
          <Title>{t.careTitle}</Title>
          <p className="mt-3 text-white/75 max-w-2xl">{t.careSubtitle}</p>
          <div className="mt-8 grid md:grid-cols-2 gap-10 border-t border-white/15 pt-8">
            {t.carePlans.map((plan) => (
              <div key={plan.name}>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                  <p><span className="text-3xl font-bold tabular-nums">{plan.price}</span><span className="text-white/70 text-sm">{t.perMonth}</span></p>
                </div>
                <ul className="mt-4 list-disc pl-5 space-y-2 text-white/85 marker:text-white/50">
                  {plan.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24">
          <Title>{t.addonsTitle}</Title>
          <p className="mt-3 text-white/75 max-w-2xl">{t.addonsSubtitle}</p>
          <div className="mt-8 divide-y divide-white/15 border-y border-white/15">
            {t.addons.map((addon) => (
              <div key={addon.name} className="grid md:grid-cols-[3fr_5fr_2fr] gap-1 md:gap-8 py-6 md:items-baseline">
                <h3 className="text-xl font-bold">{addon.name}</h3>
                <p className="text-white/75">{addon.desc}</p>
                <p className="font-semibold md:text-right">{addon.price}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 scroll-mt-24" id="configurator">
          <Title>{t.configuratorTitle}</Title>
          <p className="mt-3 mb-8 text-white/75 max-w-2xl">{t.configuratorSubtitle}</p>
          <PricingConfigurator lang={lang} />
        </section>

        <div className="mt-20">
          <WhatsAppButton label={lang === 'nl' ? 'Liever direct praten?' : 'Prefer to talk directly?'} />
        </div>
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
