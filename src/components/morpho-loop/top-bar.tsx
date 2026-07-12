
"use client";

import React, { useState, useEffect } from "react";
import { Play, Square, FastForward, Rewind, Circle, Settings, Bell, Timer, Music2, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useWorkstation } from "./morpho-shell";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function TopBar() {
  const { bpm, setBpm, targetKey, setTargetKey, isPlaying, setIsPlaying, isRecording, setIsRecording } = useWorkstation();
  const [countdown, setCountdown] = useState<number | null>(null);
  const [time, setTime] = useState("00:00");

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      const start = Date.now();
      interval = setInterval(() => {
        const delta = Date.now() - start;
        const s = Math.floor(delta / 1000) % 60;
        const m = Math.floor(delta / 60000) % 60;
        setTime(`${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`);
      }, 1000);
    } else {
      setTime("00:00");
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleRecord = () => {
    if (!isRecording) {
      setCountdown(4);
      const timer = setInterval(() => {
        setCountdown(prev => {
          if (prev && prev > 1) return prev - 1;
          clearInterval(timer);
          setCountdown(null);
          setIsRecording(true);
          setIsPlaying(true);
          return null;
        });
      }, 500);
    } else {
      setIsRecording(false);
      setIsPlaying(false);
    }
  };

  return (
    <header className="h-14 md:h-20 border-b border-white/5 flex items-center justify-between px-3 md:px-8 bg-card/30 backdrop-blur-xl z-50 sticky top-0 shrink-0">
      <div className="flex items-center gap-2 md:gap-10 overflow-x-auto no-scrollbar max-w-[75%]">
        <SidebarTrigger className="h-8 w-8 md:h-10 md:w-10" />
        
        <div className="flex items-center gap-1 bg-background/50 border border-white/5 rounded-full md:rounded-2xl p-0.5 md:p-1 shadow-inner shrink-0">
          <Button 
            variant="ghost" 
            size="icon" 
            className={`h-8 w-8 md:h-12 md:w-12 rounded-full transition-all ${isPlaying ? 'bg-primary text-primary-foreground shadow-glow-primary' : 'hover:text-primary'}`}
            onClick={() => {
              setIsPlaying(!isPlaying);
              if (isRecording) setIsRecording(false);
            }}
          >
            {isPlaying ? <Square className="w-3.5 h-3.5 md:w-6 md:h-6 fill-current" /> : <Play className="w-3.5 h-3.5 md:w-6 md:h-6 fill-current ml-0.5" />}
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className={`h-7 w-7 md:h-10 md:w-10 rounded-full transition-all ${isRecording ? 'text-destructive bg-destructive/10 animate-pulse' : 'hover:text-destructive'}`}
            onClick={handleRecord}
          >
            <Circle className={`w-3 h-3 md:w-5 md:h-5 ${isRecording ? 'fill-destructive' : ''}`} />
          </Button>
        </div>

        <div className="flex items-center gap-2 md:gap-6 bg-background/50 border border-white/5 rounded-full md:rounded-2xl px-3 md:px-6 h-9 md:h-14 shadow-inner shrink-0">
          <div className="flex flex-col items-center">
            <span className="text-[6px] md:text-[9px] text-muted-foreground uppercase font-black leading-none mb-0.5">BPM</span>
            <input 
              type="number" 
              value={bpm} 
              onChange={(e) => setBpm(Number(e.target.value))}
              className="bg-transparent text-primary font-mono text-xs md:text-lg font-black w-6 md:w-14 text-center outline-none focus:ring-0 p-0"
            />
          </div>
          <div className="w-px h-5 md:h-10 bg-white/10" />
          <div className="flex flex-col items-center min-w-[20px] md:min-w-[60px]">
            <span className="text-[6px] md:text-[9px] text-muted-foreground uppercase font-black leading-none mb-0.5">Key</span>
            <Select value={targetKey} onValueChange={setTargetKey}>
              <SelectTrigger className="bg-transparent border-none p-0 h-auto text-accent font-mono text-xs md:text-lg font-black focus:ring-0 focus:ring-offset-0 shadow-none uppercase">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card/90 backdrop-blur-xl border-white/10">
                {["C", "Cm", "Db", "D", "Dm", "Eb", "E", "Em", "F", "Fm", "Gb", "G", "Gm", "Ab", "A", "Am", "Bb", "B"].map(k => (
                  <SelectItem key={k} value={k} className="font-mono font-bold uppercase">{k}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="hidden sm:block w-px h-10 bg-white/10" />
          <div className="hidden sm:flex flex-col items-center min-w-[60px]">
            <span className="text-[9px] text-muted-foreground uppercase font-black leading-none mb-1">Time</span>
            <span className="text-foreground font-mono text-lg font-black tracking-tight">{time}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-gradient-to-tr from-primary to-accent border border-white/10 shadow-[0_0_20px_rgba(140,102,255,0.4)] p-0.5">
           <div className="w-full h-full rounded-full bg-background flex items-center justify-center font-black text-[10px] md:text-xs">ML</div>
        </div>
      </div>
    </header>
  );
}
