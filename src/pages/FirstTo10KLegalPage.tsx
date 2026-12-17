import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Mail } from 'lucide-react';
import MeshBackground from '../components/MeshBackground';

const EMAIL = 'info@ttrim.studio';
const UPDATED = 'Ultimo aggiornamento: 17 dicembre 2026';

/** A block is a paragraph, or a bullet list when it's an array. */
type Block = string | string[];
type Section = { h: string; body: Block[] };
type Doc = { title: string; intro?: string; sections: Section[] };

const OWNER = 'Trim Tahirsylaj, ttrim.studio (impresa individuale), Schoonstraat 175A, 9940 Evergem, Belgio, P. IVA BE1036404220';

/** Privacy, termini e supporto dell'app iOS First to 10K. Testi in italiano, come l'app. */
const documents: Record<string, Doc> = {
  privacy: {
    title: 'Informativa privacy',
    intro: 'First to 10K è un gioco tra amici: ogni giocatore segna a mano quanto guadagna e il primo che arriva al traguardo del gruppo vince. Questa informativa spiega quali dati usa l’app, perché, dove sono conservati e quali sono i tuoi diritti secondo il Regolamento europeo sulla protezione dei dati (GDPR).',
    sections: [
      { h: '1. Titolare del trattamento', body: [`${OWNER}. Contatto per la privacy: ${EMAIL}.`] },
      { h: '2. Dati che trattiamo', body: [
        [
          'Accesso: l’identificativo che Apple crea per l’app con “Accedi con Apple” e l’indirizzo email che Apple ci passa (può essere un indirizzo anonimo di inoltro se scegli “Nascondi la mia email”). Non riceviamo mai la tua password Apple.',
          'Profilo: il nome o soprannome, l’emoji e il colore che scegli tu.',
          'Gioco: le sfide che crei o a cui partecipi (nome, traguardo, pegno), gli importi che inserisci tu con data e nota facoltativa, le reazioni rapide e i badge.',
          'Notifiche: il codice del dispositivo per le notifiche push, solo se le attivi.',
          'Segnalazioni: le segnalazioni di contenuti o utenti che invii.',
        ],
        'Non raccogliamo posizione, contatti, foto, dati bancari, dati di pagamento o identificativi pubblicitari. L’app non contiene pubblicità, strumenti di analisi o tracciamento di terze parti.',
      ]},
      { h: '3. Perché e con quale base giuridica', body: [
        [
          'Far funzionare il gioco (account, sfide, classifica, storico): esecuzione del servizio che chiedi (art. 6.1.b GDPR).',
          'Notifiche push: il tuo consenso, che puoi revocare in ogni momento dalle impostazioni dell’iPhone (art. 6.1.a).',
          'Gestire segnalazioni e abusi e proteggere gli altri giocatori: legittimo interesse (art. 6.1.f).',
        ],
        'Gli importi che inserisci riguardano il tuo reddito: li trattiamo con particolare cura, li usiamo solo per il gioco e non li comunichiamo mai a nessuno fuori dal tuo gruppo.',
      ]},
      { h: '4. Chi vede i tuoi dati', body: [
        'Solo i membri delle sfide di cui fai parte. Se la sfida è impostata con importi nascosti, gli altri vedono soltanto la tua percentuale verso il traguardo, non gli importi. Non esistono profili pubblici né classifiche globali. Non vendiamo e non cediamo dati a nessuno.',
      ]},
      { h: '5. Dove sono conservati e fornitori', body: [
        [
          'Supabase (database e accesso): server nell’Unione Europea, in Irlanda.',
          'Apple: “Accedi con Apple” e invio delle notifiche push.',
        ],
        'Questi fornitori trattano i dati solo per conto nostro e per far funzionare l’app.',
      ]},
      { h: '6. Per quanto tempo', body: [
        'Finché hai l’account. Puoi eliminarlo in qualsiasi momento dall’app (Profilo → Elimina account): cancelliamo subito profilo, importi, reazioni e storico personale. Nelle sfide ancora in corso resta solo una riga anonima “un giocatore ha eliminato l’account”, senza nome né importi.',
      ]},
      { h: '7. I tuoi diritti', body: [
        `Hai diritto di accesso, rettifica, cancellazione, limitazione, portabilità e opposizione, e di revocare il consenso alle notifiche. Scrivi a ${EMAIL}: rispondiamo entro 30 giorni. Puoi anche presentare un reclamo all’autorità belga per la protezione dei dati (Gegevensbeschermingsautoriteit, www.gegevensbeschermingsautoriteit.be) o a quella del tuo Paese.`,
      ]},
      { h: '8. Età', body: ['L’app è riservata ai maggiorenni (18+). Non raccogliamo consapevolmente dati di minori.'] },
      { h: '9. Modifiche', body: ['Se cambiamo questa informativa aggiorniamo la data in alto. La versione attuale è sempre a questo indirizzo e nell’app, in Profilo → Privacy.'] },
    ],
  },
  termini: {
    title: 'Termini di servizio',
    intro: 'Usando First to 10K accetti queste regole. Sono poche e semplici.',
    sections: [
      { h: '1. Cos’è First to 10K', body: [
        'Un gioco tra amici per tenere traccia dei propri guadagni netti e vedere chi arriva primo al traguardo del gruppo. Non è uno strumento finanziario, non dà consigli finanziari o di investimento e non promette guadagni.',
      ]},
      { h: '2. Nessun soldo passa dall’app', body: [
        [
          'L’app non gestisce denaro: niente pagamenti, quote di iscrizione, montepremi, premi in denaro o collegamenti a conti bancari.',
          'Gli importi sono numeri che ogni giocatore scrive da sé per tenere il conto: non sono soldi veri dentro l’app.',
          'Il pegno (per esempio “chi perde offre la pizza”) è un accordo privato tra amici, deciso e rispettato fuori dall’app. Ogni disputa resta tra loro.',
        ],
      ]},
      { h: '3. Regole del gioco', body: [
        [
          'Tutti partono da zero, anche chi entra dopo: conta solo quanto guadagni da quel momento.',
          'Chi crea la sfida può farla partire subito o da una data scelta (per esempio il 1° gennaio). Prima di quel giorno si può entrare, ma non si segnano guadagni, e chi esce non fa il pegno.',
          'Conta solo il netto che entra davvero in tasca (dopo tasse e spese): stipendio, lavoro, vendite.',
          'Investimenti, ETF e valori che cambiano ogni giorno non contano.',
          'Gli importi sono dichiarati dagli utenti e l’app non li verifica.',
          'Appena qualcuno raggiunge il traguardo la sfida si chiude per tutti; l’ultimo in classifica fa il pegno.',
          'Se la sfida ha una data limite e nessuno arriva al traguardo, vince chi ha di più a fine giornata. A pari merito si vince, o si fa il pegno, insieme.',
          'Chi abbandona una sfida in corso fa il pegno insieme all’ultimo e non può rientrare.',
        ],
      ]},
      { h: '4. Età e comportamento', body: [
        [
          'Età minima 18 anni.',
          'Vietato dichiarare redditi da attività illegali.',
          'Tolleranza zero per contenuti offensivi, discriminatori o molesti in nomi, sfide, pegni e note.',
          'Puoi segnalare contenuti e utenti dall’app (menu ••• → Segnala). Esaminiamo le segnalazioni entro 24 ore e rimuoviamo i contenuti e gli account che violano queste regole.',
        ],
      ]},
      { h: '5. Account', body: [
        'Puoi lasciare una sfida o eliminare l’account in qualsiasi momento dall’app. Possiamo sospendere o eliminare gli account che violano questi termini.',
      ]},
      { h: '6. Responsabilità', body: [
        'Il servizio è fornito “così com’è”. Non siamo responsabili degli accordi tra giocatori, dei pegni o delle decisioni prese in base agli importi inseriti. Si applica la legge belga, salvo le tutele inderogabili del tuo Paese di residenza.',
      ]},
      { h: '7. Contatti', body: [`${OWNER}. Email: ${EMAIL}.`] },
    ],
  },
  supporto: {
    title: 'Supporto',
    intro: 'Hai un problema con First to 10K o una domanda? Scrivici: rispondiamo di solito entro 1–2 giorni lavorativi.',
    sections: [
      { h: 'Ci sono soldi veri nell’app?', body: ['No. Nessun pagamento, nessuna quota, nessun premio in denaro. Gli importi li scrivi tu per tenere il conto; il pegno è un accordo tra amici fuori dall’app.'] },
      { h: 'Come entro in una sfida?', body: ['Apri il link d’invito che ti ha mandato un amico, oppure tocca “Ho un invito” e inserisci il codice.'] },
      { h: 'Chi vede quanto guadagno?', body: ['Solo i membri della tua sfida. Se la sfida ha gli importi nascosti, vedono solo la percentuale.'] },
      { h: 'Come segnalo un contenuto o un utente?', body: ['Nella sfida tocca il menu ••• → Segnala. Esaminiamo ogni segnalazione entro 24 ore.'] },
      { h: 'Come elimino l’account?', body: ['Profilo (in alto a destra) → Elimina account. Profilo, importi e storico vengono cancellati subito.'] },
    ],
  },
};

const order = ['supporto', 'privacy', 'termini'] as const;

export default function FirstTo10KLegalPage() {
  const { doc = '' } = useParams();
  const page = documents[doc];

  useEffect(() => {
    if (page) document.title = `${page.title} — First to 10K`;
    window.scrollTo(0, 0);
  }, [page]);

  if (!page) return <Navigate to="/10k/supporto" replace />;

  return (
    <div className="relative min-h-screen bg-black text-white" lang="it">
      <MeshBackground />
      <main className="relative z-10 mx-auto max-w-3xl px-6 pt-[max(4rem,calc(env(safe-area-inset-top)+2rem))] pb-[max(4rem,calc(env(safe-area-inset-bottom)+2rem))] md:py-24">
        <div className="flex items-center gap-4">
          <img src="/10k-icon.png" alt="" className="h-14 w-14 rounded-2xl" />
          <div>
            <p className="text-xs uppercase tracking-widest text-white/40">First to 10K</p>
            <h1 className="text-3xl font-medium tracking-tight md:text-4xl">{page.title}</h1>
            <p className="mt-1 text-xs uppercase tracking-widest text-white/40">{UPDATED}</p>
          </div>
        </div>

        {page.intro && <p className="mt-10 leading-relaxed text-white/70">{page.intro}</p>}

        {doc === 'supporto' && (
          <a href={`mailto:${EMAIL}?subject=First%20to%2010K`}
            className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-white px-6 py-4 font-semibold text-black transition-transform hover:scale-[1.02]">
            <Mail className="h-5 w-5" /> {EMAIL}
          </a>
        )}

        {page.sections.map((section) => (
          <section key={section.h} className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-lg font-medium">{section.h}</h2>
            {section.body.map((block, i) => Array.isArray(block)
              ? <ul key={i} className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-white/70">{block.map((item) => <li key={item}>{item}</li>)}</ul>
              : <p key={i} className="mt-3 text-sm leading-relaxed text-white/70">{block}</p>)}
          </section>
        ))}

        <nav className="mt-12 flex flex-wrap gap-5 text-sm text-white/50">
          {order.filter((key) => key !== doc).map((key) => (
            <Link key={key} to={`/10k/${key}`} className="hover:text-white">{documents[key].title}</Link>
          ))}
        </nav>
      </main>
    </div>
  );
}
