import React, { useState, useEffect } from "react";
import { Progress } from "@/components/ui/progress";
import { Terminal } from "lucide-react";

interface TerminalScanProps {
  serviceName: string;
  onComplete: () => void;
}

const SCAN_LINES = [
  "Initializing secure connection...",
  "Establishing encrypted tunnel...",
  "Validating session integrity...",
  "Checking offer availability for {service}...",
  "Offer located. Verifying regional eligibility...",
  "Regional eligibility confirmed.",
  "Preparing secure access instructions...",
  "Allocating resources...",
  "Routing to verification gateway...",
  "Awaiting final clearance..."
];

export function TerminalScan({ serviceName, onComplete }: TerminalScanProps) {
  const [progress, setProgress] = useState(0);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);

  useEffect(() => {
    let progressTimer: NodeJS.Timeout;
    let lineTimer: NodeJS.Timeout;

    // Progress bar animation
    const updateProgress = () => {
      setProgress(p => {
        const next = p + (Math.random() * 8 + 2);
        if (next >= 100) {
          setTimeout(() => {
            onComplete();
          }, 800);
          return 100;
        }
        progressTimer = setTimeout(updateProgress, Math.random() * 300 + 100);
        return next;
      });
    };
    
    progressTimer = setTimeout(updateProgress, 500);

    // Terminal lines animation
    const updateLines = () => {
      setCurrentLineIndex(idx => {
        if (idx < SCAN_LINES.length) {
          const nextLine = SCAN_LINES[idx].replace("{service}", serviceName);
          setDisplayedLines(prev => [...prev, nextLine]);
          lineTimer = setTimeout(updateLines, Math.random() * 600 + 400);
          return idx + 1;
        }
        return idx;
      });
    };

    lineTimer = setTimeout(updateLines, 300);

    return () => {
      clearTimeout(progressTimer);
      clearTimeout(lineTimer);
    };
  }, [serviceName, onComplete]);

  return (
    <div className="w-full max-w-2xl mx-auto cyber-card rounded-xl p-6 terminal-scan text-sm sm:text-base border-primary/30 relative">
      {progress > 0 && progress < 100 && <div className="scan-line" />}
      
      <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
        <Terminal className="w-6 h-6 text-secondary" />
        <span className="font-bold text-gray-200 uppercase tracking-widest text-xs">VidoSwift AI // Command Interface</span>
        <span className="ml-auto text-primary font-bold">{Math.floor(progress)}%</span>
      </div>

      <div className="space-y-2 h-[240px] overflow-hidden flex flex-col justify-end">
        {displayedLines.map((line, i) => (
          <div key={i} className="flex items-start gap-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <span className="text-gray-500 shrink-0">{`>`}</span>
            <span className={i === displayedLines.length - 1 ? "text-white" : "text-gray-400"}>
              {line}
            </span>
          </div>
        ))}
        {progress < 100 && (
          <div className="flex items-start gap-2 mt-2">
            <span className="text-gray-500">{`>`}</span>
            <span className="w-2 h-4 bg-secondary blink mt-1"></span>
          </div>
        )}
      </div>

      <div className="mt-6">
        <Progress value={progress} className="h-2 bg-black/50" />
      </div>
    </div>
  );
}