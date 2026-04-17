import React from "react";
import { ArrowRight, Sparkles, Image as ImageIcon, Video, Film, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface ServiceType {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  colorClass: string;
  badge?: string;
}

export const SERVICES: ServiceType[] = [
  {
    id: "chatgpt",
    name: "ChatGPT Plus",
    description: "Advanced AI reasoning, faster response times, and priority access.",
    icon: Cpu,
    colorClass: "text-emerald-400",
    badge: "Most Popular"
  },
  {
    id: "midjourney",
    name: "Midjourney",
    description: "Create breathtaking, high-quality AI generated art and imagery.",
    icon: ImageIcon,
    colorClass: "text-purple-400"
  },
  {
    id: "canva",
    name: "Canva Pro",
    description: "Premium design templates, assets, and brand management tools.",
    icon: Sparkles,
    colorClass: "text-blue-400"
  },
  {
    id: "capcut",
    name: "CapCut Pro",
    description: "Advanced video editing, pro effects, and export options for creators.",
    icon: Video,
    colorClass: "text-white"
  },
  {
    id: "netflix",
    name: "Netflix Premium",
    description: "Ultra HD streaming, spatial audio, and unlimited access.",
    icon: Film,
    colorClass: "text-red-500"
  }
];

interface ServiceCardProps {
  service: ServiceType;
  onSelect: (service: ServiceType) => void;
}

export function ServiceCard({ service, onSelect }: ServiceCardProps) {
  const Icon = service.icon;
  
  return (
    <div className="cyber-card rounded-xl p-6 group flex flex-col h-full border border-white/5 hover:border-primary/40">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-lg bg-black/40 flex items-center justify-center border border-white/5 group-hover:border-primary/30 transition-colors`}>
          <Icon className={`w-6 h-6 ${service.colorClass}`} />
        </div>
        {service.badge && (
          <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20 rounded-full">
            {service.badge}
          </span>
        )}
      </div>
      
      <h3 className="text-xl font-bold text-white mb-2">{service.name}</h3>
      <p className="text-gray-400 text-sm mb-6 flex-grow">{service.description}</p>
      
      <Button 
        onClick={() => onSelect(service)}
        className="w-full bg-white/5 hover:bg-primary/20 text-white border border-white/10 hover:border-primary/50 transition-all group-hover:shadow-[0_0_15px_rgba(138,43,226,0.3)]"
      >
        Check Eligibility <ArrowRight className="ml-2 w-4 h-4" />
      </Button>
    </div>
  );
}