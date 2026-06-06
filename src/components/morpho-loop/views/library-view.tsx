"use client";

import React from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, FolderOpen, Download, Music2, Filter, Grid3X3, List } from "lucide-react";

export function LibraryView() {
  const samples = [
    { name: "Deep_Techno_Kick_01", type: "WAV", size: "1.2 MB", category: "Drums" },
    { name: "Neon_Pad_Evolution", type: "FLAC", size: "12.4 MB", category: "Synth" },
    { name: "Glitch_Vocal_Chop_Am", type: "OGG", size: "2.1 MB", category: "Vocal" },
    { name: "Cinematic_Perc_Ensemble", type: "WAV", size: "45.0 MB", category: "Perc" },
    { name: "Sub_Atomic_Bass_C", type: "MP3", size: "0.8 MB", category: "Bass" },
    { name: "LoFi_Piano_Nostalgia", type: "WAV", size: "8.5 MB", category: "Keys" },
  ];

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-headline font-bold">Universal Library</h2>
          <p className="text-muted-foreground">High-definition sample management and cloud sync</p>
        </div>
        <div className="flex gap-2">
          <Button className="bg-primary text-primary-foreground gap-2">
            <Download className="w-4 h-4" /> Import Audio
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1">
        <div className="lg:col-span-1 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input className="pl-10 bg-secondary/50 border-white/5" placeholder="Search samples..." />
          </div>
          
          <Card className="glass-panel p-2">
            <div className="space-y-1">
              {['All Samples', 'Drums', 'Synth', 'Vocal', 'FX', 'Loops'].map(cat => (
                <Button key={cat} variant="ghost" className="w-full justify-start text-xs font-bold uppercase tracking-wider">
                  {cat}
                </Button>
              ))}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-3">
          <Card className="glass-panel h-full flex flex-col">
            <div className="p-4 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FolderOpen className="w-4 h-4 text-primary" />
                <span className="text-sm font-bold">Cloud_Samples / Session_01</span>
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8"><List className="w-4 h-4" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-primary"><Grid3X3 className="w-4 h-4" /></Button>
              </div>
            </div>

            <div className="flex-1 overflow-auto">
              <table className="w-full text-left">
                <thead className="sticky top-0 bg-card z-10 border-b border-white/5">
                  <tr className="text-[10px] font-bold text-muted-foreground uppercase">
                    <th className="px-6 py-3">File Name</th>
                    <th className="px-4 py-3">Format</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3 text-right">Size</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {samples.map((sample, i) => (
                    <tr key={i} className="group hover:bg-white/5 transition-colors cursor-pointer">
                      <td className="px-6 py-4 flex items-center gap-3">
                        <Music2 className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                        <span className="text-sm font-medium">{sample.name}</span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="px-1.5 py-0.5 rounded text-[10px] bg-secondary text-muted-foreground font-mono">
                          {sample.type}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-sm text-muted-foreground">{sample.category}</td>
                      <td className="px-4 py-4 text-right text-sm font-mono text-muted-foreground">{sample.size}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
