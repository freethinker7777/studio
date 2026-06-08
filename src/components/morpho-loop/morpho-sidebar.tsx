"use client";

import React from "react";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuItem, 
  SidebarMenuButton, 
  SidebarGroup, 
  SidebarGroupLabel 
} from "@/components/ui/sidebar";
import { 
  Music, 
  SlidersHorizontal, 
  Zap, 
  Library, 
  Activity,
  Cpu,
  Monitor
} from "lucide-react";
import { cn } from "@/lib/utils";
import { WorkstationWindow } from "./morpho-shell";

interface MorphoSidebarProps {
  activeWindow: WorkstationWindow;
  setActiveWindow: (window: WorkstationWindow) => void;
}

export function MorphoSidebar({ activeWindow, setActiveWindow }: MorphoSidebarProps) {
  const windows = [
    { id: "production", label: "Production", icon: Music, description: "Compose & Design" },
    { id: "mixing", label: "Mixing", icon: SlidersHorizontal, description: "Balance & Route" },
    { id: "mastering", label: "Mastering", icon: Zap, description: "Finalize & Polish" },
  ];

  return (
    <Sidebar collapsible="icon" className="border-r border-white/5 bg-card/50">
      <SidebarHeader className="h-16 flex items-center px-4 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-[0_0_15px_rgba(140,102,255,0.4)]">
            <Activity className="text-primary-foreground w-5 h-5" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tighter group-data-[collapsible=icon]:hidden">
            MORPHO<span className="text-primary">LOOP</span>
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden">Workstation Windows</SidebarGroupLabel>
          <SidebarMenu>
            {windows.map((win) => (
              <SidebarMenuItem key={win.id}>
                <SidebarMenuButton 
                  onClick={() => setActiveWindow(win.id as WorkstationWindow)}
                  isActive={activeWindow === win.id}
                  tooltip={win.label}
                  className={cn(
                    "h-12 transition-all duration-200",
                    activeWindow === win.id && "bg-primary/10 text-primary border-l-2 border-primary rounded-none"
                  )}
                >
                  <win.icon className="w-5 h-5" />
                  <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                    <span className="font-bold">{win.label}</span>
                    <span className="text-[10px] text-muted-foreground leading-none">{win.description}</span>
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup className="mt-4">
          <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden">Utilities</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton 
                onClick={() => setActiveWindow("library")}
                isActive={activeWindow === "library"}
                tooltip="Cloud Library"
                className={cn(
                  "h-10",
                  activeWindow === "library" && "bg-primary/10 text-primary"
                )}
              >
                <Library className="w-5 h-5" />
                <span className="font-medium group-data-[collapsible=icon]:hidden">Cloud Library</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden">System Status</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <div className="px-3 py-2 flex items-center justify-between text-[10px] text-muted-foreground group-data-[collapsible=icon]:hidden font-mono">
                <span>BUFFER: 512</span>
                <span className="text-accent">LATENCY: 4ms</span>
              </div>
              <div className="px-3 pb-4 group-data-[collapsible=icon]:hidden">
                <div className="h-1 w-full bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-accent w-[24%] rounded-full"></div>
                </div>
              </div>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
