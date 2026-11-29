import type { Locale } from "@/i18n/routing";

type Localized = Record<Locale, string>;

export type Project = {
  slug: string;
  year: string;
  url?: string;
  title: Localized;
  summary: Localized;
  body: Record<Locale, string[]>;
};

export const projects: Project[] = [
  {
    slug: "personal-landing-page",
    year: "2026",
    url: "https://react-personal-landing-page.vercel.app/",
    title: {
      en: "React Landing Page",
      sv: "React Landing Page",
    },
    summary: {
      en: "A React.js landing page on Vercel, the first project I built in 2026, focused on brutalist CSS.",
      sv: "En landningssida i React.js på Vercel, det första projektet jag byggde 2026, med fokus på brutalistisk CSS.",
    },
    body: {
      en: [
        "This is the first project I built in 2026. I was looking for an easy way to deploy a personal website and to experiment with AI coding assistant agents, so I chose Vercel and built the first draft in React.js.",
        "The focus was custom CSS for a brutalist landing page. Brutalist design leaves structure, type, and raw contrast exposed instead of polishing them into a smooth template, and it became popular as a reaction to websites that had started to look the same.",
      ],
      sv: [
        "Det här är det första projektet jag byggde 2026. Jag letade efter ett enkelt sätt att publicera en personlig webbplats och experimentera med AI-kodassistenter, så jag valde Vercel och byggde det första utkastet i React.js.",
        "Fokuset var egen CSS för en brutalistisk landningssida. Brutalistisk design lämnar struktur, typografi och rå kontrast synliga i stället för att slipa dem till en polerad mall, och den blev populär som en reaktion mot webbplatser som hade börjat se likadana ut.",
      ],
    },
  },
  {
    slug: "bostadsklok",
    year: "2026",
    url: "https://www.bostadsklok.se",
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
        "Bostadsklok is a free project for people buying a first home in Sweden. It explains how mortgages work, what a down payment and debt ratio mean, and how a bostadsrätt differs from a house.",
        "Short market notes cover Stockholm and the country. A calculator gives loan forecasts and investment insights before a viewing. The writing is educational and is not financial advice.",
      ],
      sv: [
        "Bostadsklok är ett gratis projekt för den som köper sin första bostad i Sverige. Det förklarar hur bolån fungerar, vad kontantinsats och skuldkvot betyder, och hur en bostadsrätt skiljer sig från en villa.",
        "Korta marknadsnotiser tar upp Stockholm och riket. En kalkylator ger låneprognoser och investeringsinsikter inför en visning. Innehållet är utbildande och är inte finansiell rådgivning.",
      ],
    },
  },
  {
    slug: "this-website",
    year: "2026",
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
        "I built this version with Next.js so it is more SEO friendly than a plain React app. This project will keep evolving as I add content and projects, and features may change as well. If this description already feels outdated, that is your friendly nudge to update it.",
      ],
      sv: [
        "Den här sidan är en vidareutveckling av det som började som React Landing Page för min personliga webbplats. Jag valde ett renare och mer avskalat uttryck, och sektioner som det första utkastet inte hade.",
        "Bloggen är en plats där jag kan publicera mina tankar om olika professionella ämnen. Projektdelen är där jag delar det jag arbetar med just nu, eller lärdomar från mina projekt.",
        "Den AI-drivna funktionen Fråga mig på Om-sidan är också ny. Den svarar på frågor om mitt arbete på vanligt språk.",
        "Jag byggde den här versionen med Next.js så att den är mer sökmotorvänlig än en ren React-app. Projektet kommer att fortsätta utvecklas när jag lägger till innehåll och projekt, och funktioner kan också ändras. Om den här beskrivningen redan känns inaktuell är det en vänlig påminnelse om att uppdatera den.",
      ],
    },
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
