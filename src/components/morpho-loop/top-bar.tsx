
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
  const [time, setTime] = useState("00:00:00");

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      const start = Date.now();
      interval = setInterval(() => {
        const delta = Date.now() - start;
        const s = Math.floor(delta / 1000) % 60;
        const m = Math.floor(delta / 60000) % 60;
        const ms = Math.floor(delta / 10) % 100;
        setTime(`${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}:${String(ms).padStart(2, '0')}`);
      }, 50);
    } else {
      setTime("00:00:00");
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
    <header className="h-16 md:h-20 border-b border-white/5 flex items-center justify-between px-4 md:px-8 bg-card/30 backdrop-blur-xl z-50 sticky top-0">
      <div className="flex items-center gap-3 md:gap-10 overflow-x-auto no-scrollbar">
        <div className="md:hidden">
          <SidebarTrigger />
        </div>
        
        <div className="flex items-center gap-1 md:gap-2 bg-background/50 border border-white/5 rounded-full md:rounded-2xl p-1 shadow-inner shrink-0">
          <Button variant="ghost" size="icon" className="h-8 w-8 md:h-10 md:w-10 hover:text-primary rounded-full">
            <Rewind className="w-4 h-4 md:w-5 md:h-5" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className={`h-10 w-10 md:h-12 md:w-12 rounded-full shadow-2xl transition-all ${isPlaying ? 'bg-primary text-primary-foreground shadow-glow-primary' : 'hover:text-primary'}`}
            onClick={() => {
              setIsPlaying(!isPlaying);
              if (isRecording) setIsRecording(false);
            }}
          >
            {isPlaying ? <Square className="w-5 h-5 md:w-6 md:h-6 fill-current" /> : <Play className="w-5 h-5 md:w-6 md:h-6 fill-current ml-0.5 md:ml-1" />}
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 md:h-10 md:w-10 hover:text-primary rounded-full">
            <FastForward className="w-4 h-4 md:w-5 md:h-5" />
          </Button>
          <div className="w-px h-6 md:h-8 bg-white/10 mx-1 md:mx-2" />
          <Button 
            variant="ghost" 
            size="icon" 
            className={`h-8 w-8 md:h-10 md:w-10 rounded-full transition-all ${isRecording ? 'text-destructive bg-destructive/10 animate-pulse' : 'hover:text-destructive'}`}
            onClick={handleRecord}
          >
            <Circle className={`w-4 h-4 md:w-5 md:h-5 ${isRecording ? 'fill-destructive' : ''}`} />
          </Button>
        </div>

        {countdown !== null && (
          <div className="hidden lg:flex items-center gap-4 px-6 py-2 bg-primary/20 border border-primary/40 rounded-full animate-bounce">
            <Timer className="w-5 h-5 text-primary" />
            <span className="text-[12px] font-black text-primary font-mono uppercase tracking-[0.2em]">COUNT-IN: {countdown}</span>
          </div>
        )}

        <div className="flex items-center gap-4 md:gap-8 bg-background/50 border border-white/5 rounded-full md:rounded-2xl px-4 md:px-6 h-10 md:h-14 shadow-inner shrink-0">
          <div className="flex flex-col items-center">
            <span className="text-[7px] md:text-[9px] text-muted-foreground uppercase font-black tracking-widest leading-none mb-0.5 md:mb-1">BPM</span>
            <input 
              type="number" 
              value={bpm} 
              onChange={(e) => setBpm(Number(e.target.value))}
              className="bg-transparent text-primary font-mono text-sm md:text-lg font-black w-8 md:w-14 text-center outline-none focus:ring-0"
            />
          </div>
          <div className="w-px h-6 md:h-10 bg-white/10" />
          <div className="flex flex-col items-center min-w-[30px] md:min-w-[60px]">
            <span className="text-[7px] md:text-[9px] text-muted-foreground uppercase font-black tracking-widest leading-none mb-0.5 md:mb-1">Key</span>
            <Select value={targetKey} onValueChange={setTargetKey}>
              <SelectTrigger className="bg-transparent border-none p-0 h-auto text-accent font-mono text-sm md:text-lg font-black focus:ring-0 focus:ring-offset-0 shadow-none uppercase">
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
          <div className="hidden sm:flex flex-col items-center min-w-[80px]">
            <span className="text-[9px] text-muted-foreground uppercase font-black tracking-widest leading-none mb-1">Time</span>
            <span className="text-foreground font-mono text-lg font-black tracking-tight">{time}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-6">
        <div className="hidden xl:flex flex-col items-end mr-4">
          <div className="flex items-center gap-2">
             <Music2 className="w-4 h-4 text-primary" />
             <span className="text-xs font-headline font-bold uppercase tracking-tight">Session Active</span>
          </div>
          <Badge variant="outline" className="text-[8px] text-primary border-primary/20 bg-primary/5 py-0 font-black tracking-widest mt-1">LATENCY: 0.1MS</Badge>
        </div>
        <Button variant="ghost" size="icon" className="h-10 w-10 md:h-12 md:w-12 rounded-full text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all">
          <Bell className="w-5 h-5 md:w-6 md:h-6" />
        </Button>
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-tr from-primary to-accent border border-white/10 shadow-[0_0_20px_rgba(140,102,255,0.4)] p-0.5">
           <div className="w-full h-full rounded-full bg-background flex items-center justify-center font-black text-xs">ML</div>
        </div>
      </div>
    </header>
  );
}
