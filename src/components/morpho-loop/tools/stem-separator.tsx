"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Music, 
  Mic2, 
  Save, 
  Upload, 
  Layers, 
  Disc, 
  Activity,
  Zap,
  RefreshCcw,
  Trash2,
  Waves,
  Sparkles
} from "lucide-react";
import { isolateStems } from "@/ai/flows/isolate-stems";
import { WaveformViewer } from "../audio/waveform-viewer";
import { useAuth, useFirestore } from "@/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { cn } from "@/lib/utils";

export function StemSeparator() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stems, setStems] = useState<any>(null);
  const [originalUri, setOriginalUri] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  
  const { user } = useAuth();
  const db = useFirestore();
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFileName(selectedFile.name.split('.')[0]);
      const reader = new FileReader();
      reader.onload = (e) => setOriginalUri(e.target?.result as string);
      reader.readAsDataURL(selectedFile);
    }
  };

  const processStems = async () => {
    if (!originalUri) return;
    setIsProcessing(true);
    setProgress(5);
    try {
      const interval = setInterval(() => setProgress(p => {
        if (p >= 95) return p;
        return p + Math.random() * 8;
      }), 450);
      
      const result = await isolateStems({ audioDataUri: originalUri });
      
      clearInterval(interval);
      setProgress(100);
      setStems(result);
      
      toast({ 
        title: "Neural Isolation Complete", 
        description: "Spectral harmonics deconstructed into professional studio stems." 
      });
    } catch (err: any) {
      toast({ 
        variant: "destructive", 
        title: "Isolation Bottleneck", 
        description: "The neural engine encountered an unexpected pattern conflict." 
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const saveStem = async (type: string, data: string) => {
    if (!user || !db) return;
    try {
      await addDoc(collection(db, "users", user.uid, "samples"), {
        name: `${fileName} (${type.toUpperCase()})`,
        userId: user.uid,
        audioData: data,
        type: type === 'vocals' ? 'vocal' : 'instrumental',
        category: type,
        bpm: stems?.analysis?.bpm || 120,
        key: stems?.analysis?.key || "C Major",
        createdAt: serverTimestamp(),
      });
      toast({ title: "Stem Committed", description: `${type.toUpperCase()} DNA secured in Universal Cloud Library.` });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Sync Failure", description: "Failed to secure neural stem in cloud." });
    }
  };

  return (
    <Card className="glass-panel border-white/15 bg-white/[0.01] rounded-[4.5rem] overflow-hidden shadow-[0_60px_150px_rgba(0,0,0,0.8)] transition-all duration-700 hover:border-primary/40">
      <CardHeader className="p-20 pb-12 bg-gradient-to-b from-white/[0.05] to-transparent">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-6 mb-2">
               <Layers className="w-14 h-14 text-primary neon-pulse" />
               <Badge variant="outline" className="bg-primary/15 text-primary border-primary/25 text-[12px] font-black tracking-[0.5em] px-10 py-4 rounded-full uppercase">Spectral Isolation Lab</Badge>
            </div>
            <CardTitle className="text-7xl font-headline font-black tracking-tighter uppercase italic">Stem Separator</CardTitle>
            <CardDescription className="text-muted-foreground font-medium text-2xl max-w-2xl leading-relaxed">
              Studio-grade neural deconstruction. Extract precise vocals, drums, and instruments with 32-bit float fidelity.
            </CardDescription>
          </div>
          
          <div className="flex items-center gap-10">
             {stems && (
               <div className="flex gap-10 p-10 rounded-[3.5rem] bg-black/60 border border-white/15 shadow-[0_30px_100px_rgba(0,0,0,0.6)] backdrop-blur-3xl animate-in zoom-in-95 duration-1000">
                  <div className="text-right flex flex-col justify-center">
                     <p className="text-[14px] font-black text-primary uppercase tracking-[0.4em] mb-1">{stems.analysis.bpm} BPM</p>
                     <p className="text-4xl font-black tracking-tighter uppercase italic neon-text-primary">{stems.analysis.key}</p>
                  </div>
                  <div className="w-px h-20 bg-white/25" />
                  <div className="flex flex-col justify-center">
                     <span className="text-[14px] font-black text-accent uppercase tracking-[0.4em] leading-none mb-2">{stems.analysis.genre}</span>
                     <span className="text-[13px] font-bold text-muted-foreground uppercase opacity-80 tracking-[0.3em] italic">{stems.analysis.mood}</span>
                  </div>
               </div>
             )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-20 pt-0 space-y-24">
        {!originalUri ? (
          <div className="group relative h-[550px] border-2 border-dashed border-white/15 rounded-[5.5rem] bg-white/[0.02] flex flex-col items-center justify-center gap-12 transition-all duration-700 hover:bg-white/[0.04] hover:border-primary/60 cursor-pointer overflow-hidden shadow-inner spectrum-grid">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/15 via-transparent to-accent/15 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="w-36 h-36 rounded-[4rem] bg-white/5 flex items-center justify-center group-hover:bg-primary/25 transition-all duration-700 shadow-2xl relative z-10 border border-white/15 group-hover:border-primary/50 group-hover:scale-110">
              <Upload className="w-18 h-18 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <div className="text-center px-24 relative z-10">
              <p className="text-5xl font-black uppercase tracking-tighter italic group-hover:neon-text-primary transition-all duration-700">Import Master Source</p>
              <p className="text-xl text-muted-foreground mt-8 max-w-md leading-relaxed font-medium mx-auto">
                De-mix any track with neural precision. Optimized for high-resolution vocal and rhythmic isolation.
              </p>
            </div>
            <Input type="file" accept="audio/*" className="absolute inset-0 opacity-0 cursor-pointer z-20" onChange={handleFileChange} />
          </div>
        ) : (
          <div className="space-y-24">
            <div className="p-20 bg-black/60 rounded-[6rem] border border-white/15 space-y-16 shadow-[0_50px_100px_rgba(0,0,0,0.7)] relative overflow-hidden transition-all duration-700 group hover:border-white/30">
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-10">
                   <div className="w-28 h-28 rounded-[3.5rem] bg-white/5 flex items-center justify-center border border-white/15 shadow-2xl transition-all duration-500 group-hover:scale-110">
                      <Music className="w-14 h-14 text-primary" />
                   </div>
                   <div className="space-y-3">
                      <h4 className="text-5xl font-black text-foreground uppercase italic tracking-wide neon-text-primary">{fileName}</h4>
                      <div className="flex gap-6">
                        <Badge variant="secondary" className="text-[12px] font-black px-6 py-2.5 bg-white/10 tracking-[0.3em] uppercase rounded-full border-white/10">Lossless 24-BIT</Badge>
                        <Badge variant="secondary" className="text-[12px] font-black px-6 py-2.5 bg-white/10 tracking-[0.3em] uppercase rounded-full border-white/10">Neural Aligned</Badge>
                      </div>
                   </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => {setOriginalUri(null); setStems(null);}} className="h-20 px-12 rounded-[2.5rem] text-[13px] font-black tracking-[0.3em] uppercase hover:bg-destructive/15 text-muted-foreground hover:text-destructive transition-all group/btn">
                  <Trash2 className="w-7 h-7 mr-5 group-hover/btn:animate-bounce" /> Discard
                </Button>
              </div>
              
              <div className="relative z-10 rounded-[4rem] overflow-hidden border border-white/10 bg-black/50 p-6 shadow-inner">
                <WaveformViewer audioDataUri={originalUri} color="hsl(var(--muted-foreground) / 0.6)" height={280} />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-r from-primary/15 via-transparent to-transparent opacity-50 pointer-events-none" />
            </div>

            {isProcessing ? (
              <div className="space-y-12 px-20 py-24 bg-white/[0.03] rounded-[6rem] border border-white/15 animate-float shadow-[0_60px_120px_rgba(0,0,0,0.8)]">
                <div className="flex justify-between items-center text-[16px] font-black uppercase tracking-[0.6em] text-primary">
                  <span className="flex items-center gap-8">
                    <RefreshCcw className="w-8 h-8 animate-spin" />
                    Executing Neural Deconstruction...
                  </span>
                  <span className="font-mono text-4xl neon-text-primary">{Math.floor(progress)}%</span>
                </div>
                <Progress value={progress} className="h-8 bg-white/10 rounded-full overflow-hidden shadow-inner border border-white/5" />
                <p className="text-center text-[13px] text-muted-foreground uppercase tracking-[0.5em] font-black opacity-70">Decoupling Spectral Harmonics & Percussive Transients</p>
              </div>
            ) : !stems ? (
              <div className="flex justify-center">
                <Button 
                  onClick={processStems} 
                  className="w-full max-w-5xl h-36 text-5xl font-black bg-primary text-primary-foreground hover:scale-[1.03] transition-all shadow-[0_40px_120px_rgba(168,85,247,0.6)] rounded-[3.5rem] gap-10 group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  <Zap className="w-14 h-14 fill-current group-hover:animate-bounce" />
                  Execute Isolation
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 animate-in fade-in slide-in-from-bottom-24 duration-1000">
                {[
                  { id: 'vocals', label: 'Vocals', icon: Mic2, color: 'primary', data: stems.vocals },
                  { id: 'drums', label: 'Drums', icon: Disc, color: 'accent', data: stems.drums },
                  { id: 'bass', label: 'Bass', icon: Activity, color: 'foreground', data: stems.bass },
                  { id: 'other', label: 'Other', icon: Music, color: 'muted-foreground', data: stems.other },
                ].map((stem) => (
                  <Card key={stem.id} className="bg-white/5 border-white/15 hover:border-white/40 transition-all duration-500 group rounded-[5rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.6)] hover:-translate-y-8 relative">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 pointer-events-none" />
                    <CardHeader className="p-14 pb-10 relative z-10">
                      <div className="flex items-center justify-between mb-12">
                        <div className={cn(
                          "p-10 rounded-[2.5rem] bg-black/70 shadow-2xl border border-white/10 group-hover:scale-110 transition-transform duration-500", 
                          `text-${stem.color === 'foreground' ? 'foreground' : (stem.color === 'primary' ? 'primary' : (stem.color === 'accent' ? 'accent' : 'muted-foreground'))}`
                        )}>
                          <stem.icon className="w-14 h-14" />
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-20 w-20 hover:bg-white/15 rounded-full text-muted-foreground hover:text-foreground transition-all group/save"
                          onClick={() => saveStem(stem.id, stem.data)}
                        >
                          <Save className="w-9 h-9 group-hover/save:scale-125 transition-transform" />
                        </Button>
                      </div>
                      <div className="space-y-3">
                        <span className="text-[14px] font-black uppercase tracking-[0.5em] text-muted-foreground">{stem.label}</span>
                        <div className="flex items-center gap-5">
                           <div className="w-3 h-3 rounded-full bg-accent neon-pulse-accent" />
                           <span className="text-[12px] font-black uppercase tracking-tighter text-foreground font-mono">Spectral Pure</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-14 pt-0 relative z-10">
                      <div className="rounded-[3rem] overflow-hidden bg-black/70 border border-white/10 p-3 shadow-inner group-hover:border-primary/40 transition-colors">
                        <WaveformViewer 
                          audioDataUri={stem.data} 
                          height={120} 
                          color={`hsl(var(--${stem.color === 'foreground' ? 'foreground' : (stem.color === 'primary' ? 'primary' : (stem.color === 'accent' ? 'accent' : 'muted-foreground'))}))`} 
                        />
                      </div>
                      <div className="mt-10 flex justify-between items-center px-6">
                         <span className="text-[12px] font-mono text-muted-foreground uppercase opacity-50 font-black tracking-widest italic">HI-FI Isolated</span>
                         <Waves className="w-6 h-6 text-muted-foreground opacity-50 animate-pulse" />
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