"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImportView } from "./views/import-view";
import { StemSeparator } from "./tools/stem-separator";
import { AdaptiveRegenerator } from "./tools/adaptive-regenerator";
import { AudioReasoningTool } from "./tools/audio-reasoning-tool";
import { NeuralSampler } from "./tools/neural-sampler";
import { SynthesisDesigner } from "./tools/synthesis-designer";
import { SequencerView } from "./views/sequencer-view";
import { 
  FileAudio, 
  Layers, 
  Wand2, 
  Brain, 
  Scissors,
  Activity,
  Zap,
  Waves,
  Sparkles,
  LayoutGrid
} from "lucide-react";

export function ProductionLab() {
  return (
    <div className="flex flex-col gap-6 md:gap-10 h-full max-w-7xl mx-auto px-2 md:px-8">
      {/* Responsive Welcome Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 py-8 md:py-12 border-b border-white/10">
        <div className="space-y-4 text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-4">
             <div className="w-2.5 h-2.5 rounded-full bg-accent neon-pulse-accent" />
             <span className="text-[10px] md:text-[12px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-accent/90">Professional AI Sound Studio</span>
          </div>
          <h2 className="text-5xl md:text-8xl font-headline font-black tracking-tighter uppercase italic leading-none">
            Sound<span className="text-primary neon-text-primary">Lab</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-2xl font-medium tracking-tight max-w-3xl mx-auto lg:mx-0">
            Import, isolate, remix, and program your musical DNA in one high-fidelity environment.
          </p>
        </div>
        
        <div className="hidden lg:flex gap-6">
           <div className="glass-panel px-12 py-8 rounded-[3.5rem] flex items-center gap-8 border-white/20 hover:border-accent/50 transition-all duration-700 group">
              <Activity className="w-10 h-10 text-accent group-hover:scale-125 transition-transform duration-500" />
              <div className="flex flex-col">
                 <span className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.3em] mb-1">Processing Quality</span>
                 <span className="text-2xl font-black font-mono neon-text-accent tracking-tighter">HD Neural Audio</span>
              </div>
           </div>
        </div>
      </div>

      <Tabs defaultValue="source" className="w-full h-full flex flex-col">
        {/* Mobile-Friendly Step Navigation */}
        <div className="flex justify-start md:justify-center mb-10 md:mb-20 overflow-x-auto no-scrollbar pb-4 -mx-4 px-4 md:mx-0 md:px-0">
          <TabsList className="bg-white/5 border border-white/15 p-2 md:p-3 rounded-full md:rounded-[3.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.5)] flex h-auto backdrop-blur-xl shrink-0">
            <TabsTrigger value="source" className="gap-3 md:gap-5 px-6 md:px-10 py-4 md:py-6 rounded-full md:rounded-[3rem] data-[state=active]:bg-white/10 data-[state=active]:text-primary transition-all group shrink-0">
              <FileAudio className="w-4 h-4 md:w-6 md:h-6 group-hover:scale-125 transition-transform duration-500" />
              <span className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em]">1. Add Sound</span>
            </TabsTrigger>
            <TabsTrigger value="isolate" className="gap-3 md:gap-5 px-6 md:px-10 py-4 md:py-6 rounded-full md:rounded-[3rem] data-[state=active]:bg-primary/20 data-[state=active]:text-primary transition-all group shrink-0">
              <Layers className="w-4 h-4 md:w-6 md:h-6 group-hover:scale-125 transition-transform duration-500" />
              <span className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em]">2. Split</span>
            </TabsTrigger>
            <TabsTrigger value="evolve" className="gap-3 md:gap-5 px-6 md:px-10 py-4 md:py-6 rounded-full md:rounded-[3rem] data-[state=active]:bg-accent/20 data-[state=active]:text-accent transition-all group shrink-0">
              <Wand2 className="w-4 h-4 md:w-6 md:h-6 group-hover:scale-125 transition-transform duration-500" />
              <span className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em]">3. Remix</span>
            </TabsTrigger>
            <TabsTrigger value="alchemist" className="gap-3 md:gap-5 px-6 md:px-10 py-4 md:py-6 rounded-full md:rounded-[3rem] data-[state=active]:bg-white/10 transition-all group shrink-0">
              <Sparkles className="w-4 h-4 md:w-6 md:h-6 group-hover:scale-125 transition-transform duration-500" />
              <span className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em]">4. Alchemist</span>
            </TabsTrigger>
            <TabsTrigger value="freestyle" className="gap-3 md:gap-5 px-6 md:px-10 py-4 md:py-6 rounded-full md:rounded-[3rem] data-[state=active]:bg-primary/20 data-[state=active]:text-primary transition-all group shrink-0">
              <LayoutGrid className="w-4 h-4 md:w-6 md:h-6 group-hover:scale-125 transition-transform duration-500" />
              <span className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em]">5. Program</span>
            </TabsTrigger>
            <TabsTrigger value="analyze" className="gap-3 md:gap-5 px-6 md:px-10 py-4 md:py-6 rounded-full md:rounded-[3rem] data-[state=active]:bg-white/10 transition-all group shrink-0">
              <Brain className="w-4 h-4 md:w-6 md:h-6 group-hover:scale-125 transition-transform duration-500" />
              <span className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em]">6. Report</span>
            </TabsTrigger>
            <TabsTrigger value="sampler" className="gap-3 md:gap-5 px-6 md:px-10 py-4 md:py-6 rounded-full md:rounded-[3rem] data-[state=active]:bg-white/10 transition-all group shrink-0">
              <Scissors className="w-4 h-4 md:w-6 md:h-6 group-hover:scale-125 transition-transform duration-500" />
              <span className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em]">7. Chop</span>
            </TabsTrigger>
          </TabsList>
        </div>
        
        <div className="flex-1 animate-in fade-in slide-in-from-bottom-20 duration-1000 pb-32 md:pb-48">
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
          <TabsContent value="alchemist" className="mt-0 h-full focus-visible:ring-0">
            <div className="max-w-5xl mx-auto">
              <SynthesisDesigner />
            </div>
          </TabsContent>
          <TabsContent value="freestyle" className="mt-0 h-full focus-visible:ring-0">
            <div className="max-w-7xl mx-auto">
              <SequencerView />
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
      
      {/* Dynamic Mobile Status Hub */}
      <div className="fixed bottom-6 md:bottom-14 left-1/2 -translate-x-1/2 z-50 pointer-events-none w-[90%] md:w-auto">
         <div className="glass-panel px-6 md:px-14 py-4 md:py-8 rounded-full border border-white/25 shadow-[0_30px_90px_rgba(0,0,0,0.9)] flex items-center justify-between md:justify-center gap-4 md:gap-12 pointer-events-auto backdrop-blur-3xl">
            <div className="flex items-center gap-3 md:gap-6">
               <div className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full bg-primary neon-pulse" />
               <span className="text-[9px] md:text-[12px] font-black uppercase tracking-[0.2em] md:tracking-[0.4em] text-primary whitespace-nowrap">AI Online</span>
            </div>
            <div className="w-px h-6 md:h-8 bg-white/15" />
            <div className="flex items-center gap-3 md:gap-6">
               <Waves className="w-4 h-4 md:w-6 md:h-6 text-accent animate-pulse" />
               <span className="text-[9px] md:text-[12px] font-black uppercase tracking-[0.2em] md:tracking-[0.4em] text-accent whitespace-nowrap">HD Audio</span>
            </div>
            <div className="hidden md:flex w-px h-8 bg-white/15" />
            <div className="hidden md:flex items-center gap-4">
               <Zap className="w-6 h-6 text-muted-foreground" />
               <span className="text-[10px] font-mono text-muted-foreground uppercase font-black tracking-widest whitespace-nowrap">32-Bit Float</span>
            </div>
         </div>
      </div>
    </div>
  );
}
