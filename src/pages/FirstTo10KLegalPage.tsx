import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Mail } from 'lucide-react';
import MeshBackground from '../components/MeshBackground';

const EMAIL = 'info@ttrim.studio';
/** A block is a paragraph, or a bullet list when it's an array. */
type Block = string | string[];
type Section = { h: string; body: Block[] };
type Doc = { title: string; intro?: string; sections: Section[] };

const OWNER = 'Trim Tahirsylaj, ttrim.studio (impresa individuale), Schoonstraat 175A, 9940 Evergem, Belgio, P. IVA BE1036404220';

/** Privacy, termini e supporto dell'app iOS First to 10K, in italiano (/10k/...), inglese (/10k/en/...) e olandese (/10k/nl/...). */
const it: Record<string, Doc> = {
  privacy: {
    title: 'Informativa privacy',
    intro: 'First to 10K è un gioco tra amici: ogni giocatore segna a mano quanto guadagna e il primo che arriva al traguardo del gruppo vince. Questa informativa spiega quali dati usa l’app, perché, dove sono conservati e quali sono i tuoi diritti secondo il Regolamento europeo sulla protezione dei dati (GDPR).',
    sections: [
      { h: '1. Titolare del trattamento', body: [`${OWNER}. Contatto per la privacy: ${EMAIL}.`] },
      { h: '2. Dati che trattiamo', body: [
        [
          'Accesso: l’identificativo che Apple crea per l’app con “Accedi con Apple” e l’indirizzo email che Apple ci passa (può essere un indirizzo anonimo di inoltro se scegli “Nascondi la mia email”). Non riceviamo mai la tua password Apple.',
          'Accesso su Android: con “Accedi con Google” riceviamo l’identificativo dell’account, l’indirizzo email, il nome e il link alla foto del profilo Google (l’app non mostra la foto). Non riceviamo mai la tua password Google.',
          'Profilo: il nome o soprannome, l’emoji e il colore che scegli tu.',
          'Gioco: le sfide che crei o a cui partecipi (nome, traguardo, pegno), gli importi che inserisci tu con data e nota facoltativa, le reazioni rapide e i badge.',
          'Notifiche: il codice del dispositivo per le notifiche push, solo se le attivi, e la lingua dell’app perché le notifiche arrivino nella tua lingua.',
          'Segnalazioni: le segnalazioni di contenuti o utenti che invii.',
        ],
        'Non raccogliamo posizione, contatti, foto, dati bancari, dati di pagamento o identificativi pubblicitari. L’app non contiene pubblicità, strumenti di analisi o tracciamento di terze parti.',
      ]},
      { h: '3. Perché e con quale base giuridica', body: [
        [
          'Far funzionare il gioco (account, sfide, classifica, storico): esecuzione del servizio che chiedi (art. 6.1.b GDPR).',
          'Notifiche push: il tuo consenso, che puoi revocare in ogni momento dalle impostazioni del telefono (art. 6.1.a).',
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
          'Apple: “Accedi con Apple” e invio delle notifiche push su iPhone.',
          'Google: “Accedi con Google” e invio delle notifiche push su Android (Firebase Cloud Messaging). Può comportare trasferimenti fuori dall’UE, coperti dalle garanzie previste dal GDPR.',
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

const OWNER_EN = 'Trim Tahirsylaj, ttrim.studio (sole proprietorship), Schoonstraat 175A, 9940 Evergem, Belgium, VAT BE1036404220';
const OWNER_NL = 'Trim Tahirsylaj, ttrim.studio (eenmanszaak), Schoonstraat 175A, 9940 Evergem, België, btw BE1036404220';

const en: Record<string, Doc> = {
  privacy: {
    title: 'Privacy policy',
    intro: 'First to 10K is a game between friends: each player logs by hand how much they earn, and the first to reach the group’s goal wins. This policy explains what data the app uses, why, where it is stored and what your rights are under the European General Data Protection Regulation (GDPR).',
    sections: [
      { h: '1. Data controller', body: [`${OWNER_EN}. Privacy contact: ${EMAIL}.`] },
      { h: '2. Data we process', body: [
        [
          'Sign-in: the identifier Apple creates for the app with “Sign in with Apple” and the email address Apple passes to us (it can be an anonymous relay address if you choose “Hide My Email”). We never receive your Apple password.',
          'Sign-in on Android: with “Sign in with Google” we receive your account identifier, email address, name and the link to your Google profile picture (the app does not show the picture). We never receive your Google password.',
          'Profile: the name or nickname, emoji and color you choose.',
          'Game: the challenges you create or join (name, goal, forfeit), the amounts you enter yourself with date and optional note, quick reactions and badges.',
          'Notifications: your device’s push notification token, only if you turn them on, and the app language so notifications arrive in your language.',
          'Reports: the reports about content or users that you send.',
        ],
        'We do not collect location, contacts, photos, bank details, payment data or advertising identifiers. The app contains no ads, analytics tools or third-party tracking.',
      ]},
      { h: '3. Why, and on what legal basis', body: [
        [
          'Running the game (account, challenges, leaderboard, history): performance of the service you ask for (Art. 6(1)(b) GDPR).',
          'Push notifications: your consent, which you can withdraw at any time in your phone settings (Art. 6(1)(a)).',
          'Handling reports and abuse and protecting other players: legitimate interest (Art. 6(1)(f)).',
        ],
        'The amounts you enter are about your income: we treat them with particular care, use them only for the game and never share them with anyone outside your group.',
      ]},
      { h: '4. Who sees your data', body: [
        'Only the members of the challenges you are part of. If a challenge is set to hide amounts, the others only see your percentage towards the goal, not the amounts. There are no public profiles and no global leaderboards. We do not sell or share data with anyone.',
      ]},
      { h: '5. Where it is stored and providers', body: [
        [
          'Supabase (database and sign-in): servers in the European Union, in Ireland.',
          'Apple: “Sign in with Apple” and delivery of push notifications on iPhone.',
          'Google: “Sign in with Google” and delivery of push notifications on Android (Firebase Cloud Messaging). This may involve transfers outside the EU, covered by the safeguards required by the GDPR.',
        ],
        'These providers process data only on our behalf and to run the app.',
      ]},
      { h: '6. How long', body: [
        'As long as you have an account. You can delete it at any time in the app (Profile → Delete account): we immediately erase your profile, amounts, reactions and personal history. In challenges still running, only an anonymous line “a player deleted their account” remains, without name or amounts.',
      ]},
      { h: '7. Your rights', body: [
        `You have the right of access, rectification, erasure, restriction, portability and objection, and to withdraw consent to notifications. Write to ${EMAIL}: we reply within 30 days. You can also lodge a complaint with the Belgian Data Protection Authority (Gegevensbeschermingsautoriteit, www.dataprotectionauthority.be) or with the authority in your country.`,
      ]},
      { h: '8. Age', body: ['The app is for adults only (18+). We do not knowingly collect data from minors.'] },
      { h: '9. Changes', body: ['If we change this policy we update the date at the top. The current version is always at this address and in the app, under Profile → Privacy.'] },
    ],
  },
  terms: {
    title: 'Terms of service',
    intro: 'By using First to 10K you accept these rules. There are only a few, and they are simple.',
    sections: [
      { h: '1. What First to 10K is', body: [
        'A game between friends to keep track of their net earnings and see who reaches the group’s goal first. It is not a financial tool, gives no financial or investment advice and promises no earnings.',
      ]},
      { h: '2. No money goes through the app', body: [
        [
          'The app handles no money: no payments, entry fees, prize pools, cash prizes or links to bank accounts.',
          'Amounts are numbers each player types in themselves to keep score: they are not real money inside the app.',
          'The forfeit (for example “the loser buys the pizza”) is a private agreement between friends, decided and honored outside the app. Any dispute stays between them.',
        ],
      ]},
      { h: '3. Game rules', body: [
        [
          'Everyone starts from zero, even those who join later: only what you earn from that moment counts.',
          'Whoever creates the challenge can start it right away or from a chosen date (for example January 1). Before that day people can join, but nobody logs earnings, and whoever leaves does no forfeit.',
          'Only the net amount that actually reaches your pocket (after taxes and costs) counts: salary, jobs, sales.',
          'Investments, ETFs and values that change every day do not count.',
          'Amounts are declared by users and the app does not verify them.',
          'As soon as someone reaches the goal, the challenge closes for everyone; the last one on the leaderboard does the forfeit.',
          'If the challenge has an end date and nobody reaches the goal, whoever has the most at the end of that day wins. In a tie, you win, or do the forfeit, together.',
          'Whoever leaves a running challenge does the forfeit together with the last one and cannot rejoin.',
        ],
      ]},
      { h: '4. Age and behavior', body: [
        [
          'Minimum age 18.',
          'Declaring income from illegal activities is not allowed.',
          'Zero tolerance for offensive, discriminatory or harassing content in names, challenges, forfeits and notes.',
          'You can report content and users from the app (••• menu → Report). We review reports within 24 hours and remove content and accounts that break these rules.',
        ],
      ]},
      { h: '5. Account', body: [
        'You can leave a challenge or delete your account at any time from the app. We may suspend or delete accounts that break these terms.',
      ]},
      { h: '6. Liability', body: [
        'The service is provided “as is”. We are not responsible for agreements between players, forfeits or decisions made based on the amounts entered. Belgian law applies, without prejudice to the mandatory protections of your country of residence.',
      ]},
      { h: '7. Contact', body: [`${OWNER_EN}. Email: ${EMAIL}.`] },
    ],
  },
  support: {
    title: 'Support',
    intro: 'Having a problem with First to 10K or a question? Write to us: we usually reply within 1–2 working days.',
    sections: [
      { h: 'Is there real money in the app?', body: ['No. No payments, no fees, no cash prizes. You type in the amounts yourself to keep score; the forfeit is an agreement between friends outside the app.'] },
      { h: 'How do I join a challenge?', body: ['Open the invite link a friend sent you, or tap “I have an invite” and enter the code.'] },
      { h: 'Who sees how much I earn?', body: ['Only the members of your challenge. If the challenge hides amounts, they only see the percentage.'] },
      { h: 'How do I report content or a user?', body: ['In the challenge, tap the ••• menu → Report. We review every report within 24 hours.'] },
      { h: 'How do I delete my account?', body: ['Profile (top right) → Delete account. Your profile, amounts and history are erased right away.'] },
    ],
  },
};

const nl: Record<string, Doc> = {
  privacy: {
    title: 'Privacybeleid',
    intro: 'First to 10K is een spel tussen vrienden: elke speler noteert zelf hoeveel hij verdient, en wie als eerste het doel van de groep haalt, wint. Dit beleid legt uit welke gegevens de app gebruikt, waarom, waar ze bewaard worden en welke rechten je hebt volgens de Europese Algemene Verordening Gegevensbescherming (AVG).',
    sections: [
      { h: '1. Verwerkingsverantwoordelijke', body: [`${OWNER_NL}. Contact voor privacy: ${EMAIL}.`] },
      { h: '2. Gegevens die we verwerken', body: [
        [
          'Inloggen: de identificatie die Apple voor de app aanmaakt met “Inloggen met Apple” en het e-mailadres dat Apple ons doorgeeft (dat kan een anoniem doorstuuradres zijn als je “Verberg mijn e-mail” kiest). We ontvangen nooit je Apple-wachtwoord.',
          'Inloggen op Android: met “Inloggen met Google” ontvangen we de identificatie van je account, je e-mailadres, je naam en de link naar je Google-profielfoto (de app toont de foto niet). We ontvangen nooit je Google-wachtwoord.',
          'Profiel: de naam of bijnaam, emoji en kleur die je zelf kiest.',
          'Spel: de uitdagingen die je aanmaakt of waaraan je meedoet (naam, doel, opdracht), de bedragen die je zelf invoert met datum en optionele notitie, snelle reacties en badges.',
          'Meldingen: de pushcode van je toestel, alleen als je meldingen aanzet, en de taal van de app zodat meldingen in jouw taal aankomen.',
          'Meldingen van misbruik: de meldingen over inhoud of gebruikers die je verstuurt.',
        ],
        'We verzamelen geen locatie, contacten, foto’s, bankgegevens, betaalgegevens of advertentie-ID’s. De app bevat geen advertenties, analysetools of tracking van derden.',
      ]},
      { h: '3. Waarom, en op welke rechtsgrond', body: [
        [
          'Het spel laten werken (account, uitdagingen, klassement, geschiedenis): uitvoering van de dienst die je vraagt (art. 6.1.b AVG).',
          'Pushmeldingen: je toestemming, die je altijd kunt intrekken in de instellingen van je telefoon (art. 6.1.a).',
          'Meldingen en misbruik afhandelen en andere spelers beschermen: gerechtvaardigd belang (art. 6.1.f).',
        ],
        'De bedragen die je invoert gaan over je inkomen: we behandelen ze met extra zorg, gebruiken ze alleen voor het spel en delen ze nooit met iemand buiten je groep.',
      ]},
      { h: '4. Wie je gegevens ziet', body: [
        'Alleen de leden van de uitdagingen waaraan je meedoet. Als een uitdaging de bedragen verbergt, zien de anderen alleen je percentage richting het doel, niet de bedragen. Er zijn geen openbare profielen en geen wereldwijde klassementen. We verkopen of delen geen gegevens.',
      ]},
      { h: '5. Waar ze bewaard worden en leveranciers', body: [
        [
          'Supabase (database en inloggen): servers in de Europese Unie, in Ierland.',
          'Apple: “Inloggen met Apple” en het versturen van pushmeldingen op iPhone.',
          'Google: “Inloggen met Google” en het versturen van pushmeldingen op Android (Firebase Cloud Messaging). Dit kan doorgifte buiten de EU inhouden, met de waarborgen die de AVG vereist.',
        ],
        'Deze leveranciers verwerken gegevens alleen in onze opdracht en om de app te laten werken.',
      ]},
      { h: '6. Hoe lang', body: [
        'Zolang je een account hebt. Je kunt het altijd verwijderen in de app (Profiel → Account verwijderen): we wissen meteen je profiel, bedragen, reacties en persoonlijke geschiedenis. In uitdagingen die nog lopen blijft alleen een anonieme regel “een speler heeft zijn account verwijderd” staan, zonder naam of bedragen.',
      ]},
      { h: '7. Je rechten', body: [
        `Je hebt recht op inzage, rectificatie, wissing, beperking, overdraagbaarheid en bezwaar, en om je toestemming voor meldingen in te trekken. Schrijf naar ${EMAIL}: we antwoorden binnen 30 dagen. Je kunt ook een klacht indienen bij de Gegevensbeschermingsautoriteit (www.gegevensbeschermingsautoriteit.be) of bij de autoriteit van je land.`,
      ]},
      { h: '8. Leeftijd', body: ['De app is alleen voor volwassenen (18+). We verzamelen niet bewust gegevens van minderjarigen.'] },
      { h: '9. Wijzigingen', body: ['Als we dit beleid wijzigen, passen we de datum bovenaan aan. De actuele versie staat altijd op dit adres en in de app, onder Profiel → Privacy.'] },
    ],
  },
  voorwaarden: {
    title: 'Gebruiksvoorwaarden',
    intro: 'Door First to 10K te gebruiken ga je akkoord met deze regels. Het zijn er maar een paar, en ze zijn eenvoudig.',
    sections: [
      { h: '1. Wat First to 10K is', body: [
        'Een spel tussen vrienden om hun netto verdiensten bij te houden en te zien wie als eerste het doel van de groep haalt. Het is geen financieel instrument, geeft geen financieel of beleggingsadvies en belooft geen verdiensten.',
      ]},
      { h: '2. Er gaat geen geld door de app', body: [
        [
          'De app beheert geen geld: geen betalingen, inschrijvingsgeld, prijzenpotten, geldprijzen of koppelingen met bankrekeningen.',
          'De bedragen zijn getallen die elke speler zelf invoert om de stand bij te houden: het is geen echt geld in de app.',
          'De opdracht (bijvoorbeeld “de verliezer trakteert op pizza”) is een privéafspraak tussen vrienden, buiten de app gemaakt en nagekomen. Elk geschil blijft tussen hen.',
        ],
      ]},
      { h: '3. Spelregels', body: [
        [
          'Iedereen begint bij nul, ook wie later meedoet: alleen wat je vanaf dat moment verdient telt.',
          'Wie de uitdaging aanmaakt, kan hem meteen laten starten of vanaf een gekozen datum (bijvoorbeeld 1 januari). Voor die dag kun je meedoen, maar noteert niemand verdiensten, en wie vertrekt doet geen opdracht.',
          'Alleen het netto bedrag dat echt in je zak komt (na belastingen en kosten) telt: salaris, klussen, verkopen.',
          'Beleggingen, ETF’s en waarden die elke dag veranderen tellen niet.',
          'De bedragen worden door de gebruikers opgegeven en de app controleert ze niet.',
          'Zodra iemand het doel haalt, sluit de uitdaging voor iedereen; de laatste in het klassement doet de opdracht.',
          'Als de uitdaging een einddatum heeft en niemand het doel haalt, wint wie aan het eind van die dag het meest heeft. Bij gelijkspel win je, of doe je de opdracht, samen.',
          'Wie een lopende uitdaging verlaat, doet de opdracht samen met de laatste en kan niet opnieuw meedoen.',
        ],
      ]},
      { h: '4. Leeftijd en gedrag', body: [
        [
          'Minimumleeftijd 18 jaar.',
          'Inkomsten uit illegale activiteiten opgeven is niet toegestaan.',
          'Nultolerantie voor beledigende, discriminerende of intimiderende inhoud in namen, uitdagingen, opdrachten en notities.',
          'Je kunt inhoud en gebruikers melden vanuit de app (menu ••• → Meld). We bekijken meldingen binnen 24 uur en verwijderen inhoud en accounts die deze regels overtreden.',
        ],
      ]},
      { h: '5. Account', body: [
        'Je kunt altijd een uitdaging verlaten of je account verwijderen vanuit de app. We kunnen accounts die deze voorwaarden overtreden schorsen of verwijderen.',
      ]},
      { h: '6. Aansprakelijkheid', body: [
        'De dienst wordt geleverd “zoals hij is”. We zijn niet verantwoordelijk voor afspraken tussen spelers, opdrachten of beslissingen op basis van de ingevoerde bedragen. Het Belgisch recht is van toepassing, onverminderd de dwingende bescherming van je land van verblijf.',
      ]},
      { h: '7. Contact', body: [`${OWNER_NL}. E-mail: ${EMAIL}.`] },
    ],
  },
  ondersteuning: {
    title: 'Ondersteuning',
    intro: 'Heb je een probleem met First to 10K of een vraag? Schrijf ons: we antwoorden meestal binnen 1–2 werkdagen.',
    sections: [
      { h: 'Zit er echt geld in de app?', body: ['Nee. Geen betalingen, geen inschrijvingsgeld, geen geldprijzen. Je voert de bedragen zelf in om de stand bij te houden; de opdracht is een afspraak tussen vrienden buiten de app.'] },
      { h: 'Hoe doe ik mee met een uitdaging?', body: ['Open de uitnodigingslink die een vriend je stuurde, of tik op “Ik heb een uitnodiging” en voer de code in.'] },
      { h: 'Wie ziet hoeveel ik verdien?', body: ['Alleen de leden van je uitdaging. Als de uitdaging de bedragen verbergt, zien ze alleen het percentage.'] },
      { h: 'Hoe meld ik inhoud of een gebruiker?', body: ['Tik in de uitdaging op het menu ••• → Meld. We bekijken elke melding binnen 24 uur.'] },
      { h: 'Hoe verwijder ik mijn account?', body: ['Profiel (rechtsboven) → Account verwijderen. Je profiel, bedragen en geschiedenis worden meteen gewist.'] },
    ],
  },
};

type Lang = 'it' | 'en' | 'nl';
const LANGS: Record<Lang, { docs: Record<string, Doc>; order: string[]; prefix: string; updated: string; label: string }> = {
  it: { docs: it, order: ['supporto', 'privacy', 'termini'], prefix: '/10k', updated: 'Ultimo aggiornamento: 23 dicembre 2026', label: 'Italiano' },
  en: { docs: en, order: ['support', 'privacy', 'terms'], prefix: '/10k/en', updated: 'Last updated: December 23, 2026', label: 'English' },
  nl: { docs: nl, order: ['ondersteuning', 'privacy', 'voorwaarden'], prefix: '/10k/nl', updated: 'Laatst bijgewerkt: 23 december 2026', label: 'Nederlands' },
};
/** Same page in the other languages: support/privacy/terms sit at the same index in every order list. */
const counterpart = (from: Lang, doc: string, to: Lang) => {
  const i = LANGS[from].order.indexOf(doc);
  return `${LANGS[to].prefix}/${LANGS[to].order[i]}`;
};

export default function FirstTo10KLegalPage() {
  const params = useParams();
  const lang: Lang = params.lang === 'en' || params.lang === 'nl' ? params.lang : 'it';
  const doc = params.doc ?? '';
  const L = LANGS[lang];
  const page = params.lang && lang === 'it' ? undefined : L.docs[doc];

  useEffect(() => {
    if (page) document.title = `${page.title} — First to 10K`;
    window.scrollTo(0, 0);
  }, [page]);

  if (!page) return <Navigate to={`${L.prefix}/${L.order[0]}`} replace />;

  return (
    <div className="relative min-h-screen bg-black text-white" lang={lang}>
      <MeshBackground />
      <main className="relative z-10 mx-auto max-w-3xl px-6 pt-[max(4rem,calc(env(safe-area-inset-top)+2rem))] pb-[max(4rem,calc(env(safe-area-inset-bottom)+2rem))] md:py-24">
        <div className="flex items-center gap-4">
          <img src="/10k-icon.png" alt="" className="h-14 w-14 rounded-2xl" />
          <div>
            <p className="text-xs uppercase tracking-widest text-white/40">First to 10K</p>
            <h1 className="text-3xl font-medium tracking-tight md:text-4xl">{page.title}</h1>
            <p className="mt-1 text-xs uppercase tracking-widest text-white/40">{L.updated}</p>
          </div>
        </div>

        <nav className="mt-6 flex gap-4 text-xs uppercase tracking-widest text-white/40">
          {(Object.keys(LANGS) as Lang[]).map((l) => l === lang
            ? <span key={l} className="text-white">{LANGS[l].label}</span>
            : <Link key={l} to={counterpart(lang, doc, l)} hrefLang={l} className="hover:text-white">{LANGS[l].label}</Link>)}
        </nav>

        {page.intro && <p className="mt-10 leading-relaxed text-white/70">{page.intro}</p>}

        {doc === L.order[0] && (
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
          {L.order.filter((key) => key !== doc).map((key) => (
            <Link key={key} to={`${L.prefix}/${key}`} className="hover:text-white">{L.docs[key].title}</Link>
          ))}
        </nav>
      </main>
    </div>
  );
}
