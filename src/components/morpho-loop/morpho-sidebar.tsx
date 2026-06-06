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
  LayoutGrid, 
  Sparkles, 
  SlidersHorizontal, 
  Library, 
  Music, 
  Activity,
  Mic2,
  Cpu
} from "lucide-react";
import { cn } from "@/lib/utils";

interface MorphoSidebarProps {
  activeView: string;
  setActiveView: (view: any) => void;
}

export function MorphoSidebar({ activeView, setActiveView }: MorphoSidebarProps) {
  const navItems = [
    { id: "sequencer", label: "MPC Sequencer", icon: LayoutGrid },
    { id: "canvas", label: "Production Canvas", icon: Music },
    { id: "ai-tools", label: "Neural Tools", icon: Cpu },
    { id: "mixer", label: "Studio Mixer", icon: SlidersHorizontal },
    { id: "library", label: "Sample Library", icon: Library },
  ];

  return (
    <Sidebar collapsible="icon" className="border-r border-white/5 bg-card/50">
      <SidebarHeader className="h-16 flex items-center px-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Activity className="text-primary-foreground w-5 h-5" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tighter group-data-[collapsible=icon]:hidden">
            MORPHO<span className="text-primary">LOOP</span>
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden">Workstation</SidebarGroupLabel>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.id}>
                <SidebarMenuButton 
                  onClick={() => setActiveView(item.id)}
                  isActive={activeView === item.id}
                  tooltip={item.label}
                  className={cn(
                    "h-10 transition-all duration-200",
                    activeView === item.id && "bg-primary/10 text-primary"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium group-data-[collapsible=icon]:hidden">{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden">Current Session</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <div className="px-3 py-2 flex items-center justify-between text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
                <span>CPU Load</span>
                <span className="text-accent font-mono">12%</span>
              </div>
              <div className="px-3 pb-4 group-data-[collapsible=icon]:hidden">
                <div className="h-1 w-full bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-accent w-[12%] rounded-full shadow-[0_0_8px_hsl(var(--accent))]"></div>
                </div>
              </div>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
