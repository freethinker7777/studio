"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { 
  Music, 
  Mic2, 
  Save, 
  Upload, 
  Sparkles, 
  Layers, 
  Disc, 
  CheckCircle2, 
  Waves, 
  Activity,
  Zap,
  RefreshCcw,
  Volume2,
  Trash2,
  Settings2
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
  const [isolationMode, setIsolationMode] = useState<"standard" | "high" | "vocal-only">("high");
  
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
        return p + Math.random() * 5;
      }), 600);
      
      const result = await isolateStems({ audioDataUri: originalUri });
      
      clearInterval(interval);
      setProgress(100);
      setStems(result);
      
      toast({ 
        title: "Neural Isolation Complete", 
        description: "Successfully deconstructed track into 4 studio-grade stems." 
      });
    } catch (err: any) {
      toast({ 
        variant: "destructive", 
        title: "Isolation Failure", 
        description: "Neural engine encountered a spectral bottleneck." 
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
      toast({ title: "Stem Committed", description: `${type.toUpperCase()} synced to Cloud DNA.` });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Write Error", description: "Cloud sync failed." });
    }
  };

  return (
    <Card className="glass-panel border-white/5 bg-white/[0.01] rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.6)]">
      <CardHeader className="p-12 pb-8 bg-gradient-to-b from-white/[0.03] to-transparent">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3 mb-2">
               <Layers className="w-8 h-8 text-primary neon-pulse" />
               <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-[10px] font-black tracking-[0.2em] px-4 py-1.5 rounded-full">NEURAL ISOLATION CORE</Badge>
            </div>
            <CardTitle className="text-4xl font-headline font-black tracking-tighter uppercase italic">Stem Lab</CardTitle>
            <CardDescription className="text-muted-foreground font-medium text-base">
              Professional high-fidelity instrument separation using neural-spectral architectures.
            </CardDescription>
          </div>
          
          <div className="flex items-center gap-4">
             {stems && (
               <div className="flex gap-4 p-5 rounded-[2rem] bg-black/40 border border-white/10 shadow-inner">
                  <div className="text-right">
                     <p className="text-[10px] font-bold text-primary uppercase tracking-widest">{stems.analysis.bpm} BPM</p>
                     <p className="text-lg font-black tracking-tight">{stems.analysis.key}</p>
                  </div>
                  <div className="w-px h-10 bg-white/10" />
                  <div className="flex flex-col justify-center">
                     <span className="text-[10px] font-bold text-accent uppercase">{stems.analysis.genre}</span>
                     <span className="text-[10px] font-bold text-muted-foreground uppercase opacity-60">{stems.analysis.mood}</span>
                  </div>
               </div>
             )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-12 pt-0 space-y-12">
        {!originalUri ? (
          <div className="group relative h-96 border-2 border-dashed border-white/10 rounded-[3rem] bg-white/[0.01] flex flex-col items-center justify-center gap-6 transition-all hover:bg-white/[0.03] hover:border-primary/50 cursor-pointer overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-24 h-24 rounded-[2rem] bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-all shadow-2xl relative z-10">
              <Upload className="w-12 h-12 text-muted-foreground group-hover:text-primary" />
            </div>
            <div className="text-center px-12 relative z-10">
              <p className="text-2xl font-black uppercase tracking-tight">Import Master DNA</p>
              <p className="text-sm text-muted-foreground mt-3 max-w-sm leading-relaxed">
                WAV, MP3, or M4A. Lossless neural isolation up to 24-bit/96kHz quality.
              </p>
            </div>
            <Input type="file" accept="audio/*" className="absolute inset-0 opacity-0 cursor-pointer z-20" onChange={handleFileChange} />
          </div>
        ) : (
          <div className="space-y-12">
            <div className="p-10 bg-black/40 rounded-[3rem] border border-white/5 space-y-8 shadow-inner relative overflow-hidden">
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-5">
                   <div className="w-16 h-16 rounded-[1.5rem] bg-white/5 flex items-center justify-center border border-white/10 shadow-lg">
                      <Music className="w-8 h-8 text-primary" />
                   </div>
                   <div className="space-y-1">
                      <h4 className="text-2xl font-black text-foreground uppercase italic tracking-wide">{fileName}</h4>
                      <div className="flex gap-2">
                        <Badge variant="secondary" className="text-[9px] font-bold px-2 py-0 bg-white/5">24-BIT HD</Badge>
                        <Badge variant="secondary" className="text-[9px] font-bold px-2 py-0 bg-white/5 uppercase">PCM Lossless</Badge>
                      </div>
                   </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => {setOriginalUri(null); setStems(null);}} className="h-12 px-6 rounded-2xl text-[10px] font-black tracking-[0.2em] uppercase hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all">
                  <Trash2 className="w-4 h-4 mr-2" /> DISCARD SOURCE
                </Button>
              </div>
              
              <div className="relative z-10 rounded-2xl overflow-hidden border border-white/5">
                <WaveformViewer audioDataUri={originalUri} color="hsl(var(--muted-foreground))" height={160} />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-transparent opacity-50 pointer-events-none" />
            </div>

            {isProcessing ? (
              <div className="space-y-6 px-10 py-12 bg-white/[0.02] rounded-[3rem] border border-white/5 animate-pulse">
                <div className="flex justify-between items-center text-[11px] font-black uppercase tracking-[0.4em] text-primary">
                  <span className="flex items-center gap-4">
                    <RefreshCcw className="w-4 h-4 animate-spin" />
                    Neural Deconstruction in Progress...
                  </span>
                  <span className="font-mono">{Math.floor(progress)}%</span>
                </div>
                <Progress value={progress} className="h-4 bg-white/5 rounded-full overflow-hidden shadow-inner" />
                <p className="text-center text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Isolating Spectral Harmonics & Transients</p>
              </div>
            ) : !stems ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                  <Button 
                    onClick={processStems} 
                    className="w-full h-24 text-2xl font-black bg-primary text-primary-foreground hover:scale-[1.01] transition-all shadow-[0_20px_70px_rgba(168,85,247,0.4)] rounded-[2rem] gap-5 group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    <Zap className="w-8 h-8 fill-current group-hover:animate-pulse" />
                    EXECUTE NEURAL ISOLATION
                  </Button>
                </div>
                <div className="flex flex-col gap-2">
                   <Button variant="outline" className="flex-1 rounded-[1.5rem] border-white/10 h-full gap-3 font-bold uppercase text-xs">
                      <Settings2 className="w-4 h-4" /> Isolation Params
                   </Button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 animate-in fade-in slide-in-from-bottom-12 duration-1000">
                {[
                  { id: 'vocals', label: 'Vocals', icon: Mic2, color: 'primary', data: stems.vocals },
                  { id: 'drums', label: 'Drums', icon: Disc, color: 'accent', data: stems.drums },
                  { id: 'bass', label: 'Bass', icon: Activity, color: 'foreground', data: stems.bass },
                  { id: 'other', label: 'Other', icon: Music, color: 'muted-foreground', data: stems.other },
                ].map((stem) => (
                  <Card key={stem.id} className="bg-white/5 border-white/5 hover:border-white/20 transition-all group rounded-[2.5rem] overflow-hidden shadow-2xl hover:-translate-y-3">
                    <CardHeader className="p-8 pb-4">
                      <div className="flex items-center justify-between mb-6">
                        <div className={cn(
                          "p-5 rounded-2xl bg-black/40 shadow-inner", 
                          `text-${stem.color === 'foreground' ? 'foreground' : (stem.color === 'primary' ? 'primary' : (stem.color === 'accent' ? 'accent' : 'muted-foreground'))}`
                        )}>
                          <stem.icon className="w-8 h-8" />
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-12 w-12 hover:bg-white/10 rounded-full text-muted-foreground hover:text-foreground transition-all"
                          onClick={() => saveStem(stem.id, stem.data)}
                        >
                          <Save className="w-6 h-6" />
                        </Button>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">{stem.label} Stem</span>
                        <div className="flex items-center gap-2">
                           <div className="w-1.5 h-1.5 rounded-full bg-accent neon-pulse" />
                           <span className="text-xs font-bold uppercase tracking-tight">Spectral Active</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-8 pt-0">
                      <div className="rounded-xl overflow-hidden bg-black/40 border border-white/5">
                        <WaveformViewer 
                          audioDataUri={stem.data} 
                          height={70} 
                          color={`hsl(var(--${stem.color === 'foreground' ? 'foreground' : (stem.color === 'primary' ? 'primary' : (stem.color === 'accent' ? 'accent' : 'muted-foreground'))}))`} 
                        />
                      </div>
                      <div className="mt-4 flex justify-between items-center px-1">
                         <span className="text-[9px] font-mono text-muted-foreground uppercase opacity-40">Ready for evolution</span>
                         <Volume2 className="w-3.5 h-3.5 text-muted-foreground opacity-40" />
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
