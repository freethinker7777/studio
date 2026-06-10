
"use client";

import React, { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuth, useFirestore, useCollection } from "@/firebase";
import { collection, query, orderBy, deleteDoc, doc } from "firebase/firestore";
import { WaveformViewer } from "../audio/waveform-viewer";
import { useToast } from "@/hooks/use-toast";
import { useWorkstation } from "../morpho-shell";
import { 
  Search, 
  FolderOpen, 
  Download, 
  Music2, 
  Grid3X3, 
  List,
  Mic2,
  Sparkles,
  Play,
  Trash2,
  Layers,
  Scissors
} from "lucide-react";

export function LibraryView() {
  const { user } = useAuth();
  const db = useFirestore();
  const { toast } = useToast();
  const { setSelectedSample, setActiveWindow } = useWorkstation();
  const [searchTerm, setSearchTerm] = useState("");

  const samplesQuery = useMemo(() => {
    if (!db || !user) return null;
    return query(
      collection(db, "users", user.uid, "samples"),
      orderBy("createdAt", "desc")
    );
  }, [db, user]);

  const { data: cloudSamples, loading } = useCollection(samplesQuery);

  const filteredSamples = useMemo(() => {
    if (!cloudSamples) return [];
    return cloudSamples.filter(s => 
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.type.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [cloudSamples, searchTerm]);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!db || !user) return;
    try {
      await deleteDoc(doc(db, "users", user.uid, "samples", id));
      toast({
        title: "Sample Removed",
        description: "The audio sample has been deleted from your cloud library.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Delete Failed",
        description: "Could not remove the sample. Check your permissions.",
      });
    }
  };

  const handleEdit = (sample: any) => {
    setSelectedSample(sample);
    setActiveWindow("production");
    toast({
      title: "Sample Loaded",
      description: `"${sample.name}" sent to Wave Sampler for editing.`,
    });
  };

  return (
    <div className="flex flex-col gap-6 h-full animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold">Universal Cloud Library</h2>
          <p className="text-muted-foreground">Professional high-definition sample management with real-time sync.</p>
        </div>
        <div className="flex gap-2">
          <Button className="bg-primary text-primary-foreground font-bold gap-2 h-11 px-6 shadow-[0_0_15px_rgba(140,102,255,0.3)]">
            <Download className="w-4 h-4" /> IMPORT AUDIO
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1">
        <div className="lg:col-span-1 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              className="pl-10 bg-secondary/30 border-white/5 h-11" 
              placeholder="Search library..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <Card className="glass-panel p-2 bg-secondary/5 border-white/5">
            <div className="space-y-1">
              {[
                { label: 'All Audio', icon: FolderOpen },
                { label: 'Isolated Vocals', icon: Mic2 },
                { label: 'Neural Stems', icon: Sparkles },
                { label: 'Hardware Loops', icon: Music2 },
                { label: 'Drum Samples', icon: Layers }
              ].map(cat => (
                <Button key={cat.label} variant="ghost" className="w-full justify-start text-[10px] font-bold uppercase tracking-widest gap-3 h-10 hover:bg-primary/10 hover:text-primary transition-all">
                  <cat.icon className="w-4 h-4 opacity-50" />
                  {cat.label}
                </Button>
              ))}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-3">
          <Card className="glass-panel h-full flex flex-col bg-card/40 border-white/5 shadow-2xl overflow-hidden">
            <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/5">
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-lg bg-primary/20 text-primary">
                  <FolderOpen className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest font-mono">
                  /cloud/{user?.uid.substring(0, 8) || 'anonymous'}/library
                </span>
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground"><List className="w-4 h-4" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-primary bg-primary/10 border border-primary/20"><Grid3X3 className="w-4 h-4" /></Button>
              </div>
            </div>

            <div className="flex-1 overflow-auto custom-scrollbar">
              {loading ? (
                <div className="flex flex-col items-center justify-center h-80 gap-4">
                  <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                  <span className="text-[10px] font-mono text-muted-foreground uppercase animate-pulse">Synchronizing Universal Library...</span>
                </div>
              ) : filteredSamples.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-80 text-muted-foreground bg-white/[0.01]">
                  <Music2 className="w-16 h-16 mb-4 opacity-10" />
                  <p className="text-sm font-bold uppercase tracking-widest opacity-30">No Samples Found</p>
                  <p className="text-xs mt-2 opacity-20">Process some audio in the Neural Lab to populate your library.</p>
                </div>
              ) : (
                <div className="divide-y divide-white/5">
                  {filteredSamples.map((sample: any) => (
                    <div key={sample.id} className="group flex items-center p-6 gap-6 hover:bg-white/5 transition-all cursor-pointer" onClick={() => handleEdit(sample)}>
                      <div className="w-12 h-12 rounded-xl bg-secondary/50 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                        {sample.type === 'vocal' ? <Mic2 className="w-6 h-6 text-primary" /> : <Music2 className="w-6 h-6 text-accent" />}
                      </div>
                      
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-bold tracking-tight">{sample.name}</span>
                            <span className="px-1.5 py-0.5 rounded-[4px] text-[8px] bg-white/5 text-muted-foreground font-mono uppercase border border-white/5 group-hover:border-primary/20 group-hover:text-primary transition-colors">
                              {sample.type}
                            </span>
                          </div>
                          <span className="text-[9px] text-muted-foreground font-mono uppercase">
                            {sample.createdAt?.toDate ? sample.createdAt.toDate().toLocaleDateString() : 'SYNCING...'}
                          </span>
                        </div>
                        
                        <div className="h-10 w-full opacity-60 group-hover:opacity-100 transition-opacity">
                          <WaveformViewer 
                            audioDataUri={sample.audioData} 
                            color={sample.type === 'vocal' ? "hsl(var(--primary))" : "hsl(var(--accent))"} 
                            height={40} 
                          />
                        </div>
                      </div>

                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="icon" className="h-9 w-9 text-accent hover:bg-accent/10" title="Edit in Sampler">
                          <Scissors className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-9 w-9 text-primary hover:bg-primary/10">
                          <Play className="w-4 h-4 fill-current" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-9 w-9 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                          onClick={(e) => handleDelete(sample.id, e)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
