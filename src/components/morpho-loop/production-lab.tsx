"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImportView } from "./views/import-view";
import { StemSeparator } from "./tools/stem-separator";
import { AdaptiveRegenerator } from "./tools/adaptive-regenerator";
import { AudioReasoningTool } from "./tools/audio-reasoning-tool";
import { NeuralComposer } from "./tools/neural-composer";
import { SynthesisDesigner } from "./tools/synthesis-designer";
import { SequencerView } from "./views/sequencer-view";
import { 
  FileAudio, 
  Layers, 
  Wand2, 
  Brain, 
  Sparkles,
  LayoutGrid,
  Activity,
  Music
} from "lucide-react";

export function ProductionLab() {
  return (
    <div className="flex flex-col gap-6 md:gap-10 h-full max-w-7xl mx-auto px-4 md:px-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 py-8 md:py-12 border-b border-white/10">
        <div className="space-y-4 text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-4">
             <div className="w-2.5 h-2.5 rounded-full bg-accent neon-pulse-accent" />
             <span className="text-[10px] md:text-[12px] font-black uppercase tracking-[0.4em] text-accent/90">Sound Laboratory</span>
          </div>
          <h2 className="text-5xl md:text-8xl font-headline font-black tracking-tighter uppercase italic leading-none">
            Spectrum<span className="text-primary neon-text-primary">Lab</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-2xl font-medium tracking-tight max-w-3xl mx-auto lg:mx-0">
            Build your project DNA. Follow the steps below to capture, split, and reinvent your sound.
          </p>
        </div>
        
        <div className="hidden lg:flex gap-6">
           <div className="glass-panel px-12 py-8 rounded-[3.5rem] flex items-center gap-8 border-white/20">
              <Activity className="w-10 h-10 text-accent animate-pulse" />
              <div className="flex flex-col">
                 <span className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.3em] mb-1">Signal Status</span>
                 <span className="text-2xl font-black font-mono neon-text-accent tracking-tighter">HD Neural Link</span>
              </div>
           </div>
        </div>
      </div>

      <Tabs defaultValue="source" className="w-full h-full flex flex-col">
        <div className="flex justify-start md:justify-center mb-8 md:mb-16 overflow-x-auto no-scrollbar pb-4 -mx-4 px-4 md:mx-0 md:px-0">
          <TabsList className="bg-white/5 border border-white/15 p-2 rounded-full md:rounded-[3.5rem] shadow-2xl flex h-auto backdrop-blur-xl shrink-0">
            <TabsTrigger value="source" className="gap-3 px-6 md:px-10 py-4 md:py-6 rounded-full md:rounded-[3rem] data-[state=active]:bg-white/10 data-[state=active]:text-primary group shrink-0">
              <FileAudio className="w-4 h-4 md:w-6 md:h-6" />
              <span className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.3em]">1. Add Sound</span>
            </TabsTrigger>
            <TabsTrigger value="compose" className="gap-3 px-6 md:px-10 py-4 md:py-6 rounded-full md:rounded-[3rem] data-[state=active]:bg-primary/20 data-[state=active]:text-primary group shrink-0">
              <Music className="w-4 h-4 md:w-6 md:h-6" />
              <span className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.3em]">2. Compose AI</span>
            </TabsTrigger>
            <TabsTrigger value="isolate" className="gap-3 px-6 md:px-10 py-4 md:py-6 rounded-full md:rounded-[3rem] data-[state=active]:bg-primary/20 data-[state=active]:text-primary group shrink-0">
              <Layers className="w-4 h-4 md:w-6 md:h-6" />
              <span className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.3em]">3. Split instruments</span>
            </TabsTrigger>
            <TabsTrigger value="evolve" className="gap-3 px-6 md:px-10 py-4 md:py-6 rounded-full md:rounded-[3rem] data-[state=active]:bg-accent/20 data-[state=active]:text-accent group shrink-0">
              <Wand2 className="w-4 h-4 md:w-6 md:h-6" />
              <span className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.3em]">4. Remix Ideas</span>
            </TabsTrigger>
            <TabsTrigger value="alchemist" className="gap-3 px-6 md:px-10 py-4 md:py-6 rounded-full md:rounded-[3rem] data-[state=active]:bg-white/10 group shrink-0">
              <Sparkles className="w-4 h-4 md:w-6 md:h-6" />
              <span className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.3em]">5. Alchemist</span>
            </TabsTrigger>
            <TabsTrigger value="sequence" className="gap-3 px-6 md:px-10 py-4 md:py-6 rounded-full md:rounded-[3rem] data-[state=active]:bg-white/10 group shrink-0">
              <LayoutGrid className="w-4 h-4 md:w-6 md:h-6" />
              <span className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.3em]">6. Program Beats</span>
            </TabsTrigger>
            <TabsTrigger value="analyze" className="gap-3 px-6 md:px-10 py-4 md:py-6 rounded-full md:rounded-[3rem] data-[state=active]:bg-white/10 group shrink-0">
              <Brain className="w-4 h-4 md:w-6 md:h-6" />
              <span className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.3em]">7. AI Report</span>
            </TabsTrigger>
          </TabsList>
        </div>
        
        <div className="flex-1 animate-in fade-in slide-in-from-bottom-12 duration-1000 pb-32">
          <TabsContent value="source" className="mt-0 h-full focus-visible:ring-0">
            <ImportView />
          </TabsContent>
          <TabsContent value="compose" className="mt-0 h-full focus-visible:ring-0">
            <div className="max-w-6xl mx-auto">
              <NeuralComposer />
            </div>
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
          <TabsContent value="sequence" className="mt-0 h-full focus-visible:ring-0">
            <SequencerView />
          </TabsContent>
          <TabsContent value="analyze" className="mt-0 h-full focus-visible:ring-0">
            <div className="max-w-5xl mx-auto">
              <AudioReasoningTool />
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
