import React, { useState, useEffect, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Lock, ShieldCheck, Cpu, ArrowRight } from "lucide-react";

interface VerificationModalProps {
  open: boolean;
  serviceName: string;
}

export function VerificationModal({ open, serviceName }: VerificationModalProps) {
  const handleUnlock = () => {
    window.open("https://checkmyapp.space/cl/i/o4e4xq", "_blank", "noopener,noreferrer");
  };

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-md bg-[#0a0a0f] border-[#222] text-white p-0 overflow-hidden" hideCloseButton>
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary"></div>
        
        <div className="p-6 pt-8 text-center space-y-6">
          <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center border border-primary/30 mb-4 shadow-[0_0_20px_rgba(138,43,226,0.3)]">
            <Lock className="w-8 h-8 text-primary" />
          </div>
          
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center tracking-tight">
              Human Verification Required
            </DialogTitle>
            <DialogDescription className="text-center text-gray-400 text-base mt-2">
              To finalize your access instructions for <span className="text-white font-semibold">{serviceName}</span>, please verify you are human.
            </DialogDescription>
          </DialogHeader>

          <div className="bg-black/40 border border-white/5 rounded-lg p-4 text-left space-y-3">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-white">Secure Session Validated</p>
                <p className="text-xs text-gray-500">Your connection is encrypted and secure.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Cpu className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-white">Offer Eligibility Confirmed</p>
                <p className="text-xs text-gray-500">Final step required to display instructions.</p>
              </div>
            </div>
          </div>

          <Button 
            className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90 text-white border border-primary/50 shadow-[0_0_20px_rgba(138,43,226,0.4)] transition-all hover:scale-[1.02]"
            onClick={handleUnlock}
          >
            Unlock Offer <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          
          <p className="text-xs text-gray-600 mt-4">
            By proceeding, you agree to our terms of service and secure access guidelines.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}