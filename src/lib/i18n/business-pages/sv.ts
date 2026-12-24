import type { BusinessPageContent } from "@/lib/i18n/business";

export const sv: BusinessPageContent = {
  metaTitle: "Belgisk vinjett för företag och fordonsparker | Massbeställningar",
  metaDescription:
    "Belgiska vinjetter för hela fordonsparken. Registrera intresse för massbeställningar, central fordonsadministration, företagsfakturering och påminnelser.",
  navLabel: "Företag",
  hero: {
    eyebrow: "BelgiumVignette Business",
    title: "Belgiska vägvinjetter för företag och fordonsparker",
    supporting: "Hela fordonsparken. En central lösning.",
    description:
      "Förenkla massbeställning av vinjetter, minska det administrativa arbetet och hantera hela fordonsparken från en central plattform.",
    audience:
      "Utformad för uthyrningsföretag, leasingbolag och verksamheter som hanterar flera fordon i Europa.",
    benefits: [
      "Massbeställningar av vinjetter",
      "Fordonsimport via Excel och CSV",
      "Central fordonsadministration",
      "Köpebekräftelser och förnyelsepåminnelser",
    ],
    primaryCta: "Registrera företagsintresse",
    secondaryCta: "Utforska funktionerna",
    reassurance: "Kostnadsfri registrering · Ingen köpförpliktelse",
    availability:
      "Vår företagstjänst utvecklas inför den planerade vinjettstarten 2027. Registreringar gäller för närvarande endast intresseanmälningar.",
  },
  official: {
    title: "Belgisk vägvinjett — planerad introduktion 2027",
    body: "Den belgiska vägvinjetten planeras för närvarande från den 1 maj 2027. Detta är publicerade regionala planer, inte redan bekräftad nationell belgisk lagstiftning, och de väntar fortfarande på slutligt godkännande.",
    linkLabel: "Officiell myndighetsinformation →",
  },
  benefits: {
    title: "Förenkla vinjetthanteringen för hela fordonsparken",
    supporting: "Mindre manuellt arbete. Bättre överblick. Enklare administration.",
    description:
      "Vår planerade företagsplattform samlar vinjettbeställning, fordonshantering och köpdokumentation i en central miljö.",
    plannedNote: "Dessa funktioner ingår i vår planerade företagstjänst.",
    items: [
      {
        id: "bulk",
        title: "Massbeställningar av vinjetter",
        description:
          "Beställ vinjetter för flera fordon via en samlad order och minska behovet av enskilda köp.",
      },
      {
        id: "import",
        title: "Import av fordonslistor",
        description:
          "Importera fordonslistan via Excel, CSV eller Word i stället för att ange varje registreringsnummer manuellt.",
      },
      {
        id: "fleet",
        title: "Central fordonsadministration",
        description:
          "Behåll en tydlig överblick över fordon, giltighetstider och orderhistorik.",
      },
      {
        id: "invoicing",
        title: "Företagsfakturering",
        description: "Förenkla bokföringen med samlad företagsfakturering.",
      },
      {
        id: "confirmations",
        title: "Digitala köpebekräftelser",
        description:
          "Håll köpebekräftelser ordnade och tillgängliga, kopplade till respektive fordon.",
      },
      {
        id: "reminders",
        title: "Förnyelsepåminnelser",
        description:
          "Få påminnelser innan vinjetter löper ut och minska risken för missade förnyelser.",
      },
    ],
  },
  dashboard: {
    previewLabel: "Produktförhandsvisning — planerad funktionalitet",
    overviewLabel: "Fordonsöversikt",
    title: "BelgiumVignette Business",
    cards: [
      { label: "Fordon", value: "240" },
      { label: "Aktiva", value: "228" },
      { label: "Löper snart ut", value: "8" },
      { label: "Väntande", value: "4" },
    ],
    vehiclesLabel: "Dina fordon",
    rows: [
      { flag: "🇱🇺", registration: "AB 1234", status: "Aktiv" },
      { flag: "🇱🇺", registration: "CD 5678", status: "Löper ut" },
      { flag: "🇳🇱", registration: "EF 9012", status: "Aktiv" },
      { flag: "🇩🇪", registration: "GH 3456", status: "Väntande" },
    ],
    importLabel: "Fordonsimport",
    importFormats: "Excel · CSV · Word",
    remindersLabel: "Förnyelsepåminnelser",
    remindersValue: "8 kommande utgångar",
  },
  audiences: {
    title: "Utformad för företag med flera fordon",
    description:
      "Från små företagsparker till internationell biluthyrning är BelgiumVignette Business utformad kring professionella fordonsansvarigas behov.",
    supporting:
      "Oavsett om ni hanterar 10 fordon eller fler än 1 000 vill vi förstå era krav.",
    cta: "Registrera företagsintresse",
    items: [
      {
        title: "Biluthyrningsföretag",
        description:
          "Hantera vinjettkrav för hyrbilar, ersättningsfordon och internationellt registrerade fordonsparker.",
      },
      {
        title: "Leasingbolag",
        description:
          "Följ vinjetternas giltighet och köpdokumentation för era leasingfordon.",
      },
      {
        title: "Företagsparker",
        description:
          "Förenkla vinjettadministrationen för tjänstebilar och berättigade lätta nyttofordon.",
      },
      {
        title: "Bilhandlare och verkstäder",
        description:
          "Organisera vinjetter för ersättningsfordon, demonstrationsbilar och andra berättigade fordon.",
      },
      {
        title: "Logistik och leverans",
        description:
          "Hantera vinjettkrav för berättigade lätta nyttofordon som körs genom Belgien.",
      },
      {
        title: "Internationella fordonsansvariga",
        description:
          "Samordna belgiska vinjettkrav för fordon registrerade i flera länder.",
      },
    ],
  },
  process: {
    title: "Från fordonslista till vinjettbekräftelse",
    description:
      "En smidig process för att beställa, organisera och hantera fordonsparkens belgiska vägvinjetter.",
    steps: [
      {
        title: "Skapa ett företagskonto",
        description: "Registrera företagsuppgifter och utsedd fordonsadministratör.",
      },
      {
        title: "Importera era fordon",
        description:
          "Ladda upp fordonslistan via Excel, CSV eller Word, inklusive registreringsnummer, registreringsländer och nödvändig fordonsinformation.",
      },
      {
        title: "Välj vinjetter",
        description:
          "Välj giltighetstid och startdatum för enskilda fordon eller fordonsgrupper.",
      },
      {
        title: "Skicka en massbeställning",
        description:
          "Granska fordonsinformationen och skicka en samlad orderförfrågan.",
      },
      {
        title: "Ta emot köpebekräftelser",
        description:
          "Efter behandling via en auktoriserad köpkanal skulle enskilda köpebekräftelser kopplas till respektive fordon.",
      },
      {
        title: "Hantera och förnya",
        description:
          "Följ giltighetstider, ladda ned bekräftelser, lägg till fordon och få påminnelser.",
      },
    ],
    note: "Det föreslagna arbetsflödet beror på slutliga regler, auktoriserade köpkanaler och teknisk tillgänglighet.",
  },
  pricing: {
    title: "Priser för belgisk vinjett för företagsfordon",
    description:
      "De planerade avgifterna för den belgiska vägvinjetten beror på fordonets Euro-utsläppsklass och vald giltighetstid.",
    note: "Detta är de för närvarande publicerade planerade officiella vinjettavgifterna, i väntan på slutligt godkännande. Eventuella extra avgifter för företagstjänsten meddelas separat innan en order läggs.",
    linkLabel: "Se alla priser för belgisk vinjett →",
  },
  form: {
    title: "Förbered fordonsparken inför 2027",
    description:
      "Är ni intresserade av massbeställning och central fordonsadministration? Berätta om ert företag och det uppskattade fordonsbehovet. Vi kontaktar er när mer information finns tillgänglig.",
    companyName: "Företagsnamn",
    companyNamePlaceholder: "Ange företagets namn",
    contactName: "Kontaktperson",
    contactNamePlaceholder: "Fullständigt namn",
    email: "Företagets e-postadress",
    emailPlaceholder: "namn@foretag.se",
    companyCountry: "Land där företaget är registrerat",
    companyCountryPlaceholder: "Välj land",
    businessType: "Företagstyp",
    businessTypePlaceholder: "Välj företagstyp",
    businessTypeOptions: {
      car_rental: "Biluthyrningsföretag",
      leasing: "Leasingbolag",
      corporate_fleet: "Företagspark",
      dealership_garage: "Bilhandlare eller verkstad",
      logistics_delivery: "Logistik och leverans",
      fleet_management: "Fordonsadministration",
      other: "Annat",
    },
    vehicleCount: "Uppskattat antal fordon som behöver en belgisk vinjett",
    vehicleCountPlaceholder: "t.ex. 240",
    vehicleCountHint: "En uppskattning räcker.",
    additional: "Ytterligare krav eller frågor (valfritt)",
    additionalPlaceholder: "Berätta om fordonsparken eller särskilda krav.",
    consent:
      "Jag godkänner att BelgiumVignette.be kontaktar mig om utvecklingen och tillgängligheten av den föreslagna företagstjänsten för vinjettbeställning och fordonsadministration. Jag förstår att registreringen inte utgör en order eller ett köpåtagande och att jag kan återkalla mitt samtycke när som helst.",
    privacyLink: "Integritetspolicy",
    submit: "Registrera företagsintresse",
    submitting: "Skickar…",
    footerNote: "Kostnadsfri registrering. Ingen betalning eller köpförpliktelse.",
    successTitle: "Tack för att ni registrerade ert företagsintresse.",
    successBody: [
      "Vi har tagit emot företagsuppgifterna och det uppskattade fordonsbehovet. Vi kontaktar er när mer information om vår företagstjänst finns tillgänglig.",
      "Ingen order har lagts och ingen betalning krävs.",
    ],
    error: "Registreringen kunde inte sparas. Kontrollera formuläret och försök igen.",
    duplicate:
      "Den här företagets e-postadress är redan registrerad. Vi kontaktar er när mer information finns tillgänglig.",
  },
  faqTitle: "Vanliga frågor om företagsvinjetter",
  faqs: [
    {
      question: "Kan företag köpa belgiska vägvinjetter i större volymer?",
      answer:
        "Den officiella försäljningen har ännu inte börjat. Vår planerade företagstjänst är tänkt att låta företag begära flera belgiska vägvinjetter via en samlad beställningsprocess.",
    },
    {
      question: "Kan jag ladda upp en Excel-fil med registreringsnummer?",
      answer:
        "Ja, import av fordonslistor via Excel, CSV och Word ingår i vår planerade funktionalitet. Funktionen är inte tillgänglig ännu.",
    },
    {
      question: "Kan jag köpa belgiska vinjetter för fordon registrerade utanför Belgien?",
      answer:
        "Enligt de för närvarande publicerade regionala planerna, som ännu inte är bekräftad nationell lagstiftning, skulle även berättigade utlandsregistrerade fordon omfattas av kravet på belgisk vägvinjett.",
    },
    {
      question: "Kan mitt företag få en faktura för hela fordonsparken?",
      answer:
        "Samlad företagsfakturering ingår i vår föreslagna tjänst, beroende på de slutliga köp- och faktureringsvillkoren.",
    },
    {
      question: "Får jag en påminnelse när en vinjett löper ut?",
      answer:
        "Utgångsaviseringar och förnyelsepåminnelser ingår i vår planerade funktionalitet för fordonsadministration.",
    },
    {
      question: "Kan jag hantera fordon med olika giltighetstider?",
      answer:
        "Plattformen är tänkt att stödja olika giltighetstider och startdatum för enskilda fordon och fordonsgrupper.",
    },
    {
      question: "Gäller den belgiska vägvinjetten lastbilar?",
      answer:
        "Den planerade vinjetten gäller i allmänhet berättigade motorfordon med minst fyra hjul och en högsta tillåtna vikt på upp till och med 3,5 ton. Fordon som omfattas av den befintliga Viapass-kilometeravgiften stannar i det systemet.",
    },
    {
      question: "När blir företagstjänsten tillgänglig?",
      answer:
        "Den officiella vinjettförsäljningen planeras för närvarande från den 2 april 2027. Tillgängligheten för vår företagstjänst beror på slutliga regler, auktoriserade köpkanaler och tekniska krav.",
    },
    {
      question: "Vad kostar det att registrera företagsintresse?",
      answer:
        "Registreringen är helt kostnadsfri och skapar ingen köpförpliktelse.",
    },
    {
      question: "Är BelgiumVignette Business en officiell myndighetstjänst?",
      answer:
        "Nej. BelgiumVignette.be är en oberoende informationswebbplats och är inte knuten till den belgiska regeringen eller regionala myndigheter.",
    },
  ],
  finalCta: {
    title: "Hela fordonsparken. En central överblick.",
    description:
      "Förbered ert företag inför den planerade introduktionen av den belgiska vägvinjetten 2027.",
    supporting:
      "Registrera ert intresse och bli bland de första företagen vi kontaktar när tjänsten utvecklas.",
    cta: "Registrera företagsintresse",
    contactPrompt: "Har ni särskilda krav på fordonsparken?",
    contactLabel: "Kontakta oss på",
  },
  notice:
    "BelgiumVignette.be är en oberoende informationswebbplats och är inte knuten till de belgiska myndigheterna. Vi säljer eller reserverar för närvarande inga belgiska vägvinjetter och tar inte emot betalningar. Vår företagstjänst är under utveckling.",
  home: {
    eyebrow: "För företag och fordonsansvariga",
    title: "Belgiska vägvinjetter för hela fordonsparken",
    description:
      "Hanterar ni tjänstebilar, hyrfordon eller en internationell fordonspark? Vi utvecklar en företagslösning för att förenkla massbeställningar av vinjetter, minska den administrativa bördan och centralisera fordonsadministrationen.",
    features: [
      "Massbeställningar av vinjetter",
      "Fordonsimport via Excel och CSV",
      "Central fordonsadministration",
      "Samlad företagsfakturering",
      "Digitala köpebekräftelser",
      "Förnyelsepåminnelser",
    ],
    cta: "Utforska BelgiumVignette Business →",
    supporting:
      "Tjänsten förbereds. Registrera intresse utan betalning eller köpförpliktelse.",
  },
  callout: {
    text: "Hanterar ni flera fordon? Utforska vår föreslagna vinjettjänst för företag och fordonsansvariga.",
    linkLabel: "BelgiumVignette Business",
  },
};
