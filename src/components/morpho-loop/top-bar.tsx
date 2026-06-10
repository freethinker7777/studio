"use client";

import React, { useState, useEffect } from "react";
import { Play, Square, FastForward, Rewind, Circle, Settings, Bell, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useWorkstation } from "./morpho-shell";

export function TopBar() {
  const { bpm, setBpm, isPlaying, setIsPlaying, isRecording, setIsRecording } = useWorkstation();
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
      setCountdown(4); // Professional 4-beat count-in
      const timer = setInterval(() => {
        setCountdown(prev => {
          if (prev && prev > 1) return prev - 1;
          clearInterval(timer);
          setCountdown(null);
          setIsRecording(true);
          setIsPlaying(true);
          return null;
        });
      }, 500); // Fast countdown for tempo
    } else {
      setIsRecording(false);
      setIsPlaying(false);
    }
  };

  return (
    <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-card/30 backdrop-blur-md z-50">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-1 bg-background/50 border border-white/5 rounded-md p-1">
          <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary">
            <Rewind className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className={`h-8 w-8 ${isPlaying ? 'text-primary' : 'hover:text-primary'}`}
            onClick={() => {
              setIsPlaying(!isPlaying);
              if (isRecording) setIsRecording(false);
            }}
          >
            {isPlaying ? <Square className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary">
            <FastForward className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className={`h-8 w-8 ${isRecording ? 'text-destructive animate-pulse' : 'hover:text-destructive'}`}
            onClick={handleRecord}
          >
            <Circle className={`w-4 h-4 ${isRecording ? 'fill-destructive' : ''}`} />
          </Button>
        </div>

        {countdown !== null && (
          <div className="flex items-center gap-2 px-3 py-1 bg-primary/20 border border-primary/40 rounded-full animate-bounce">
            <Timer className="w-3 h-3 text-primary" />
            <span className="text-xs font-bold text-primary font-mono uppercase tracking-tighter">COUNT-IN: {countdown}</span>
          </div>
        )}

        <div className="flex items-center gap-4 bg-background/50 border border-white/5 rounded-md px-4 h-10">
          <div className="flex flex-col items-center">
            <span className="text-[10px] text-muted-foreground uppercase font-bold leading-none mb-1">Tempo</span>
            <input 
              type="number" 
              value={bpm} 
              onChange={(e) => setBpm(Number(e.target.value))}
              className="bg-transparent text-primary font-mono text-sm font-bold w-12 text-center outline-none focus:ring-0"
            />
          </div>
          <div className="w-px h-6 bg-white/10" />
          <div className="flex flex-col items-center">
            <span className="text-[10px] text-muted-foreground uppercase font-bold leading-none mb-1">Position</span>
            <span className="text-accent font-mono text-sm font-bold">{time}</span>
          </div>
          <div className="w-px h-6 bg-white/10" />
          <div className="flex flex-col items-center min-w-[60px]">
            <span className="text-[10px] text-muted-foreground uppercase font-bold leading-none mb-1">Sync</span>
            <span className="text-foreground font-mono text-sm font-bold">INTERNAL</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex flex-col items-end mr-2">
          <span className="text-xs font-headline font-medium">Session: Freestyle_Rec_01</span>
          <Badge variant="outline" className="text-[10px] text-primary border-primary/20 bg-primary/5 py-0">Sync: Cloud HD</Badge>
        </div>
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
          <Bell className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
          <Settings className="w-5 h-5" />
        </Button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-accent border border-white/10 shadow-[0_0_10px_rgba(140,102,255,0.3)]" />
      </div>
    </header>
  );
}
