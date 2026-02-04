export interface HeroContent {
  title: string;
  subtitle: string;
  description: string;
  cta: string;
}

export interface WhyUsContent {
  title: string;
  paragraphs: string[];
}

export interface Project {
  id: number;
  name: string;
  description: string;
  category: string;
  image: string;
}

export interface PortfolioContent {
  title: string;
  subtitle: string;
  projects: Project[];
}

export interface ServicePillar {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface ServicesContent {
  title: string;
  subtitle: string;
  pillars: ServicePillar[];
}

export interface CustomSolutionsContent {
  title: string;
  description: string;
  cta: string;
}

export interface Partner {
  name: string;
  logo: string;
}

export interface PartnersContent {
  title: string;
  list: Partner[];
}

export interface ContactContent {
  title: string;
  subtitle: string;
  phone: string;
  email: string;
  address: string;
  social: {
    instagram: string;
    linkedin: string;
    facebook: string;
  };
  cta: string;
}

export interface FooterContent {
  tagline: string;
  copyright: string;
}

export interface Content {
  hero: HeroContent;
  whyUs: WhyUsContent;
  portfolio: PortfolioContent;
  services: ServicesContent;
  customSolutions: CustomSolutionsContent;
  partners: PartnersContent;
  contact: ContactContent;
  footer: FooterContent;
}

export const content: Content = {
  hero: {
    title: "Smooth Operators",
    subtitle: "20+ jaar ervaring in event staffing",
    description: "Van concept tot uitvoering. Wij leveren professionele event teams die het verschil maken.",
    cta: "Neem contact op"
  },
  
  whyUs: {
    title: "Waarom Smooth Operators?",
    paragraphs: [
      "Met meer dan 20 jaar ervaring in de evenementenbranche hebben wij onszelf bewezen als een betrouwbare partner voor organisatoren door heel Nederland. Onze kracht ligt niet alleen in onze jarenlange expertise, maar vooral in onze mensgerichte aanpak.",
      "Wij geloven dat het succes van elk evenement staat of valt met de kwaliteit en betrokkenheid van het personeel. Daarom selecteren en trainen we onze medewerkers met zorg, zodat zij niet alleen vakkundig zijn, maar ook de gastvrijheid en professionaliteit uitstralen die bij uw evenement past.",
      "Of het nu gaat om een intiem bedrijfsevenement of een grootschalig festival, Smooth Operators staat voor betrouwbaarheid, flexibiliteit en een onberispelijke service. Uw visie is onze missie."
    ]
  },

  portfolio: {
    title: "Onze Projecten",
    subtitle: "Een selectie van evenementen waar wij trots op zijn",
    projects: [
      {
        id: 1,
        name: "SnowFest 2024",
        description: "Winterfestival met 15.000 bezoekers",
        category: "Festival",
        image: "/images/projects/snowfest.jpg"
      },
      {
        id: 2,
        name: "Kerstmarkt Leiden",
        description: "Sfeervolle kerstmarkt organisatie",
        category: "Cultureel",
        image: "/images/projects/kerstmarkt.jpg"
      },
      {
        id: 3,
        name: "Koningsdag Amsterdam",
        description: "Grootschalig nationaal evenement",
        category: "Nationaal",
        image: "/images/projects/koningsdag.jpg"
      },
      {
        id: 4,
        name: "Rotterdam Unlimited",
        description: "Zomerfestival met 200+ medewerkers",
        category: "Festival",
        image: "/images/projects/rotterdam.jpg"
      },
      {
        id: 5,
        name: "Bedrijfsgala Heineken",
        description: "Corporate event met bar service",
        category: "Corporate",
        image: "/images/projects/heineken.jpg"
      },
      {
        id: 6,
        name: "Outdoor Festival Brabant",
        description: "Technische op- en afbouw",
        category: "Festival",
        image: "/images/projects/brabant.jpg"
      },
      {
        id: 7,
        name: "Gemeente Den Haag",
        description: "Evenementenreeks gemeentelijk",
        category: "Overheid",
        image: "/images/projects/denhaag.jpg"
      }
    ]
  },

  services: {
    title: "Onze Diensten",
    subtitle: "Drie pijlers van excellence",
    pillars: [
      {
        id: 1,
        title: "Op- en afbouw",
        description: "Van het opzetten van podia en tenten tot technische ondersteuning en terreinindeling. Ons ervaren team zorgt voor een vlekkeloze op- en afbouw, zodat uw evenement soepel van start gaat en professioneel wordt afgesloten.",
        icon: "setup"
      },
      {
        id: 2,
        title: "Horeca & barservice",
        description: "Professionele barteams en horecamedewerkers die zorgen voor een gastvrije ervaring. Onze medewerkers zijn goed getraind, representatief en weten hoe ze uw gasten optimaal kunnen bedienen.",
        icon: "hospitality"
      },
      {
        id: 3,
        title: "Logistiek & management",
        description: "Planning, coördinatie en personeelsbeheer op maat. Wij denken met u mee over de beste aanpak en zorgen ervoor dat alle operationele aspecten van uw evenement perfect verlopen.",
        icon: "management"
      }
    ]
  },

  customSolutions: {
    title: "Maatwerk oplossingen",
    description: "Elk evenement is uniek, en dat vraagt om een persoonlijke aanpak. Bij Smooth Operators werken we met flexibele prijsstructuren en projectgebaseerde oplossingen. Of u nu een klein team nodig heeft voor een dag of een volledig productie- en managementteam voor meerdere weken, wij denken graag met u mee.",
    cta: "Vraag een offerte aan"
  },

  partners: {
    title: "Onze Partners",
    list: [
      { name: "EventPartner NL", logo: "/images/partners/eventpartner.svg" },
      { name: "Festivaltech", logo: "/images/partners/festivaltech.svg" },
      { name: "HorecaConnect", logo: "/images/partners/horecaconnect.svg" },
      { name: "StageWorks", logo: "/images/partners/stageworks.svg" },
      { name: "EventLogistiek", logo: "/images/partners/eventlogistiek.svg" },
      { name: "CateringPro", logo: "/images/partners/cateringpro.svg" }
    ]
  },

  contact: {
    title: "Klaar om samen te werken?",
    subtitle: "Neem vandaag nog contact met ons op voor een vrijblijvend gesprek",
    phone: "+31 20 123 4567",
    email: "info@smoothoperators.nl",
    address: "Amsterdam, Nederland",
    social: {
      instagram: "https://instagram.com/smoothoperators",
      linkedin: "https://linkedin.com/company/smoothoperators",
      facebook: "https://facebook.com/smoothoperators"
    },
    cta: "Stuur een bericht"
  },

  footer: {
    tagline: "Smooth Operators - Excellence in Event Staffing",
    copyright: `© ${new Date().getFullYear()} Smooth Operators. Alle rechten voorbehouden.`
  }
};
