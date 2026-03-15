import type {
  CompanyLogo,
  ContactConfig,
  HeroContent,
  HighlightItem,
  NavItem,
  SocialLink,
  WorkCard,
  WorkSection,
} from "@/types/site";

export const navItems: NavItem[] = [
  { label: "Jonny Czar", href: "/" },
  { label: "Highlights", href: "#Highlights" },
  { label: "Work", href: "/work" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jonnyczar/",
    external: true,
  },
  { label: "Get in touch", href: "#Contact" },
];

export const heroContent: HeroContent = {
  headline: "Jonny Czar is Product Design Manager at Atolls",
  subcopy: "19 years of Design. Brazilian. Berlin-based.",
  imageSrc: "/assets/jonnyczar/hero/jonny-hero.png",
  imageAlt: "Jonny Czar portrait",
};

export const socialLinks: SocialLink[] = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/jonnyczar/",
    iconSrc: "/assets/jonnyczar/social/linkedin.svg",
  },
  {
    name: "Behance",
    href: "https://www.behance.net/jonnyczar",
    iconSrc: "/assets/jonnyczar/social/behance.svg",
  },
  {
    name: "Medium",
    href: "https://medium.com/@jonnyczar",
    iconSrc: "/assets/jonnyczar/social/medium.svg",
  },
  {
    name: "Twitter",
    href: "https://twitter.com/jonnyczar",
    iconSrc: "/assets/jonnyczar/social/twitter.svg",
  },
];

export const companyLogos: CompanyLogo[] = [
  {
    name: "ContentSquare",
    href: "https://contentsquare.com/",
    logoSrc: "/assets/jonnyczar/logos/contentsquare.svg",
  },
  {
    name: "Hotjar",
    href: "https://www.hotjar.com/pt-BR/",
    logoSrc: "/assets/jonnyczar/logos/hotjar.svg",
  },
  {
    name: "N26",
    href: "https://n26.com/en-de",
    logoSrc: "/assets/jonnyczar/logos/n26.svg",
  },
  {
    name: "Itaú",
    href: "https://www.itau.com.br/",
    logoSrc: "/assets/jonnyczar/logos/itau.webp",
    logoWidth: 44,
  },
  {
    name: "Solo",
    href: "https://www.solopropaganda.com.br/",
    logoSrc: "/assets/jonnyczar/logos/solo.svg",
  },
  {
    name: "Pepper",
    href: "https://pepper.com/",
    logoSrc: "/assets/jonnyczar/logos/pepper.svg",
  },
];

export const highlights: HighlightItem[] = [
  {
    id: "apple-editors-choice",
    title: "Apple Editors' Choice",
    description:
      "Worldpackers selected by Apple as one of the top Innovation made in Brazil apps, featured globally in the App Store.",
    href: "/project/worldpackers-app",
    iconSrc: "/assets/jonnyczar/highlights/apple.svg",
  },
  {
    id: "app-of-the-day",
    title: "App of the Day — App Store",
    description:
      "Worldpackers highlighted in the Travel category for exceptional user experience and community-driven features.",
    href: "/project/worldpackers-app",
    iconSrc: "/assets/jonnyczar/highlights/app-store.svg",
  },
  {
    id: "ux-collective",
    title: "Featured in UX Collective — Essential Portfolios",
    description:
      "Recognized as a benchmark for structure, clarity, and product storytelling.",
    href: "https://uxdesign.cc/50-essential-ux-portfolios-2019-edition-38d87fccd998",
    iconSrc: "/assets/jonnyczar/highlights/ux-collective.svg",
    external: true,
  },
  {
    id: "n26",
    title: "Pushing Europe's banking further",
    description:
      "N26 Alumni — Senior Product Designer owning Home and Transactions.",
    href: "/project/n26-transactions",
    iconSrc: "/assets/jonnyczar/highlights/n26.png",
  },
  {
    id: "podcast",
    title: "Speaker — Produto Pelo Mundo Podcast",
    description:
      "Conversations on the challenges of building products abroad as a Brazilian designer.",
    href: "http://tun.in/tkXeMC",
    iconSrc: "/assets/jonnyczar/highlights/podcast.svg",
    external: true,
  },
  {
    id: "ila",
    title: "Speaker — Interaction Latin America",
    description:
      "Shared insights on designing for one of Brazil's largest banks with a team of 250+ designers.",
    href: "https://www.interactionlatinamerica.com/",
    iconSrc: "/assets/jonnyczar/highlights/ila.svg",
    external: true,
  },
  {
    id: "ux-speed-dating",
    title: "Host & Speaker — UX Speed Dating",
    description:
      "Led workshops and usability sessions with 100+ participants over 3 hours of activities.",
    href: "/project/ux-speed-dating",
    iconSrc: "/assets/jonnyczar/highlights/uxsd.svg",
  },
  {
    id: "brand-assets",
    title: "Brand Asset Management",
    description:
      "From the ground up, redesigning how 100,000 employees access Itaú brand assets.",
    href: "/project/itau-brand-assets",
    iconSrc: "/assets/jonnyczar/cards/itau-app.png",
  },
];

export const workSections: WorkSection[] = [
  { id: "case-studies", title: "Case Studies", category: "case-study" },
  { id: "articles", title: "Articles", category: "article" },
  { id: "side-projects", title: "Side Projects", category: "side-project" },
  { id: "events", title: "Events", category: "event" },
];

export const workCards: WorkCard[] = [
  {
    id: "n26-transactions",
    sectionId: "case-studies",
    category: "case-study",
    title: "N26 Transactions",
    subtitle: "Designing one of Europe\'s most critical finance journeys",
    description:
      "Redesigned account overview and transactions flow for higher clarity and daily retention.",
    href: "/project/n26-transactions",
    imageSrc: "/assets/jonnyczar/highlights/n26.png",
    theme: "dark",
    stats: [
      { label: "users impacted", value: "+8M" },
      { label: "task completion", value: "+19%" },
    ],
  },
  {
    id: "worldpackers",
    sectionId: "case-studies",
    category: "case-study",
    title: "Worldpackers App",
    subtitle: "Community-first travel UX at scale",
    description:
      "From onboarding to conversion, improving trust and actionability in traveler journeys.",
    href: "/project/worldpackers-app",
    imageSrc: "/assets/jonnyczar/highlights/app-store.svg",
    theme: "default",
    stats: [
      { label: "store highlight", value: "App of the Day" },
      { label: "design cycle", value: "6 months" },
    ],
  },
  {
    id: "bookify",
    sectionId: "case-studies",
    category: "case-study",
    title: "Bookify",
    subtitle: "Designing for discovery and checkout conversion",
    description:
      "A full redesign of browsing and booking journeys with stronger recommendation patterns.",
    href: "/project/bookify",
    imageSrc: "/assets/jonnyczar/cards/bookify-hand.png",
    theme: "blue",
  },
  {
    id: "pepper",
    sectionId: "case-studies",
    category: "case-study",
    title: "Pepper deals",
    subtitle: "Making your money go further",
    description:
      "Redesigning the main listing page for one of the largest shopping communities in the world.",
    href: "/project/pepper",
    imageSrc: "/assets/jonnyczar/cards/pepper-cover.png",
    theme: "white",
    stats: [
      { label: "customers", value: "+25M" },
      { label: "monthly visitors", value: "+80M" },
    ],
  },
  {
    id: "itau-brand-assets",
    sectionId: "case-studies",
    category: "case-study",
    title: "Brand Asset Management",
    subtitle: "Redesigning enterprise brand operations",
    description:
      "Reworked access and governance across a 100,000-employee ecosystem.",
    href: "/project/itau-brand-assets",
    imageSrc: "/assets/jonnyczar/cards/itau-brand.svg",
    theme: "orange",
    status: "restricted",
  },
  {
    id: "power-of-visual",
    sectionId: "articles",
    category: "article",
    title: "The power of visual in product design",
    subtitle: "How visuals shape recognition and memory",
    description:
      "A long-form article on how visual hierarchy affects product understanding.",
    href: "/project/power-of-visual",
    imageSrc: "/assets/jonnyczar/cards/power-of-visual.png",
    theme: "blue",
  },
  {
    id: "design-critique",
    sectionId: "articles",
    category: "article",
    title: "Mastering Design Critiques",
    subtitle: "Team rituals that ship better products",
    description:
      "Checklists and methods from facilitating critique sessions with 60+ designers.",
    href: "/project/design-critique",
    imageSrc: "/assets/jonnyczar/cards/design-critique.png",
    theme: "default",
  },
  {
    id: "design-event",
    sectionId: "articles",
    category: "article",
    title: "Making every design event worth it",
    subtitle: "Before, during, and after-event operating model",
    description:
      "A practical framework to extract outcomes from conferences and meetups.",
    href: "/project/design-event",
    imageSrc: "/assets/jonnyczar/cards/design-event.jpg",
    theme: "red",
  },
  {
    id: "ux-speed-dating-event",
    sectionId: "events",
    category: "event",
    title: "UX Speed Dating",
    subtitle: "Host & Speaker — Creating products people love",
    description:
      "An event format combining workshop, user testing, and design networking in one program.",
    href: "/project/ux-speed-dating",
    imageSrc: "/assets/jonnyczar/cards/ux-speed-dating.jpg",
    theme: "dark",
    stats: [
      { label: "attendees", value: "+100" },
      { label: "hands-on sessions", value: "3h" },
    ],
  },
  {
    id: "whiteboard",
    sectionId: "side-projects",
    category: "side-project",
    title: "Whiteboard Challenges Explained",
    subtitle: "Ace your next UX job interview",
    description:
      "10 solved exercises, a reusable template, and a wireframe library for interview prep.",
    href: "/project/whiteboard-challenges",
    imageSrc: "/assets/jonnyczar/cards/whiteboard.png",
    theme: "white",
  },
  {
    id: "casa-janga",
    sectionId: "side-projects",
    category: "side-project",
    title: "Casa Janga",
    subtitle: "Introducing Janga's house",
    description:
      "A hospitality side project focused on clear booking UX and trust-building social proof.",
    href: "/project/casa-janga",
    imageSrc: "/assets/jonnyczar/cards/casa-janga.jpg",
    theme: "green",
  },
  {
    id: "ai-assistant",
    sectionId: "case-studies",
    category: "case-study",
    title: "AI Assistant Experience",
    subtitle: "Next-generation productivity workflows",
    description:
      "A design exploration for agentic product experiences and command-first UX.",
    href: "/project/ai-assistant-experience",
    imageSrc: "/assets/jonnyczar/hero/jonny-avatar-mobile.png",
    theme: "default",
    status: "coming-soon",
  },
];

export const contactConfig: ContactConfig = {
  title: "Want to get in touch? Drop me a line",
  subtitle:
    "Tell me what you are building and where design is currently blocked. I will reply within one business day.",
};
