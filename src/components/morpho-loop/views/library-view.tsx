
"use client";

import React, { useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuth, useFirestore, useCollection } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { WaveformViewer } from "../audio/waveform-viewer";
import { 
  Search, 
  FolderOpen, 
  Download, 
  Music2, 
  Filter, 
  Grid3X3, 
  List,
  Mic2,
  Layers,
  Sparkles,
  Play
} from "lucide-react";

export function LibraryView() {
  const { user } = useAuth();
  const db = useFirestore();

  const samplesQuery = useMemo(() => {
    if (!db || !user) return null;
    return query(
      collection(db, "users", user.uid, "samples"),
      orderBy("createdAt", "desc")
    );
  }, [db, user]);

  const { data: cloudSamples, loading } = useCollection(samplesQuery);

  const [searchTerm, setSearchTerm] = React.useState("");

  const filteredSamples = useMemo(() => {
    if (!cloudSamples) return [];
    return cloudSamples.filter(s => 
      s.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [cloudSamples, searchTerm]);

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-headline font-bold">Universal Library</h2>
          <p className="text-muted-foreground">High-definition sample management and neural cloud sync</p>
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
            <Input 
              className="pl-10 bg-secondary/50 border-white/5" 
              placeholder="Search library..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <Card className="glass-panel p-2">
            <div className="space-y-1">
              {[
                { label: 'All Samples', icon: FolderOpen },
                { label: 'Vocals', icon: Mic2 },
                { label: 'Drums', icon: Layers },
                { label: 'AI Stems', icon: Sparkles },
                { label: 'Loops', icon: Music2 }
              ].map(cat => (
                <Button key={cat.label} variant="ghost" className="w-full justify-start text-xs font-bold uppercase tracking-wider gap-3">
                  <cat.icon className="w-4 h-4 text-muted-foreground" />
                  {cat.label}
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
                <span className="text-sm font-bold">Cloud_Samples / {user?.displayName || 'User'}_Library</span>
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8"><List className="w-4 h-4" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-primary"><Grid3X3 className="w-4 h-4" /></Button>
              </div>
            </div>

            <div className="flex-1 overflow-auto">
              {loading ? (
                <div className="flex items-center justify-center h-64">
                  <span className="text-xs font-mono animate-pulse">Syncing Library...</span>
                </div>
              ) : filteredSamples.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
                  <Music2 className="w-12 h-12 mb-2 opacity-20" />
                  <p className="text-sm">No samples found. Process some audio in Neural Tools!</p>
                </div>
              ) : (
                <table className="w-full text-left">
                  <thead className="sticky top-0 bg-card z-10 border-b border-white/5">
                    <tr className="text-[10px] font-bold text-muted-foreground uppercase">
                      <th className="px-6 py-3">Source & Waveform</th>
                      <th className="px-4 py-3">Type</th>
                      <th className="px-4 py-3">Created</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredSamples.map((sample: any) => (
                      <tr key={sample.id} className="group hover:bg-white/5 transition-colors cursor-pointer">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg bg-secondary/50 flex items-center justify-center">
                              {sample.type === 'vocal' ? <Mic2 className="w-5 h-5 text-primary" /> : <Music2 className="w-5 h-5 text-accent" />}
                            </div>
                            <div className="flex-1 space-y-2">
                              <span className="text-sm font-bold block">{sample.name}</span>
                              <div className="h-8 w-48 opacity-50">
                                <WaveformViewer 
                                  audioDataUri={sample.audioData} 
                                  color={sample.type === 'vocal' ? "hsl(var(--primary))" : "hsl(var(--accent))"} 
                                  height={32} 
                                />
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <span className="px-1.5 py-0.5 rounded text-[10px] bg-secondary text-muted-foreground font-mono uppercase">
                            {sample.type}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-xs text-muted-foreground">
                          {sample.createdAt?.toDate().toLocaleDateString()}
                        </td>
                        <td className="px-4 py-4 text-right">
                          <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary">
                            <Play className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
