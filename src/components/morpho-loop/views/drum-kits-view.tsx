
"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { 
  Drum, 
  Sparkles, 
  Search, 
  Save, 
  Settings2, 
  Layers, 
  Zap,
  Activity,
  AudioWaveform
} from "lucide-react";
import { cn } from "@/lib/utils";

const mockKits = [
  { 
    id: "kit-1", 
    name: "Aura Vintage 808", 
    tags: ["LO-FI", "VINTAGE"], 
    samples: 16, 
    active: true,
    color: "hsl(var(--primary))"
  },
  { 
    id: "kit-2", 
    name: "Neural Trap Core", 
    tags: ["MODERN", "CRISP"], 
    samples: 12, 
    active: false,
    color: "hsl(var(--accent))"
  },
  { 
    id: "kit-3", 
    name: "Cinematic Impact", 
    tags: ["ORCHESTRAL", "HYBRID"], 
    samples: 8, 
    active: false,
    color: "hsl(var(--foreground))"
  }
];

const mockPads = [
  { pad: 1, sound: "Kick_Classic_A", type: "KICK", confidence: 0.98 },
  { pad: 2, sound: "Snare_Raw_202", type: "SNARE", confidence: 0.95 },
  { pad: 3, sound: "Clap_Tight_Studio", type: "PERC", confidence: 0.88 },
  { pad: 4, sound: "Hat_Closed_Digital", type: "HI-HAT", confidence: 0.99 },
  { pad: 5, sound: "Kick_Sub_Boom", type: "KICK", confidence: 0.92 },
  { pad: 6, sound: "Rimshot_Wood", type: "PERC", confidence: 0.85 },
  { pad: 7, sound: "Hat_Open_Sizzle", type: "HI-HAT", confidence: 0.97 },
  { pad: 8, sound: "Tom_Floor_Deep", type: "TOM", confidence: 0.91 }
];

export function DrumKitsView() {
  const [selectedKit, setSelectedKit] = useState(mockKits[0]);

  return (
    <div className="flex flex-col gap-8 h-full animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-3xl font-headline font-bold flex items-center gap-3">
            <Drum className="w-7 h-7 text-primary" />
            Drum Kit Laboratory
          </h2>
          <p className="text-muted-foreground">Audit, identify, and morph your active production kits.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="h-11 border-white/10 hover:bg-white/5">
            <Search className="w-4 h-4 mr-2" /> FIND NEW KITS
          </Button>
          <Button className="h-11 bg-primary text-primary-foreground font-bold shadow-[0_0_20px_rgba(140,102,255,0.3)]">
            <Save className="w-4 h-4 mr-2" /> SAVE KIT BUNDLE
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Kit Inventory */}
        <div className="space-y-6">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
            <Layers className="w-3" /> Active Project Kits
          </h3>
          <div className="space-y-3">
            {mockKits.map((kit) => (
              <Card 
                key={kit.id} 
                onClick={() => setSelectedKit(kit)}
                className={cn(
                  "glass-panel cursor-pointer transition-all border-white/5 hover:border-white/20",
                  selectedKit.id === kit.id ? "border-primary/40 bg-primary/5 shadow-lg" : "opacity-70"
                )}
              >
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center border border-white/10 shadow-inner"
                      style={{ backgroundColor: `${kit.color}15`, color: kit.color }}
                    >
                      <Drum className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm tracking-tight">{kit.name}</h4>
                      <div className="flex gap-1 mt-1">
                        {kit.tags.map(tag => (
                          <Badge key={tag} variant="outline" className="text-[7px] py-0 px-1 border-white/10 text-muted-foreground uppercase">{tag}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  {selectedKit.id === kit.id && <Sparkles className="w-4 h-4 text-primary animate-pulse" />}
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="glass-panel border-accent/20 bg-accent/5 p-6 space-y-4">
            <div className="flex items-center gap-2 text-accent">
              <Zap className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Global Kit Morpher</span>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-[9px] font-bold uppercase">
                  <span>Drive / Grit</span>
                  <span className="text-accent">45%</span>
                </div>
                <Slider defaultValue={[45]} max={100} />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[9px] font-bold uppercase">
                  <span>Compression / Punch</span>
                  <span className="text-accent">72%</span>
                </div>
                <Slider defaultValue={[72]} max={100} />
              </div>
            </div>
          </Card>
        </div>

        {/* Pad Assignment Audit */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
            <Settings2 className="w-3 h-3" /> Pad Assignment & Spectral ID
          </h3>
          <Card className="glass-panel border-white/5 bg-card/40 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5">
              {mockPads.map((item) => (
                <div key={item.pad} className="bg-background/40 p-5 flex items-center justify-between hover:bg-white/5 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded border border-white/10 flex items-center justify-center font-mono text-[10px] bg-secondary/30 text-muted-foreground group-hover:border-primary/40 group-hover:text-primary transition-all">
                      {String(item.pad).padStart(2, '0')}
                    </div>
                    <div>
                      <span className="text-xs font-bold tracking-tight block group-hover:text-primary transition-colors">{item.sound}</span>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className="bg-white/5 text-[8px] border-white/10 hover:bg-white/10">ID: {item.type}</Badge>
                        <span className="text-[8px] font-mono text-muted-foreground">{(item.confidence * 100).toFixed(0)}% MATCH</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                     <div className="h-6 w-24 bg-black/40 rounded border border-white/5 overflow-hidden flex items-center px-1">
                        <Activity className="w-3 h-3 text-primary/40 mr-1" />
                        <div className="flex-1 flex items-end gap-[1px] h-3">
                          {Array.from({ length: 12 }).map((_, i) => (
                            <div 
                              key={i} 
                              className="flex-1 bg-primary/20 rounded-t-[1px]" 
                              style={{ height: `${Math.random() * 100}%` }} 
                            />
                          ))}
                        </div>
                     </div>
                     <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                        <Settings2 className="w-4 h-4" />
                     </Button>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 bg-white/5 border-t border-white/10 flex items-center justify-between">
              <span className="text-[9px] font-mono text-muted-foreground uppercase">Engine: Neural_Spectral_ID_v1.2</span>
              <Button variant="ghost" size="sm" className="h-7 text-[9px] font-bold text-accent uppercase hover:bg-accent/10">
                <Sparkles className="w-3 h-3 mr-2" /> Intelligent Re-Link
              </Button>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="glass-panel border-primary/20 bg-primary/5 p-4 flex items-center gap-4">
               <div className="p-3 rounded-xl bg-primary/20 text-primary">
                  <Activity className="w-6 h-6" />
               </div>
               <div>
                 <h4 className="text-sm font-bold tracking-tight">Dynamic Response</h4>
                 <p className="text-[10px] text-muted-foreground">Real-time velocity mapping enabled for this kit.</p>
               </div>
            </Card>
            <Card className="glass-panel border-accent/20 bg-accent/5 p-4 flex items-center gap-4">
               <div className="p-3 rounded-xl bg-accent/20 text-accent">
                  <AudioWaveform className="w-6 h-6" />
               </div>
               <div>
                 <h4 className="text-sm font-bold tracking-tight">Phase Alignment</h4>
                 <p className="text-[10px] text-muted-foreground">All kick samples have been phase-matched automatically.</p>
               </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
