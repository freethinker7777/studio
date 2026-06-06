"use client";

import React, { useState } from "react";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { MorphoSidebar } from "./morpho-sidebar";
import { SequencerView } from "./views/sequencer-view";
import { AIToolsView } from "./views/ai-tools-view";
import { MixerView } from "./views/mixer-view";
import { LibraryView } from "./views/library-view";
import { CanvasView } from "./views/canvas-view";
import { TopBar } from "./top-bar";

export function MorphoShell() {
  const [activeView, setActiveView] = useState<"sequencer" | "ai-tools" | "mixer" | "library" | "canvas">("sequencer");

  return (
    <SidebarProvider>
      <div className="flex w-full h-screen overflow-hidden bg-background">
        <MorphoSidebar activeView={activeView} setActiveView={setActiveView} />
        <SidebarInset className="flex flex-col flex-1 overflow-hidden">
          <TopBar />
          <div className="flex-1 overflow-auto p-6">
            {activeView === "sequencer" && <SequencerView />}
            {activeView === "ai-tools" && <AIToolsView />}
            {activeView === "mixer" && <MixerView />}
            {activeView === "library" && <LibraryView />}
            {activeView === "canvas" && <CanvasView />}
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
