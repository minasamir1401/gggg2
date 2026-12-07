import heroPortrait from "../assets/generated/hero-portrait.png";
import client1 from "../assets/generated/client-1.jpg";
import client2 from "../assets/generated/client-2.jpg";
import client3 from "../assets/generated/client-3.jpg";
import client4 from "../assets/generated/client-4.jpg";
import client5 from "../assets/generated/client-5.jpg";

import medicineHubImg from "../assets/medicineHubImg.jpg";
import hallaCosmeticsImg from "../assets/hallaCosmeticsImg.jpg";
import codexImg from "../assets/Screenshot 2026-04-05 104420.jpg";
import muroConstructionImg from "../assets/muroConstructionImg.jpg";
import fashioniaImg from "../assets/fashioniaImg.jpg";
import lessencePurImg from "../assets/lessencePurImg.jpg";
import lineaAppImg from "../assets/lineaAppImg.jpg";
import foodLoverImg from "../assets/foodLoverImg.jpg";
import cvPdf from "../assets/Mina_Samir_CV.pdf";

export const heroContent = {
  headline: "Engineer Your Vision in Motion",
  topRightLabel: "Full-Stack Architecture",
  bottomRightLine1: "Creative",
  bottomRightLine2: "Software Engineer",
  portrait: heroPortrait,
};

export const allProjects = [
  {
    name: "The VitaHub",
    title: "The VitaHub",
    tags: ["Full Stack", "AI E-Commerce"],
    brief:
      "Supplements and wellness e-commerce platform paired with an AI-integrated operations dashboard for order management and smart customer assistance.",
    imgSrc: medicineHubImg,
    liveUrl: "https://the-vitahub.com/",
    meta: "2026 - FULL STACK & AI OPERATIONS",
  },
  {
    name: "Halla Cosmetics",
    title: "Halla Cosmetics",
    tags: ["Frontend", "Brand Storefront"],
    brief:
      "Refined cosmetics brand storefront combining editorial storytelling with a fluid React e-commerce shopping experience.",
    imgSrc: hallaCosmeticsImg,
    liveUrl: "https://special-winner-ctlob87yd-mina15g4y-5673s-projects.vercel.app/",
    meta: "2026 - LUXURY E-COMMERCE",
  },
  {
    name: "Codex",
    title: "Codex",
    tags: ["Full Stack", "AI EdTech"],
    brief:
      "AI-powered programming learning platform uniting interactive code tutorials with real-time AI tutoring and developer guidance.",
    imgSrc: codexImg,
    liveUrl: "https://codex-minaq.vercel.app/",
    meta: "2025 - AI LEARNING PLATFORM",
  },
  {
    name: "Muro",
    title: "Muro",
    tags: ["Design-Build", "Corporate Web"],
    brief:
      "Design-build construction platform featuring a live 5-stage project progress timeline, in-house trade capabilities, verified safety metrics, and interactive quote workflows.",
    imgSrc: muroConstructionImg,
    liveUrl: "https://muro-construction-website-template-v2.21st.app/",
    meta: "2026 - DESIGN-BUILD CONSTRUCTION WEB",
  },
  {
    name: "FashiOnia",
    title: "FashiOnia",
    tags: ["Frontend", "Luxury E-Commerce"],
    brief:
      "Luxury fashion store built with Next.js featuring curated seasonal collections, category filters, wishlist, and quick-add cart actions.",
    imgSrc: fashioniaImg,
    liveUrl: "https://fashionestaa.netlify.app/",
    meta: "2025 - NEXT.JS STOREFRONT",
  },
  {
    name: "L'Essence Pur",
    title: "L'Essence Pur",
    tags: ["Full Stack", "Fragrance Boutique"],
    brief:
      "Multi-language luxury fragrance boutique (EN/FR/AR) with Firebase authentication, interactive scent carousels, and order tracking.",
    imgSrc: lessencePurImg,
    liveUrl: "https://com2-65de5.web.app/",
    meta: "2025 - FIREBASE & REACT",
  },
  {
    name: "Linea",
    title: "Linea",
    tags: ["Accessibility App", "Product Landing"],
    brief:
      "Assistive live-captioning communications product turning phone calls and in-person conversations into private, real-time word-for-word captions across 40+ languages.",
    imgSrc: lineaAppImg,
    liveUrl: "https://linea-app-landing-page-template-v1.21st.app/",
    meta: "2026 - LIVE CAPTIONING APP LANDING",
  },
  {
    name: "Food-Lover",
    title: "Food-Lover",
    tags: ["Frontend", "Restaurant App"],
    brief:
      "Responsive restaurant showcase and interactive table reservation web application engineered for fast mobile conversion.",
    imgSrc: foodLoverImg,
    liveUrl: "https://minasamir1401.github.io/Food-Lover-main/",
    meta: "2024 - WEB EXPERIENCE",
  },
];

export const featuredProjects = allProjects.slice(0, 4);

export const marqueeColumnLeft = [
  { src: medicineHubImg, alt: "The VitaHub Platform" },
  { src: codexImg, alt: "Codex AI EdTech" },
  { src: fashioniaImg, alt: "FashiOnia Storefront" },
  { src: lessencePurImg, alt: "L'Essence Pur Boutique" },
];

export const marqueeColumnRight = [
  { src: hallaCosmeticsImg, alt: "Halla Cosmetics Storefront" },
  { src: muroConstructionImg, alt: "Muro Design-Build Construction" },
  { src: lineaAppImg, alt: "Linea Live Captioning App" },
  { src: foodLoverImg, alt: "Food-Lover Showcase" },
];

export const whyWorkItems = [
  {
    num: "01",
    icon: "rocket",
    title: "Rapid Project Delivery",
    highlight: "Weekly Live Milestones",
    description:
      "Launch production-grade web applications and automation workflows into the real world with crisp weekly milestones.",
  },
  {
    num: "02",
    icon: "sparkles",
    title: "Precision & Architecture",
    highlight: "60fps Craft & Clean Code",
    description:
      "Meticulous engineering craftsmanship that pairs fluid 60fps interfaces with clean, maintainable full-stack foundations.",
  },
  {
    num: "03",
    icon: "zap",
    title: "Future-Proofed Systems",
    highlight: "Next.js, AI & Automation",
    description:
      "Stay ahead with scalable Next.js architectures, resilient APIs, AI integrations, and high-throughput data scrapers.",
  },
];

export const servicesList = [
  {
    num: "01",
    icon: "code",
    title: "Frontend Engineering",
    tagline: "Fluid, accessible interfaces built for speed and conversion.",
    items: ["React & Next.js", "Motion & GSAP", "Design Systems", "Core Web Vitals"],
  },
  {
    num: "02",
    icon: "server",
    title: "Backend & APIs",
    tagline: "High-throughput server logic and resilient data architectures.",
    items: ["Node.js & Express", "Python Services", "PostgreSQL & MongoDB", "Redis Caching"],
  },
  {
    num: "03",
    icon: "bot",
    title: "Web Scraping & Bots",
    tagline: "Automated extraction engines and headless browser workflows.",
    items: ["Selenium & Puppeteer", "Anti-Detection", "Data Pipelines", "Scheduled Workers"],
  },
  {
    num: "04",
    icon: "sparkles",
    title: "AI Integration",
    tagline: "Production LLM assistants, tutoring flows, and smart search.",
    items: ["AI Tutoring Flows", "Smart Assistants", "Semantic Search", "Automated Triage"],
  },
  {
    num: "05",
    icon: "bag",
    title: "E-Commerce & SaaS",
    tagline: "End-to-end luxury storefronts and custom operations dashboards.",
    items: ["Luxury Storefronts", "Admin Dashboards", "Auth & Order Tracking", "Custom Checkouts"],
  },
];

export const recognitionItems = [
  {
    num: "01",
    title: "The VitaHub",
    meta: "2026 - FULL STACK & AI OPERATIONS",
    imgSrc: medicineHubImg,
    liveUrl: "https://the-vitahub.com/",
  },
  {
    num: "02",
    title: "Halla Cosmetics",
    meta: "2026 - LUXURY E-COMMERCE",
    imgSrc: hallaCosmeticsImg,
    liveUrl: "https://special-winner-ctlob87yd-mina15g4y-5673s-projects.vercel.app/",
  },
  {
    num: "03",
    title: "Codex Platform",
    meta: "2025 - AI LEARNING PLATFORM",
    imgSrc: codexImg,
    liveUrl: "https://codex-minaq.vercel.app/",
  },
  {
    num: "04",
    title: "Muro Construction",
    meta: "2026 - DESIGN-BUILD PLATFORM",
    imgSrc: muroConstructionImg,
    liveUrl: "https://muro-construction-website-template-v2.21st.app/",
  },
];

const CORE_TECH = [
  { name: "React", mark: "<>" },
  { name: "Next.js", mark: "//" },
  { name: "Node.js", mark: "{}" },
  { name: "Python", mark: "::" },
  { name: "TypeScript", mark: "[]" },
  { name: "Selenium", mark: "->" },
];

export const techStackItems = [...CORE_TECH, ...CORE_TECH];

export const testimonialsList = [
  {
    name: "Ahmed Mansour",
    role: "Founder & CEO, Muro Construction",
    quote:
      "Mina built our design-build platform and live 5-stage project progress tracker from scratch. The system presents active construction milestones and quote requests with speed and clarity.",
    image: client1,
  },
  {
    name: "Dr. Sarah Youssef",
    role: "Operations Director, The VitaHub",
    quote:
      "The AI-powered dashboard and inventory automation transformed our daily operations. Mina delivered clean code, respected every deadline, and built an interface our entire team loves.",
    image: client2,
  },
  {
    name: "Karim El-Sayed",
    role: "Head of Product, Codex Learning Tech",
    quote:
      "Mina integrated AI interactive tutoring and live coding playgrounds into Codex flawlessly. His attention to frontend performance, SEO, and responsiveness set a new benchmark for our team.",
    image: client3,
  },
  {
    name: "Nourhan Adel",
    role: "Creative Director, Halla Cosmetics",
    quote:
      "Our store conversion jumped significantly after deploying the redesign. The micro-interactions and smooth animations feel luxury-grade without any lag on mobile devices.",
    image: client4,
  },
  {
    name: "Omar Farouk",
    role: "CTO, CloudScale Automation",
    quote:
      "Mina engineered resilient headless scraping pipelines and REST microservices that ran reliably under heavy production load. Clear communication and dependable delivery from day one.",
    image: client5,
  },
];

export const faqItems = [
  {
    question: "Who is Mina Samir and what kind of projects do you take?",
    answer:
      "I am a Full-Stack Software Architect and Data Automation Engineer building high-motion web applications, e-commerce storefronts, scalable APIs, and automated web scraping systems using React, Next.js, Node.js, and Python.",
  },
  {
    question: "How quickly can you deliver a complete website or web application?",
    answer:
      "High-converting landing pages and portfolio redesigns typically ship within 3 to 7 business days, while full-stack SaaS dashboards, e-commerce platforms, and custom automation pipelines take 2 to 4 weeks with live staging previews.",
  },
  {
    question: "Do you handle both UI/UX motion design and full-stack engineering?",
    answer:
      "Yes. I deliver end-to-end execution from editorial visual direction, interactive GSAP and Framer Motion choreography, and responsive frontends all the way to Node.js/Python backends and databases.",
  },
  {
    question: "Can you build custom web scrapers and AI workflow integrations?",
    answer:
      "Yes. I architect production Selenium and Puppeteer browser automation, anti-detection data pipelines, AI tutoring and assistant features, and semantic search connected cleanly to your application.",
  },
  {
    question: "How do we start working together on a project?",
    answer:
      "Click Get in Touch to send your project brief, or reach out directly via email or WhatsApp. We will align on scope, architecture, and timeline so development starts immediately.",
  },
];

export const contactInfo = {
  phoneDisplay: "+20 127 930 1263",
  phoneHref: "https://api.whatsapp.com/send?phone=201279301263",
  email: "mina15g4y@gmail.com",
  cvUrl: cvPdf,
  socials: {
    github: "https://github.com/minasamir1401",
    linkedin: "https://linkedin.com/in/mina-samir",
    whatsapp: "https://api.whatsapp.com/send?phone=201279301263",
    dribbble: "https://dribbble.com/mina-samir",
  },
  emailJs: {
    serviceId: "service_05pweqy",
    templateId: "template_gem774c",
    publicKey: "7f7e9D_arxsTXJajP",
  },
};
