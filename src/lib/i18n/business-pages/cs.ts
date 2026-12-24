import type { BusinessPageContent } from "@/lib/i18n/business";

export const cs: BusinessPageContent = {
  metaTitle: "Belgická známka pro firmy a vozové parky | Hromadné objednávky",
  metaDescription:
    "Belgické známky pro celý vozový park. Zaregistrujte zájem o hromadné objednávky, centrální správu vozidel, firemní fakturaci a připomínky obnovení.",
  navLabel: "Pro firmy",
  hero: {
    eyebrow: "BelgiumVignette Business",
    title: "Belgické dálniční známky pro firmy a vozové parky",
    supporting: "Celý vozový park. Jedno centrální řešení.",
    description:
      "Zjednodušte hromadné objednávání známek, snižte administrativu a spravujte celý vozový park z jedné centrální platformy.",
    audience:
      "Určeno pro půjčovny, leasingové společnosti a firmy spravující více vozidel v Evropě.",
    benefits: [
      "Hromadné objednávky známek",
      "Import vozidel z Excelu a CSV",
      "Centrální správa vozového parku",
      "Potvrzení nákupu a připomínky obnovení",
    ],
    primaryCta: "Zaregistrovat firemní zájem",
    secondaryCta: "Prohlédnout funkce",
    reassurance: "Bezplatná registrace · Bez závazku nákupu",
    availability:
      "Naše firemní služba se připravuje na plánované zavedení známky v roce 2027. Registrace nyní slouží pouze k vyjádření zájmu.",
  },
  official: {
    title: "Belgická dálniční známka — plánované zavedení v roce 2027",
    body: "Belgická dálniční známka je v současnosti plánována od 1. května 2027. Jde o zveřejněné regionální plány, nikoli o potvrzenou celostátní belgickou legislativu, a stále podléhají konečnému schválení.",
    linkLabel: "Oficiální informace vlády →",
  },
  benefits: {
    title: "Zjednodušte správu známek pro celý vozový park",
    supporting: "Méně ruční práce. Lepší přehled. Jednodušší administrativa.",
    description:
      "Naše plánovaná firemní platforma spojuje objednávání známek, správu vozidel a nákupní doklady v jednom centrálním prostředí.",
    plannedNote: "Tyto funkce jsou součástí naší plánované firemní služby.",
    items: [
      {
        id: "bulk",
        title: "Hromadné objednávky známek",
        description:
          "Požádejte o známky pro více vozidel jednou souhrnnou objednávkou a omezte jednotlivé nákupy.",
      },
      {
        id: "import",
        title: "Import seznamu vozidel",
        description:
          "Importujte seznam vozidel z Excelu, CSV nebo Wordu místo ručního zadávání každé registrační značky.",
      },
      {
        id: "fleet",
        title: "Centrální správa vozového parku",
        description:
          "Mějte jasný přehled o vozidlech, době platnosti a historii objednávek.",
      },
      {
        id: "invoicing",
        title: "Firemní fakturace",
        description: "Zjednodušte účetnictví díky souhrnné firemní fakturaci.",
      },
      {
        id: "confirmations",
        title: "Digitální potvrzení nákupu",
        description:
          "Udržujte potvrzení nákupu přehledná a dostupná, propojená s příslušnými vozidly.",
      },
      {
        id: "reminders",
        title: "Připomínky obnovení",
        description:
          "Dostávejte upozornění před vypršením známek a snižte riziko zmeškaného obnovení.",
      },
    ],
  },
  dashboard: {
    previewLabel: "Náhled produktu — plánovaná funkcionalita",
    overviewLabel: "Přehled vozového parku",
    title: "BelgiumVignette Business",
    cards: [
      { label: "Vozidla", value: "240" },
      { label: "Aktivní", value: "228" },
      { label: "Brzy vyprší", value: "8" },
      { label: "Čekající", value: "4" },
    ],
    vehiclesLabel: "Vaše vozidla",
    rows: [
      { flag: "🇱🇺", registration: "AB 1234", status: "Aktivní" },
      { flag: "🇱🇺", registration: "CD 5678", status: "Vyprší" },
      { flag: "🇳🇱", registration: "EF 9012", status: "Aktivní" },
      { flag: "🇩🇪", registration: "GH 3456", status: "Čekající" },
    ],
    importLabel: "Import vozidel",
    importFormats: "Excel · CSV · Word",
    remindersLabel: "Připomínky obnovení",
    remindersValue: "8 blížících se konců platnosti",
  },
  audiences: {
    title: "Určeno pro firmy s více vozidly",
    description:
      "Od malých firemních flotil po mezinárodní půjčovny — BelgiumVignette Business vychází z potřeb profesionálních správců vozových parků.",
    supporting:
      "Ať spravujete 10 vozidel nebo více než 1 000, rádi porozumíme vašim požadavkům.",
    cta: "Zaregistrovat firemní zájem",
    items: [
      {
        title: "Půjčovny automobilů",
        description:
          "Spravujte požadavky na známky pro půjčená vozidla, náhradní vozy a flotily registrované v zahraničí.",
      },
      {
        title: "Leasingové společnosti",
        description:
          "Sledujte platnost známek a nákupní doklady u leasingových vozidel.",
      },
      {
        title: "Firemní vozové parky",
        description:
          "Zjednodušte administrativu známek pro služební vozy a způsobilá lehká užitková vozidla.",
      },
      {
        title: "Autosalony a servisy",
        description:
          "Organizujte známky pro náhradní vozidla, předváděcí vozy a další způsobilá vozidla.",
      },
      {
        title: "Logistika a rozvoz",
        description:
          "Spravujte požadavky na známky pro způsobilá lehká užitková vozidla projíždějící Belgií.",
      },
      {
        title: "Správci mezinárodních flotil",
        description:
          "Koordinujte belgické požadavky na známky pro vozidla registrovaná ve více zemích.",
      },
    ],
  },
  process: {
    title: "Od seznamu vozidel k potvrzení známky",
    description:
      "Jeden přehledný postup pro objednávání, organizaci a správu belgických známek vašeho vozového parku.",
    steps: [
      {
        title: "Vytvořit firemní účet",
        description: "Zaregistrujte údaje firmy a určeného správce vozového parku.",
      },
      {
        title: "Importovat vozidla",
        description:
          "Nahrajte seznam vozidel z Excelu, CSV nebo Wordu včetně registračních značek, zemí registrace a požadovaných údajů.",
      },
      {
        title: "Vybrat známky",
        description:
          "Zvolte dobu platnosti a datum začátku pro jednotlivá vozidla nebo skupiny vozidel.",
      },
      {
        title: "Odeslat hromadnou objednávku",
        description:
          "Zkontrolujte údaje vozidel a odešlete jednu souhrnnou žádost o objednávku.",
      },
      {
        title: "Obdržet potvrzení nákupu",
        description:
          "Po úspěšném zpracování přes autorizovaný nákupní kanál by byla jednotlivá potvrzení propojena s příslušnými vozidly.",
      },
      {
        title: "Spravovat a obnovovat",
        description:
          "Sledujte dobu platnosti, stahujte potvrzení, přidávejte vozidla a dostávejte připomínky.",
      },
    ],
    note: "Navržený postup závisí na konečných předpisech, autorizovaných nákupních kanálech a technické dostupnosti.",
  },
  pricing: {
    title: "Ceny belgické známky pro firemní vozidla",
    description:
      "Plánované sazby belgické známky závisí na emisní normě Euro vozidla a zvolené době platnosti.",
    note: "Jedná se o aktuálně zveřejněné plánované oficiální sazby známek, s výhradou konečného schválení. Případné další poplatky za firemní službu budou sděleny zvlášť před zadáním objednávky.",
    linkLabel: "Zobrazit všechny ceny belgické známky →",
  },
  form: {
    title: "Připravte vozový park na rok 2027",
    description:
      "Máte zájem o hromadné objednávky a centrální správu vozového parku? Popište svou firmu a odhadovaný počet vozidel. Ozveme se, až budou k dispozici další informace.",
    companyName: "Název firmy",
    companyNamePlaceholder: "Zadejte název firmy",
    contactName: "Kontaktní osoba",
    contactNamePlaceholder: "Celé jméno",
    email: "Firemní e-mailová adresa",
    emailPlaceholder: "jmeno@firma.cz",
    companyCountry: "Země registrace firmy",
    companyCountryPlaceholder: "Vyberte zemi",
    businessType: "Typ firmy",
    businessTypePlaceholder: "Vyberte typ firmy",
    businessTypeOptions: {
      car_rental: "Půjčovna automobilů",
      leasing: "Leasingová společnost",
      corporate_fleet: "Firemní vozový park",
      dealership_garage: "Autosalon nebo servis",
      logistics_delivery: "Logistika a rozvoz",
      fleet_management: "Správa vozového parku",
      other: "Jiné",
    },
    vehicleCount: "Odhadovaný počet vozidel, která potřebují belgickou známku",
    vehicleCountPlaceholder: "např. 240",
    vehicleCountHint: "Stačí odhad.",
    additional: "Další požadavky nebo otázky (volitelné)",
    additionalPlaceholder: "Popište vozový park nebo konkrétní požadavky.",
    consent:
      "Souhlasím, aby mě BelgiumVignette.be kontaktovalo ohledně vývoje a dostupnosti navrhované firemní služby pro objednávání známek a správu vozového parku. Rozumím, že tato registrace nepředstavuje objednávku ani závazek nákupu a že mohu souhlas kdykoli odvolat.",
    privacyLink: "Zásady ochrany osobních údajů",
    submit: "Zaregistrovat firemní zájem",
    submitting: "Odesílání…",
    footerNote: "Bezplatná registrace. Bez platby a bez závazku nákupu.",
    successTitle: "Děkujeme za registraci firemního zájmu.",
    successBody: [
      "Obdrželi jsme údaje firmy a odhadovaný počet vozidel. Ozveme se, až budou k dispozici další informace o naší firemní službě.",
      "Nebyla zadána žádná objednávka a není vyžadována žádná platba.",
    ],
    error: "Registraci se nepodařilo uložit. Zkontrolujte formulář a zkuste to znovu.",
    duplicate:
      "Tato firemní e-mailová adresa je již zaregistrována. Ozveme se, až budou k dispozici další informace.",
  },
  faqTitle: "Časté otázky k firemním známkám",
  faqs: [
    {
      question: "Mohou firmy nakupovat belgické známky hromadně?",
      answer:
        "Oficiální prodej ještě nezačal. Naše plánovaná firemní služba má firmám umožnit požádat o více belgických známek v jednom souhrnném objednávkovém procesu.",
    },
    {
      question: "Mohu nahrát soubor Excel s registračními značkami?",
      answer:
        "Ano, import seznamů vozidel z Excelu, CSV a Wordu patří k plánované funkcionalitě. Tato funkce zatím není dostupná.",
    },
    {
      question: "Mohu koupit belgické známky pro vozidla registrovaná mimo Belgii?",
      answer:
        "Podle aktuálně zveřejněných regionálních plánů, které ještě nejsou potvrzenou celostátní legislativou, by se povinnost belgické známky vztahovala i na způsobilá vozidla registrovaná v zahraničí.",
    },
    {
      question: "Může moje firma dostat jednu fakturu za celý vozový park?",
      answer:
        "Souhrnná firemní fakturace je součástí navrhované služby, s výhradou konečných podmínek nákupu a fakturace.",
    },
    {
      question: "Dostanu připomínku, když známka vyprší?",
      answer:
        "Upozornění na konec platnosti a připomínky obnovení patří k plánované funkcionalitě správy vozového parku.",
    },
    {
      question: "Mohu spravovat vozidla s různou dobou platnosti?",
      answer:
        "Platforma má podporovat různé doby platnosti a data začátku pro jednotlivá vozidla i skupiny vozidel.",
    },
    {
      question: "Vztahuje se belgická známka i na nákladní vozy?",
      answer:
        "Plánovaná známka se obecně týká způsobilých motorových vozidel s nejméně čtyřmi koly a nejvyšší povolenou hmotností do 3,5 tuny včetně. Vozidla podléhající stávajícímu kilometrovému mýtu Viapass zůstávají v tomto systému.",
    },
    {
      question: "Kdy bude firemní služba dostupná?",
      answer:
        "Oficiální prodej známek je v současnosti plánován od 2. dubna 2027. Dostupnost naší firemní služby závisí na konečných předpisech, autorizovaných nákupních kanálech a technických požadavcích.",
    },
    {
      question: "Kolik stojí registrace firemního zájmu?",
      answer:
        "Registrace je zcela zdarma a nevytváří žádný závazek nákupu.",
    },
    {
      question: "Je BelgiumVignette Business oficiální vládní služba?",
      answer:
        "Ne. BelgiumVignette.be je nezávislý informační web a není spojen s belgickou vládou ani regionálními orgány.",
    },
  ],
  finalCta: {
    title: "Celý vozový park. Jeden centrální přehled.",
    description:
      "Připravte svou firmu na plánované zavedení belgické známky v roce 2027.",
    supporting:
      "Zaregistrujte zájem a buďte mezi prvními firmami, které kontaktujeme s rozvojem služby.",
    cta: "Zaregistrovat firemní zájem",
    contactPrompt: "Máte konkrétní požadavky na vozový park?",
    contactLabel: "Kontaktujte nás na",
  },
  notice:
    "BelgiumVignette.be je nezávislý informační web a není spojen s belgickými orgány. V současnosti neprodáváme ani nerezervujeme belgické známky a nepřijímáme platby. Naše firemní služba je ve vývoji.",
  home: {
    eyebrow: "Pro firmy a správce vozových parků",
    title: "Belgické známky pro celý vozový park",
    description:
      "Spravujete služební vozy, půjčená vozidla nebo mezinárodní flotilu? Vyvíjíme firemní řešení, které zjednoduší hromadné objednávky známek, sníží administrativní zátěž a centralizuje správu vozového parku.",
    features: [
      "Hromadné objednávky známek",
      "Import vozidel z Excelu a CSV",
      "Centrální správa vozového parku",
      "Souhrnná firemní fakturace",
      "Digitální potvrzení nákupu",
      "Připomínky obnovení",
    ],
    cta: "Prozkoumat BelgiumVignette Business →",
    supporting:
      "Služba se připravuje. Zaregistrujte zájem bez platby a bez závazku nákupu.",
  },
  callout: {
    text: "Spravujete více vozidel? Prohlédněte si naši navrhovanou firemní službu známek pro firmy a správce vozových parků.",
    linkLabel: "BelgiumVignette Business",
  },
};
