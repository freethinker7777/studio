"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImportView } from "./views/import-view";
import { StemSeparator } from "./tools/stem-separator";
import { AdaptiveRegenerator } from "./tools/adaptive-regenerator";
import { AudioReasoningTool } from "./tools/audio-reasoning-tool";
import { SampleEditor } from "./tools/sample-editor";
import { 
  FileAudio, 
  Layers, 
  Wand2, 
  Brain, 
  Scissors,
  Activity,
  Waves
} from "lucide-react";

export function ProductionLab() {
  return (
    <div className="flex flex-col gap-10 h-full max-w-7xl mx-auto px-4 lg:px-8">
      {/* Dynamic Spectrum Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 py-10 border-b border-white/5">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
             <div className="w-3 h-3 rounded-full bg-accent neon-pulse-accent" />
             <span className="text-[11px] font-black uppercase tracking-[0.5em] text-accent/90">Neural Core v6.2.1 Online</span>
          </div>
          <h2 className="text-7xl font-headline font-black tracking-tighter uppercase italic leading-none">
            Spectrum<span className="text-primary neon-text-primary">Lab</span>
          </h2>
          <p className="text-muted-foreground text-xl font-medium tracking-tight max-w-2xl">
            Professional high-fidelity stem deconstruction and adaptive loop evolution for modern production.
          </p>
        </div>
        
        <div className="flex gap-6">
           <div className="glass-panel px-10 py-6 rounded-[3rem] flex items-center gap-6 border-white/10 hover:border-accent/40 transition-all duration-500">
              <Activity className="w-8 h-8 text-accent animate-pulse" />
              <div className="flex flex-col">
                 <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-1">Spectral Load</span>
                 <span className="text-lg font-black font-mono neon-text-accent tracking-tighter">0.42ms Sync</span>
              </div>
           </div>
        </div>
      </div>

      <Tabs defaultValue="source" className="w-full h-full flex flex-col">
        {/* Futuristic Minimal Tab Navigation */}
        <div className="flex justify-center mb-16">
          <TabsList className="bg-white/5 border border-white/10 p-2 rounded-[3rem] shadow-2xl flex h-auto">
            <TabsTrigger value="source" className="gap-4 px-12 py-6 rounded-[2.5rem] data-[state=active]:bg-white/10 data-[state=active]:text-primary transition-all group">
              <FileAudio className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-black uppercase tracking-[0.3em]">Entry</span>
            </TabsTrigger>
            <TabsTrigger value="isolate" className="gap-4 px-12 py-6 rounded-[2.5rem] data-[state=active]:bg-primary/20 data-[state=active]:text-primary transition-all group">
              <Layers className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-black uppercase tracking-[0.3em]">Isolate</span>
            </TabsTrigger>
            <TabsTrigger value="evolve" className="gap-4 px-12 py-6 rounded-[2.5rem] data-[state=active]:bg-accent/20 data-[state=active]:text-accent transition-all group">
              <Wand2 className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-black uppercase tracking-[0.3em]">Evolve</span>
            </TabsTrigger>
            <TabsTrigger value="sampler" className="gap-4 px-12 py-6 rounded-[2.5rem] data-[state=active]:bg-white/10 transition-all group">
              <Scissors className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-black uppercase tracking-[0.3em]">DNA Editor</span>
            </TabsTrigger>
            <TabsTrigger value="analyze" className="gap-4 px-12 py-6 rounded-[2.5rem] data-[state=active]:bg-white/10 transition-all group">
              <Brain className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-black uppercase tracking-[0.3em]">Cognition</span>
            </TabsTrigger>
          </TabsList>
        </div>
        
        {/* Smooth Transition Content Area */}
        <div className="flex-1 animate-in fade-in slide-in-from-bottom-16 duration-1000 pb-40">
          <TabsContent value="source" className="mt-0 h-full">
            <ImportView />
          </TabsContent>
          <TabsContent value="isolate" className="mt-0 h-full outline-none">
            <div className="max-w-6xl mx-auto">
              <StemSeparator />
            </div>
          </TabsContent>
          <TabsContent value="evolve" className="mt-0 h-full outline-none">
            <div className="max-w-6xl mx-auto">
              <AdaptiveRegenerator />
            </div>
          </TabsContent>
          <TabsContent value="sampler" className="mt-0 h-full outline-none">
            <div className="max-w-7xl mx-auto">
              <SampleEditor />
            </div>
          </TabsContent>
          <TabsContent value="analyze" className="mt-0 h-full outline-none">
            <div className="max-w-5xl mx-auto">
              <AudioReasoningTool />
            </div>
          </TabsContent>
        </div>
      </Tabs>
      
      {/* Global Status HUD */}
      <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
         <div className="glass-panel px-12 py-6 rounded-full border border-white/20 shadow-[0_40px_100px_rgba(0,0,0,0.8)] flex items-center gap-10 pointer-events-auto">
            <div className="flex items-center gap-5">
               <div className="w-3 h-3 rounded-full bg-primary neon-pulse" />
               <span className="text-[11px] font-black uppercase tracking-[0.3em] text-primary">Master DNA Aligned</span>
            </div>
            <div className="w-px h-6 bg-white/10" />
            <div className="flex items-center gap-5">
               <Waves className="w-5 h-5 text-accent animate-pulse" />
               <span className="text-[11px] font-black uppercase tracking-[0.3em] text-accent">Neural Feedback Active</span>
            </div>
         </div>
      </div>
    </div>
  );
}