import type { BusinessPageContent } from "@/lib/i18n/business";

export const ro: BusinessPageContent = {
  metaTitle: "Vinietă belgiană pentru companii și flote | Comenzi în masă",
  metaDescription:
    "Viniete belgiene pentru întreaga flotă. Înregistrați interesul pentru comenzi în masă, gestionare centralizată, facturare pentru companii și remindere de reînnoire.",
  navLabel: "Companii",
  hero: {
    eyebrow: "BelgiumVignette Business",
    title: "Viniete rutiere belgiene pentru companii și flote",
    supporting: "Întreaga flotă. O soluție centrală.",
    description:
      "Simplificați comenzile în masă de viniete, reduceți munca administrativă și gestionați întreaga flotă dintr-o platformă centrală.",
    audience:
      "Conceput pentru firme de închirieri, companii de leasing și afaceri care gestionează mai multe vehicule în Europa.",
    benefits: [
      "Comenzi în masă de viniete",
      "Import de vehicule din Excel și CSV",
      "Gestionare centralizată a flotei",
      "Confirmări de achiziție și remindere de reînnoire",
    ],
    primaryCta: "Înregistrați interesul companiei",
    secondaryCta: "Explorați funcțiile",
    reassurance: "Înregistrare gratuită · Fără obligație de cumpărare",
    availability:
      "Serviciul nostru pentru companii este în dezvoltare pentru introducerea planificată a vinietei în 2027. Înregistrările servesc în prezent doar ca exprimări de interes.",
  },
  official: {
    title: "Vinieta rutieră belgiană — introducere planificată în 2027",
    body: "Vinieta rutieră belgiană este în prezent planificată de la 1 mai 2027. Acestea sunt planuri regionale publicate, nu o legislație națională belgiană deja confirmată, și rămân sub rezerva aprobării finale.",
    linkLabel: "Informații oficiale ale guvernului →",
  },
  benefits: {
    title: "Simplificați gestionarea vinietelor pentru întreaga flotă",
    supporting: "Mai puțină muncă manuală. Control mai bun. Administrare mai simplă.",
    description:
      "Platforma noastră planificată pentru companii reunește comanda vinietelor, gestionarea vehiculelor și documentele de achiziție într-un mediu central.",
    plannedNote: "Aceste funcții fac parte din serviciul nostru planificat pentru companii.",
    items: [
      {
        id: "bulk",
        title: "Comenzi în masă de viniete",
        description:
          "Solicitați viniete pentru mai multe vehicule printr-o comandă consolidată și reduceți achizițiile individuale.",
      },
      {
        id: "import",
        title: "Importul listelor de vehicule",
        description:
          "Importați lista de vehicule din Excel, CSV sau Word în loc să introduceți manual fiecare număr de înmatriculare.",
      },
      {
        id: "fleet",
        title: "Gestionare centralizată a flotei",
        description:
          "Păstrați o imagine clară a vehiculelor, perioadelor de valabilitate și istoricului comenzilor.",
      },
      {
        id: "invoicing",
        title: "Facturare pentru companii",
        description: "Simplificați contabilitatea prin facturare consolidată pentru companii.",
      },
      {
        id: "confirmations",
        title: "Confirmări digitale de achiziție",
        description:
          "Păstrați confirmările de achiziție organizate și accesibile, legate de vehiculele corespunzătoare.",
      },
      {
        id: "reminders",
        title: "Remindere de reînnoire",
        description:
          "Primiți remindere înainte de expirarea vinietelor și reduceți riscul reînnoirilor omise.",
      },
    ],
  },
  dashboard: {
    previewLabel: "Previzualizare produs — funcționalitate planificată",
    overviewLabel: "Prezentare flotă",
    title: "BelgiumVignette Business",
    cards: [
      { label: "Vehicule", value: "240" },
      { label: "Active", value: "228" },
      { label: "Expiră curând", value: "8" },
      { label: "În așteptare", value: "4" },
    ],
    vehiclesLabel: "Vehiculele dvs.",
    rows: [
      { flag: "🇱🇺", registration: "AB 1234", status: "Activă" },
      { flag: "🇱🇺", registration: "CD 5678", status: "Expiră" },
      { flag: "🇳🇱", registration: "EF 9012", status: "Activă" },
      { flag: "🇩🇪", registration: "GH 3456", status: "În așteptare" },
    ],
    importLabel: "Import vehicule",
    importFormats: "Excel · CSV · Word",
    remindersLabel: "Remindere de reînnoire",
    remindersValue: "8 expirări apropiate",
  },
  audiences: {
    title: "Conceput pentru companii cu mai multe vehicule",
    description:
      "De la flote mici de firmă la închirieri internaționale, BelgiumVignette Business răspunde nevoilor managerilor profesioniști de flotă.",
    supporting:
      "Fie că gestionați 10 vehicule sau peste 1.000, dorim să înțelegem cerințele dvs.",
    cta: "Înregistrați interesul companiei",
    items: [
      {
        title: "Firme de închirieri auto",
        description:
          "Gestionați cerințele de vinietă pentru mașini de închiriat, vehicule de înlocuire și flote înmatriculate în străinătate.",
      },
      {
        title: "Companii de leasing",
        description:
          "Urmăriți valabilitatea vinietelor și documentele de achiziție pentru vehiculele în leasing.",
      },
      {
        title: "Flote corporative",
        description:
          "Simplificați administrarea vinietelor pentru mașinile de firmă și vehiculele comerciale ușoare eligibile.",
      },
      {
        title: "Dealeri auto și service-uri",
        description:
          "Organizați vinietele pentru vehicule de înlocuire, mașini de demonstrație și alte vehicule eligibile.",
      },
      {
        title: "Logistică și livrări",
        description:
          "Gestionați cerințele de vinietă pentru vehiculele comerciale ușoare eligibile care circulă prin Belgia.",
      },
      {
        title: "Manageri de flote internaționale",
        description:
          "Coordonați cerințele belgiene de vinietă pentru vehicule înmatriculate în mai multe țări.",
      },
    ],
  },
  process: {
    title: "De la lista de vehicule la confirmarea vinietei",
    description:
      "Un proces clar pentru comandarea, organizarea și gestionarea vinietelor belgiene ale flotei.",
    steps: [
      {
        title: "Creați un cont de companie",
        description: "Înregistrați datele companiei și administratorul de flotă desemnat.",
      },
      {
        title: "Importați vehiculele",
        description:
          "Încărcați lista de vehicule din Excel, CSV sau Word, inclusiv numerele de înmatriculare, țările de înmatriculare și informațiile necesare.",
      },
      {
        title: "Selectați vinietele",
        description:
          "Alegeți perioada de valabilitate și data de început pentru vehicule individuale sau grupuri de vehicule.",
      },
      {
        title: "Trimiteți o comandă în masă",
        description:
          "Verificați informațiile vehiculelor și trimiteți o singură cerere de comandă consolidată.",
      },
      {
        title: "Primiți confirmările de achiziție",
        description:
          "După procesarea printr-un canal de achiziție autorizat, confirmările individuale ar fi legate de vehiculele corespunzătoare.",
      },
      {
        title: "Gestionați și reînnoiți",
        description:
          "Urmăriți perioadele de valabilitate, descărcați confirmările, adăugați vehicule și primiți remindere.",
      },
    ],
    note: "Fluxul propus depinde de reglementările finale, canalele de achiziție autorizate și disponibilitatea tehnică.",
  },
  pricing: {
    title: "Prețurile vinietei belgiene pentru vehicule de firmă",
    description:
      "Tarifele planificate ale vinietei belgiene depind de norma Euro a vehiculului și de perioada de valabilitate aleasă.",
    note: "Acestea sunt tarifele oficiale planificate publicate în prezent, sub rezerva aprobării finale. Eventualele taxe suplimentare ale serviciului pentru companii vor fi comunicate separat înainte de plasarea unei comenzi.",
    linkLabel: "Vedeți toate prețurile vinietei belgiene →",
  },
  form: {
    title: "Pregătiți flota pentru 2027",
    description:
      "Vă interesează comenzile în masă și gestionarea centralizată a flotei? Spuneți-ne despre companie și necesarul estimat de vehicule. Vă vom contacta când vor fi disponibile mai multe informații.",
    companyName: "Numele companiei",
    companyNamePlaceholder: "Introduceți numele companiei",
    contactName: "Persoană de contact",
    contactNamePlaceholder: "Nume complet",
    email: "Adresă de e-mail a companiei",
    emailPlaceholder: "nume@companie.ro",
    companyCountry: "Țara de înregistrare a companiei",
    companyCountryPlaceholder: "Selectați țara",
    businessType: "Tipul companiei",
    businessTypePlaceholder: "Selectați tipul companiei",
    businessTypeOptions: {
      car_rental: "Firmă de închirieri auto",
      leasing: "Companie de leasing",
      corporate_fleet: "Flotă corporativă",
      dealership_garage: "Dealer auto sau service",
      logistics_delivery: "Logistică și livrări",
      fleet_management: "Gestionare flotă",
      other: "Altele",
    },
    vehicleCount: "Numărul estimat de vehicule care necesită o vinietă belgiană",
    vehicleCountPlaceholder: "ex. 240",
    vehicleCountHint: "O estimare este suficientă.",
    additional: "Cerințe sau întrebări suplimentare (opțional)",
    additionalPlaceholder: "Spuneți-ne despre flotă sau cerințele specifice.",
    consent:
      "Sunt de acord ca BelgiumVignette.be să mă contacteze cu privire la dezvoltarea și disponibilitatea serviciului propus de comandă a vinietelor și gestionare a flotei. Înțeleg că această înregistrare nu constituie o comandă sau un angajament de cumpărare și că îmi pot retrage consimțământul oricând.",
    privacyLink: "Politica de confidențialitate",
    submit: "Înregistrați interesul companiei",
    submitting: "Se trimite…",
    footerNote: "Înregistrare gratuită. Fără plată sau obligație de cumpărare.",
    successTitle: "Vă mulțumim pentru înregistrarea interesului companiei.",
    successBody: [
      "Am primit datele companiei și necesarul estimat de vehicule. Vă vom contacta când vor fi disponibile mai multe informații despre serviciul nostru.",
      "Nu a fost plasată nicio comandă și nu este necesară nicio plată.",
    ],
    error: "Nu am putut salva înregistrarea. Verificați formularul și încercați din nou.",
    duplicate:
      "Această adresă de e-mail a companiei este deja înregistrată. Vă vom contacta când vor fi disponibile mai multe informații.",
  },
  faqTitle: "Întrebări frecvente despre vinietele pentru companii",
  faqs: [
    {
      question: "Pot companiile să cumpere viniete belgiene în masă?",
      answer:
        "Vânzările oficiale nu au început încă. Serviciul nostru planificat pentru companii este conceput pentru a permite firmelor să solicite mai multe viniete belgiene printr-un proces de comandă consolidat.",
    },
    {
      question: "Pot încărca un fișier Excel cu numerele de înmatriculare?",
      answer:
        "Da, importul listelor de vehicule din Excel, CSV și Word face parte din funcționalitatea planificată. Această funcție nu este încă disponibilă.",
    },
    {
      question: "Pot cumpăra viniete belgiene pentru vehicule înmatriculate în afara Belgiei?",
      answer:
        "Conform planurilor regionale publicate în prezent, care nu constituie încă o legislație națională confirmată, și vehiculele eligibile înmatriculate în străinătate ar intra sub obligația vinietei belgiene.",
    },
    {
      question: "Poate compania mea primi o singură factură pentru întreaga flotă?",
      answer:
        "Facturarea consolidată pentru companii face parte din serviciul propus, sub rezerva aranjamentelor finale de achiziție și facturare.",
    },
    {
      question: "Voi primi un reminder când expiră o vinietă?",
      answer:
        "Notificările de expirare și reminderele de reînnoire fac parte din funcționalitatea planificată de gestionare a flotei.",
    },
    {
      question: "Pot gestiona vehicule cu perioade de valabilitate diferite?",
      answer:
        "Platforma este concepută să suporte perioade de valabilitate și date de început diferite pentru vehicule individuale și grupuri de vehicule.",
    },
    {
      question: "Se aplică vinieta belgiană camioanelor?",
      answer:
        "Vinieta planificată vizează în general vehiculele cu motor eligibile cu cel puțin patru roți și masa maximă autorizată de până la 3,5 tone inclusiv. Vehiculele supuse taxei kilometrice Viapass rămân în acel sistem.",
    },
    {
      question: "Când va fi disponibil serviciul pentru companii?",
      answer:
        "Vânzările oficiale de viniete sunt în prezent planificate de la 2 aprilie 2027. Disponibilitatea serviciului nostru depinde de reglementările finale, canalele de achiziție autorizate și cerințele tehnice.",
    },
    {
      question: "Cât costă înregistrarea interesului companiei?",
      answer:
        "Înregistrarea este complet gratuită și nu creează nicio obligație de cumpărare.",
    },
    {
      question: "Este BelgiumVignette Business un serviciu guvernamental oficial?",
      answer:
        "Nu. BelgiumVignette.be este un site de informații independent și nu este afiliat guvernului belgian sau autorităților regionale.",
    },
  ],
  finalCta: {
    title: "Întreaga flotă. O imagine centrală.",
    description:
      "Pregătiți compania pentru introducerea planificată a vinietei belgiene în 2027.",
    supporting:
      "Înregistrați interesul și fiți printre primele companii pe care le contactăm pe măsură ce serviciul se dezvoltă.",
    cta: "Înregistrați interesul companiei",
    contactPrompt: "Aveți cerințe specifice pentru flotă?",
    contactLabel: "Contactați-ne la",
  },
  notice:
    "BelgiumVignette.be este un site de informații independent și nu este afiliat autorităților belgiene. În prezent nu vindem și nu rezervăm viniete belgiene și nu acceptăm plăți. Serviciul nostru pentru companii este în dezvoltare.",
  home: {
    eyebrow: "Pentru companii și manageri de flotă",
    title: "Viniete belgiene pentru întreaga flotă",
    description:
      "Gestionați mașini de firmă, vehicule de închiriat sau o flotă internațională? Dezvoltăm o soluție de afaceri pentru a simplifica comenzile în masă de viniete, a reduce sarcina administrativă și a centraliza gestionarea flotei.",
    features: [
      "Comenzi în masă de viniete",
      "Import de vehicule din Excel și CSV",
      "Gestionare centralizată a flotei",
      "Facturare consolidată pentru companii",
      "Confirmări digitale de achiziție",
      "Remindere de reînnoire",
    ],
    cta: "Explorați BelgiumVignette Business →",
    supporting:
      "Serviciu în pregătire. Înregistrați interesul fără plată sau obligație de cumpărare.",
  },
  callout: {
    text: "Gestionați mai multe vehicule? Explorați serviciul nostru propus de viniete pentru companii și manageri de flotă.",
    linkLabel: "BelgiumVignette Business",
  },
};
