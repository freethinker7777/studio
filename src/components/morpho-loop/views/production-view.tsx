"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SequencerView } from "./sequencer-view";
import { CanvasView } from "./canvas-view";
import { AIToolsView } from "./ai-tools-view";
import { ImportView } from "./import-view";
import { SampleEditor } from "../tools/sample-editor";
import { DrumKitsView } from "./drum-kits-view";
import { LayoutGrid, Music, Cpu, Scissors, Drum, FileUp } from "lucide-react";

export function ProductionView() {
  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-headline font-bold">Production Window</h2>
          <p className="text-muted-foreground">The creative core for composition and neural sound design.</p>
        </div>
      </div>

      <Tabs defaultValue="import" className="w-full h-full flex flex-col">
        <TabsList className="bg-card border border-white/5 w-fit mb-6 overflow-x-auto no-scrollbar">
          <TabsTrigger value="import" className="gap-2 px-6">
            <FileUp className="w-4 h-4" />
            Source Import
          </TabsTrigger>
          <TabsTrigger value="sequencer" className="gap-2 px-6">
            <LayoutGrid className="w-4 h-4" />
            MPC Sequencer
          </TabsTrigger>
          <TabsTrigger value="kits" className="gap-2 px-6">
            <Drum className="w-4 h-4" />
            Drum Kits
          </TabsTrigger>
          <TabsTrigger value="arrangement" className="gap-2 px-6">
            <Music className="w-4 h-4" />
            Arrangement
          </TabsTrigger>
          <TabsTrigger value="sampler" className="gap-2 px-6">
            <Scissors className="w-4 h-4" />
            Wave Sampler
          </TabsTrigger>
          <TabsTrigger value="neural" className="gap-2 px-6">
            <Cpu className="w-4 h-4" />
            Neural Lab
          </TabsTrigger>
        </TabsList>
        
        <div className="flex-1">
          <TabsContent value="import" className="mt-0 h-full">
            <ImportView />
          </TabsContent>
          <TabsContent value="sequencer" className="mt-0 h-full">
            <SequencerView />
          </TabsContent>
          <TabsContent value="kits" className="mt-0 h-full">
            <DrumKitsView />
          </TabsContent>
          <TabsContent value="arrangement" className="mt-0 h-full">
            <CanvasView />
          </TabsContent>
          <TabsContent value="sampler" className="mt-0 h-full">
            <SampleEditor />
          </TabsContent>
          <TabsContent value="neural" className="mt-0 h-full">
            <AIToolsView />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
