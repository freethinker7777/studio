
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
  Scissors,
  ArrowUpRight,
  Database
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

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
        title: "DNA Purged",
        description: "Musical intelligence has been removed from universal cloud.",
      });
    } catch (error) {
      toast({ variant: "destructive", title: "Cloud Fault", description: "Could not remove sample." });
    }
  };

  const handleSendToPerformance = (sample: any, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedSample(sample);
    setActiveWindow("performance");
    toast({
      title: "Sample Dispatched",
      description: `"${sample.name}" loaded into Performance Hub.`,
    });
  };

  return (
    <div className="flex flex-col gap-10 h-full max-w-7xl mx-auto px-4 animate-in fade-in duration-1000 pb-32">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 py-10 border-b border-white/10">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
             <div className="w-3.5 h-3.5 rounded-full bg-primary neon-pulse" />
             <span className="text-[12px] font-black uppercase tracking-[0.6em] text-primary">Universal DNA Storage</span>
          </div>
          <h2 className="text-8xl font-headline font-black tracking-tighter uppercase italic leading-none">
            Samples<span className="text-accent neon-text-accent">Input</span>
          </h2>
          <p className="text-muted-foreground text-2xl font-medium tracking-tight max-w-3xl">
            Professional high-definition inventory. Your centralized repository for master sources, neural stems, and performance DNA.
          </p>
        </div>
        
        <div className="flex gap-6">
           <div className="glass-panel px-12 py-8 rounded-[3.5rem] flex items-center gap-8 border-white/20 shadow-2xl">
              <Database className="w-10 h-10 text-accent" />
              <div className="flex flex-col">
                 <span className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.3em] mb-1">Cloud Capacity</span>
                 <span className="text-2xl font-black font-mono neon-text-accent tracking-tighter">Unlimited HD</span>
              </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 flex-1">
        <div className="lg:col-span-1 space-y-8">
          <div className="relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground group-focus-within:text-accent transition-colors" />
            <Input 
              className="pl-16 bg-white/[0.03] border-white/10 h-20 rounded-3xl text-xl font-bold focus:ring-accent/40" 
              placeholder="Filter DNA..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <Card className="glass-panel p-4 bg-white/[0.02] border-white/10 rounded-[3rem]">
            <div className="space-y-2">
              {[
                { label: 'All Audio DNA', icon: FolderOpen },
                { label: 'Master Sources', icon: Database },
                { label: 'Neural Stems', icon: Sparkles },
                { label: 'Performance DNA', icon: Music2 },
                { label: 'Hardware Chops', icon: Scissors }
              ].map(cat => (
                <Button key={cat.label} variant="ghost" className="w-full justify-start text-[11px] font-black uppercase tracking-[0.3em] gap-5 h-16 rounded-2xl hover:bg-primary/10 hover:text-primary transition-all">
                  <cat.icon className="w-5 h-5 opacity-50" />
                  {cat.label}
                </Button>
              ))}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-3">
          <Card className="glass-panel h-full flex flex-col bg-black/40 border-white/10 rounded-[4rem] shadow-3xl overflow-hidden min-h-[600px]">
            <div className="p-8 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
              <div className="flex items-center gap-5">
                <div className="p-3 rounded-2xl bg-accent/20 text-accent">
                  <Database className="w-6 h-6" />
                </div>
                <span className="text-sm font-black uppercase tracking-widest font-mono opacity-60">
                  /cloud/{user?.uid.substring(0, 12) || 'anonymous'}/inventory
                </span>
              </div>
              <div className="flex gap-4">
                <Button variant="ghost" size="icon" className="h-12 w-12 rounded-xl text-muted-foreground"><List className="w-6 h-6" /></Button>
                <Button variant="ghost" size="icon" className="h-12 w-12 rounded-xl text-primary bg-primary/10 border border-primary/20"><Grid3X3 className="w-6 h-6" /></Button>
              </div>
            </div>

            <div className="flex-1 overflow-auto custom-scrollbar p-8">
              {loading ? (
                <div className="flex flex-col items-center justify-center h-[400px] gap-8">
                  <RefreshCcw className="w-16 h-16 text-primary animate-spin" />
                  <span className="text-[12px] font-black uppercase tracking-[0.5em] text-primary animate-pulse">Synchronizing Neural Inventory...</span>
                </div>
              ) : filteredSamples.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-[400px] text-muted-foreground">
                  <div className="w-32 h-32 rounded-full bg-white/[0.02] flex items-center justify-center mb-8 border border-white/5">
                    <Database className="w-12 h-12 opacity-10" />
                  </div>
                  <p className="text-2xl font-black uppercase tracking-tighter opacity-30">Inventory Empty</p>
                  <p className="text-lg mt-4 opacity-20 font-medium">Import sources to populate your universal DNA cloud.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6">
                  {filteredSamples.map((sample: any) => (
                    <div 
                      key={sample.id} 
                      className="group flex items-center p-8 gap-10 bg-white/[0.02] border border-white/5 rounded-[3rem] hover:bg-white/[0.04] hover:border-accent/40 transition-all cursor-pointer relative overflow-hidden"
                      onClick={() => {setSelectedSample(sample); setActiveWindow("production");}}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      
                      <div className="w-20 h-20 rounded-3xl bg-secondary/50 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform border border-white/5 relative z-10">
                        {sample.type === 'vocal' ? <Mic2 className="w-10 h-10 text-primary" /> : <Music2 className="w-10 h-10 text-accent" />}
                      </div>
                      
                      <div className="flex-1 space-y-5 relative z-10">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <span className="text-2xl font-black uppercase italic tracking-tighter">{sample.name}</span>
                            <Badge variant="outline" className="px-4 py-1 text-[10px] font-black bg-white/5 text-muted-foreground uppercase border-white/10 group-hover:border-accent/40 group-hover:text-accent transition-colors">
                              {sample.type}
                            </Badge>
                          </div>
                          <span className="text-[11px] text-muted-foreground font-mono font-bold uppercase opacity-50">
                            {sample.createdAt?.toDate ? sample.createdAt.toDate().toLocaleDateString() : 'REAL-TIME SYNC'}
                          </span>
                        </div>
                        
                        <div className="h-16 w-full opacity-40 group-hover:opacity-100 transition-opacity rounded-2xl overflow-hidden bg-black/40 p-2 shadow-inner border border-white/5">
                          <WaveformViewer 
                            audioDataUri={sample.audioData} 
                            color={sample.type === 'vocal' ? "hsl(var(--primary))" : "hsl(var(--accent))"} 
                            height={40} 
                          />
                        </div>
                      </div>

                      <div className="flex gap-4 relative z-10 opacity-0 group-hover:opacity-100 transition-all translate-x-10 group-hover:translate-x-0">
                        <Button 
                          variant="ghost" 
                          size="lg" 
                          onClick={(e) => handleSendToPerformance(sample, e)}
                          className="h-16 px-8 rounded-2xl bg-accent text-accent-foreground font-black uppercase gap-3 shadow-glow-accent"
                        >
                          <ArrowUpRight className="w-6 h-6" />
                          Perform
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-16 w-16 rounded-2xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all"
                          onClick={(e) => handleDelete(sample.id, e)}
                        >
                          <Trash2 className="w-6 h-6" />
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
