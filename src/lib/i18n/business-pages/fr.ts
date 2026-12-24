import type { BusinessPageContent } from "@/lib/i18n/business";

export const fr: BusinessPageContent = {
  metaTitle: "Vignette belge pour entreprises et flottes | Commandes groupées",
  metaDescription:
    "Vignettes routières belges pour toute votre flotte. Enregistrez votre intérêt pour les commandes groupées, la gestion centralisée, la facturation professionnelle et les rappels.",
  navLabel: "Entreprises",
  hero: {
    eyebrow: "BelgiumVignette Business",
    title: "Vignettes routières belges pour entreprises et flottes",
    supporting: "Toute votre flotte. Une solution centralisée.",
    description:
      "Simplifiez les commandes groupées de vignettes, réduisez la charge administrative et gérez toute votre flotte depuis une plateforme centrale.",
    audience:
      "Conçu pour les loueurs, les sociétés de leasing et les entreprises qui gèrent plusieurs véhicules en Europe.",
    benefits: [
      "Commandes groupées de vignettes",
      "Imports de véhicules Excel et CSV",
      "Gestion centralisée de la flotte",
      "Confirmations d’achat et rappels de renouvellement",
    ],
    primaryCta: "Enregistrer mon intérêt professionnel",
    secondaryCta: "Découvrir les fonctionnalités",
    reassurance: "Inscription gratuite · Aucune obligation d’achat",
    availability:
      "Notre service entreprises est en cours de développement pour l’introduction prévue de la vignette en 2027. Les inscriptions servent actuellement uniquement à manifester un intérêt.",
  },
  official: {
    title: "Vignette routière belge — introduction prévue en 2027",
    body: "La vignette routière belge est actuellement prévue à partir du 1er mai 2027. Il s’agit de plans régionaux publiés, et non d’une législation nationale belge déjà confirmée. Ils restent soumis à une approbation définitive.",
    linkLabel: "Informations officielles du gouvernement →",
  },
  benefits: {
    title: "Simplifiez la gestion des vignettes pour toute votre flotte",
    supporting: "Moins de travail manuel. Une meilleure vue d’ensemble. Une administration plus simple.",
    description:
      "Notre plateforme professionnelle prévue réunit la commande de vignettes, la gestion des véhicules et les documents d’achat dans un environnement central.",
    plannedNote: "Ces fonctionnalités font partie de notre service entreprises prévu.",
    items: [
      {
        id: "bulk",
        title: "Commandes groupées de vignettes",
        description:
          "Demandez des vignettes pour plusieurs véhicules via une commande consolidée, afin de limiter les achats individuels.",
      },
      {
        id: "import",
        title: "Import de listes de véhicules",
        description:
          "Importez votre liste de véhicules via Excel, CSV ou Word au lieu de saisir chaque numéro d’immatriculation manuellement.",
      },
      {
        id: "fleet",
        title: "Gestion centralisée de la flotte",
        description:
          "Conservez une vue claire de vos véhicules, des périodes de validité et de l’historique des commandes.",
      },
      {
        id: "invoicing",
        title: "Facturation professionnelle",
        description: "Simplifiez votre comptabilité grâce à une facturation professionnelle consolidée.",
      },
      {
        id: "confirmations",
        title: "Confirmations d’achat numériques",
        description:
          "Gardez les confirmations d’achat organisées et accessibles, liées directement aux véhicules concernés.",
      },
      {
        id: "reminders",
        title: "Rappels de renouvellement",
        description:
          "Recevez des rappels avant l’expiration des vignettes et réduisez le risque d’oubli.",
      },
    ],
  },
  dashboard: {
    previewLabel: "Aperçu du produit — fonctionnalité prévue",
    overviewLabel: "Vue de la flotte",
    title: "BelgiumVignette Business",
    cards: [
      { label: "Véhicules", value: "240" },
      { label: "Actives", value: "228" },
      { label: "Expiration proche", value: "8" },
      { label: "En attente", value: "4" },
    ],
    vehiclesLabel: "Vos véhicules",
    rows: [
      { flag: "🇱🇺", registration: "AB 1234", status: "Active" },
      { flag: "🇱🇺", registration: "CD 5678", status: "Expire bientôt" },
      { flag: "🇳🇱", registration: "EF 9012", status: "Active" },
      { flag: "🇩🇪", registration: "GH 3456", status: "En attente" },
    ],
    importLabel: "Import de véhicules",
    importFormats: "Excel · CSV · Word",
    remindersLabel: "Rappels de renouvellement",
    remindersValue: "8 expirations à venir",
  },
  audiences: {
    title: "Conçu pour les entreprises disposant de plusieurs véhicules",
    description:
      "Des petites flottes d’entreprise aux loueurs internationaux, BelgiumVignette Business répond aux besoins des gestionnaires de flotte professionnels.",
    supporting:
      "Que vous gériez 10 véhicules ou plus de 1 000, nous souhaitons comprendre vos besoins.",
    cta: "Enregistrer mon intérêt professionnel",
    items: [
      {
        title: "Loueurs de voitures",
        description:
          "Gérez les exigences de vignette pour les véhicules de location, de remplacement et les flottes immatriculées à l’étranger.",
      },
      {
        title: "Sociétés de leasing",
        description:
          "Suivez la validité des vignettes et les documents d’achat pour vos véhicules en leasing.",
      },
      {
        title: "Flottes d’entreprise",
        description:
          "Simplifiez l’administration des vignettes pour les voitures de société et les utilitaires légers concernés.",
      },
      {
        title: "Concessionnaires et garages",
        description:
          "Organisez les vignettes des véhicules de remplacement, de démonstration et des autres véhicules concernés.",
      },
      {
        title: "Logistique et livraison",
        description:
          "Gérez les exigences de vignette pour les utilitaires légers concernés circulant en Belgique.",
      },
      {
        title: "Gestionnaires de flottes internationales",
        description:
          "Coordonnez les exigences belges pour des véhicules immatriculés dans plusieurs pays.",
      },
    ],
  },
  process: {
    title: "De la liste de véhicules à la confirmation de vignette",
    description:
      "Un processus fluide pour commander, organiser et gérer les vignettes routières belges de votre flotte.",
    steps: [
      {
        title: "Créer un compte entreprise",
        description: "Enregistrez les informations de votre société et l’administrateur de flotte désigné.",
      },
      {
        title: "Importer vos véhicules",
        description:
          "Téléversez votre liste via Excel, CSV ou Word, avec les immatriculations, les pays d’immatriculation et les informations requises.",
      },
      {
        title: "Choisir vos vignettes",
        description:
          "Sélectionnez la durée de validité et la date de début pour des véhicules individuels ou des groupes de véhicules.",
      },
      {
        title: "Envoyer une commande groupée",
        description:
          "Vérifiez les informations des véhicules et envoyez une seule demande de commande consolidée.",
      },
      {
        title: "Recevoir les confirmations d’achat",
        description:
          "Après traitement via un canal d’achat autorisé, les confirmations individuelles seraient liées aux véhicules correspondants.",
      },
      {
        title: "Gérer et renouveler",
        description:
          "Suivez les périodes de validité, téléchargez les confirmations, ajoutez des véhicules et recevez des rappels.",
      },
    ],
    note: "Le processus proposé dépend de la réglementation définitive, des modalités d’achat autorisées et de la disponibilité technique.",
  },
  pricing: {
    title: "Tarifs de la vignette belge pour les véhicules professionnels",
    description:
      "Les tarifs prévus de la vignette routière belge dépendent de la norme Euro du véhicule et de la durée de validité choisie.",
    note: "Il s’agit des tarifs officiels prévus actuellement publiés, sous réserve d’approbation définitive. D’éventuels frais supplémentaires du service entreprises seront communiqués séparément avant toute commande.",
    linkLabel: "Voir tous les tarifs de la vignette belge →",
  },
  form: {
    title: "Préparez votre flotte pour 2027",
    description:
      "Vous êtes intéressé par les commandes groupées et la gestion centralisée de flotte ? Parlez-nous de votre entreprise et de vos besoins estimés. Nous vous contacterons lorsque davantage d’informations seront disponibles.",
    companyName: "Nom de l’entreprise",
    companyNamePlaceholder: "Saisissez le nom de votre entreprise",
    contactName: "Personne de contact",
    contactNamePlaceholder: "Nom complet",
    email: "Adresse e-mail professionnelle",
    emailPlaceholder: "nom@entreprise.com",
    companyCountry: "Pays d’immatriculation de l’entreprise",
    companyCountryPlaceholder: "Sélectionnez un pays",
    businessType: "Type d’entreprise",
    businessTypePlaceholder: "Sélectionnez un type d’entreprise",
    businessTypeOptions: {
      car_rental: "Loueur de voitures",
      leasing: "Société de leasing",
      corporate_fleet: "Flotte d’entreprise",
      dealership_garage: "Concessionnaire ou garage",
      logistics_delivery: "Logistique et livraison",
      fleet_management: "Gestion de flotte",
      other: "Autre",
    },
    vehicleCount: "Nombre estimé de véhicules nécessitant une vignette belge",
    vehicleCountPlaceholder: "ex. 240",
    vehicleCountHint: "Une estimation suffit.",
    additional: "Besoins ou questions supplémentaires (facultatif)",
    additionalPlaceholder: "Parlez-nous de votre flotte ou de vos besoins spécifiques.",
    consent:
      "J’accepte que BelgiumVignette.be me contacte au sujet du développement et de la disponibilité de son service proposé de commande de vignettes et de gestion de flotte. Je comprends que cette inscription ne constitue ni une commande ni un engagement d’achat et que je peux retirer mon consentement à tout moment.",
    privacyLink: "Politique de confidentialité",
    submit: "Enregistrer mon intérêt professionnel",
    submitting: "Envoi…",
    footerNote: "Inscription gratuite. Aucun paiement ni obligation d’achat.",
    successTitle: "Merci d’avoir enregistré votre intérêt professionnel.",
    successBody: [
      "Nous avons bien reçu les informations de votre entreprise et vos besoins estimés. Nous vous contacterons lorsque davantage d’informations seront disponibles.",
      "Aucune commande n’a été passée et aucun paiement n’est requis.",
    ],
    error: "Nous n’avons pas pu enregistrer votre inscription. Vérifiez le formulaire et réessayez.",
    duplicate:
      "Cette adresse e-mail professionnelle est déjà enregistrée. Nous vous contacterons lorsque davantage d’informations seront disponibles.",
  },
  faqTitle: "Questions fréquentes sur les vignettes pour entreprises",
  faqs: [
    {
      question: "Les entreprises peuvent-elles acheter des vignettes belges en gros ?",
      answer:
        "Les ventes officielles n’ont pas encore commencé. Notre service entreprises prévu doit permettre de demander plusieurs vignettes belges via un processus de commande consolidé.",
    },
    {
      question: "Puis-je téléverser un fichier Excel contenant les immatriculations ?",
      answer:
        "Oui, l’import de listes de véhicules via Excel, CSV et Word fait partie de nos fonctionnalités prévues. Cette fonction n’est pas encore disponible.",
    },
    {
      question: "Puis-je acheter des vignettes belges pour des véhicules immatriculés hors de Belgique ?",
      answer:
        "Selon les plans régionaux actuellement publiés, qui ne constituent pas encore une législation nationale confirmée, les véhicules étrangers concernés seraient également soumis à l’obligation de vignette belge.",
    },
    {
      question: "Mon entreprise peut-elle recevoir une seule facture pour toute la flotte ?",
      answer:
        "La facturation professionnelle consolidée fait partie de notre service proposé, sous réserve des modalités finales d’achat et de facturation.",
    },
    {
      question: "Recevrai-je un rappel lorsqu’une vignette expire ?",
      answer:
        "Les notifications d’expiration et les rappels de renouvellement font partie de notre fonctionnalité prévue de gestion de flotte.",
    },
    {
      question: "Puis-je gérer des véhicules avec des durées de validité différentes ?",
      answer:
        "La plateforme est conçue pour prendre en charge différentes durées et dates de début pour des véhicules individuels et des groupes de véhicules.",
    },
    {
      question: "La vignette routière belge s’applique-t-elle aux camions ?",
      answer:
        "La vignette prévue concerne en général les véhicules à moteur concernés d’au moins quatre roues et d’une masse maximale autorisée jusqu’à 3,5 tonnes inclus. Les véhicules soumis à la redevance kilométrique Viapass restent dans ce système.",
    },
    {
      question: "Quand le service entreprises sera-t-il disponible ?",
      answer:
        "Les ventes officielles de vignettes sont actuellement prévues à partir du 2 avril 2027. La disponibilité de notre service dépend de la réglementation définitive, des modalités d’achat autorisées et des exigences techniques.",
    },
    {
      question: "Combien coûte l’enregistrement de mon intérêt professionnel ?",
      answer:
        "L’inscription est entièrement gratuite et ne crée aucune obligation d’achat.",
    },
    {
      question: "BelgiumVignette Business est-il un service gouvernemental officiel ?",
      answer:
        "Non. BelgiumVignette.be est un site d’information indépendant et n’est pas lié au gouvernement belge ni aux autorités régionales.",
    },
  ],
  finalCta: {
    title: "Toute votre flotte. Une vue centralisée.",
    description:
      "Préparez votre entreprise à l’introduction prévue de la vignette routière belge en 2027.",
    supporting:
      "Enregistrez votre intérêt et faites partie des premières entreprises que nous contacterons à mesure que le service se développe.",
    cta: "Enregistrer mon intérêt professionnel",
    contactPrompt: "Vous avez des besoins spécifiques pour votre flotte ?",
    contactLabel: "Contactez-nous à",
  },
  notice:
    "BelgiumVignette.be est un site d’information indépendant et n’est pas lié aux autorités belges. Nous ne vendons ni ne réservons actuellement de vignettes routières belges et n’acceptons aucun paiement. Notre service entreprises est en cours de développement.",
  home: {
    eyebrow: "Pour les entreprises et gestionnaires de flotte",
    title: "Des vignettes routières belges pour toute votre flotte",
    description:
      "Vous gérez des voitures de société, des véhicules de location ou une flotte internationale ? Nous développons une solution professionnelle pour simplifier les commandes groupées de vignettes, réduire la charge administrative et centraliser la gestion de flotte.",
    features: [
      "Commandes groupées de vignettes",
      "Imports de véhicules Excel et CSV",
      "Gestion centralisée de la flotte",
      "Facturation professionnelle consolidée",
      "Confirmations d’achat numériques",
      "Rappels de renouvellement",
    ],
    cta: "Découvrir BelgiumVignette Business →",
    supporting:
      "Service en préparation. Enregistrez votre intérêt sans paiement ni obligation d’achat.",
  },
  callout: {
    text: "Vous gérez plusieurs véhicules ? Découvrez notre service proposé de vignettes pour entreprises et gestionnaires de flotte.",
    linkLabel: "BelgiumVignette Business",
  },
};
