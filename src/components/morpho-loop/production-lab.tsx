
"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImportView } from "./views/import-view";
import { StemSeparator } from "./tools/stem-separator";
import { AdaptiveRegenerator } from "./tools/adaptive-regenerator";
import { AudioReasoningTool } from "./tools/audio-reasoning-tool";
import { SampleEditor } from "./tools/sample-editor";
import { 
  FileUp, 
  Layers, 
  Wand2, 
  Brain, 
  Scissors,
  Sparkles,
  Zap,
  Activity,
  Mic2,
  Settings2
} from "lucide-react";

export function ProductionLab() {
  return (
    <div className="flex flex-col gap-8 h-full max-w-7xl mx-auto px-4 lg:px-8">
      {/* Dynamic Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-8 border-b border-white/5">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-accent neon-pulse-accent" />
             <span className="text-[10px] font-black uppercase tracking-[0.5em] text-accent/80">Neural Core v5.0 Active</span>
          </div>
          <h2 className="text-6xl font-headline font-black tracking-tighter uppercase italic leading-none">
            Morpho<span className="text-primary">Lab</span>
          </h2>
          <p className="text-muted-foreground text-base font-medium tracking-tight">Professional high-fidelity sound isolation and adaptive loop evolution.</p>
        </div>
        
        <div className="flex gap-4">
           <div className="glass-panel px-8 py-5 rounded-[2.5rem] flex items-center gap-5 border-white/10">
              <Activity className="w-6 h-6 text-primary animate-pulse" />
              <div className="flex flex-col">
                 <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest leading-none mb-1">Engine Load</span>
                 <span className="text-sm font-black font-mono">1.8ms Latency</span>
              </div>
           </div>
        </div>
      </div>

      <Tabs defaultValue="source" className="w-full h-full flex flex-col">
        {/* Futuristic Tab Navigation */}
        <div className="flex justify-center mb-12">
          <TabsList className="bg-white/5 border border-white/10 p-2 rounded-[2.5rem] shadow-2xl overflow-x-auto no-scrollbar flex-nowrap h-auto">
            <TabsTrigger value="source" className="gap-3 px-10 py-5 rounded-[2rem] data-[state=active]:bg-white/10 data-[state=active]:text-primary data-[state=active]:shadow-[0_0_40px_rgba(168,85,247,0.3)] transition-all">
              <FileUp className="w-5 h-5" />
              <span className="text-[11px] font-black uppercase tracking-[0.25em]">Source</span>
            </TabsTrigger>
            <TabsTrigger value="isolate" className="gap-3 px-10 py-5 rounded-[2rem] data-[state=active]:bg-primary/20 data-[state=active]:text-primary transition-all">
              <Mic2 className="w-5 h-5" />
              <span className="text-[11px] font-black uppercase tracking-[0.25em]">Isolate</span>
            </TabsTrigger>
            <TabsTrigger value="evolve" className="gap-3 px-10 py-5 rounded-[2rem] data-[state=active]:bg-accent/20 data-[state=active]:text-accent transition-all">
              <Wand2 className="w-5 h-5" />
              <span className="text-[11px] font-black uppercase tracking-[0.25em]">Evolve</span>
            </TabsTrigger>
            <TabsTrigger value="sampler" className="gap-3 px-10 py-5 rounded-[2rem] data-[state=active]:bg-white/10 transition-all">
              <Scissors className="w-5 h-5" />
              <span className="text-[11px] font-black uppercase tracking-[0.25em]">Editor</span>
            </TabsTrigger>
            <TabsTrigger value="analyze" className="gap-3 px-10 py-5 rounded-[2rem] data-[state=active]:bg-white/10 transition-all">
              <Brain className="w-5 h-5" />
              <span className="text-[11px] font-black uppercase tracking-[0.25em]">Cognition</span>
            </TabsTrigger>
          </TabsList>
        </div>
        
        {/* Smooth Transition Content Area */}
        <div className="flex-1 animate-in fade-in slide-in-from-bottom-12 duration-1000 pb-32">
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
      
      {/* Floating Status Bar for Mobile & Desktop Context */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
         <div className="glass-panel px-10 py-4 rounded-full border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.6)] flex items-center gap-8 pointer-events-auto">
            <div className="flex items-center gap-4">
               <div className="w-2.5 h-2.5 rounded-full bg-primary neon-pulse" />
               <span className="text-[11px] font-black uppercase tracking-[0.2em]">Master DNA Synchronized</span>
            </div>
            <div className="w-px h-5 bg-white/20" />
            <div className="flex items-center gap-4">
               <Zap className="w-4 h-4 text-accent animate-pulse" />
               <span className="text-[11px] font-black uppercase tracking-[0.2em] text-accent">Neural Learning Active</span>
            </div>
         </div>
      </div>
    </div>
  );
}
