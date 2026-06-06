"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Volume2, Mic2, Layers, Repeat, Music4, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const PAD_COUNT = 16;
const drumPads = [
  "Kick 1", "Snare 1", "Clap", "Hat Closed",
  "Kick 2", "Snare 2", "Rimshot", "Hat Open",
  "Tom Low", "Tom Mid", "Tom High", "Crash",
  "FX 1", "FX 2", "Vocal Hit", "Sub Bass"
];

export function SequencerView() {
  const [activePad, setActivePad] = useState<number | null>(null);

  const handlePadPress = (index: number) => {
    setActivePad(index);
    setTimeout(() => setActivePad(null), 100);
  };

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-headline font-bold">MPC-4000 Sequencer</h2>
          <p className="text-muted-foreground">High-performance rhythmic programming</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Zap className="w-4 h-4 text-accent" />
            FREESTYLE MODE
          </Button>
          <Button className="bg-primary text-primary-foreground gap-2">
            <Music4 className="w-4 h-4" />
            PATTERN SYNC
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        {/* MPC Pads */}
        <div className="lg:col-span-1 flex flex-col gap-4">
          <Card className="glass-panel p-6 bg-card/40 border-white/5">
            <div className="grid grid-cols-4 gap-3 aspect-square">
              {drumPads.reverse().map((name, i) => (
                <button
                  key={i}
                  onMouseDown={() => handlePadPress(i)}
                  className={cn(
                    "relative flex flex-col items-center justify-end p-2 rounded-lg border-2 border-white/5 bg-secondary/50 transition-all duration-75 select-none",
                    activePad === i ? "pad-active" : "hover:border-primary/40 active:scale-95"
                  )}
                >
                  <span className="absolute top-1 left-2 text-[10px] font-mono text-muted-foreground">{16 - i}</span>
                  <span className="text-[10px] font-bold uppercase tracking-tighter truncate w-full">{name}</span>
                </button>
              ))}
            </div>
          </Card>

          <Card className="glass-panel p-4 flex flex-col gap-3">
            <h3 className="text-sm font-bold uppercase text-muted-foreground flex items-center gap-2">
              <Layers className="w-4 h-4" /> Pad Banks
            </h3>
            <div className="grid grid-cols-4 gap-2">
              {['A', 'B', 'C', 'D'].map(bank => (
                <Button key={bank} variant={bank === 'A' ? "default" : "secondary"} className="h-8 font-bold">
                  {bank}
                </Button>
              ))}
            </div>
          </Card>
        </div>

        {/* Pattern Editor */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <Card className="glass-panel flex-1 bg-card/40 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/5">
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold">PATTERN_01</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4].map(b => (
                    <div key={b} className={cn("w-2 h-2 rounded-full", b === 1 ? "bg-primary" : "bg-white/10")} />
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" className="h-8">Swing 16%</Button>
                <Button variant="ghost" size="sm" className="h-8">Quantize</Button>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-4">
              <div className="flex flex-col gap-1">
                {drumPads.slice(0, 8).map((pad, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-24 text-right pr-2">
                      <span className="text-[10px] font-bold text-muted-foreground uppercase truncate block">{pad}</span>
                    </div>
                    <div className="flex-1 grid grid-cols-16 gap-1">
                      {Array.from({ length: 16 }).map((_, step) => (
                        <div 
                          key={step} 
                          className={cn(
                            "h-8 rounded-[4px] cursor-pointer transition-colors border border-white/5",
                            step % 4 === 0 ? "bg-white/10" : "bg-white/5",
                            (idx === 0 && step % 4 === 0) ? "bg-primary/40 border-primary/20" : "",
                            (idx === 2 && step % 8 === 4) ? "bg-accent/40 border-accent/20" : ""
                          )}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Card className="glass-panel p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center">
                <Repeat className="text-accent w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm uppercase tracking-wide">Pattern Mutator</h4>
                <p className="text-xs text-muted-foreground">Evolve groove using AI</p>
              </div>
            </Card>
            <Card className="glass-panel p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <Volume2 className="text-primary w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm uppercase tracking-wide">VST Swap</h4>
                <p className="text-xs text-muted-foreground">Replace with Kontakt 7</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
