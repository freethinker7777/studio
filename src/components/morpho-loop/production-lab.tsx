"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImportView } from "./views/import-view";
import { StemSeparator } from "./tools/stem-separator";
import { AdaptiveRegenerator } from "./tools/adaptive-regenerator";
import { AudioReasoningTool } from "./tools/audio-reasoning-tool";
import { SequencerView } from "./views/sequencer-view";
import { SynthesisDesigner } from "./tools/synthesis-designer";
import { SampleEditor } from "./tools/sample-editor";
import { 
  FileUp, 
  Layers, 
  Wand2, 
  Brain, 
  LayoutGrid, 
  Zap, 
  Scissors,
  Sparkles
} from "lucide-react";

export function ProductionLab() {
  return (
    <div className="flex flex-col gap-8 h-full max-w-7xl mx-auto px-4 sm:px-0">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-1">
             <Sparkles className="w-4 h-4 text-primary neon-pulse" />
             <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Neural Engine v2.5</span>
          </div>
          <h2 className="text-4xl font-headline font-black tracking-tighter">Production Lab</h2>
          <p className="text-muted-foreground text-sm max-w-md">Professional intelligence for sound isolation, unique mutation, and technical reasoning.</p>
        </div>
      </div>

      <Tabs defaultValue="source" className="w-full h-full flex flex-col">
        <TabsList className="bg-white/5 border border-white/10 w-fit p-1 rounded-2xl mb-8 no-scrollbar overflow-x-auto flex-nowrap shadow-xl">
          <TabsTrigger value="source" className="gap-2 px-6 py-3 rounded-xl data-[state=active]:bg-white/10 data-[state=active]:text-primary transition-all">
            <FileUp className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Source</span>
          </TabsTrigger>
          <TabsTrigger value="isolate" className="gap-2 px-6 py-3 rounded-xl data-[state=active]:bg-primary/20 data-[state=active]:text-primary transition-all">
            <Layers className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Isolate</span>
          </TabsTrigger>
          <TabsTrigger value="evolve" className="gap-2 px-6 py-3 rounded-xl data-[state=active]:bg-accent/20 data-[state=active]:text-accent transition-all">
            <Wand2 className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Evolve</span>
          </TabsTrigger>
          <TabsTrigger value="reasoning" className="gap-2 px-6 py-3 rounded-xl data-[state=active]:bg-white/10 transition-all">
            <Brain className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Analyze</span>
          </TabsTrigger>
          <TabsTrigger value="sequence" className="gap-2 px-6 py-3 rounded-xl data-[state=active]:bg-white/10 transition-all">
            <LayoutGrid className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Freestyle</span>
          </TabsTrigger>
          <TabsTrigger value="design" className="gap-2 px-6 py-3 rounded-xl data-[state=active]:bg-white/10 transition-all">
            <Zap className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Synth</span>
          </TabsTrigger>
          <TabsTrigger value="sampler" className="gap-2 px-6 py-3 rounded-xl data-[state=active]:bg-white/10 transition-all">
            <Scissors className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Edit</span>
          </TabsTrigger>
        </TabsList>
        
        <div className="flex-1 min-h-[650px] animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
          <TabsContent value="source" className="mt-0 h-full">
            <ImportView />
          </TabsContent>
          <TabsContent value="isolate" className="mt-0 h-full">
            <div className="max-w-5xl mx-auto">
              <StemSeparator />
            </div>
          </TabsContent>
          <TabsContent value="evolve" className="mt-0 h-full">
            <div className="max-w-5xl mx-auto">
              <AdaptiveRegenerator />
            </div>
          </TabsContent>
          <TabsContent value="reasoning" className="mt-0 h-full">
            <div className="max-w-4xl mx-auto">
              <AudioReasoningTool />
            </div>
          </TabsContent>
          <TabsContent value="sequence" className="mt-0 h-full">
            <SequencerView />
          </TabsContent>
          <TabsContent value="design" className="mt-0 h-full">
            <div className="max-w-4xl mx-auto">
              <SynthesisDesigner />
            </div>
          </TabsContent>
          <TabsContent value="sampler" className="mt-0 h-full">
            <div className="max-w-6xl mx-auto">
              <SampleEditor />
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}