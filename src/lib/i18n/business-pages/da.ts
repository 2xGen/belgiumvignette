import type { BusinessPageContent } from "@/lib/i18n/business";

export const da: BusinessPageContent = {
  metaTitle: "Belgisk vignet til virksomheder og vognparker | Massebestillinger",
  metaDescription:
    "Belgiske vignetter til hele vognparken. Registrer interesse for massebestillinger, central flådestyring, virksomhedsfakturering og påmindelser.",
  navLabel: "Erhverv",
  hero: {
    eyebrow: "BelgiumVignette Business",
    title: "Belgiske vejvignetter til virksomheder og vognparker",
    supporting: "Hele vognparken. Én central løsning.",
    description:
      "Gør massebestilling af vignetter enklere, reducer det administrative arbejde og styr hele vognparken fra én central platform.",
    audience:
      "Udviklet til udlejningsfirmaer, leasingselskaber og virksomheder, der styrer flere køretøjer i Europa.",
    benefits: [
      "Massebestillinger af vignetter",
      "Køretøjsimport via Excel og CSV",
      "Central flådestyring",
      "Købsbekræftelser og fornyelsespåmindelser",
    ],
    primaryCta: "Registrer virksomhedsinteresse",
    secondaryCta: "Se funktionerne",
    reassurance: "Gratis registrering · Ingen købsforpligtelse",
    availability:
      "Vores erhvervsservice er under udvikling til den planlagte indførelse af vignetten i 2027. Registreringer gælder i øjeblikket kun som interessetilkendegivelser.",
  },
  official: {
    title: "Belgisk vejvignette — planlagt indførelse i 2027",
    body: "Den belgiske vejvignette er i øjeblikket planlagt fra 1. maj 2027. Dette er offentliggjorte regionale planer, endnu ikke bekræftet landsdækkende belgisk lovgivning, og de er stadig med forbehold for endelig godkendelse.",
    linkLabel: "Officiel myndighedsinformation →",
  },
  benefits: {
    title: "Gør vignetteadministration enklere for hele vognparken",
    supporting: "Mindre manuelt arbejde. Bedre overblik. Enklere administration.",
    description:
      "Vores planlagte erhvervsplatform samler vignettebestilling, køretøjsstyring og købsdokumentation i ét centralt miljø.",
    plannedNote: "Disse funktioner indgår i vores planlagte erhvervsservice.",
    items: [
      {
        id: "bulk",
        title: "Massebestillinger af vignetter",
        description:
          "Anmod om vignetter til flere køretøjer via én samlet ordre og reducer behovet for enkeltkøb.",
      },
      {
        id: "import",
        title: "Import af køretøjslister",
        description:
          "Importer køretøjslisten via Excel, CSV eller Word i stedet for at indtaste hvert registreringsnummer manuelt.",
      },
      {
        id: "fleet",
        title: "Central flådestyring",
        description:
          "Behold et klart overblik over køretøjer, gyldighedsperioder og ordrehistorik.",
      },
      {
        id: "invoicing",
        title: "Virksomhedsfakturering",
        description: "Gør bogholderiet enklere med samlet virksomhedsfakturering.",
      },
      {
        id: "confirmations",
        title: "Digitale købsbekræftelser",
        description:
          "Hold købsbekræftelser organiserede og tilgængelige, knyttet til de tilsvarende køretøjer.",
      },
      {
        id: "reminders",
        title: "Fornyelsespåmindelser",
        description:
          "Modtag påmindelser, før vignetter udløber, og reducer risikoen for glemte fornyelser.",
      },
    ],
  },
  dashboard: {
    previewLabel: "Produktvisning — planlagt funktionalitet",
    overviewLabel: "Flådeoversigt",
    title: "BelgiumVignette Business",
    cards: [
      { label: "Køretøjer", value: "240" },
      { label: "Aktive", value: "228" },
      { label: "Udløber snart", value: "8" },
      { label: "Afventer", value: "4" },
    ],
    vehiclesLabel: "Jeres køretøjer",
    rows: [
      { flag: "🇱🇺", registration: "AB 1234", status: "Aktiv" },
      { flag: "🇱🇺", registration: "CD 5678", status: "Udløber" },
      { flag: "🇳🇱", registration: "EF 9012", status: "Aktiv" },
      { flag: "🇩🇪", registration: "GH 3456", status: "Afventer" },
    ],
    importLabel: "Køretøjsimport",
    importFormats: "Excel · CSV · Word",
    remindersLabel: "Fornyelsespåmindelser",
    remindersValue: "8 kommende udløb",
  },
  audiences: {
    title: "Udviklet til virksomheder med flere køretøjer",
    description:
      "Fra små firmavognparker til international biludlejning er BelgiumVignette Business udviklet omkring professionelle flådeansvarliges behov.",
    supporting:
      "Uanset om I styrer 10 køretøjer eller mere end 1.000, vil vi gerne forstå jeres behov.",
    cta: "Registrer virksomhedsinteresse",
    items: [
      {
        title: "Biludlejningsfirmaer",
        description:
          "Styr vignettekrav for udlejningsbiler, erstatningskøretøjer og internationalt registrerede vognparker.",
      },
      {
        title: "Leasingselskaber",
        description:
          "Hold overblik over vignetternes gyldighed og købsdokumentation for jeres leasingkøretøjer.",
      },
      {
        title: "Firmavognparker",
        description:
          "Gør vignetteadministrationen enklere for firmabiler og berettigede lette erhvervskøretøjer.",
      },
      {
        title: "Bilforhandlere og værksteder",
        description:
          "Organiser vignetter til erstatningskøretøjer, demonstrationsbiler og andre berettigede køretøjer.",
      },
      {
        title: "Logistik og levering",
        description:
          "Styr vignettekrav for berettigede lette erhvervskøretøjer, der kører gennem Belgien.",
      },
      {
        title: "Internationale flådeansvarlige",
        description:
          "Koordiner belgiske vignettekrav for køretøjer registreret i flere lande.",
      },
    ],
  },
  process: {
    title: "Fra køretøjsliste til vignettebekræftelse",
    description:
      "Én strømlinet proces til at bestille, organisere og styre vognparkens belgiske vejvignetter.",
    steps: [
      {
        title: "Opret en virksomhedskonto",
        description: "Registrer virksomhedsoplysninger og den udpegede flådeadministrator.",
      },
      {
        title: "Importer jeres køretøjer",
        description:
          "Upload køretøjslisten via Excel, CSV eller Word med registreringsnumre, registreringslande og nødvendige køretøjsoplysninger.",
      },
      {
        title: "Vælg jeres vignetter",
        description:
          "Vælg gyldighedsperiode og startdato for enkelte køretøjer eller grupper af køretøjer.",
      },
      {
        title: "Indsend en massebestilling",
        description:
          "Gennemgå køretøjsoplysningerne og indsend én samlet ordreanmodning.",
      },
      {
        title: "Modtag købsbekræftelser",
        description:
          "Efter behandling via en autoriseret købskanal ville individuelle købsbekræftelser blive knyttet til de tilsvarende køretøjer.",
      },
      {
        title: "Styr og forny",
        description:
          "Følg gyldighedsperioder, download bekræftelser, tilføj køretøjer og modtag påmindelser.",
      },
    ],
    note: "Den foreslåede arbejdsgang afhænger af endelige regler, autoriserede købskanaler og teknisk tilgængelighed.",
  },
  pricing: {
    title: "Priser på belgisk vignette til erhvervskøretøjer",
    description:
      "De planlagte takster for den belgiske vejvignette afhænger af køretøjets Euro-udledningsnorm og den valgte gyldighedsperiode.",
    note: "Dette er de aktuelt offentliggjorte planlagte officielle vignettetakster, med forbehold for endelig godkendelse. Eventuelle ekstra gebyrer for erhvervsservicen meddeles særskilt, før en ordre afgives.",
    linkLabel: "Se alle priser på belgisk vignette →",
  },
  form: {
    title: "Forbered vognparken til 2027",
    description:
      "Er I interesserede i massebestilling og central flådestyring? Fortæl os om jeres virksomhed og det anslåede køretøjsbehov. Vi kontakter jer, når der er mere information tilgængelig.",
    companyName: "Virksomhedsnavn",
    companyNamePlaceholder: "Indtast virksomhedens navn",
    contactName: "Kontaktperson",
    contactNamePlaceholder: "Fulde navn",
    email: "Virksomhedens e-mailadresse",
    emailPlaceholder: "navn@virksomhed.dk",
    companyCountry: "Land for virksomhedsregistrering",
    companyCountryPlaceholder: "Vælg land",
    businessType: "Virksomhedstype",
    businessTypePlaceholder: "Vælg virksomhedstype",
    businessTypeOptions: {
      car_rental: "Biludlejningsfirma",
      leasing: "Leasingselskab",
      corporate_fleet: "Firmavognpark",
      dealership_garage: "Bilforhandler eller værksted",
      logistics_delivery: "Logistik og levering",
      fleet_management: "Flådestyring",
      other: "Andet",
    },
    vehicleCount: "Anslået antal køretøjer, der kræver en belgisk vignette",
    vehicleCountPlaceholder: "f.eks. 240",
    vehicleCountHint: "Et skøn er tilstrækkeligt.",
    additional: "Yderligere krav eller spørgsmål (valgfrit)",
    additionalPlaceholder: "Fortæl os om vognparken eller særlige krav.",
    consent:
      "Jeg accepterer, at BelgiumVignette.be kontakter mig om udviklingen og tilgængeligheden af den foreslåede erhvervsservice til vignettebestilling og flådestyring. Jeg forstår, at registreringen ikke udgør en ordre eller købsforpligtelse, og at jeg til enhver tid kan trække mit samtykke tilbage.",
    privacyLink: "Privatlivspolitik",
    submit: "Registrer virksomhedsinteresse",
    submitting: "Sender…",
    footerNote: "Gratis registrering. Ingen betaling eller købsforpligtelse.",
    successTitle: "Tak, fordi I registrerede jeres virksomhedsinteresse.",
    successBody: [
      "Vi har modtaget virksomhedsoplysningerne og det anslåede køretøjsbehov. Vi kontakter jer, når der er mere information om vores erhvervsservice.",
      "Der er ikke afgivet nogen ordre, og der kræves ingen betaling.",
    ],
    error: "Registreringen kunne ikke gemmes. Kontrollér formularen og prøv igen.",
    duplicate:
      "Denne virksomheds-e-mail er allerede registreret. Vi kontakter jer, når der er mere information tilgængelig.",
  },
  faqTitle: "Ofte stillede spørgsmål om erhvervsvignetter",
  faqs: [
    {
      question: "Kan virksomheder købe belgiske vejvignetter i større mængder?",
      answer:
        "Det officielle salg er endnu ikke startet. Vores planlagte erhvervsservice er beregnet til, at virksomheder kan anmode om flere belgiske vejvignetter via én samlet bestillingsproces.",
    },
    {
      question: "Kan jeg uploade en Excel-fil med registreringsnumre?",
      answer:
        "Ja, import af køretøjslister via Excel, CSV og Word indgår i vores planlagte funktionalitet. Funktionen er endnu ikke tilgængelig.",
    },
    {
      question: "Kan jeg købe belgiske vignetter til køretøjer registreret uden for Belgien?",
      answer:
        "Ifølge de aktuelt offentliggjorte regionale planer, som endnu ikke er bekræftet landsdækkende lovgivning, ville berettigede udenlandsk registrerede køretøjer også være omfattet af kravet om belgisk vejvignette.",
    },
    {
      question: "Kan min virksomhed få én faktura for hele vognparken?",
      answer:
        "Samlet virksomhedsfakturering indgår i vores foreslåede service, med forbehold for de endelige købs- og faktureringsvilkår.",
    },
    {
      question: "Får jeg en påmindelse, når en vignette udløber?",
      answer:
        "Udløbsbeskeder og fornyelsespåmindelser indgår i vores planlagte funktionalitet til flådestyring.",
    },
    {
      question: "Kan jeg styre køretøjer med forskellige gyldighedsperioder?",
      answer:
        "Platformen er beregnet til at understøtte forskellige gyldighedsperioder og startdatoer for enkelte køretøjer og grupper af køretøjer.",
    },
    {
      question: "Gælder den belgiske vejvignette lastbiler?",
      answer:
        "Den planlagte vignette vedrører generelt berettigede motorkøretøjer med mindst fire hjul og en tilladt totalvægt på op til og med 3,5 ton. Køretøjer, der er omfattet af den eksisterende Viapass-kilometerafgift, forbliver i det system.",
    },
    {
      question: "Hvornår bliver erhvervsservicen tilgængelig?",
      answer:
        "Det officielle vignettsalg er i øjeblikket planlagt fra 2. april 2027. Tilgængeligheden af vores erhvervsservice afhænger af de endelige regler, autoriserede købskanaler og tekniske krav.",
    },
    {
      question: "Hvad koster det at registrere virksomhedsinteresse?",
      answer:
        "Registreringen er helt gratis og skaber ingen købsforpligtelse.",
    },
    {
      question: "Er BelgiumVignette Business en officiel myndighedsservice?",
      answer:
        "Nej. BelgiumVignette.be er et uafhængigt informationswebsite og er ikke tilknyttet den belgiske regering eller regionale myndigheder.",
    },
  ],
  finalCta: {
    title: "Hele vognparken. Ét centralt overblik.",
    description:
      "Forbered jeres virksomhed på den planlagte indførelse af den belgiske vejvignette i 2027.",
    supporting:
      "Registrer jeres interesse og vær blandt de første virksomheder, vi kontakter, efterhånden som servicen udvikler sig.",
    cta: "Registrer virksomhedsinteresse",
    contactPrompt: "Har I særlige krav til vognparken?",
    contactLabel: "Kontakt os på",
  },
  notice:
    "BelgiumVignette.be er et uafhængigt informationswebsite og er ikke tilknyttet de belgiske myndigheder. Vi sælger eller reserverer i øjeblikket ikke belgiske vejvignetter og modtager ikke betalinger. Vores erhvervsservice er under udvikling.",
  home: {
    eyebrow: "For virksomheder og flådeansvarlige",
    title: "Belgiske vejvignetter til hele vognparken",
    description:
      "Styrer I firmabiler, udlejningskøretøjer eller en international vognpark? Vi udvikler en erhvervsløsning, der forenkler massebestillinger af vignetter, reducerer den administrative byrde og centraliserer flådestyringen.",
    features: [
      "Massebestillinger af vignetter",
      "Køretøjsimport via Excel og CSV",
      "Central flådestyring",
      "Samlet virksomhedsfakturering",
      "Digitale købsbekræftelser",
      "Fornyelsespåmindelser",
    ],
    cta: "Udforsk BelgiumVignette Business →",
    supporting:
      "Servicen er under forberedelse. Registrer interesse uden betaling eller købsforpligtelse.",
  },
  callout: {
    text: "Styrer I flere køretøjer? Se vores foreslåede vignettservice til virksomheder og flådeansvarlige.",
    linkLabel: "BelgiumVignette Business",
  },
};
