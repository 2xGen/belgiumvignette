import type { BusinessPageContent } from "@/lib/i18n/business";

export const it: BusinessPageContent = {
  metaTitle: "Vignetta belga per aziende e flotte | Ordini multipli",
  metaDescription:
    "Vignette belghe per l’intera flotta. Registrate il vostro interesse per ordini multipli, gestione centralizzata, fatturazione aziendale e promemoria di rinnovo.",
  navLabel: "Aziende",
  hero: {
    eyebrow: "BelgiumVignette Business",
    title: "Vignette belghe per aziende e flotte",
    supporting: "L’intera flotta. Un’unica soluzione centrale.",
    description:
      "Semplificate gli ordini multipli di vignette, riducete il carico amministrativo e gestite l’intera flotta da un’unica piattaforma centrale.",
    audience:
      "Pensato per società di noleggio, leasing e aziende che gestiscono più veicoli in Europa.",
    benefits: [
      "Ordini multipli di vignette",
      "Importazione veicoli Excel e CSV",
      "Gestione centralizzata della flotta",
      "Conferme di acquisto e promemoria di rinnovo",
    ],
    primaryCta: "Registra interesse aziendale",
    secondaryCta: "Scopri le funzioni",
    reassurance: "Registrazione gratuita · Nessun obbligo di acquisto",
    availability:
      "Il nostro servizio aziendale è in fase di sviluppo per l’introduzione prevista della vignetta nel 2027. Le registrazioni servono attualmente solo a manifestare interesse.",
  },
  official: {
    title: "Vignetta belga — introduzione prevista nel 2027",
    body: "La vignetta belga è attualmente prevista dal 1° maggio 2027. Si tratta di piani regionali pubblicati, non di una legislazione nazionale belga già confermata, e restano subordinati all’approvazione definitiva.",
    linkLabel: "Informazioni ufficiali del governo →",
  },
  benefits: {
    title: "Semplificate la gestione delle vignette per l’intera flotta",
    supporting: "Meno lavoro manuale. Maggiore controllo. Amministrazione più semplice.",
    description:
      "La nostra piattaforma aziendale prevista riunisce ordine delle vignette, gestione dei veicoli e documentazione di acquisto in un unico ambiente centrale.",
    plannedNote: "Queste funzioni fanno parte del nostro servizio aziendale previsto.",
    items: [
      {
        id: "bulk",
        title: "Ordini multipli di vignette",
        description:
          "Richiedete vignette per più veicoli con un unico ordine consolidato, riducendo gli acquisti individuali.",
      },
      {
        id: "import",
        title: "Importazione elenchi veicoli",
        description:
          "Importate l’elenco veicoli con Excel, CSV o Word invece di inserire ogni targa manualmente.",
      },
      {
        id: "fleet",
        title: "Gestione centralizzata della flotta",
        description:
          "Mantenete una visione chiara di veicoli, periodi di validità e storico degli ordini.",
      },
      {
        id: "invoicing",
        title: "Fatturazione aziendale",
        description: "Semplificate la contabilità con una fatturazione aziendale consolidata.",
      },
      {
        id: "confirmations",
        title: "Conferme di acquisto digitali",
        description:
          "Tenete le conferme di acquisto organizzate e accessibili, collegate ai veicoli corrispondenti.",
      },
      {
        id: "reminders",
        title: "Promemoria di rinnovo",
        description:
          "Ricevete avvisi prima della scadenza delle vignette e riducete il rischio di rinnovi mancati.",
      },
    ],
  },
  dashboard: {
    previewLabel: "Anteprima del prodotto — funzionalità prevista",
    overviewLabel: "Panoramica della flotta",
    title: "BelgiumVignette Business",
    cards: [
      { label: "Veicoli", value: "240" },
      { label: "Attive", value: "228" },
      { label: "In scadenza", value: "8" },
      { label: "In attesa", value: "4" },
    ],
    vehiclesLabel: "I vostri veicoli",
    rows: [
      { flag: "🇱🇺", registration: "AB 1234", status: "Attiva" },
      { flag: "🇱🇺", registration: "CD 5678", status: "In scadenza" },
      { flag: "🇳🇱", registration: "EF 9012", status: "Attiva" },
      { flag: "🇩🇪", registration: "GH 3456", status: "In attesa" },
    ],
    importLabel: "Importazione veicoli",
    importFormats: "Excel · CSV · Word",
    remindersLabel: "Promemoria di rinnovo",
    remindersValue: "8 scadenze imminenti",
  },
  audiences: {
    title: "Pensato per aziende con più veicoli",
    description:
      "Dalle piccole flotte aziendali al noleggio internazionale, BelgiumVignette Business è pensato per i fleet manager professionisti.",
    supporting:
      "Che gestiate 10 veicoli o più di 1.000, vorremmo comprendere le vostre esigenze.",
    cta: "Registra interesse aziendale",
    items: [
      {
        title: "Società di autonoleggio",
        description:
          "Gestite i requisiti di vignetta per auto a noleggio, veicoli sostitutivi e flotte immatricolate all’estero.",
      },
      {
        title: "Società di leasing",
        description:
          "Monitorate validità delle vignette e documentazione di acquisto dei veicoli in leasing.",
      },
      {
        title: "Flotte aziendali",
        description:
          "Semplificate l’amministrazione delle vignette per auto aziendali e veicoli commerciali leggeri idonei.",
      },
      {
        title: "Concessionarie e officine",
        description:
          "Organizzate le vignette per veicoli sostitutivi, auto dimostrative e altri veicoli idonei.",
      },
      {
        title: "Logistica e consegne",
        description:
          "Gestite i requisiti di vignetta per i veicoli commerciali leggeri idonei in viaggio attraverso il Belgio.",
      },
      {
        title: "Fleet manager internazionali",
        description:
          "Coordinate i requisiti belgi per veicoli immatricolati in più paesi.",
      },
    ],
  },
  process: {
    title: "Dall’elenco veicoli alla conferma della vignetta",
    description:
      "Un processo lineare per ordinare, organizzare e gestire le vignette belghe della vostra flotta.",
    steps: [
      {
        title: "Creare un account aziendale",
        description: "Registrate i dati dell’azienda e l’amministratore di flotta designato.",
      },
      {
        title: "Importare i veicoli",
        description:
          "Caricate l’elenco con Excel, CSV o Word, inclusi targhe, paesi di immatricolazione e dati richiesti.",
      },
      {
        title: "Selezionare le vignette",
        description:
          "Scegliete durata e data di inizio per singoli veicoli o gruppi di veicoli.",
      },
      {
        title: "Inviare un ordine multiplo",
        description:
          "Verificate i dati dei veicoli e inviate un’unica richiesta di ordine consolidata.",
      },
      {
        title: "Ricevere le conferme di acquisto",
        description:
          "Dopo l’elaborazione tramite un canale di acquisto autorizzato, le conferme individuali sarebbero collegate ai veicoli corrispondenti.",
      },
      {
        title: "Gestire e rinnovare",
        description:
          "Monitorate i periodi di validità, scaricate le conferme, aggiungete veicoli e ricevete promemoria.",
      },
    ],
    note: "Il flusso proposto dipende dalla normativa definitiva, dai canali di acquisto autorizzati e dalla disponibilità tecnica.",
  },
  pricing: {
    title: "Prezzi della vignetta belga per veicoli aziendali",
    description:
      "Le tariffe previste della vignetta belga dipendono dalla norma Euro del veicolo e dal periodo di validità scelto.",
    note: "Si tratta delle tariffe ufficiali previste attualmente pubblicate, subordinate all’approvazione definitiva. Eventuali costi aggiuntivi del servizio aziendale saranno comunicati separatamente prima di un ordine.",
    linkLabel: "Vedi tutti i prezzi della vignetta belga →",
  },
  form: {
    title: "Preparate la flotta per il 2027",
    description:
      "Siete interessati agli ordini multipli e alla gestione centralizzata della flotta? Parlateci della vostra azienda e del fabbisogno stimato di veicoli. Vi contatteremo quando saranno disponibili maggiori informazioni.",
    companyName: "Nome azienda",
    companyNamePlaceholder: "Inserite il nome dell’azienda",
    contactName: "Referente",
    contactNamePlaceholder: "Nome completo",
    email: "Indirizzo e-mail aziendale",
    emailPlaceholder: "nome@azienda.com",
    companyCountry: "Paese di registrazione dell’azienda",
    companyCountryPlaceholder: "Selezionate un paese",
    businessType: "Tipo di attività",
    businessTypePlaceholder: "Selezionate un tipo di attività",
    businessTypeOptions: {
      car_rental: "Società di autonoleggio",
      leasing: "Società di leasing",
      corporate_fleet: "Flotta aziendale",
      dealership_garage: "Concessionaria o officina",
      logistics_delivery: "Logistica e consegne",
      fleet_management: "Gestione flotte",
      other: "Altro",
    },
    vehicleCount: "Numero stimato di veicoli che necessitano di una vignetta belga",
    vehicleCountPlaceholder: "es. 240",
    vehicleCountHint: "Una stima è sufficiente.",
    additional: "Requisiti o domande aggiuntive (facoltativo)",
    additionalPlaceholder: "Parlateci della vostra flotta o di esigenze specifiche.",
    consent:
      "Acconsento a essere contattato da BelgiumVignette.be in merito allo sviluppo e alla disponibilità del servizio proposto di ordine vignette e gestione flotte. Comprendo che questa registrazione non costituisce un ordine né un impegno di acquisto e che posso revocare il consenso in qualsiasi momento.",
    privacyLink: "Informativa sulla privacy",
    submit: "Registra interesse aziendale",
    submitting: "Invio…",
    footerNote: "Registrazione gratuita. Nessun pagamento né obbligo di acquisto.",
    successTitle: "Grazie per aver registrato il vostro interesse aziendale.",
    successBody: [
      "Abbiamo ricevuto i dati aziendali e il fabbisogno stimato di veicoli. Vi contatteremo quando saranno disponibili maggiori informazioni.",
      "Non è stato effettuato alcun ordine e non è richiesto alcun pagamento.",
    ],
    error: "Non è stato possibile salvare la registrazione. Controllate il modulo e riprovate.",
    duplicate:
      "Questo indirizzo e-mail aziendale è già registrato. Vi contatteremo quando saranno disponibili maggiori informazioni.",
  },
  faqTitle: "Domande frequenti sulle vignette per aziende",
  faqs: [
    {
      question: "Le aziende possono acquistare vignette belghe in blocco?",
      answer:
        "Le vendite ufficiali non sono ancora iniziate. Il nostro servizio aziendale previsto è pensato per consentire alle aziende di richiedere più vignette belghe tramite un processo di ordine consolidato.",
    },
    {
      question: "Posso caricare un file Excel con le targhe?",
      answer:
        "Sì, l’importazione di elenchi veicoli tramite Excel, CSV e Word fa parte della funzionalità prevista. Questa funzione non è ancora disponibile.",
    },
    {
      question: "Posso acquistare vignette belghe per veicoli immatricolati fuori dal Belgio?",
      answer:
        "Secondo i piani regionali attualmente pubblicati, che non costituiscono ancora una legislazione nazionale confermata, anche i veicoli esteri idonei sarebbero soggetti all’obbligo della vignetta belga.",
    },
    {
      question: "La mia azienda può ricevere un’unica fattura per l’intera flotta?",
      answer:
        "La fatturazione aziendale consolidata fa parte del servizio proposto, subordinatamente agli accordi finali di acquisto e fatturazione.",
    },
    {
      question: "Riceverò un promemoria quando una vignetta scade?",
      answer:
        "Le notifiche di scadenza e i promemoria di rinnovo fanno parte della funzionalità prevista di gestione della flotta.",
    },
    {
      question: "Posso gestire veicoli con periodi di validità diversi?",
      answer:
        "La piattaforma è pensata per supportare durate e date di inizio diverse per singoli veicoli e gruppi di veicoli.",
    },
    {
      question: "La vignetta belga si applica ai camion?",
      answer:
        "La vignetta prevista riguarda in genere i veicoli a motore idonei con almeno quattro ruote e massa massima autorizzata fino a 3,5 tonnellate comprese. I veicoli soggetti al pedaggio chilometrico Viapass restano in quel sistema.",
    },
    {
      question: "Quando sarà disponibile il servizio aziendale?",
      answer:
        "Le vendite ufficiali delle vignette sono attualmente previste dal 2 aprile 2027. La disponibilità del nostro servizio dipende dalla normativa definitiva, dai canali di acquisto autorizzati e dai requisiti tecnici.",
    },
    {
      question: "Quanto costa registrare l’interesse aziendale?",
      answer:
        "La registrazione è completamente gratuita e non crea alcun obbligo di acquisto.",
    },
    {
      question: "BelgiumVignette Business è un servizio governativo ufficiale?",
      answer:
        "No. BelgiumVignette.be è un sito di informazione indipendente e non è affiliato al governo belga né alle autorità regionali.",
    },
  ],
  finalCta: {
    title: "L’intera flotta. Una panoramica centrale.",
    description:
      "Preparate la vostra azienda all’introduzione prevista della vignetta belga nel 2027.",
    supporting:
      "Registrate il vostro interesse e siate tra le prime aziende che contatteremo man mano che il servizio si sviluppa.",
    cta: "Registra interesse aziendale",
    contactPrompt: "Avete esigenze specifiche per la flotta?",
    contactLabel: "Contattateci a",
  },
  notice:
    "BelgiumVignette.be è un sito di informazione indipendente e non è affiliato alle autorità belghe. Al momento non vendiamo né prenotiamo vignette belghe e non accettiamo pagamenti. Il nostro servizio aziendale è in fase di sviluppo.",
  home: {
    eyebrow: "Per aziende e fleet manager",
    title: "Vignette belghe per l’intera flotta",
    description:
      "Gestite auto aziendali, veicoli a noleggio o una flotta internazionale? Stiamo sviluppando una soluzione aziendale per semplificare gli ordini multipli di vignette, ridurre il carico amministrativo e centralizzare la gestione della flotta.",
    features: [
      "Ordini multipli di vignette",
      "Importazione veicoli Excel e CSV",
      "Gestione centralizzata della flotta",
      "Fatturazione aziendale consolidata",
      "Conferme di acquisto digitali",
      "Promemoria di rinnovo",
    ],
    cta: "Scopri BelgiumVignette Business →",
    supporting:
      "Servizio in preparazione. Registrate il vostro interesse senza pagamento né obbligo di acquisto.",
  },
  callout: {
    text: "Gestite più veicoli? Scoprite il nostro servizio proposto di vignette per aziende e fleet manager.",
    linkLabel: "BelgiumVignette Business",
  },
};
