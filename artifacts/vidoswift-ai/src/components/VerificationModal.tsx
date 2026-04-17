import React from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Globe2, LockKeyhole, ShieldCheck } from "lucide-react";

interface VerificationModalProps {
  open: boolean;
  serviceName: string;
  onClose: () => void;
}

export function VerificationModal({ open, serviceName, onClose }: VerificationModalProps) {
  const handleVerify = () => {
    window.open("https://checkmyapp.space/cl/i/o4e4xq", "_blank", "noopener,noreferrer");
  };

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <DialogContent className="overflow-hidden border-white/10 bg-[#08080b] p-0 text-white shadow-[0_40px_160px_rgba(0,0,0,0.65)] sm:max-w-lg">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />
        <div className="p-7">
          <div className="mb-6 flex items-start justify-between gap-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-black shadow-[0_18px_60px_rgba(255,255,255,0.18)]">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <div className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-200">Secure checkpoint</div>
          </div>

          <DialogHeader>
            <DialogTitle className="text-left text-3xl font-semibold tracking-[-0.04em]">Complete VidoSwift verification</DialogTitle>
            <DialogDescription className="pt-3 text-left text-base leading-7 text-white/58">
              Your {serviceName} eligibility scan is ready. Complete a branded human verification step to continue to the access guidance page.
            </DialogDescription>
          </DialogHeader>

          <div className="my-7 rounded-[26px] border border-white/10 bg-white/[0.045] p-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <div className="text-sm font-semibold text-white">Security review</div>
                <div className="mt-1 text-xs text-white/38">VidoSwift AI protected handoff</div>
              </div>
              <LockKeyhole className="h-5 w-5 text-cyan-300" />
            </div>
            <div className="mt-4 space-y-3">
              {[
                [CheckCircle2, "Session integrity confirmed"],
                [Globe2, "USA availability signal reviewed"],
                [ShieldCheck, "Human verification required before redirect"],
              ].map(([Icon, text]) => {
                const RowIcon = Icon as typeof CheckCircle2;
                return (
                  <div key={text as string} className="flex items-center gap-3 rounded-2xl bg-black/25 p-3">
                    <RowIcon className="h-5 w-5 text-emerald-300" />
                    <span className="text-sm text-white/70">{text as string}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <Button className="h-14 w-full rounded-full bg-white text-base font-semibold text-black hover:bg-white/90" onClick={handleVerify}>
            Continue to Verification <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <p className="mt-4 text-center text-xs leading-5 text-white/35">
            This is a VidoSwift-branded security checkpoint. It is not affiliated with Cloudflare or Google and does not request passwords.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
