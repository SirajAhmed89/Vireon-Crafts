"use client";

import { ScrollTimeline } from "@/components/lightswind/scroll-timeline";
import { Globe, Code2, Smartphone, ShoppingCart, Layers, Rocket } from "lucide-react";

const projectEvents = [
  {
    id: "1",
    year: "2024",
    title: "E-Commerce Platform",
    subtitle: "Full-Stack Development",
    description: "Modern e-commerce solution built with Next.js 14, featuring real-time inventory management, Stripe payment integration, and an AI-powered product recommendation engine.",
    icon: <ShoppingCart className="h-4 w-4 mr-2" />,
    color: "yellow-400",
    image: "https://picsum.photos/seed/ecommerce/800/500",
    tags: ["Next.js", "TypeScript", "Stripe", "Prisma", "PostgreSQL"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    id: "2",
    year: "2024",
    title: "SaaS Dashboard",
    subtitle: "Web Application",
    description: "Comprehensive analytics dashboard with real-time data visualization, user management, and subscription billing. Built for scalability with modern cloud architecture.",
    icon: <Layers className="h-4 w-4 mr-2" />,
    color: "amber-400",
    image: "https://picsum.photos/seed/dashboard/800/500",
    tags: ["React", "Node.js", "MongoDB", "Chart.js", "AWS"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    id: "3",
    year: "2023",
    title: "Portfolio Generator",
    subtitle: "Developer Tool",
    description: "Dynamic portfolio builder that allows developers to create stunning portfolios with customizable themes, blog integration, and SEO optimization out of the box.",
    icon: <Code2 className="h-4 w-4 mr-2" />,
    color: "orange-400",
    image: "https://picsum.photos/seed/portfolio/800/500",
    tags: ["Next.js", "MDX", "Tailwind CSS", "Vercel"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    id: "4",
    year: "2023",
    title: "Mobile Banking App",
    subtitle: "React Native",
    description: "Secure mobile banking application with biometric authentication, real-time transaction tracking, and seamless money transfers across multiple currencies.",
    icon: <Smartphone className="h-4 w-4 mr-2" />,
    color: "orange-500",
    image: "https://picsum.photos/seed/banking/800/500",
    tags: ["React Native", "TypeScript", "Firebase", "Plaid API"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    id: "5",
    year: "2023",
    title: "Real Estate Platform",
    subtitle: "Web Application",
    description: "Property listing platform with interactive maps, virtual tours, mortgage calculator, and AI-powered property valuation for buyers and sellers.",
    icon: <Globe className="h-4 w-4 mr-2" />,
    color: "yellow-500",
    image: "https://picsum.photos/seed/realestate/800/500",
    tags: ["Vue.js", "Nuxt", "Mapbox", "Supabase", "OpenAI"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    id: "6",
    year: "2022",
    title: "Startup Landing Page",
    subtitle: "Marketing Website",
    description: "High-converting landing page with smooth animations, A/B testing integration, and optimized performance scoring 100 on Lighthouse across all metrics.",
    icon: <Rocket className="h-4 w-4 mr-2" />,
    color: "amber-500",
    image: "https://picsum.photos/seed/startup/800/500",
    tags: ["Astro", "React", "Framer Motion", "Analytics"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
];

export function Work() {
  return (
    <section id="work" className="relative overflow-hidden bg-slate-950">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-900/20 via-slate-950 to-slate-950" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-30" />
      
      <div className="relative z-10">
        <ScrollTimeline
          events={projectEvents}
          title="Featured Projects"
          subtitle="A showcase of web development projects crafted with modern technologies and best practices"
          animationOrder="staggered"
          cardAlignment="alternating"
          lineColor="bg-slate-700"
          progressIndicator={true}
          cardVariant="elevated"
          cardEffect="glow"
          parallaxIntensity={0.08}
          progressLineWidth={3}
          progressLineCap="round"
          dateFormat="badge"
          revealAnimation="slide"
          connectorStyle="line"
        />
      </div>
    </section>
  );
}
