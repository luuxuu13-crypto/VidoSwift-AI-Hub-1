import React from "react";
import {
  ArrowRight,
  Bot,
  Image as ImageIcon,
  Palette,
  Tv,
  Music,
  Brush,
  Video,
  Briefcase,
  Clapperboard,
  ShoppingBag,
  GraduationCap,
  Languages,
  PlayCircle,
  Sparkles,
  Crown,
  Wand2,
  Radio,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export interface ServiceType {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: React.ElementType;
  accent: string;
  demand: string;
  badge?: string;
}

export const SERVICES: ServiceType[] = [
  {
    id: "chatgpt-plus",
    name: "ChatGPT Plus",
    category: "AI Assistant",
    description: "Advanced reasoning, priority model access, faster workflows, and AI productivity guidance.",
    icon: Bot,
    accent: "from-emerald-300 to-cyan-300",
    demand: "98% US demand",
    badge: "Top US Search",
  },
  {
    id: "midjourney",
    name: "Midjourney",
    category: "AI Image Studio",
    description: "Premium creative image generation, visual concepting, and design inspiration workflows.",
    icon: ImageIcon,
    accent: "from-violet-300 to-fuchsia-300",
    demand: "94% creator demand",
  },
  {
    id: "canva-pro",
    name: "Canva Pro",
    category: "Design Suite",
    description: "Templates, brand kits, premium assets, and professional design collaboration resources.",
    icon: Palette,
    accent: "from-cyan-300 to-blue-300",
    demand: "96% small business demand",
    badge: "Popular",
  },
  {
    id: "netflix",
    name: "Netflix",
    category: "Streaming",
    description: "Plan comparison, streaming setup guidance, and premium entertainment access information.",
    icon: Tv,
    accent: "from-red-400 to-rose-300",
    demand: "91% entertainment demand",
  },
  {
    id: "disney-plus",
    name: "Disney+",
    category: "Streaming",
    description: "Family entertainment plan guidance, bundle comparison, and account setup resources.",
    icon: Sparkles,
    accent: "from-sky-300 to-indigo-300",
    demand: "89% family demand",
  },
  {
    id: "hulu",
    name: "Hulu",
    category: "Streaming",
    description: "TV streaming offer discovery, package comparison, and subscription setup guidance.",
    icon: Radio,
    accent: "from-lime-300 to-emerald-300",
    demand: "87% TV demand",
  },
  {
    id: "spotify-premium",
    name: "Spotify Premium",
    category: "Music",
    description: "Music streaming plan guidance, premium feature comparison, and setup resources.",
    icon: Music,
    accent: "from-green-300 to-lime-300",
    demand: "93% audio demand",
  },
  {
    id: "adobe-creative-cloud",
    name: "Adobe Creative Cloud",
    category: "Creator Suite",
    description: "Professional creative suite information for design, video, photography, and publishing.",
    icon: Brush,
    accent: "from-red-300 to-orange-300",
    demand: "95% pro creator demand",
    badge: "Pro Tool",
  },
  {
    id: "capcut-pro",
    name: "CapCut Pro",
    category: "Video Editing",
    description: "Creator video editing features, export workflow support, and premium tool comparison.",
    icon: Video,
    accent: "from-slate-100 to-cyan-200",
    demand: "92% short-form demand",
  },
  {
    id: "linkedin-premium",
    name: "LinkedIn Premium",
    category: "Career Growth",
    description: "Professional networking, job search, sales prospecting, and career growth resources.",
    icon: Briefcase,
    accent: "from-blue-300 to-sky-300",
    demand: "88% career demand",
  },
  {
    id: "crunchyroll",
    name: "Crunchyroll",
    category: "Anime Streaming",
    description: "Anime streaming plan guidance, regional library notes, and premium feature comparison.",
    icon: Clapperboard,
    accent: "from-orange-300 to-amber-200",
    demand: "84% fandom demand",
  },
  {
    id: "amazon-prime",
    name: "Amazon Prime",
    category: "Membership",
    description: "Shopping, streaming, delivery, and membership benefit comparison for US users.",
    icon: ShoppingBag,
    accent: "from-amber-200 to-yellow-300",
    demand: "97% household demand",
  },
  {
    id: "paramount-plus",
    name: "Paramount+",
    category: "Streaming",
    description: "Sports, movies, TV, and live entertainment plan guidance for premium viewers.",
    icon: Crown,
    accent: "from-blue-400 to-indigo-300",
    demand: "82% sports demand",
  },
  {
    id: "hbo-max",
    name: "HBO Max",
    category: "Streaming",
    description: "Premium series, movies, plan comparisons, and streaming setup recommendations.",
    icon: PlayCircle,
    accent: "from-purple-300 to-blue-300",
    demand: "90% prestige TV demand",
  },
  {
    id: "coursera-plus",
    name: "Coursera Plus",
    category: "Online Learning",
    description: "Career certificates, professional learning paths, and online course access guidance.",
    icon: GraduationCap,
    accent: "from-cyan-300 to-teal-300",
    demand: "86% upskilling demand",
  },
  {
    id: "duolingo-plus",
    name: "Duolingo Plus",
    category: "Language Learning",
    description: "Ad-free language learning plan guidance, streak protection, and study upgrade notes.",
    icon: Languages,
    accent: "from-lime-300 to-green-300",
    demand: "85% learning demand",
  },
  {
    id: "youtube-premium",
    name: "YouTube Premium",
    category: "Video & Music",
    description: "Ad-free video, offline viewing, music benefits, and premium plan comparison resources.",
    icon: Wand2,
    accent: "from-red-300 to-pink-300",
    demand: "99% video demand",
    badge: "Highest Reach",
  },
];

interface ServiceCardProps {
  service: ServiceType;
  onSelect: (service: ServiceType) => void;
}

export function ServiceCard({ service, onSelect }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.045] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur-2xl transition duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07]">
      <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${service.accent} opacity-60`} />
      <div className="absolute -right-16 -top-16 h-36 w-36 rounded-full bg-white/10 blur-3xl transition duration-500 group-hover:bg-white/20" />
      <div className="relative flex items-start justify-between gap-4">
        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${service.accent} text-black shadow-[0_16px_50px_rgba(255,255,255,0.08)]`}>
          <Icon className="h-7 w-7" strokeWidth={1.8} />
        </div>
        {service.badge ? (
          <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80">
            {service.badge}
          </span>
        ) : null}
      </div>
      <div className="relative mt-5 flex flex-1 flex-col">
        <div className="text-xs font-medium uppercase tracking-[0.2em] text-white/40">{service.category}</div>
        <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">{service.name}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-white/58">{service.description}</p>
        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
          <span className="text-xs font-medium text-white/45">{service.demand}</span>
          <Button
            onClick={() => onSelect(service)}
            className="h-10 rounded-full border border-white/10 bg-white text-black hover:bg-white/90"
          >
            Check Access <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </article>
  );
}
