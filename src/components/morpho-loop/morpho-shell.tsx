"use client";

import React, { useState } from "react";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { MorphoSidebar } from "./morpho-sidebar";
import { ProductionView } from "./views/production-view";
import { MixerView } from "./views/mixer-view";
import { MasteringView } from "./views/mastering-view";
import { LibraryView } from "./views/library-view";
import { TopBar } from "./top-bar";

export type WorkstationWindow = "production" | "mixing" | "mastering" | "library";

export function MorphoShell() {
  const [activeWindow, setActiveWindow] = useState<WorkstationWindow>("production");

  return (
    <SidebarProvider>
      <div className="flex w-full h-screen overflow-hidden bg-background">
        <MorphoSidebar activeWindow={activeWindow} setActiveWindow={setActiveWindow} />
        <SidebarInset className="flex flex-col flex-1 overflow-hidden">
          <TopBar />
          <div className="flex-1 overflow-auto p-6">
            {activeWindow === "production" && <ProductionView />}
            {activeWindow === "mixing" && <MixerView />}
            {activeWindow === "mastering" && <MasteringView />}
            {activeWindow === "library" && <LibraryView />}
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
