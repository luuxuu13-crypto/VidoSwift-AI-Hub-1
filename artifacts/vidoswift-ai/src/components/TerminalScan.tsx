import React, { useEffect, useMemo, useState } from "react";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, Server, ShieldCheck, Terminal } from "lucide-react";

interface TerminalScanProps {
  serviceName: string;
  onComplete: () => void;
}

const SCAN_LINES = [
  "Opening encrypted VidoSwift session",
  "Checking regional availability signals for {service}",
  "Reviewing USA demand and offer visibility",
  "Validating browser integrity and session freshness",
  "Preparing branded human verification checkpoint",
  "Securing outbound verification route",
  "Generating access guidance summary",
  "Final review complete",
];

export function TerminalScan({ serviceName, onComplete }: TerminalScanProps) {
  const [progress, setProgress] = useState(0);
  const [lineCount, setLineCount] = useState(0);

  const lines = useMemo(() => SCAN_LINES.map((line) => line.replace("{service}", serviceName)), [serviceName]);

  useEffect(() => {
    setProgress(0);
    setLineCount(0);
    let completed = false;

    const progressTimer = window.setInterval(() => {
      setProgress((current) => {
        const next = Math.min(100, current + 4 + Math.random() * 7);
        if (next >= 100 && !completed) {
          completed = true;
          window.setTimeout(onComplete, 650);
        }
        return next;
      });
    }, 180);

    const lineTimer = window.setInterval(() => {
      setLineCount((current) => Math.min(lines.length, current + 1));
    }, 520);

    return () => {
      window.clearInterval(progressTimer);
      window.clearInterval(lineTimer);
    };
  }, [lines.length, onComplete, serviceName]);

  return (
    <section className="relative overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.055] p-5 shadow-[0_30px_120px_rgba(0,0,0,0.42)] backdrop-blur-2xl" aria-label="Eligibility scan terminal">
      <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />
      <div className="rounded-[26px] border border-white/10 bg-black/45 p-5">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-black">
              <Terminal className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Secure Access Console</div>
              <div className="text-xs text-white/38">VidoSwift AI verification orchestration</div>
            </div>
          </div>
          <div className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-sm font-semibold text-white/80">{Math.floor(progress)}%</div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            [ShieldCheck, "Integrity"],
            [Server, "Routing"],
            [CheckCircle2, "Eligibility"],
          ].map(([Icon, label]) => {
            const StatusIcon = Icon as typeof ShieldCheck;
            return (
              <div key={label as string} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                <StatusIcon className="mb-2 h-4 w-4 text-cyan-300" />
                <div className="text-xs font-medium uppercase tracking-[0.18em] text-white/35">{label as string}</div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 h-[260px] overflow-hidden rounded-2xl border border-white/10 bg-[#050507] p-4 font-mono text-sm">
          <div className="space-y-3">
            {lines.slice(0, lineCount).map((line, index) => (
              <div key={line} className="flex items-start gap-3 animate-in fade-in slide-in-from-bottom-1 duration-500">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(110,231,183,0.75)]" />
                <span className={index === lineCount - 1 ? "text-white" : "text-white/48"}>{line}</span>
              </div>
            ))}
            {progress < 100 ? <div className="h-4 w-2 animate-pulse bg-cyan-300" /> : null}
          </div>
        </div>

        <div className="mt-5">
          <Progress value={progress} className="h-2 bg-white/10" />
          <div className="mt-3 flex items-center justify-between text-xs text-white/38">
            <span>No account credentials are requested or displayed.</span>
            <span>Human verification required</span>
          </div>
        </div>
      </div>
    </section>
  );
}
