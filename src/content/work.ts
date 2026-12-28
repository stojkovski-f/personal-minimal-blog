import type { Locale } from "@/i18n/routing";

type Localized = Record<Locale, string>;

export type Project = {
  slug: string;
  year: string;
  url?: string;
  github?: string;
  title: Localized;
  summary: Localized;
  body: Record<Locale, string[]>;
};

export const projects: Project[] = [
  {
    slug: "dreamdo",
    year: "2026",
    url: "https://www.dreamdo.today",
    github: "https://github.com/stojkovski-f/dreamdo",
    title: {
      en: "Dreamdo",
      sv: "Dreamdo",
    },
    summary: {
      en: "An early-beta demo of a personal productivity app.",
      sv: "En demo av en app för personlig produktivitet, i tidig beta.",
    },
    body: {
      en: [
        "I started Dreamdo because I wanted a tool that fits how I actually work on personal projects. It is still early, and I am treating it as a place to try ideas rather than as a finished product.",
        "You can manage projects, tasks, and milestones, and see at a glance how the work is moving. Productivity psychology is embedded in the design: progress stays visible, and small moments of positive reinforcement are built in, so the motivation comes from using the app itself.",
      ],
      sv: [
        "Jag började bygga Dreamdo för att jag ville ha ett verktyg som passar hur jag faktiskt arbetar med egna projekt. Det är fortfarande tidigt, och jag använder det som en plats att prova idéer på, inte som en färdig produkt.",
        "Man kan hantera projekt, uppgifter och milstolpar och se med en blick hur arbetet rör sig framåt. Produktivitetspsykologi sitter i designen: framstegen är synliga, och små stunder av positiv förstärkning är inbyggda, så motivationen kommer av att använda appen.",
      ],
    },
  },
  {
    slug: "bostadsklok",
    year: "2026",
    url: "https://www.bostadsklok.se",
    github: "https://github.com/stojkovski-f/nextjs-blog",
    title: {
      en: "Bostadsklok",
      sv: "Bostadsklok",
    },
    summary: {
      en: "A free guide for first-time home buyers in Sweden, with mortgage basics and a calculator.",
      sv: "En gratis guide för förstagångsköpare i Sverige, med bolånegrunder och en kalkylator.",
    },
    body: {
      en: [
        "The website features educational blog articles covering topics such as mortgages, down payments, debt ratios, and the differences between buying a bostadsrätt and a house. Content is available in both English and Swedish.",
        "The main feature is an interactive mortgage calculator, built as a React component using TypeScript. It allows users to explore different loan scenarios, estimate monthly costs, and gain insights into the financial aspects of buying a home.",
        "The project combines educational content with practical tools to make the Swedish housing market easier to understand. It is free to use, and its content is for educational purposes only, not financial advice.",
      ],
      sv: [
        "Webbplatsen innehåller utbildande bloggartiklar om ämnen som bolån, kontantinsats, skuldkvoter och skillnaderna mellan att köpa en bostadsrätt och ett hus. Innehållet finns på både engelska och svenska.",
        "Huvudfunktionen är en interaktiv bolånekalkylator, byggd som en React-komponent i TypeScript. Den låter användare utforska olika lånescenarier, uppskatta månadskostnader och få insikter i de ekonomiska aspekterna av att köpa en bostad.",
        "Projektet kombinerar utbildande innehåll med praktiska verktyg för att göra den svenska bostadsmarknaden lättare att förstå. Det är gratis att använda, och innehållet är endast i utbildningssyfte, inte finansiell rådgivning.",
      ],
    },
  },
  {
    slug: "this-website",
    year: "2026",
    github: "https://github.com/stojkovski-f/personal-minimal-blog",
    title: {
      en: "This website",
      sv: "Den här webbplatsen",
    },
    summary: {
      en: "A cleaner Next.js version of the React Landing Page, with a blog, projects, and an Ask me box.",
      sv: "En renare Next.js-version av React Landing Page, med blogg, projekt och en Fråga mig-ruta.",
    },
    body: {
      en: [
        "This site is an evolved version of what started as the React Landing Page for my personal website. I decided on a cleaner, more minimal look, and on sections the first draft did not have.",
        "The blog is a platform where I can publish my thinking on different professional topics. The projects section is where I share what I am currently working on, or lessons I learned from my projects.",
        "The AI-powered Ask me feature on the About page is new too. It answers questions about my work in ordinary language.",
        "I built this version with Next.js so it is more SEO friendly than a plain React app. This project will keep evolving as I add content and projects, and features may change as well. If this description already feels outdated, please give me a friendly nudge to update it:)",
      ],
      sv: [
        "Den här sidan är en vidareutveckling av det som började som React Landing Page för min personliga webbplats. Jag valde ett renare och mer avskalat uttryck, och sektioner som det första utkastet inte hade.",
        "Bloggen är en plats där jag kan publicera mina tankar om olika professionella ämnen. Projektdelen är där jag delar det jag arbetar med just nu, eller lärdomar från mina projekt.",
        "Den AI-drivna funktionen Fråga mig på Om-sidan är också ny. Den svarar på frågor om mitt arbete på vanligt språk.",
        "Jag byggde den här versionen med Next.js så att den är mer sökmotorvänlig än en ren React-app. Projektet kommer att fortsätta utvecklas när jag lägger till innehåll och projekt, och funktioner kan också ändras. Om den här beskrivningen redan känns inaktuell, ge mig gärna en vänlig puff att uppdatera den :)",
      ],
    },
  },
  {
    slug: "personal-landing-page",
    year: "2026",
    url: "https://react-personal-landing-page.vercel.app/",
    github: "https://github.com/stojkovski-f/react-portfolio",
    title: {
      en: "React Landing Page",
      sv: "React Landing Page",
    },
    summary: {
      en: "A React.js landing page deployed on Vercel, exploring brutalist CSS and AI-assisted development.",
      sv: "En landningssida i React.js, publicerad på Vercel, som utforskar brutalistisk CSS och AI-assisterad utveckling.",
    },
    body: {
      en: [
        "I wanted to find a simple way to deploy a personal website while experimenting with AI coding assistants, so I chose Vercel and built an initial version using React.js.",
        "The main focus was custom CSS and a brutalist visual direction. Rather than smoothing everything into a polished template, brutalist design exposes the underlying structure, typography, and raw contrasts. It emerged partly as a reaction to the growing sameness of web design.",
      ],
      sv: [
        "Jag ville hitta ett enkelt sätt att publicera en personlig webbplats samtidigt som jag experimenterade med AI-kodassistenter, så jag valde Vercel och byggde en första version i React.js.",
        "Huvudfokus var egen CSS och ett brutalistiskt visuellt uttryck. I stället för att slipa allt till en polerad mall blottar brutalistisk design den underliggande strukturen, typografin och de råa kontrasterna. Den växte delvis fram som en reaktion mot att webbdesign börjat se alltmer likadan ut.",
      ],
    },
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
