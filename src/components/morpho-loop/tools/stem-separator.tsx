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
  Layout,
  RefreshCcw,
  Volume2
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
    setProgress(10);
    try {
      const interval = setInterval(() => setProgress(p => Math.min(p + 3, 98)), 400);
      const result = await isolateStems({ audioDataUri: originalUri });
      clearInterval(interval);
      setProgress(100);
      setStems(result);
      toast({ title: "Neural Isolation Complete", description: "Successfully separated project into 4 high-fidelity stems." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Isolation Failure", description: "The neural engine was unable to isolate stems." });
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
      toast({ title: "Stem Committed", description: `${type.toUpperCase()} stem synced to Cloud Library.` });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Write Error", description: "Could not sync stem to cloud library." });
    }
  };

  return (
    <Card className="glass-panel border-white/5 bg-white/[0.02] rounded-[2.5rem] overflow-hidden shadow-2xl">
      <CardHeader className="p-10 pb-6 border-b border-white/5 bg-white/[0.01]">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-3xl font-headline font-black flex items-center gap-4 uppercase tracking-tighter">
              <Layers className="w-8 h-8 text-primary neon-pulse" />
              Neural Stem Lab
            </CardTitle>
            <CardDescription className="text-muted-foreground font-medium">
              Professional high-fidelity instrument separation using neural isolation architectures.
            </CardDescription>
          </div>
          {stems && (
            <div className="flex items-center gap-6 bg-primary/10 px-6 py-3 rounded-2xl border border-primary/20 shadow-lg">
               <div className="text-right">
                  <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">{stems.analysis.bpm} BPM</p>
                  <p className="text-sm font-black text-foreground tracking-tight">{stems.analysis.key}</p>
               </div>
               <CheckCircle2 className="w-6 h-6 text-primary" />
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-10 space-y-10">
        {!originalUri ? (
          <div className="group relative h-72 border-2 border-dashed border-white/10 rounded-[2.5rem] bg-white/[0.01] flex flex-col items-center justify-center gap-5 transition-all hover:bg-white/[0.04] hover:border-primary/50 cursor-pointer">
            <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-all shadow-xl">
              <Upload className="w-10 h-10 text-muted-foreground group-hover:text-primary" />
            </div>
            <div className="text-center px-8">
              <p className="text-xl font-bold tracking-tight">Import Track for Isolation</p>
              <p className="text-sm text-muted-foreground mt-2 max-w-sm">WAV/MP3/M4A supported. Stems extracted using lossless neural logic.</p>
            </div>
            <Input type="file" accept="audio/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileChange} />
          </div>
        ) : (
          <div className="space-y-10">
            <div className="p-8 bg-black/40 rounded-[2.5rem] border border-white/5 space-y-8 shadow-inner relative overflow-hidden group">
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                      <Music className="w-6 h-6 text-primary" />
                   </div>
                   <span className="text-lg font-black text-foreground uppercase tracking-[0.1em]">{fileName}</span>
                </div>
                <Button variant="ghost" size="sm" onClick={() => {setOriginalUri(null); setStems(null);}} className="text-[10px] font-bold tracking-widest uppercase hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all">REPLACE SOURCE</Button>
              </div>
              <WaveformViewer audioDataUri={originalUri} color="hsl(var(--muted-foreground))" height={120} className="relative z-10" />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none" />
            </div>

            {isProcessing && (
              <div className="space-y-4 px-4 animate-in fade-in duration-500">
                <div className="flex justify-between text-[11px] font-bold uppercase tracking-[0.3em] text-primary">
                  <span className="flex items-center gap-3">
                    <RefreshCcw className="w-3 h-3 animate-spin" />
                    DECONSTRUCTING NEURAL DNA...
                  </span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} className="h-2.5 bg-white/5" />
              </div>
            )}

            {!stems && !isProcessing && (
              <Button 
                onClick={processStems} 
                className="w-full h-20 text-2xl font-black bg-primary text-primary-foreground hover:scale-[1.01] transition-all shadow-[0_15px_60px_rgba(168,85,247,0.4)] rounded-2xl gap-4 group"
              >
                <Zap className="w-7 h-7 fill-current group-hover:animate-pulse" />
                EXECUTE NEURAL ISOLATION
              </Button>
            )}

            {stems && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
                {[
                  { id: 'vocals', label: 'Vocals', icon: Mic2, color: 'primary', data: stems.vocals },
                  { id: 'drums', label: 'Drums', icon: Disc, color: 'accent', data: stems.drums },
                  { id: 'bass', label: 'Bass', icon: Activity, color: 'foreground', data: stems.bass },
                  { id: 'other', label: 'Other', icon: Music, color: 'muted-foreground', data: stems.other },
                ].map((stem) => (
                  <Card key={stem.id} className="bg-white/5 border-white/5 hover:border-white/20 transition-all group rounded-[2rem] overflow-hidden shadow-xl hover:-translate-y-2">
                    <CardHeader className="p-6 pb-2">
                      <div className="flex items-center justify-between mb-4">
                        <div className={cn("p-4 rounded-2xl bg-black/40", `text-${stem.color === 'foreground' ? 'foreground' : (stem.color === 'primary' ? 'primary' : 'accent')}`)}>
                          <stem.icon className="w-6 h-6" />
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-10 w-10 hover:bg-white/10 rounded-full text-muted-foreground hover:text-foreground"
                          onClick={() => saveStem(stem.id, stem.data)}
                        >
                          <Save className="w-5 h-5" />
                        </Button>
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">{stem.label}</span>
                    </CardHeader>
                    <CardContent className="p-6 pt-0">
                      <WaveformViewer 
                        audioDataUri={stem.data} 
                        height={50} 
                        color={`hsl(var(--${stem.color === 'foreground' ? 'foreground' : (stem.color === 'primary' ? 'primary' : 'accent')}))`} 
                      />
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