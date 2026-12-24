import type { BusinessPageContent } from "@/lib/i18n/business";

export const pl: BusinessPageContent = {
  metaTitle: "Belgijska winieta dla firm i flot | Zamówienia zbiorcze",
  metaDescription:
    "Belgijskie winiety dla całej floty. Zarejestruj zainteresowanie zamówieniami zbiorczymi, centralnym zarządzaniem flotą, fakturowaniem firmowym i przypomnieniami.",
  navLabel: "Dla firm",
  hero: {
    eyebrow: "BelgiumVignette Business",
    title: "Belgijskie winiety dla firm i flot",
    supporting: "Cała flota. Jedno centralne rozwiązanie.",
    description:
      "Uprość zbiorcze zamawianie winiet, ogranicz pracę administracyjną i zarządzaj całą flotą z jednej centralnej platformy.",
    audience:
      "Przygotowane dla wypożyczalni, firm leasingowych i przedsiębiorstw zarządzających wieloma pojazdami w Europie.",
    benefits: [
      "Zbiorcze zamówienia winiet",
      "Import pojazdów z Excela i CSV",
      "Centralne zarządzanie flotą",
      "Potwierdzenia zakupu i przypomnienia o odnowieniu",
    ],
    primaryCta: "Zarejestruj zainteresowanie firmy",
    secondaryCta: "Poznaj funkcje",
    reassurance: "Bezpłatna rejestracja · Bez obowiązku zakupu",
    availability:
      "Nasza usługa dla firm jest w przygotowaniu na planowane wprowadzenie winiety w 2027 roku. Rejestracje służą obecnie wyłącznie wyrażeniu zainteresowania.",
  },
  official: {
    title: "Belgijska winieta — planowane wprowadzenie w 2027 roku",
    body: "Belgijska winieta jest obecnie planowana od 1 maja 2027 roku. Są to opublikowane plany regionalne, a nie potwierdzone ogólnokrajowe przepisy belgijskie, i nadal podlegają ostatecznemu zatwierdzeniu.",
    linkLabel: "Oficjalne informacje rządowe →",
  },
  benefits: {
    title: "Uprość zarządzanie winietami w całej flocie",
    supporting: "Mniej pracy ręcznej. Lepszy nadzór. Prostsza administracja.",
    description:
      "Nasza planowana platforma biznesowa łączy zamawianie winiet, zarządzanie pojazdami i dokumenty zakupu w jednym centralnym środowisku.",
    plannedNote: "Te funkcje stanowią część naszej planowanej usługi dla firm.",
    items: [
      {
        id: "bulk",
        title: "Zbiorcze zamówienia winiet",
        description:
          "Zamawiaj winiety dla wielu pojazdów w jednym skonsolidowanym zamówieniu i ogranicz indywidualne zakupy.",
      },
      {
        id: "import",
        title: "Import listy pojazdów",
        description:
          "Importuj listę pojazdów z Excela, CSV lub Worda zamiast ręcznie wpisywać każdy numer rejestracyjny.",
      },
      {
        id: "fleet",
        title: "Centralne zarządzanie flotą",
        description:
          "Zachowaj przejrzysty przegląd pojazdów, okresów ważności i historii zamówień.",
      },
      {
        id: "invoicing",
        title: "Fakturowanie firmowe",
        description: "Uprość księgowość dzięki skonsolidowanym fakturom firmowym.",
      },
      {
        id: "confirmations",
        title: "Cyfrowe potwierdzenia zakupu",
        description:
          "Przechowuj potwierdzenia zakupu w uporządkowany i dostępny sposób, powiązane z odpowiednimi pojazdami.",
      },
      {
        id: "reminders",
        title: "Przypomnienia o odnowieniu",
        description:
          "Otrzymuj przypomnienia przed wygaśnięciem winiet i ogranicz ryzyko przeoczenia odnowienia.",
      },
    ],
  },
  dashboard: {
    previewLabel: "Podgląd produktu — planowana funkcjonalność",
    overviewLabel: "Przegląd floty",
    title: "BelgiumVignette Business",
    cards: [
      { label: "Pojazdy", value: "240" },
      { label: "Aktywne", value: "228" },
      { label: "Wkrótce wygasają", value: "8" },
      { label: "Oczekujące", value: "4" },
    ],
    vehiclesLabel: "Twoje pojazdy",
    rows: [
      { flag: "🇱🇺", registration: "AB 1234", status: "Aktywna" },
      { flag: "🇱🇺", registration: "CD 5678", status: "Wygasa" },
      { flag: "🇳🇱", registration: "EF 9012", status: "Aktywna" },
      { flag: "🇩🇪", registration: "GH 3456", status: "Oczekująca" },
    ],
    importLabel: "Import pojazdów",
    importFormats: "Excel · CSV · Word",
    remindersLabel: "Przypomnienia o odnowieniu",
    remindersValue: "8 zbliżających się terminów",
  },
  audiences: {
    title: "Dla firm posiadających wiele pojazdów",
    description:
      "Od małych flot firmowych po międzynarodowy wynajem — BelgiumVignette Business odpowiada na potrzeby profesjonalnych menedżerów flot.",
    supporting:
      "Niezależnie od tego, czy zarządzasz 10 pojazdami, czy ponad 1000, chcemy poznać Twoje wymagania.",
    cta: "Zarejestruj zainteresowanie firmy",
    items: [
      {
        title: "Wypożyczalnie samochodów",
        description:
          "Zarządzaj wymaganiami winiet dla aut z wypożyczalni, pojazdów zastępczych i flot zarejestrowanych za granicą.",
      },
      {
        title: "Firmy leasingowe",
        description:
          "Kontroluj ważność winiet i dokumenty zakupu dla pojazdów w leasingu.",
      },
      {
        title: "Floty firmowe",
        description:
          "Uprość administrację winiet dla samochodów służbowych i kwalifikujących się lekkich pojazdów dostawczych.",
      },
      {
        title: "Dealerzy i warsztaty",
        description:
          "Organizuj winiety dla pojazdów zastępczych, demonstracyjnych i innych kwalifikujących się pojazdów.",
      },
      {
        title: "Logistyka i dostawy",
        description:
          "Zarządzaj wymaganiami winiet dla kwalifikujących się lekkich pojazdów dostawczych przejeżdżających przez Belgię.",
      },
      {
        title: "Menedżerowie flot międzynarodowych",
        description:
          "Koordynuj belgijskie wymagania winiet dla pojazdów zarejestrowanych w wielu krajach.",
      },
    ],
  },
  process: {
    title: "Od listy pojazdów do potwierdzenia winiety",
    description:
      "Jeden uporządkowany proces zamawiania, organizowania i zarządzania belgijskimi winietami floty.",
    steps: [
      {
        title: "Utwórz konto firmowe",
        description: "Zarejestruj dane firmy i wyznaczonego administratora floty.",
      },
      {
        title: "Zaimportuj pojazdy",
        description:
          "Prześlij listę pojazdów w Excelu, CSV lub Wordzie, z numerami rejestracyjnymi, krajami rejestracji i wymaganymi danymi.",
      },
      {
        title: "Wybierz winiety",
        description:
          "Wybierz okres ważności i datę rozpoczęcia dla pojedynczych pojazdów lub grup pojazdów.",
      },
      {
        title: "Złóż zamówienie zbiorcze",
        description:
          "Sprawdź dane pojazdów i wyślij jedno skonsolidowane zamówienie.",
      },
      {
        title: "Otrzymaj potwierdzenia zakupu",
        description:
          "Po pomyślnym przetworzeniu przez autoryzowany kanał zakupu indywidualne potwierdzenia zostałyby powiązane z odpowiednimi pojazdami.",
      },
      {
        title: "Zarządzaj i odnawiaj",
        description:
          "Śledź okresy ważności, pobieraj potwierdzenia, dodawaj pojazdy i otrzymuj przypomnienia.",
      },
    ],
    note: "Proponowany proces zależy od ostatecznych przepisów, autoryzowanych kanałów zakupu i dostępności technicznej.",
  },
  pricing: {
    title: "Ceny belgijskiej winiety dla pojazdów firmowych",
    description:
      "Planowane stawki belgijskiej winiety zależą od normy Euro pojazdu i wybranego okresu ważności.",
    note: "Są to obecnie opublikowane planowane oficjalne stawki winiet, z zastrzeżeniem ostatecznego zatwierdzenia. Ewentualne dodatkowe opłaty za usługę dla firm zostaną podane osobno przed złożeniem zamówienia.",
    linkLabel: "Zobacz wszystkie ceny belgijskiej winiety →",
  },
  form: {
    title: "Przygotuj flotę na 2027 rok",
    description:
      "Interesują Cię zamówienia zbiorcze i centralne zarządzanie flotą? Opisz swoją firmę i szacowaną liczbę pojazdów. Skontaktujemy się, gdy pojawią się dalsze informacje.",
    companyName: "Nazwa firmy",
    companyNamePlaceholder: "Wpisz nazwę firmy",
    contactName: "Osoba kontaktowa",
    contactNamePlaceholder: "Imię i nazwisko",
    email: "Firmowy adres e-mail",
    emailPlaceholder: "nazwa@firma.pl",
    companyCountry: "Kraj rejestracji firmy",
    companyCountryPlaceholder: "Wybierz kraj",
    businessType: "Rodzaj działalności",
    businessTypePlaceholder: "Wybierz rodzaj działalności",
    businessTypeOptions: {
      car_rental: "Wypożyczalnia samochodów",
      leasing: "Firma leasingowa",
      corporate_fleet: "Flota firmowa",
      dealership_garage: "Dealer lub warsztat",
      logistics_delivery: "Logistyka i dostawy",
      fleet_management: "Zarządzanie flotą",
      other: "Inne",
    },
    vehicleCount: "Szacowana liczba pojazdów wymagających belgijskiej winiety",
    vehicleCountPlaceholder: "np. 240",
    vehicleCountHint: "Wystarczy przybliżona liczba.",
    additional: "Dodatkowe wymagania lub pytania (opcjonalnie)",
    additionalPlaceholder: "Opisz flotę lub szczególne wymagania.",
    consent:
      "Wyrażam zgodę, aby BelgiumVignette.be kontaktowało się ze mną w sprawie rozwoju i dostępności proponowanej usługi zamawiania winiet i zarządzania flotą. Rozumiem, że ta rejestracja nie stanowi zamówienia ani zobowiązania do zakupu i że mogę wycofać zgodę w dowolnym momencie.",
    privacyLink: "Polityka prywatności",
    submit: "Zarejestruj zainteresowanie firmy",
    submitting: "Wysyłanie…",
    footerNote: "Bezpłatna rejestracja. Bez płatności i obowiązku zakupu.",
    successTitle: "Dziękujemy za rejestrację zainteresowania firmy.",
    successBody: [
      "Otrzymaliśmy dane firmy i szacowaną liczbę pojazdów. Skontaktujemy się, gdy pojawią się dalsze informacje o naszej usłudze.",
      "Nie złożono zamówienia i nie jest wymagana płatność.",
    ],
    error: "Nie udało się zapisać rejestracji. Sprawdź formularz i spróbuj ponownie.",
    duplicate:
      "Ten firmowy adres e-mail jest już zarejestrowany. Skontaktujemy się, gdy pojawią się dalsze informacje.",
  },
  faqTitle: "Najczęstsze pytania o winiety dla firm",
  faqs: [
    {
      question: "Czy firmy mogą kupować belgijskie winiety zbiorczo?",
      answer:
        "Oficjalna sprzedaż jeszcze się nie rozpoczęła. Nasza planowana usługa dla firm ma umożliwić zamawianie wielu belgijskich winiet w jednym skonsolidowanym procesie.",
    },
    {
      question: "Czy mogę przesłać plik Excel z numerami rejestracyjnymi?",
      answer:
        "Tak, import list pojazdów z Excela, CSV i Worda należy do planowanej funkcjonalności. Ta funkcja nie jest jeszcze dostępna.",
    },
    {
      question: "Czy mogę kupić belgijskie winiety dla pojazdów zarejestrowanych poza Belgią?",
      answer:
        "Zgodnie z obecnie opublikowanymi planami regionalnymi, które nie stanowią jeszcze potwierdzonych ogólnokrajowych przepisów, kwalifikujące się pojazdy zarejestrowane za granicą również podlegałyby obowiązkowi belgijskiej winiety.",
    },
    {
      question: "Czy moja firma może otrzymać jedną fakturę za całą flotę?",
      answer:
        "Skonsolidowane fakturowanie firmowe jest częścią proponowanej usługi, z zastrzeżeniem ostatecznych zasad zakupu i rozliczeń.",
    },
    {
      question: "Czy otrzymam przypomnienie, gdy winieta wygaśnie?",
      answer:
        "Powiadomienia o wygaśnięciu i przypomnienia o odnowieniu należą do planowanej funkcjonalności zarządzania flotą.",
    },
    {
      question: "Czy mogę zarządzać pojazdami z różnymi okresami ważności?",
      answer:
        "Platforma ma obsługiwać różne okresy ważności i daty rozpoczęcia dla pojedynczych pojazdów oraz grup pojazdów.",
    },
    {
      question: "Czy belgijska winieta dotyczy ciężarówek?",
      answer:
        "Planowana winieta dotyczy zasadniczo kwalifikujących się pojazdów silnikowych z co najmniej czterema kołami i dopuszczalną masą całkowitą do 3,5 tony włącznie. Pojazdy objęte istniejącą opłatą kilometrową Viapass pozostają w tamtym systemie.",
    },
    {
      question: "Kiedy usługa dla firm będzie dostępna?",
      answer:
        "Oficjalna sprzedaż winiet jest obecnie planowana od 2 kwietnia 2027 roku. Dostępność naszej usługi zależy od ostatecznych przepisów, autoryzowanych kanałów zakupu i wymagań technicznych.",
    },
    {
      question: "Ile kosztuje rejestracja zainteresowania firmy?",
      answer:
        "Rejestracja jest całkowicie bezpłatna i nie tworzy obowiązku zakupu.",
    },
    {
      question: "Czy BelgiumVignette Business jest oficjalną usługą rządową?",
      answer:
        "Nie. BelgiumVignette.be to niezależna strona informacyjna, niepowiązana z rządem Belgii ani władzami regionalnymi.",
    },
  ],
  finalCta: {
    title: "Cała flota. Jeden centralny przegląd.",
    description:
      "Przygotuj firmę na planowane wprowadzenie belgijskiej winiety w 2027 roku.",
    supporting:
      "Zarejestruj zainteresowanie i bądź wśród pierwszych firm, z którymi skontaktujemy się w miarę rozwoju usługi.",
    cta: "Zarejestruj zainteresowanie firmy",
    contactPrompt: "Masz szczególne wymagania dotyczące floty?",
    contactLabel: "Skontaktuj się z nami pod adresem",
  },
  notice:
    "BelgiumVignette.be to niezależna strona informacyjna, niepowiązana z belgijskimi władzami. Obecnie nie sprzedajemy ani nie rezerwujemy belgijskich winiet i nie przyjmujemy płatności. Nasza usługa dla firm jest w przygotowaniu.",
  home: {
    eyebrow: "Dla firm i menedżerów flot",
    title: "Belgijskie winiety dla całej floty",
    description:
      "Zarządzasz samochodami firmowymi, pojazdami z wypożyczalni lub flotą międzynarodową? Opracowujemy rozwiązanie biznesowe, które uprości zbiorcze zamówienia winiet, zmniejszy obciążenie administracyjne i scentralizuje zarządzanie flotą.",
    features: [
      "Zbiorcze zamówienia winiet",
      "Import pojazdów z Excela i CSV",
      "Centralne zarządzanie flotą",
      "Skonsolidowane fakturowanie firmowe",
      "Cyfrowe potwierdzenia zakupu",
      "Przypomnienia o odnowieniu",
    ],
    cta: "Poznaj BelgiumVignette Business →",
    supporting:
      "Usługa w przygotowaniu. Zarejestruj zainteresowanie bez płatności i obowiązku zakupu.",
  },
  callout: {
    text: "Zarządzasz wieloma pojazdami? Poznaj naszą proponowaną usługę winiet dla firm i menedżerów flot.",
    linkLabel: "BelgiumVignette Business",
  },
};
