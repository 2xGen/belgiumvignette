import type { BusinessPageContent } from "@/lib/i18n/business";

export const en: BusinessPageContent = {
  metaTitle: "Belgium Vignette for Businesses & Fleets | Bulk Orders",
  metaDescription:
    "Belgian road vignettes for your entire fleet. Register your interest in bulk vignette ordering, centralized vehicle management, business invoicing and renewal reminders.",
  navLabel: "Business",
  hero: {
    eyebrow: "BelgiumVignette Business",
    title: "Belgian Road Vignettes for Businesses and Fleets",
    supporting: "Your entire fleet. One central solution.",
    description:
      "Simplify bulk vignette ordering, reduce administrative workload and manage your entire fleet from one central platform.",
    audience:
      "Designed for rental companies, leasing companies and businesses managing multiple vehicles across Europe.",
    benefits: [
      "Bulk vignette orders",
      "Excel and CSV vehicle imports",
      "Centralised fleet management",
      "Purchase confirmations and renewal reminders",
    ],
    primaryCta: "Register Business Interest",
    secondaryCta: "Explore Features",
    reassurance: "Free registration · No purchase obligation",
    availability:
      "Our business service is in development for the planned 2027 vignette introduction. Registrations are currently open for expressions of interest only.",
  },
  official: {
    title: "Belgian road vignette — planned introduction in 2027",
    body: "The Belgian road vignette is currently planned to take effect on 1 May 2027. These are published regional plans, not yet confirmed nationwide Belgian legislation, and remain subject to final approval.",
    linkLabel: "Official government information →",
  },
  benefits: {
    title: "Simplify Vignette Management Across Your Entire Fleet",
    supporting: "Less manual work. Better oversight. Simpler administration.",
    description:
      "Our planned business platform brings vignette ordering, vehicle management and purchase documentation together in one central environment.",
    plannedNote: "These features form part of our planned business service.",
    items: [
      {
        id: "bulk",
        title: "Bulk Vignette Orders",
        description:
          "Request vignettes for multiple vehicles through one consolidated order, reducing the need for individual purchases.",
      },
      {
        id: "import",
        title: "Vehicle List Import",
        description:
          "Import your vehicle list using Excel, CSV or Word instead of entering every registration number manually.",
      },
      {
        id: "fleet",
        title: "Centralised Fleet Management",
        description:
          "Maintain a clear overview of your vehicles, vignette validity periods and order history.",
      },
      {
        id: "invoicing",
        title: "Business Invoicing",
        description: "Simplify your accounting with consolidated business billing.",
      },
      {
        id: "confirmations",
        title: "Digital Purchase Confirmations",
        description:
          "Keep purchase confirmations organised and accessible, linked directly to the corresponding vehicles.",
      },
      {
        id: "reminders",
        title: "Renewal Reminders",
        description:
          "Receive reminders before vignettes expire and reduce the risk of missed renewals.",
      },
    ],
  },
  dashboard: {
    previewLabel: "Product preview — planned functionality",
    overviewLabel: "Fleet overview",
    title: "BelgiumVignette Business",
    cards: [
      { label: "Vehicles", value: "240" },
      { label: "Active", value: "228" },
      { label: "Expiring soon", value: "8" },
      { label: "Pending", value: "4" },
    ],
    vehiclesLabel: "Your vehicles",
    rows: [
      { flag: "🇱🇺", registration: "AB 1234", status: "Active" },
      { flag: "🇱🇺", registration: "CD 5678", status: "Expiring" },
      { flag: "🇳🇱", registration: "EF 9012", status: "Active" },
      { flag: "🇩🇪", registration: "GH 3456", status: "Pending" },
    ],
    importLabel: "Vehicle import",
    importFormats: "Excel · CSV · Word",
    remindersLabel: "Renewal reminders",
    remindersValue: "8 upcoming expirations",
  },
  audiences: {
    title: "Designed for Businesses with Multiple Vehicles",
    description:
      "From small company fleets to international vehicle rental operations, BelgiumVignette Business is designed around the needs of professional fleet managers.",
    supporting:
      "Whether you manage 10 vehicles or more than 1,000, we would like to understand your requirements.",
    cta: "Register Business Interest",
    items: [
      {
        title: "Car Rental Companies",
        description:
          "Manage vignette requirements for rental cars, replacement vehicles and internationally registered fleets.",
      },
      {
        title: "Leasing Companies",
        description:
          "Maintain oversight of vignette validity and purchase documentation across your leased vehicles.",
      },
      {
        title: "Corporate Fleets",
        description:
          "Simplify vignette administration for company cars and eligible light commercial vehicles.",
      },
      {
        title: "Car Dealerships and Garages",
        description:
          "Organise vignettes for replacement vehicles, demonstration cars and other eligible vehicles.",
      },
      {
        title: "Logistics and Delivery Companies",
        description:
          "Manage vignette requirements for eligible light commercial vehicles travelling through Belgium.",
      },
      {
        title: "International Fleet Managers",
        description:
          "Coordinate Belgian vignette requirements for vehicles registered across multiple countries.",
      },
    ],
  },
  process: {
    title: "From Vehicle List to Vignette Confirmation",
    description:
      "One streamlined process for ordering, organising and managing your fleet's Belgian road vignettes.",
    steps: [
      {
        title: "Create a Business Account",
        description: "Register your company details and designated fleet administrator.",
      },
      {
        title: "Import Your Vehicles",
        description:
          "Upload your vehicle list using Excel, CSV or Word, including registration numbers, registration countries and required vehicle information.",
      },
      {
        title: "Select Your Vignettes",
        description:
          "Choose the validity period and starting date for individual vehicles or groups of vehicles.",
      },
      {
        title: "Submit a Bulk Order",
        description:
          "Review your vehicle information and submit one consolidated order request.",
      },
      {
        title: "Receive Purchase Confirmations",
        description:
          "Following successful processing through an authorised purchasing channel, individual purchase confirmations would be linked to the corresponding vehicles.",
      },
      {
        title: "Manage and Renew",
        description:
          "Track validity periods, download confirmations, add vehicles and receive renewal reminders.",
      },
    ],
    note: "The proposed workflow is subject to final regulations, authorised purchasing arrangements and technical availability.",
  },
  pricing: {
    title: "Belgian Vignette Prices for Business Vehicles",
    description:
      "The planned Belgian road vignette rates depend on the vehicle's Euro emission standard and selected validity period.",
    note: "These are the currently published planned official vignette rates, subject to final approval. Any additional business service fees will be communicated separately before an order is placed.",
    linkLabel: "See all Belgian vignette prices →",
  },
  form: {
    title: "Prepare Your Fleet for 2027",
    description:
      "Interested in bulk vignette ordering and centralised fleet management? Tell us about your business and estimated vehicle requirements. We will contact you as more information about our business service becomes available.",
    companyName: "Company name",
    companyNamePlaceholder: "Enter your company name",
    contactName: "Contact person",
    contactNamePlaceholder: "Full name",
    email: "Business email address",
    emailPlaceholder: "name@company.com",
    companyCountry: "Country of company registration",
    companyCountryPlaceholder: "Select country",
    businessType: "Business type",
    businessTypePlaceholder: "Select business type",
    businessTypeOptions: {
      car_rental: "Car rental company",
      leasing: "Leasing company",
      corporate_fleet: "Corporate fleet",
      dealership_garage: "Car dealership or garage",
      logistics_delivery: "Logistics and delivery company",
      fleet_management: "Fleet management company",
      other: "Other",
    },
    vehicleCount: "Estimated number of vehicles requiring a Belgian vignette",
    vehicleCountPlaceholder: "e.g. 240",
    vehicleCountHint: "An estimate is sufficient.",
    additional: "Additional requirements or questions (optional)",
    additionalPlaceholder: "Tell us about your fleet or specific requirements.",
    consent:
      "I agree that BelgiumVignette.be may contact me regarding the development and availability of its proposed business vignette ordering and fleet management service. I understand that this registration does not constitute an order or purchase commitment and that I may withdraw my consent at any time.",
    privacyLink: "Privacy policy",
    submit: "Register Business Interest",
    submitting: "Sending…",
    footerNote: "Free registration. No payment or purchase obligation.",
    successTitle: "Thank you for registering your business interest.",
    successBody: [
      "We have received your company details and estimated fleet requirements. We will contact you as more information about our business service becomes available.",
      "No order has been placed and no payment is required.",
    ],
    error: "We could not save your registration. Please check the form and try again.",
    duplicate:
      "This business email is already registered. We will contact you when more information becomes available.",
  },
  faqTitle: "Frequently Asked Questions About Business Vignettes",
  faqs: [
    {
      question: "Can businesses purchase Belgian road vignettes in bulk?",
      answer:
        "Official sales have not yet started. Our planned business service is designed to allow companies to request multiple Belgian road vignettes through one consolidated ordering process.",
    },
    {
      question: "Can I upload an Excel file containing my vehicle registration numbers?",
      answer:
        "Yes, vehicle list imports using Excel, CSV and Word are part of our planned functionality. This feature is not yet available.",
    },
    {
      question: "Can I purchase Belgian vignettes for vehicles registered outside Belgium?",
      answer:
        "Under the currently published regional plans, which are not yet confirmed nationwide legislation, eligible foreign-registered vehicles would also be subject to the Belgian road vignette requirement.",
    },
    {
      question: "Can my company receive one invoice for its entire fleet?",
      answer:
        "Consolidated business invoicing is part of our proposed service, subject to the final purchasing and billing arrangements.",
    },
    {
      question: "Will I receive a reminder when a vignette expires?",
      answer:
        "Expiry notifications and renewal reminders are part of our planned fleet management functionality.",
    },
    {
      question: "Can I manage vehicles with different vignette validity periods?",
      answer:
        "The platform is intended to support different validity periods and starting dates for individual vehicles and groups of vehicles.",
    },
    {
      question: "Does the Belgian road vignette apply to trucks?",
      answer:
        "The planned vignette generally concerns eligible motor vehicles with at least four wheels and a maximum authorised mass of up to and including 3.5 tonnes. Vehicles subject to the existing Viapass kilometre charge remain under that system.",
    },
    {
      question: "When will the business service become available?",
      answer:
        "Official vignette sales are currently planned to begin on 2 April 2027. The availability of our business service depends on the final regulations, authorised purchasing arrangements and technical requirements.",
    },
    {
      question: "How much does it cost to register my business interest?",
      answer:
        "Registration is completely free and does not create any purchase obligation.",
    },
    {
      question: "Is BelgiumVignette Business an official government service?",
      answer:
        "No. BelgiumVignette.be is an independent information website and is not affiliated with the Belgian government or regional authorities.",
    },
  ],
  finalCta: {
    title: "Your Entire Fleet. One Central Overview.",
    description:
      "Prepare your business for the planned introduction of the Belgian road vignette in 2027.",
    supporting:
      "Register your interest and be among the first businesses we contact as our service develops.",
    cta: "Register Business Interest",
    contactPrompt: "Have specific fleet requirements?",
    contactLabel: "Contact us at",
  },
  notice:
    "BelgiumVignette.be is an independent information website and is not affiliated with the Belgian authorities. We do not currently sell or reserve Belgian road vignettes or accept payments. Our business service is in development.",
  home: {
    eyebrow: "For businesses & fleet managers",
    title: "Belgian Road Vignettes for Your Entire Fleet",
    description:
      "Managing company cars, rental vehicles or an international fleet? We are developing a dedicated business solution to simplify bulk vignette ordering, reduce administrative workload and centralise fleet management.",
    features: [
      "Bulk vignette orders",
      "Excel and CSV vehicle imports",
      "Centralised fleet management",
      "Consolidated business invoicing",
      "Digital purchase confirmations",
      "Renewal reminders",
    ],
    cta: "Explore BelgiumVignette Business →",
    supporting:
      "Service in preparation. Register your interest without payment or purchase obligation.",
  },
  callout: {
    text: "Managing multiple vehicles? Explore our proposed business vignette service for companies and fleet managers.",
    linkLabel: "BelgiumVignette Business",
  },
};
