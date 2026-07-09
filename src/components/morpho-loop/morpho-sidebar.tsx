
"use client";

import React from "react";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuItem, 
  SidebarMenuButton, 
  SidebarGroup 
} from "@/components/ui/sidebar";
import { 
  Music, 
  SlidersHorizontal, 
  Zap, 
  Library, 
  Sparkles,
  LayoutGrid,
  Activity,
  Wand2,
  HelpCircle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { WorkstationWindow, useWorkstation } from "./morpho-shell";

interface MorphoSidebarProps {
  activeWindow: WorkstationWindow;
  setActiveWindow: (window: WorkstationWindow) => void;
}

export function MorphoSidebar({ activeWindow, setActiveWindow }: MorphoSidebarProps) {
  const { isRecording, effortlessMode } = useWorkstation();

  const windows = [
    { id: "production", label: "Create", icon: Wand2, description: "AI Tools & Generators" },
    { id: "performance", label: "Play", icon: LayoutGrid, description: "Freestyle MPC Pads" },
    { id: "mixing", label: "Mix", icon: SlidersHorizontal, description: "Balance & Clean Sound" },
    { id: "mastering", label: "Finish", icon: Zap, description: "Final Pro Polish" },
  ];

  return (
    <Sidebar collapsible="icon" className="border-r border-white/5 bg-card/50">
      <SidebarHeader className="h-20 flex items-center px-6 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-[0_0_20px_rgba(140,102,255,0.4)]">
            <Sparkles className="text-primary-foreground w-6 h-6" />
          </div>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="font-headline font-bold text-lg tracking-tighter leading-none uppercase italic">
              MORPHO<span className="text-primary">LOOP</span>
            </span>
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-black">Pro AI Studio</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarGroup>
          <SidebarMenu className="gap-2">
            {windows.map((win) => (
              <SidebarMenuItem key={win.id}>
                <SidebarMenuButton 
                  onClick={() => setActiveWindow(win.id as WorkstationWindow)}
                  isActive={activeWindow === win.id}
                  tooltip={win.label}
                  className={cn(
                    "h-14 transition-all duration-300 rounded-xl border border-transparent px-4",
                    activeWindow === win.id 
                      ? "bg-primary/10 text-primary border-primary/20 shadow-lg" 
                      : "hover:bg-white/5",
                    win.id === "performance" && isRecording && "border-destructive/40 bg-destructive/5"
                  )}
                >
                  <win.icon className={cn("w-5 h-5", activeWindow === win.id && "animate-pulse")} />
                  <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                    <span className="font-black text-sm uppercase tracking-tight">{win.label}</span>
                    <span className="text-[10px] text-muted-foreground leading-none">{win.description}</span>
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup className="mt-4">
          <SidebarMenu className="gap-2">
            <SidebarMenuItem>
              <SidebarMenuButton 
                onClick={() => setActiveWindow("library")}
                isActive={activeWindow === "library"}
                tooltip="Your Sounds"
                className={cn(
                  "h-12 rounded-xl transition-all border border-transparent px-4",
                  activeWindow === "library" && "bg-accent/10 text-accent border-accent/20 shadow-glow-accent"
                )}
              >
                <Library className="w-5 h-5" />
                <span className="font-black text-sm uppercase group-data-[collapsible=icon]:hidden">My Collection</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            
            <SidebarMenuItem>
              <SidebarMenuButton 
                onClick={() => setActiveWindow("guide")}
                isActive={activeWindow === "guide"}
                tooltip="How it Works"
                className={cn(
                  "h-12 rounded-xl transition-all border border-transparent px-4",
                  activeWindow === "guide" && "bg-white/10 text-foreground border-white/20"
                )}
              >
                <HelpCircle className="w-5 h-5" />
                <span className="font-black text-sm uppercase group-data-[collapsible=icon]:hidden">Quick Guide</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <div className="px-4 py-4 bg-white/5 rounded-2xl border border-white/5 group-data-[collapsible=icon]:hidden space-y-4">
             <div className="space-y-2">
               <div className="flex items-center justify-between">
                 <span className="text-[10px] font-black text-muted-foreground uppercase">AI Effortless Mode</span>
                 <span className={cn("text-[10px] font-mono font-bold", effortlessMode ? "text-accent" : "text-muted-foreground")}>
                   {effortlessMode ? "ACTIVE" : "OFF"}
                 </span>
               </div>
               <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                  <div className={cn("h-full transition-all duration-1000 rounded-full shadow-[0_0_10px_rgba(102,153,255,0.5)]", effortlessMode ? "bg-accent w-full" : "bg-white/10 w-0")}></div>
               </div>
             </div>
             
             <div className="flex items-center gap-3">
                <Activity className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-[10px] font-black uppercase text-primary tracking-widest">Neural Engine Sync</span>
             </div>
          </div>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
