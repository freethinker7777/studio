"use client";

import React, { useState, useEffect } from "react";
import { Play, Square, FastForward, Rewind, Circle, Settings, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

export function TopBar() {
  const [bpm, setBpm] = useState(128);
  const [isPlaying, setIsPlaying] = useState(false);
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
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-card/30 backdrop-blur-md">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-1 bg-background/50 border border-white/5 rounded-md p-1">
          <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary">
            <Rewind className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className={`h-8 w-8 ${isPlaying ? 'text-primary' : 'hover:text-primary'}`}
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? <Square className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary">
            <FastForward className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-destructive">
            <Circle className="w-4 h-4 fill-destructive" />
          </Button>
        </div>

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
            <span className="text-[10px] text-muted-foreground uppercase font-bold leading-none mb-1">Key</span>
            <span className="text-foreground font-mono text-sm font-bold">Am</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex flex-col items-end mr-2">
          <span className="text-xs font-headline font-medium">Hyperloop Session_01</span>
          <Badge variant="outline" className="text-[10px] text-primary border-primary/20 bg-primary/5 py-0">Sync: Cloud</Badge>
        </div>
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
          <Bell className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
          <Settings className="w-5 h-5" />
        </Button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-accent border border-white/10" />
      </div>
    </header>
  );
}
