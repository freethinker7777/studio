"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Music, 
  Mic2, 
  Save, 
  Layers, 
  Disc, 
  Activity,
  Zap,
  RefreshCcw,
  Piano,
  ArrowRight,
  LayoutGrid
} from "lucide-react";
import { isolateStems } from "@/ai/flows/isolate-stems";
import { WaveformViewer } from "../audio/waveform-viewer";
import { useAuth, useFirestore } from "@/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { cn } from "@/lib/utils";
import { useWorkstation, type SessionStem } from "../morpho-shell";

export function StemSeparator() {
  const { setSessionStems, setActiveWindow, projectSource, setSelectedSample } = useWorkstation();
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stems, setStems] = useState<any>(null);
  
  const { user } = useAuth();
  const db = useFirestore();
  const { toast } = useToast();

  const processStems = async () => {
    if (!projectSource) {
      toast({ variant: "destructive", title: "No Sound", description: "Please add a sound first." });
      return;
    };
    setIsProcessing(true);
    setProgress(5);
    try {
      const interval = setInterval(() => setProgress(p => {
        if (p >= 95) return p;
        return p + Math.random() * 8;
      }), 450);
      
      const result = await isolateStems({ audioDataUri: projectSource });
      
      clearInterval(interval);
      setProgress(100);
      setStems(result);

      const routedStems: SessionStem[] = [
        { id: 'vocals', name: 'Vocals', type: 'vocal', audioData: result.vocals, color: 'primary' },
        { id: 'drums', name: 'Drums', type: 'drums', audioData: result.drums, color: 'accent' },
        { id: 'bass', name: 'Bass', type: 'bass', audioData: result.bass, color: 'foreground' },
        { id: 'other', name: 'Music (Instrumental)', type: 'other', audioData: result.other, color: 'muted-foreground' },
      ];
      setSessionStems(routedStems);
      
      toast({ 
        title: "Instruments Separated!", 
        description: "Tracks have been routed to the Studio Mixer and Arrangement Canvas." 
      });
    } catch (err: any) {
      toast({ 
        variant: "destructive", 
        title: "Split Error", 
        description: "The AI is having trouble separating this sound." 
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const saveStem = async (type: string, data: string) => {
    if (!user || !db) return;
    try {
      await addDoc(collection(db, "users", user.uid, "samples"), {
        name: `Isolated ${type.toUpperCase()}`,
        userId: user.uid,
        audioData: data,
        type: type === 'vocals' ? 'vocal' : 'instrumental',
        category: type,
        bpm: stems?.analysis?.bpm || 120,
        key: stems?.analysis?.key || "C Major",
        createdAt: serverTimestamp(),
      });
      toast({ title: "Saved!", description: `The ${type} track is now in your collection.` });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Save Error", description: "Could not save this instrument." });
    }
  };

  const sendToArchitect = (type: string, data: string) => {
    setSelectedSample({
      id: type,
      name: `Isolated ${type}`,
      audioData: data,
      type: type === 'vocals' ? 'vocal' : 'instrumental',
      category: type,
      bpm: stems?.analysis?.bpm || 124,
      key: stems?.analysis?.key || "Am"
    });
    toast({ title: "Dispatching Stem", description: `Routing isolated ${type} to Beat Architect...` });
    setActiveWindow('production');
  };

  return (
    <Card className="glass-panel border-white/15 bg-white/[0.01] rounded-[4.5rem] overflow-hidden shadow-2xl transition-all duration-700 hover:border-primary/40">
      <CardHeader className="p-8 md:p-20 pb-12 bg-gradient-to-b from-white/[0.05] to-transparent">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-6 mb-2">
               <Layers className="w-14 h-14 text-primary neon-pulse" />
               <Badge variant="outline" className="bg-primary/15 text-primary border-primary/25 text-[12px] font-black tracking-[0.5em] px-10 py-4 rounded-full uppercase">Neural Instrument Splitter</Badge>
            </div>
            <CardTitle className="text-5xl md:text-7xl font-headline font-black tracking-tighter uppercase italic leading-none">Split Instruments</CardTitle>
            <CardDescription className="text-muted-foreground font-medium text-xl md:text-2xl max-w-2xl leading-relaxed">
              World-class separation. Isolate Vocals, Drums, Bass, and Melodic elements. Stems are routed to the **Mixer** and **Arrangement** automatically.
            </CardDescription>
          </div>
          
          <div className="flex items-center gap-10">
             {stems && (
               <div className="flex gap-4">
                 <Button 
                  onClick={() => setActiveWindow('mixing')}
                  className="h-20 px-10 bg-accent text-accent-foreground font-black text-xl rounded-full gap-4 hover:scale-105 transition-all shadow-glow-accent"
                 >
                   <ArrowRight className="w-8 h-8" />
                   Mixer
                 </Button>
                 <Button 
                  variant="outline"
                  onClick={() => setActiveWindow('production')}
                  className="h-20 px-10 border-white/10 text-foreground font-black text-xl rounded-full gap-4 hover:bg-white/5 transition-all"
                 >
                   <LayoutGrid className="w-8 h-8" />
                   Arrange
                 </Button>
               </div>
             )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-8 md:p-20 pt-0 space-y-16">
        {!projectSource ? (
          <div className="p-20 border-2 border-dashed border-white/10 rounded-[4rem] text-center space-y-8 bg-white/[0.02]">
             <div className="w-24 h-24 rounded-full bg-white/5 mx-auto flex items-center justify-center opacity-30">
                <Music className="w-10 h-10" />
             </div>
             <p className="text-2xl font-black uppercase tracking-widest opacity-40">No Sound Loaded</p>
             <Button onClick={() => setActiveWindow('production')} variant="outline" className="rounded-full h-14 px-10">Add a Sound First</Button>
          </div>
        ) : (
          <div className="space-y-16">
            {isProcessing ? (
              <div className="space-y-12 px-10 md:px-20 py-16 md:py-24 bg-white/[0.03] rounded-[4rem] border border-white/15 animate-float shadow-2xl">
                <div className="flex justify-between items-center text-[16px] font-black uppercase tracking-[0.6em] text-primary">
                  <span className="flex items-center gap-8">
                    <RefreshCcw className="w-8 h-8 animate-spin" />
                    Neural Splitting...
                  </span>
                  <span className="font-mono text-4xl neon-text-primary">{Math.floor(progress)}%</span>
                </div>
                <Progress value={progress} className="h-6 bg-white/10 rounded-full" />
              </div>
            ) : !stems ? (
              <div className="flex justify-center">
                <Button 
                  onClick={processStems} 
                  className="w-full max-w-5xl h-32 md:h-36 text-4xl md:text-5xl font-black bg-primary text-primary-foreground hover:scale-[1.03] transition-all shadow-glow-primary rounded-[3.5rem] gap-10 group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  <Zap className="w-12 h-12 md:w-14 md:h-14 fill-current group-hover:animate-bounce" />
                  SPLIT INSTRUMENTS
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 animate-in fade-in slide-in-from-bottom-12 duration-1000">
                {[
                  { id: 'vocals', label: 'Vocals', icon: Mic2, color: 'primary', data: stems.vocals },
                  { id: 'drums', label: 'Drums', icon: Disc, color: 'accent', data: stems.drums },
                  { id: 'bass', label: 'Bass', icon: Activity, color: 'foreground', data: stems.bass },
                  { id: 'other', label: 'Music', icon: Piano, color: 'muted-foreground', data: stems.other },
                ].map((stem) => (
                  <Card key={stem.id} className="bg-white/5 border-white/15 hover:border-white/40 transition-all duration-500 group rounded-[4rem] overflow-hidden shadow-2xl relative">
                    <CardHeader className="p-10 pb-6 relative z-10">
                      <div className="flex items-center justify-between mb-8">
                        <div className={cn(
                          "p-8 rounded-[2rem] bg-black/70 border border-white/10 group-hover:scale-110 transition-transform", 
                          stem.color === 'primary' ? 'text-primary' : (stem.color === 'accent' ? 'text-accent' : 'text-foreground')
                        )}>
                          <stem.icon className="w-10 h-10" />
                        </div>
                        <div className="flex flex-col gap-3">
                           <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-14 w-14 hover:bg-white/15 rounded-full"
                            onClick={() => saveStem(stem.id, stem.data)}
                          >
                            <Save className="w-6 h-6" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-14 w-14 hover:bg-accent/20 text-accent rounded-full border border-accent/10"
                            onClick={() => sendToArchitect(stem.id, stem.data)}
                            title="Send to Beat Architect"
                          >
                            <LayoutGrid className="w-6 h-6" />
                          </Button>
                        </div>
                      </div>
                      <span className="text-[14px] font-black uppercase tracking-[0.5em] text-muted-foreground">{stem.label}</span>
                    </CardHeader>
                    <CardContent className="p-10 pt-0 relative z-10">
                      <div className="rounded-[2.5rem] overflow-hidden bg-black/70 border border-white/10 p-2">
                        <WaveformViewer 
                          audioDataUri={stem.data} 
                          height={100} 
                          color={`hsl(var(--${stem.color}))`} 
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}