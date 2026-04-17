import React, { useState } from "react";
import { useMetaTags } from "@/hooks/use-meta-tags";
import { TerminalScan } from "@/components/TerminalScan";
import { ServiceCard, SERVICES, ServiceType } from "@/components/ServiceCard";
import { VerificationModal } from "@/components/VerificationModal";
import { ShieldAlert, Zap, Globe, Cpu } from "lucide-react";

export default function Home() {
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [scanComplete, setScanComplete] = useState(false);

  useMetaTags({
    title: selectedService ? `${selectedService.name} Access Guide | VidoSwift AI` : "VidoSwift AI | Premium AI Access Hub",
    description: selectedService ? `Verify eligibility and access instructions for ${selectedService.name}.` : "Compare legitimate AI and software upgrade offers.",
  });

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setScanComplete(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScanComplete = () => {
    setScanComplete(true);
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-primary/30 selection:text-primary-foreground">
      <div className="grid-bg"></div>
      
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 p-6 z-50">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold tracking-tight text-white">
              Vido<span className="text-primary neon-text-primary">Swift</span> AI
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              System Online
            </div>
          </div>
        </div>
      </header>

      <main className="pt-32 pb-24 px-6 relative z-10">
        <div className="container mx-auto max-w-6xl">
          
          {selectedService ? (
            <div className="py-12 animate-in fade-in zoom-in-95 duration-500">
              <div className="text-center mb-10">
                <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
                  Analyzing <span className="text-primary neon-text-primary">{selectedService.name}</span> Offer
                </h1>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                  Please do not close this window. We are verifying regional eligibility and securing access instructions.
                </p>
              </div>
              
              <TerminalScan 
                serviceName={selectedService.name} 
                onComplete={handleScanComplete} 
              />
            </div>
          ) : (
            <>
              {/* Hero Section */}
              <div className="text-center max-w-4xl mx-auto mb-20 animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-secondary mb-6 shadow-[0_0_15px_rgba(0,240,255,0.1)]">
                  <Zap className="w-4 h-4" />
                  Premium Upgrade Verification Hub
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tighter leading-tight">
                  Unlock the Future of <br className="hidden md:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] animate-[gradient_4s_linear_infinite]">Productivity & Creativity</span>
                </h1>
                <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                  Fast, polished, and secure. Compare and access legitimate upgrades for the world's most powerful AI models and creator tools.
                </p>
                
                <div className="flex flex-wrap items-center justify-center gap-8 text-gray-500 text-sm font-mono">
                  <div className="flex items-center gap-2"><ShieldAlert className="w-4 h-4" /> Secure Validation</div>
                  <div className="flex items-center gap-2"><Globe className="w-4 h-4" /> Global Access</div>
                  <div className="flex items-center gap-2"><Zap className="w-4 h-4" /> Instant Delivery</div>
                </div>
              </div>

              {/* Services Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200 fill-mode-both">
                {SERVICES.map((service) => (
                  <ServiceCard 
                    key={service.id} 
                    service={service} 
                    onSelect={handleServiceSelect} 
                  />
                ))}
              </div>
            </>
          )}

        </div>
      </main>
      
      {/* Footer */}
      <footer className="border-t border-white/5 bg-black/40 backdrop-blur-md relative z-10">
        <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>© {new Date().getFullYear()} VidoSwift AI. All rights reserved.</p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>

      {/* Verification Modal */}
      {selectedService && (
        <VerificationModal 
          open={scanComplete} 
          serviceName={selectedService.name} 
        />
      )}
    </div>
  );
}