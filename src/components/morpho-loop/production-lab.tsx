
"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImportView } from "./views/import-view";
import { StemSeparator } from "./tools/stem-separator";
import { AdaptiveRegenerator } from "./tools/adaptive-regenerator";
import { AudioReasoningTool } from "./tools/audio-reasoning-tool";
import { NeuralSampler } from "./tools/neural-sampler";
import { 
  FileAudio, 
  Layers, 
  Wand2, 
  Brain, 
  Scissors,
  Activity,
  Zap,
  Waves
} from "lucide-react";

export function ProductionLab() {
  return (
    <div className="flex flex-col gap-10 h-full max-w-7xl mx-auto px-4 lg:px-8">
      {/* Dynamic Spectrum Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 py-12 border-b border-white/10">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
             <div className="w-3 h-3 rounded-full bg-accent neon-pulse-accent" />
             <span className="text-[12px] font-black uppercase tracking-[0.6em] text-accent/90">Neural Core v7.2.1 Online</span>
          </div>
          <h2 className="text-8xl font-headline font-black tracking-tighter uppercase italic leading-none">
            Spectrum<span className="text-primary neon-text-primary">Lab</span>
          </h2>
          <p className="text-muted-foreground text-2xl font-medium tracking-tight max-w-3xl">
            Professional high-fidelity deconstruction and adaptive loop evolution architected for modern music production.
          </p>
        </div>
        
        <div className="flex gap-6">
           <div className="glass-panel px-12 py-8 rounded-[3.5rem] flex items-center gap-8 border-white/20 hover:border-accent/50 transition-all duration-700 group">
              <Activity className="w-10 h-10 text-accent group-hover:animate-pulse" />
              <div className="flex flex-col">
                 <span className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.3em] mb-1">Neural Latency</span>
                 <span className="text-2xl font-black font-mono neon-text-accent tracking-tighter">0.14ms Real-Time</span>
              </div>
           </div>
        </div>
      </div>

      <Tabs defaultValue="source" className="w-full h-full flex flex-col">
        {/* Futuristic Minimal Tab Navigation */}
        <div className="flex justify-center mb-20 overflow-x-auto no-scrollbar">
          <TabsList className="bg-white/5 border border-white/15 p-3 rounded-[3.5rem] shadow-[0_50px_100px_rgba(0,0,0,0.5)] flex h-auto backdrop-blur-xl shrink-0">
            <TabsTrigger value="source" className="gap-5 px-14 py-8 rounded-[3rem] data-[state=active]:bg-white/10 data-[state=active]:text-primary transition-all group">
              <FileAudio className="w-7 h-7 group-hover:scale-125 transition-transform duration-500" />
              <span className="text-[12px] font-black uppercase tracking-[0.4em]">Source</span>
            </TabsTrigger>
            <TabsTrigger value="isolate" className="gap-5 px-14 py-8 rounded-[3rem] data-[state=active]:bg-primary/20 data-[state=active]:text-primary transition-all group">
              <Layers className="w-7 h-7 group-hover:scale-125 transition-transform duration-500" />
              <span className="text-[12px] font-black uppercase tracking-[0.4em]">Isolate Stems</span>
            </TabsTrigger>
            <TabsTrigger value="evolve" className="gap-5 px-14 py-8 rounded-[3rem] data-[state=active]:bg-accent/20 data-[state=active]:text-accent transition-all group">
              <Wand2 className="w-7 h-7 group-hover:scale-125 transition-transform duration-500" />
              <span className="text-[12px] font-black uppercase tracking-[0.4em]">Adaptive Evolution</span>
            </TabsTrigger>
            <TabsTrigger value="analyze" className="gap-5 px-14 py-8 rounded-[3rem] data-[state=active]:bg-white/10 transition-all group">
              <Brain className="w-7 h-7 group-hover:scale-125 transition-transform duration-500" />
              <span className="text-[12px] font-black uppercase tracking-[0.4em]">Cognition</span>
            </TabsTrigger>
            <TabsTrigger value="sampler" className="gap-5 px-14 py-8 rounded-[3rem] data-[state=active]:bg-white/10 transition-all group">
              <Scissors className="w-7 h-7 group-hover:scale-125 transition-transform duration-500" />
              <span className="text-[12px] font-black uppercase tracking-[0.4em]">DNA Sampler</span>
            </TabsTrigger>
          </TabsList>
        </div>
        
        {/* Smooth Transition Content Area */}
        <div className="flex-1 animate-in fade-in slide-in-from-bottom-20 duration-1000 pb-48">
          <TabsContent value="source" className="mt-0 h-full focus-visible:ring-0">
            <ImportView />
          </TabsContent>
          <TabsContent value="isolate" className="mt-0 h-full focus-visible:ring-0">
            <div className="max-w-6xl mx-auto">
              <StemSeparator />
            </div>
          </TabsContent>
          <TabsContent value="evolve" className="mt-0 h-full focus-visible:ring-0">
            <div className="max-w-6xl mx-auto">
              <AdaptiveRegenerator />
            </div>
          </TabsContent>
          <TabsContent value="analyze" className="mt-0 h-full focus-visible:ring-0">
            <div className="max-w-5xl mx-auto">
              <AudioReasoningTool />
            </div>
          </TabsContent>
          <TabsContent value="sampler" className="mt-0 h-full focus-visible:ring-0">
            <div className="max-w-7xl mx-auto">
              <NeuralSampler />
            </div>
          </TabsContent>
        </div>
      </Tabs>
      
      {/* Global Status HUD */}
      <div className="fixed bottom-14 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
         <div className="glass-panel px-14 py-8 rounded-full border border-white/25 shadow-[0_50px_120px_rgba(0,0,0,0.9)] flex items-center gap-12 pointer-events-auto">
            <div className="flex items-center gap-6">
               <div className="w-3.5 h-3.5 rounded-full bg-primary neon-pulse" />
               <span className="text-[12px] font-black uppercase tracking-[0.4em] text-primary">Neural Sync Active</span>
            </div>
            <div className="w-px h-8 bg-white/15" />
            <div className="flex items-center gap-6">
               <Waves className="w-6 h-6 text-accent animate-pulse" />
               <span className="text-[12px] font-black uppercase tracking-[0.4em] text-accent">Spectrum Guard Online</span>
            </div>
            <div className="w-px h-8 bg-white/15" />
            <div className="flex items-center gap-4">
               <Zap className="w-6 h-6 text-muted-foreground" />
               <span className="text-[10px] font-mono text-muted-foreground uppercase font-bold tracking-widest">32-Bit Floating Point</span>
            </div>
         </div>
      </div>
    </div>
  );
}

