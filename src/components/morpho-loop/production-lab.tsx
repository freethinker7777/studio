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
  Activity
} from "lucide-react";

export function ProductionLab() {
  return (
    <div className="flex flex-col gap-10 h-full max-w-7xl mx-auto px-4 lg:px-8">
      {/* Dynamic Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-6 border-b border-white/5">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-accent neon-pulse" />
             <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent/80">Neural Workstation v4.5</span>
          </div>
          <h2 className="text-5xl font-headline font-black tracking-tighter uppercase italic leading-none">
            Morpho<span className="text-primary">Studio</span>
          </h2>
          <p className="text-muted-foreground text-sm font-medium tracking-tight">Professional high-fidelity sound isolation and adaptive loop evolution.</p>
        </div>
        
        <div className="flex gap-4">
           <div className="glass-panel px-6 py-4 rounded-3xl flex items-center gap-4 border-white/10">
              <Activity className="w-5 h-5 text-primary animate-pulse" />
              <div className="flex flex-col">
                 <span className="text-[9px] font-bold text-muted-foreground uppercase">Engine Load</span>
                 <span className="text-xs font-black font-mono">2.4ms Latency</span>
              </div>
           </div>
        </div>
      </div>

      <Tabs defaultValue="source" className="w-full h-full flex flex-col">
        {/* Futuristic Tab Navigation */}
        <div className="flex justify-center mb-12">
          <TabsList className="bg-white/5 border border-white/10 p-1.5 rounded-[2rem] shadow-2xl overflow-x-auto no-scrollbar flex-nowrap h-auto">
            <TabsTrigger value="source" className="gap-3 px-8 py-4 rounded-[1.5rem] data-[state=active]:bg-white/10 data-[state=active]:text-primary data-[state=active]:shadow-[0_0_30px_rgba(168,85,247,0.2)] transition-all">
              <FileUp className="w-4 h-4" />
              <span className="text-xs font-black uppercase tracking-widest">Source</span>
            </TabsTrigger>
            <TabsTrigger value="isolate" className="gap-3 px-8 py-4 rounded-[1.5rem] data-[state=active]:bg-primary/20 data-[state=active]:text-primary transition-all">
              <Layers className="w-4 h-4" />
              <span className="text-xs font-black uppercase tracking-widest">Isolate</span>
            </TabsTrigger>
            <TabsTrigger value="evolve" className="gap-3 px-8 py-4 rounded-[1.5rem] data-[state=active]:bg-accent/20 data-[state=active]:text-accent transition-all">
              <Wand2 className="w-4 h-4" />
              <span className="text-xs font-black uppercase tracking-widest">Evolve</span>
            </TabsTrigger>
            <TabsTrigger value="sampler" className="gap-3 px-8 py-4 rounded-[1.5rem] data-[state=active]:bg-white/10 transition-all">
              <Scissors className="w-4 h-4" />
              <span className="text-xs font-black uppercase tracking-widest">Sampler</span>
            </TabsTrigger>
            <TabsTrigger value="analyze" className="gap-3 px-8 py-4 rounded-[1.5rem] data-[state=active]:bg-white/10 transition-all">
              <Brain className="w-4 h-4" />
              <span className="text-xs font-black uppercase tracking-widest">Cognition</span>
            </TabsTrigger>
          </TabsList>
        </div>
        
        {/* Smooth Transition Content Area */}
        <div className="flex-1 animate-in fade-in slide-in-from-bottom-8 duration-1000 pb-32">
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
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
         <div className="glass-panel px-8 py-3 rounded-full border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-6 pointer-events-auto">
            <div className="flex items-center gap-3">
               <div className="w-2 h-2 rounded-full bg-primary neon-pulse" />
               <span className="text-[10px] font-bold uppercase tracking-widest">Master Ready</span>
            </div>
            <div className="w-px h-4 bg-white/10" />
            <div className="flex items-center gap-3">
               <Zap className="w-3.5 h-3.5 text-accent" />
               <span className="text-[10px] font-bold uppercase tracking-widest text-accent">AI Learning Active</span>
            </div>
         </div>
      </div>
    </div>
  );
}
