import type { Locale } from "@/i18n/routing";

type Localized = Record<Locale, string>;

export type PostBlock = { type: "p" | "h2" | "h3"; text: string };

export type Post = {
  slug: string;
  date: string;
  title: Localized;
  summary: Localized;
  body: Record<Locale, PostBlock[]>;
};

/** Sample notes. Replace these with your own writing. */
export const posts: Post[] = [
  {
    slug: "what-not-to-build",
    date: "2026-11-25",
    title: {
      en: "How Should Engineering Teams Decide What NOT to Build?",
      sv: "Hur ska utvecklingsteam bestämma vad de inte ska bygga?",
    },
    summary: {
      en: "Why prioritization, opportunity cost and knowing when to say no are essential engineering skills.",
      sv: "Varför prioritering, alternativkostnad och att veta när man ska säga nej är viktiga ingenjörsfärdigheter.",
    },
    body: {
      en: [
        {
          type: "p",
          text: "In software development, there is rarely a shortage of ideas. Product stakeholders have feature requests, customers have expectations, and developers constantly identify opportunities for improvements.",
        },
        {
          type: "p",
          text: "But just because we can build something, does it mean we should?",
        },
        {
          type: "p",
          text: "One of the most important responsibilities of an effective engineering team is not simply delivering features. It is deciding where to invest limited time and resources to create the most value.",
        },
        {
          type: "p",
          text: "In my experience working with many different teams, delivering more software does not necessarily mean delivering better results.",
        },
        {
          type: "p",
          text: "Sometimes the best engineering decision is to do less.",
        },
        { type: "h2", text: "1. Think about opportunity cost" },
        {
          type: "p",
          text: "Engineering capacity is limited. Time spent developing one feature is time that cannot be spent on something else.",
        },
        {
          type: "p",
          text: "A seemingly small feature might take several days to implement, test and deploy. During that time, the team could have improved performance, reduced technical debt or automated a repetitive business process.",
        },
        {
          type: "p",
          text: "The question should not simply be how difficult something is to build, but whether it is the most valuable thing the team could work on.",
        },
        {
          type: "p",
          text: "Moving from measuring productivity by completed tickets to measuring actual business value is an important step towards better prioritization.",
        },
        {
          type: "h2",
          text: "2. Understand the problem before building the solution",
        },
        {
          type: "p",
          text: "Feature requests often arrive as proposed solutions rather than clearly defined problems.",
        },
        {
          type: "p",
          text: "A stakeholder might request a new dashboard, integration or administrative feature. But before discussing implementation, it is worth asking:",
        },
        { type: "p", text: "What problem are we trying to solve?" },
        { type: "p", text: "Who experiences this problem?" },
        { type: "p", text: "What happens if we do nothing?" },
        { type: "p", text: "Could existing functionality solve it differently?" },
        {
          type: "p",
          text: "Sometimes a simpler workflow adjustment, configuration change or automation can achieve the same outcome with significantly less effort.",
        },
        {
          type: "p",
          text: "Engineering teams create more value when they collaborate with business and product stakeholders to solve the right problems rather than simply implement requested solutions.",
        },
        {
          type: "h2",
          text: "3. Prioritize business impact over technical excitement",
        },
        {
          type: "p",
          text: "Developers naturally enjoy solving interesting technical challenges. And this is an important component of engineering certainly worth cultivating, but we need to be careful that we find a healthy way to canalize it without derailing from delivering business value.",
        },
        {
          type: "p",
          text: "A sophisticated new feature might have little impact on customers, while a relatively simple automation could save employees hours every week.",
        },
        {
          type: "p",
          text: "I believe initiatives should be evaluated across a few dimensions:",
        },
        {
          type: "p",
          text: "Customer impact: Does it improve the customer experience?",
        },
        {
          type: "p",
          text: "Business impact: Does it increase revenue, reduce costs or improve efficiency?",
        },
        {
          type: "p",
          text: "Strategic value: Does it support long-term business objectives?",
        },
        {
          type: "p",
          text: "Engineering impact: Does it improve reliability, maintainability or performance?",
        },
        {
          type: "p",
          text: "Implementation cost: How much time and complexity will it introduce?",
        },
        {
          type: "p",
          text: "Understanding these trade-offs helps teams make decisions based on value rather than technical enthusiasm or the loudest stakeholder request.",
        },
        { type: "h2", text: "4. Consider the long-term cost of complexity" },
        {
          type: "p",
          text: "Every new feature comes with a maintenance cost. It needs testing, monitoring and future updates. It might introduce dependencies, architectural constraints or additional edge cases.",
        },
        {
          type: "p",
          text: "This is particularly important in complex e-commerce environments, where even small changes can affect integrations, product data, checkout and third-party services.",
        },
        {
          type: "p",
          text: "Before introducing another component or integration, consider whether the existing architecture can support the requirement.",
        },
        {
          type: "p",
          text: "Good engineering is not about introducing the most sophisticated solution. It is about introducing the right amount of complexity to solve the problem.",
        },
        { type: "h2", text: "5. Learn to challenge assumptions" },
        {
          type: "p",
          text: "Not every feature request represents a widespread need.",
        },
        {
          type: "p",
          text: "Before committing significant engineering resources, look for evidence. Customer feedback, analytics, support tickets and usage patterns can help validate whether a proposed solution addresses a genuine problem.",
        },
        {
          type: "p",
          text: "When possible, start small. Test the idea with a limited implementation or validate the workflow manually before investing in a complete solution.",
        },
        {
          type: "p",
          text: "This reduces the risk of spending weeks building something that ultimately provides little value.",
        },
        {
          type: "h2",
          text: "6. Saying no is part of engineering leadership",
        },
        {
          type: "p",
          text: "Technical Leads and Engineering Managers need to help teams understand priorities, communicate trade-offs and protect time for maintaining and improving existing systems.",
        },
        {
          type: "p",
          text: "Saying no should not become an obstacle to collaboration. It should come with reasoning and, ideally, an alternative.",
        },
        { type: "p", text: "Instead of saying:" },
        { type: "p", text: "“We don't have time to build this.”" },
        { type: "p", text: "Try:" },
        {
          type: "p",
          text: "“Implementing this would delay the performance improvements we have planned. Could we explore a simpler alternative that addresses the immediate need?”",
        },
        {
          type: "p",
          text: "The difference is important. One focuses on limitations; the other demonstrates ownership, business awareness and a willingness to find solutions.",
        },
        {
          type: "h2",
          text: "Final thoughts: Delivering value matters more than delivering features",
        },
        {
          type: "p",
          text: "Software development is full of possibilities, but resources are always finite.",
        },
        {
          type: "p",
          text: "The ability to prioritize, challenge assumptions and recognize unnecessary complexity separates teams that simply deliver functionality from those that consistently create meaningful value.",
        },
        {
          type: "p",
          text: "For engineering leaders, this means understanding the broader business context. For product teams, it means focusing on problems rather than accumulating feature requests. And for developers, it means recognizing that writing more code is not necessarily the best contribution.",
        },
        {
          type: "p",
          text: "Ultimately, one of the most valuable questions an engineering team can ask is not:",
        },
        { type: "p", text: "What should we build next?" },
        { type: "p", text: "But rather:" },
        {
          type: "p",
          text: "What is the most valuable problem we can solve next, and what should we deliberately choose not to build along the way?",
        },
        { type: "p", text: "Sometimes, less really is more." },
      ],
      sv: [
        {
          type: "p",
          text: "I mjukvaruutveckling är det sällan brist på idéer. Produktintressenter har funktionsönskemål, kunder har förväntningar, och utvecklare ser ständigt möjligheter till förbättringar.",
        },
        {
          type: "p",
          text: "Men bara för att vi kan bygga något, betyder det att vi borde?",
        },
        {
          type: "p",
          text: "Ett av de viktigaste uppdragen för ett effektivt utvecklingsteam är inte bara att leverera funktioner. Det är att bestämma var begränsad tid och begränsade resurser ska investeras för att skapa mest värde.",
        },
        {
          type: "p",
          text: "I min erfarenhet av att arbeta med många olika team betyder mer levererad mjukvara inte nödvändigtvis bättre resultat.",
        },
        {
          type: "p",
          text: "Ibland är det bästa tekniska beslutet att göra mindre.",
        },
        { type: "h2", text: "1. Tänk på alternativkostnaden" },
        {
          type: "p",
          text: "Utvecklingskapaciteten är begränsad. Tid som läggs på en funktion är tid som inte kan läggas på något annat.",
        },
        {
          type: "p",
          text: "En till synes liten funktion kan ta flera dagar att bygga, testa och driftsätta. Under den tiden kunde teamet ha förbättrat prestanda, minskat teknisk skuld eller automatiserat en återkommande affärsprocess.",
        },
        {
          type: "p",
          text: "Frågan bör inte bara vara hur svårt något är att bygga, utan om det är det mest värdefulla teamet kan arbeta med.",
        },
        {
          type: "p",
          text: "Att gå från att mäta produktivitet i avslutade ärenden till att mäta faktiskt affärsvärde är ett viktigt steg mot bättre prioritering.",
        },
        {
          type: "h2",
          text: "2. Förstå problemet innan lösningen byggs",
        },
        {
          type: "p",
          text: "Funktionsönskemål kommer ofta som föreslagna lösningar snarare än tydligt formulerade problem.",
        },
        {
          type: "p",
          text: "En intressent kan be om en ny dashboard, en integration eller en administrativ funktion. Men innan implementationen diskuteras är det värt att fråga:",
        },
        { type: "p", text: "Vilket problem försöker vi lösa?" },
        { type: "p", text: "Vem upplever problemet?" },
        { type: "p", text: "Vad händer om vi inte gör något?" },
        {
          type: "p",
          text: "Kan befintlig funktionalitet lösa det på ett annat sätt?",
        },
        {
          type: "p",
          text: "Ibland kan en enklare justering av arbetsflödet, en konfigurationsändring eller en automatisering ge samma resultat med betydligt mindre insats.",
        },
        {
          type: "p",
          text: "Utvecklingsteam skapar mer värde när de samarbetar med verksamhet och produkt för att lösa rätt problem, i stället för att bara implementera begärda lösningar.",
        },
        {
          type: "h2",
          text: "3. Prioritera affärseffekt framför teknisk entusiasm",
        },
        {
          type: "p",
          text: "Utvecklare tycker naturligt om att lösa intressanta tekniska utmaningar. Det är en viktig del av yrket och värd att odla, men vi behöver kanalisera den utan att tappa bort leveransen av affärsvärde.",
        },
        {
          type: "p",
          text: "En sofistikerad ny funktion kan ha liten effekt för kunderna, medan en relativt enkel automatisering kan spara medarbetare flera timmar varje vecka.",
        },
        {
          type: "p",
          text: "Jag menar att initiativ bör vägas mot några dimensioner:",
        },
        {
          type: "p",
          text: "Kundeffekt: Förbättrar det kundupplevelsen?",
        },
        {
          type: "p",
          text: "Affärseffekt: Ökar det intäkter, sänker kostnader eller förbättrar effektiviteten?",
        },
        {
          type: "p",
          text: "Strategiskt värde: Stödjer det långsiktiga affärsmål?",
        },
        {
          type: "p",
          text: "Teknisk effekt: Förbättrar det tillförlitlighet, underhållbarhet eller prestanda?",
        },
        {
          type: "p",
          text: "Implementationskostnad: Hur mycket tid och komplexitet tillför det?",
        },
        {
          type: "p",
          text: "Att förstå de avvägningarna hjälper team att besluta utifrån värde, inte utifrån teknisk entusiasm eller den högljuddaste beställningen.",
        },
        { type: "h2", text: "4. Räkna med komplexitetens långsiktiga kostnad" },
        {
          type: "p",
          text: "Varje ny funktion har en underhållskostnad. Den behöver testas, övervakas och uppdateras. Den kan införa beroenden, arkitekturella begränsningar eller fler specialfall.",
        },
        {
          type: "p",
          text: "Det är särskilt viktigt i komplexa e-handelsmiljöer, där även små ändringar kan påverka integrationer, produktdata, kassan och tredjepartstjänster.",
        },
        {
          type: "p",
          text: "Innan ännu en komponent eller integration införs: kan den befintliga arkitekturen redan bära kravet?",
        },
        {
          type: "p",
          text: "Bra ingenjörsarbete handlar inte om den mest sofistikerade lösningen. Det handlar om rätt mängd komplexitet för att lösa problemet.",
        },
        { type: "h2", text: "5. Lär dig ifrågasätta antaganden" },
        {
          type: "p",
          text: "Inte varje funktionsönskemål motsvarar ett utbrett behov.",
        },
        {
          type: "p",
          text: "Innan stora utvecklingsresurser satsas, leta efter belägg. Kundfeedback, analys, supportärenden och användningsmönster kan visa om en föreslagen lösning adresserar ett verkligt problem.",
        },
        {
          type: "p",
          text: "Börja litet när det går. Testa idén med en begränsad implementation, eller validera arbetsflödet manuellt, innan en komplett lösning byggs.",
        },
        {
          type: "p",
          text: "Det minskar risken att lägga veckor på något som till slut ger litet värde.",
        },
        { type: "h2", text: "6. Att säga nej är en del av tekniskt ledarskap" },
        {
          type: "p",
          text: "Technical leads och engineering managers behöver hjälpa team att förstå prioriteringar, kommunicera avvägningar och skydda tid för att underhålla och förbättra befintliga system.",
        },
        {
          type: "p",
          text: "Att säga nej ska inte bli ett hinder för samarbete. Det ska komma med en motivering och, helst, ett alternativ.",
        },
        { type: "p", text: "I stället för att säga:" },
        { type: "p", text: "”Vi har inte tid att bygga det här.”" },
        { type: "p", text: "Prova:" },
        {
          type: "p",
          text: "”Att bygga det här skulle försena prestandaförbättringarna vi har planerat. Kan vi utforska ett enklare alternativ som löser det omedelbara behovet?”",
        },
        {
          type: "p",
          text: "Skillnaden är viktig. Det ena fokuserar på begränsningar. Det andra visar ägarskap, affärsförståelse och en vilja att hitta lösningar.",
        },
        {
          type: "h2",
          text: "Avslutning: Att leverera värde är viktigare än att leverera funktioner",
        },
        {
          type: "p",
          text: "Mjukvaruutveckling är full av möjligheter, men resurserna är alltid ändliga.",
        },
        {
          type: "p",
          text: "Förmågan att prioritera, ifrågasätta antaganden och känna igen onödig komplexitet skiljer team som bara levererar funktionalitet från dem som konsekvent skapar meningsfullt värde.",
        },
        {
          type: "p",
          text: "För tekniska ledare betyder det att förstå det större affärssammanhanget. För produktteam betyder det att fokusera på problem i stället för att samla på funktionsönskemål. Och för utvecklare betyder det att inse att mer kod inte nödvändigtvis är det bästa bidraget.",
        },
        {
          type: "p",
          text: "I slutändan är en av de mest värdefulla frågorna ett utvecklingsteam kan ställa inte:",
        },
        { type: "p", text: "Vad ska vi bygga härnäst?" },
        { type: "p", text: "Utan snarare:" },
        {
          type: "p",
          text: "Vilket är det mest värdefulla problemet vi kan lösa härnäst, och vad ska vi medvetet välja att inte bygga på vägen?",
        },
        { type: "p", text: "Ibland är mindre verkligen mer." },
      ],
    },
  },
  {
    slug: "building-this-website",
    date: "2026-11-27",
    title: {
      en: "Things I Learned from Building This Website",
      sv: "Saker jag lärde mig av att bygga den här webbplatsen",
    },
    summary: {
      en: "Why personal projects are more than just a portfolio of your technical skills.",
      sv: "Varför personliga projekt är mer än en portfolio av dina tekniska färdigheter.",
    },
    body: {
      en: [
        {
          type: "p",
          text: "For most of my career, spanning more than ten years in software development, I never had a public portfolio.",
        },
        {
          type: "p",
          text: "That doesn't mean I wasn't building things outside of work. I've always experimented with personal projects, explored new technologies and worked on ideas that sparked my curiosity. I just never made the effort to organize and publish them in a presentable way.",
        },
        {
          type: "p",
          text: "Perhaps it was partly a product of the golden years of software development, when having a public portfolio was not always a requirement for getting a job. My professional experience, education, recommendations and an interview have historically always been sufficient.",
        },
        {
          type: "p",
          text: "But I've also come to realize that portfolios can sometimes create misleading expectations. Someone looking at a developer's personal projects might assume they represent the full extent of their abilities or reflect how professional projects are built.",
        },
        {
          type: "p",
          text: "In reality, personal and professional projects can be very different. Professional work often comes with established requirements, technical constraints, team dependencies and confidentiality agreements. Personal projects offer something else: the freedom to experiment.",
        },
        {
          type: "p",
          text: "You get to be your own client, explore unfamiliar technologies and follow your curiosity. You move away from delivery mode and into something closer to being an explorer or a scientist.",
        },
        {
          type: "p",
          text: "This year, I decided to take that opportunity more seriously.",
        },
        { type: "h2", text: "1. A personal project is an opportunity to explore" },
        {
          type: "p",
          text: "One of the biggest benefits of building something for yourself is that you get to make all the decisions.",
        },
        {
          type: "p",
          text: "You choose the problem, the technology, the architecture, the design and the direction. There is no client waiting for a particular feature and no existing system dictating every technical decision.",
        },
        {
          type: "p",
          text: "That freedom makes personal projects an excellent learning environment.",
        },
        {
          type: "p",
          text: "During 2026, I've been deepening my knowledge of React, Next.js and TypeScript, while experimenting with AI coding assistants and agentic development workflows.",
        },
        {
          type: "p",
          text: "I also wanted to experience the entire journey of taking an idea from its first draft to a deployed application. Not just writing code, but making decisions about hosting, deployment, design, content and the overall user experience.",
        },
        {
          type: "p",
          text: "It has been a useful reminder that building a product involves much more than implementing its functionality.",
        },
        {
          type: "h2",
          text: "2. Exploring the modern options for independent developers",
        },
        {
          type: "p",
          text: "Another interesting part of this journey has been exploring how accessible it has become to build and publish smaller web applications.",
        },
        {
          type: "p",
          text: "For my JavaScript projects, I've been using Vercel, particularly because of its close integration with Next.js.",
        },
        {
          type: "p",
          text: "The deployment experience has been straightforward, and the free plan offers plenty of functionality for smaller personal projects.",
        },
        {
          type: "p",
          text: "It has allowed me to focus more on building and experimenting rather than spending time maintaining infrastructure.",
        },
        {
          type: "p",
          text: "There are many options available today for individual developers who want to take an idea online without investing in complicated hosting setups.",
        },
        {
          type: "p",
          text: "For me, this has been an opportunity to learn not only new frameworks, but also how the modern development and deployment ecosystem fits together.",
        },
        {
          type: "h2",
          text: "3. Three projects, three different learning experiences",
        },
        {
          type: "p",
          text: "Rather than building one large application, I ended up working on three projects during 2026, each with a slightly different purpose.",
        },
        {
          type: "h3",
          text: "React Landing Page — Experimenting with design and AI-assisted development",
        },
        {
          type: "p",
          text: "This was my first project of the year. I wanted an easy way to deploy a personal website while experimenting with AI coding assistants, so I chose React.js and Vercel.",
        },
        {
          type: "p",
          text: "The main focus was custom CSS and a brutalist design direction.",
        },
        {
          type: "p",
          text: "Brutalist web design exposes structure, typography and contrast rather than hiding everything behind polished templates. It became an interesting way to experiment with a visual style that deliberately breaks away from the increasingly similar appearance of many websites.",
        },
        {
          type: "p",
          text: "It was also a good opportunity to explore how AI coding assistants could help with implementation while allowing me to remain involved in the design and technical decisions.",
        },
        {
          type: "h3",
          text: "Bostadsklok — Building something useful beyond my own interests",
        },
        {
          type: "p",
          text: "Bostadsklok is a free educational guide for first-time home buyers in Sweden.",
        },
        {
          type: "p",
          text: "The idea was to create a resource explaining mortgage basics, down payments, debt ratios and the differences between buying a bostadsrätt and a house.",
        },
        {
          type: "p",
          text: "It also includes market notes and a mortgage calculator that helps visitors explore different loan scenarios before attending a viewing.",
        },
        {
          type: "p",
          text: "This project was a different experience because it required thinking beyond the technology. Content structure, accessibility and explaining financial concepts in an understandable way were just as important as the implementation.",
        },
        {
          type: "p",
          text: "It reminded me that building a useful product starts with understanding its audience and what they need.",
        },
        { type: "h3", text: "This Website — Bringing everything together" },
        {
          type: "p",
          text: "The website you're visiting now is an evolution of the original React landing page.",
        },
        {
          type: "p",
          text: "I wanted a cleaner, more minimal design and a better structure for presenting my work and ideas.",
        },
        {
          type: "p",
          text: "It is built with Next.js, which also gives me better options for search engine optimization and organizing content.",
        },
        {
          type: "p",
          text: "I've added a blog where I can share thoughts on engineering, technology and leadership, alongside a projects section where I can document what I'm building and what I'm learning.",
        },
        {
          type: "p",
          text: "One feature I'm particularly interested in is the AI-powered Ask Me functionality on the About page. It allows visitors to ask questions about my professional experience and get answers in ordinary language.",
        },
        {
          type: "p",
          text: "This website will continue evolving as I publish more content, add projects and experiment with new features.",
        },
        {
          type: "h2",
          text: "4. The biggest lesson: Building is only part of the journey",
        },
        {
          type: "p",
          text: "Looking back, the most valuable part of these projects hasn't necessarily been learning a new framework or deploying another application.",
        },
        {
          type: "p",
          text: "It has been experiencing the entire process from a different perspective.",
        },
        {
          type: "p",
          text: "When working professionally, we often operate within an existing product, established architecture and team responsibilities. Those constraints are necessary, but they don't always leave much room to explore everything that interests us.",
        },
        { type: "p", text: "Personal projects offer that opportunity." },
        {
          type: "p",
          text: "They encourage curiosity, independent decision-making and the willingness to try things that might not work. They also help develop a broader understanding of product development, from identifying an idea to making it available to actual users.",
        },
        {
          type: "p",
          text: "And perhaps most importantly, they make learning fun again.",
        },
        {
          type: "h2",
          text: "Final thoughts: A portfolio that keeps evolving",
        },
        {
          type: "p",
          text: "I don't see this website as a finished portfolio or a complete representation of everything I've done throughout my career.",
        },
        {
          type: "p",
          text: "I see it as a place to share what I'm currently exploring, document things I've learned and occasionally build something just because I find it interesting.",
        },
        {
          type: "p",
          text: "I hope to keep adding projects, publishing articles and sharing more thoughts on software engineering, technology, product development and leadership.",
        },
        {
          type: "p",
          text: "For now, you'll have to come back and check for updates manually. An email subscription feature is on my list of things to build, so hopefully, in the near future, you'll be able to receive a notification whenever something new is published.",
        },
        {
          type: "p",
          text: "Until then, thanks for stopping by. I hope you'll check back again!",
        },
      ],
      sv: [
        {
          type: "p",
          text: "Under större delen av min karriär, mer än tio år inom mjukvaruutveckling, hade jag ingen publik portfolio.",
        },
        {
          type: "p",
          text: "Det betyder inte att jag inte byggde saker vid sidan av jobbet. Jag har alltid experimenterat med egna projekt, utforskat ny teknik och arbetat med idéer som väckte min nyfikenhet. Jag tog bara aldrig tag i att samla och publicera dem på ett presentabelt sätt.",
        },
        {
          type: "p",
          text: "Kanske var det delvis en produkt av mjukvaruutvecklingens gyllene år, när en publik portfolio sällan krävdes för att få ett jobb. Min yrkeserfarenhet och projekten jag arbetat med räckte oftast.",
        },
        {
          type: "p",
          text: "Men jag har också insett att portfolior ibland skapar missvisande förväntningar. Någon som tittar på en utvecklares egna projekt kan anta att de visar hela vidden av hens förmåga, eller hur professionella projekt byggs.",
        },
        {
          type: "p",
          text: "I verkligheten kan personliga och professionella projekt vara väldigt olika. Professionellt arbete kommer ofta med fastställda krav, tekniska ramar, teamberoenden och sekretessavtal. Egna projekt erbjuder något annat: friheten att experimentera.",
        },
        {
          type: "p",
          text: "Du får vara din egen uppdragsgivare, utforska obekant teknik och följa din nyfikenhet. Du lämnar leveransläget och hamnar närmare en utforskare eller en vetenskapsman.",
        },
        {
          type: "p",
          text: "I år bestämde jag mig för att ta den möjligheten på större allvar.",
        },
        {
          type: "h2",
          text: "1. Ett eget projekt är en möjlighet att utforska",
        },
        {
          type: "p",
          text: "En av de största fördelarna med att bygga något åt sig själv är att du får fatta alla beslut.",
        },
        {
          type: "p",
          text: "Du väljer problemet, tekniken, arkitekturen, designen och riktningen. Ingen kund väntar på en viss funktion, och inget befintligt system styr varje tekniskt beslut.",
        },
        {
          type: "p",
          text: "Den friheten gör egna projekt till en utmärkt lärmiljö.",
        },
        {
          type: "p",
          text: "Under 2026 har jag fördjupat mig i React, Next.js och TypeScript, och samtidigt experimenterat med AI-kodassistenter och agentiska utvecklingsflöden.",
        },
        {
          type: "p",
          text: "Jag ville också uppleva hela resan från ett första utkast till en publicerad applikation. Inte bara skriva kod, utan fatta beslut om drift, publicering, design, innehåll och den övergripande användarupplevelsen.",
        },
        {
          type: "p",
          text: "Det har varit en nyttig påminnelse om att bygga en produkt är mycket mer än att implementera dess funktioner.",
        },
        {
          type: "h2",
          text: "2. Att utforska moderna alternativ för oberoende utvecklare",
        },
        {
          type: "p",
          text: "En annan intressant del av resan har varit att se hur tillgängligt det har blivit att bygga och publicera mindre webbapplikationer.",
        },
        {
          type: "p",
          text: "För mina JavaScript-projekt har jag använt Vercel, särskilt på grund av den täta integrationen med Next.js.",
        },
        {
          type: "p",
          text: "Publiceringen har varit rak, och gratisplanen räcker långt för mindre egna projekt.",
        },
        {
          type: "p",
          text: "Det har låtit mig lägga mer tid på att bygga och experimentera, i stället för att underhålla infrastruktur.",
        },
        {
          type: "p",
          text: "Det finns många alternativ i dag för den som vill ta en idé online utan att investera i en komplicerad driftmiljö.",
        },
        {
          type: "p",
          text: "För mig har det varit ett tillfälle att lära mig inte bara nya ramverk, utan också hur det moderna utvecklings- och publiceringsekosystemet hänger ihop.",
        },
        {
          type: "h2",
          text: "3. Tre projekt, tre olika lärdomar",
        },
        {
          type: "p",
          text: "I stället för en stor applikation blev det tre projekt under 2026, vart och ett med ett lite annat syfte.",
        },
        {
          type: "h3",
          text: "React Landing Page — att experimentera med design och AI-assisterad utveckling",
        },
        {
          type: "p",
          text: "Det var årets första projekt. Jag ville ha ett enkelt sätt att publicera en personlig webbplats och samtidigt experimentera med AI-kodassistenter, så jag valde React.js och Vercel.",
        },
        {
          type: "p",
          text: "Huvudfokus var egen CSS och en brutalistisk designriktning.",
        },
        {
          type: "p",
          text: "Brutalistisk webbdesign visar struktur, typografi och kontrast i stället för att dölja allt bakom polerade mallar. Det blev ett intressant sätt att prova ett visuellt uttryck som medvetet bryter mot att så många webbplatser börjat se likadana ut.",
        },
        {
          type: "p",
          text: "Det var också ett bra tillfälle att utforska hur AI-kodassistenter kan hjälpa till med implementationen, samtidigt som jag själv behöll design- och teknikbesluten.",
        },
        {
          type: "h3",
          text: "Bostadsklok — att bygga något användbart bortom mina egna intressen",
        },
        {
          type: "p",
          text: "Bostadsklok är en gratis utbildande guide för förstagångsköpare av bostad i Sverige.",
        },
        {
          type: "p",
          text: "Idén var en resurs som förklarar bolånegrunder, kontantinsats, skuldkvot och skillnaden mellan att köpa en bostadsrätt och en villa.",
        },
        {
          type: "p",
          text: "Den innehåller också marknadsnotiser och en bolånekalkylator som hjälper besökare att prova olika låneupplägg inför en visning.",
        },
        {
          type: "p",
          text: "Projektet var en annan upplevelse eftersom det krävde tänkande bortom tekniken. Innehållsstruktur, tillgänglighet och att förklara ekonomiska begrepp begripligt var lika viktigt som implementationen.",
        },
        {
          type: "p",
          text: "Det påminde mig om att en användbar produkt börjar med att förstå publiken och vad den behöver.",
        },
        { type: "h3", text: "Den här webbplatsen — att samla allt" },
        {
          type: "p",
          text: "Webbplatsen du besöker nu är en vidareutveckling av den ursprungliga React-landningssidan.",
        },
        {
          type: "p",
          text: "Jag ville ha en renare, mer avskalad design och en bättre struktur för att presentera mitt arbete och mina idéer.",
        },
        {
          type: "p",
          text: "Den är byggd med Next.js, vilket också ger bättre möjligheter för sökmotoroptimering och för att organisera innehåll.",
        },
        {
          type: "p",
          text: "Jag har lagt till en blogg där jag kan dela tankar om utveckling, teknik och ledarskap, och en projektdel där jag kan dokumentera vad jag bygger och vad jag lär mig.",
        },
        {
          type: "p",
          text: "En funktion jag är särskilt intresserad av är den AI-drivna Fråga mig-funktionen på Om-sidan. Besökare kan ställa frågor om min yrkeserfarenhet och få svar på vanligt språk.",
        },
        {
          type: "p",
          text: "Webbplatsen kommer att fortsätta utvecklas när jag publicerar mer innehåll, lägger till projekt och provar nya funktioner.",
        },
        {
          type: "h2",
          text: "4. Den största lärdomen: att bygga är bara en del av resan",
        },
        {
          type: "p",
          text: "När jag ser tillbaka har det mest värdefulla med de här projekten inte nödvändigtvis varit att lära mig ett nytt ramverk eller att publicera ännu en applikation.",
        },
        {
          type: "p",
          text: "Det har varit att uppleva hela processen från ett annat perspektiv.",
        },
        {
          type: "p",
          text: "I yrkeslivet arbetar vi ofta inom en befintlig produkt, en etablerad arkitektur och ett teams ansvar. De ramarna behövs, men de lämnar inte alltid utrymme att utforska allt som intresserar oss.",
        },
        { type: "p", text: "Egna projekt ger den möjligheten." },
        {
          type: "p",
          text: "De uppmuntrar nyfikenhet, egna beslut och viljan att prova saker som kanske inte fungerar. De hjälper också till att bygga en bredare förståelse för produktutveckling, från en idé till att den finns för riktiga användare.",
        },
        {
          type: "p",
          text: "Och kanske viktigast: de gör lärandet roligt igen.",
        },
        {
          type: "h2",
          text: "Avslutning: en portfolio som fortsätter att utvecklas",
        },
        {
          type: "p",
          text: "Jag ser inte den här webbplatsen som en färdig portfolio eller en fullständig bild av allt jag gjort i karriären.",
        },
        {
          type: "p",
          text: "Jag ser den som en plats för att dela det jag utforskar just nu, dokumentera sådant jag lärt mig och ibland bygga något bara för att jag tycker att det är intressant.",
        },
        {
          type: "p",
          text: "Jag hoppas kunna fortsätta lägga till projekt, publicera texter och dela fler tankar om mjukvaruutveckling, teknik, produktutveckling och ledarskap.",
        },
        {
          type: "p",
          text: "Tills vidare får du komma tillbaka och titta efter uppdateringar själv. En e-postprenumeration står på listan över saker att bygga, så förhoppningsvis kan du inom en inte alltför avlägsen framtid få ett meddelande när något nytt publiceras.",
        },
        {
          type: "p",
          text: "Tills dess, tack för att du tittade in. Jag hoppas att du kommer tillbaka!",
        },
      ],
    },
  },
];

export function getPosts() {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function postExcerpt(post: Post, locale: Locale) {
  return post.body[locale].find((block) => block.type === "p")?.text ?? "";
}
