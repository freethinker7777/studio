
"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { Music, Mic2, Save, Upload, Sparkles, AudioWaveform, Layers, Disc, CheckCircle2 } from "lucide-react";
import { isolateStems } from "@/ai/flows/isolate-vocal-stem";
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
    setProgress(15);
    try {
      const interval = setInterval(() => setProgress(p => Math.min(p + 3, 92)), 800);
      const result = await isolateStems({ audioDataUri: originalUri });
      clearInterval(interval);
      setProgress(100);
      setStems(result);
      toast({ title: "Analysis Complete", description: "Your high-fidelity stems are ready for preview." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Process Failed", description: "AI engine encountered a snag. Try a smaller file." });
    } finally {
      setIsProcessing(false);
    }
  };

  const saveStem = async (type: string, data: string) => {
    if (!user || !db) return;
    try {
      await addDoc(collection(db, "users", user.uid, "samples"), {
        name: `${fileName} (${type})`,
        userId: user.uid,
        audioData: data,
        type: type === 'vocals' ? 'vocal' : 'instrumental',
        category: type,
        bpm: stems?.bpm,
        key: stems?.key,
        createdAt: serverTimestamp(),
      });
      toast({ title: "Saved to Cloud", description: `${type} added to your library.` });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Save Failed", description: "Cloud sync error." });
    }
  };

  return (
    <Card className="glass-panel border-white/5 bg-white/[0.01] rounded-[2rem] overflow-hidden">
      <CardHeader className="p-8 pb-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-2xl font-headline flex items-center gap-3">
              <Layers className="w-6 h-6 text-primary" />
              Neural Multi-Stem Lab
            </CardTitle>
            <CardDescription className="text-sm">Separate any audio into individual high-fidelity tracks.</CardDescription>
          </div>
          {stems && (
            <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Isolated</span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-8 pt-4">
        {!originalUri ? (
          <div className="group relative h-48 border-2 border-dashed border-white/10 rounded-[1.5rem] bg-white/[0.02] flex flex-col items-center justify-center gap-4 transition-all hover:bg-white/[0.05] hover:border-primary/40">
            <Upload className="w-10 h-10 text-muted-foreground group-hover:text-primary transition-colors" />
            <div className="text-center">
              <p className="font-bold">Select Audio to Separate</p>
              <p className="text-xs text-muted-foreground mt-1">MP3, WAV, AIFF up to 50MB</p>
            </div>
            <Input type="file" accept="audio/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileChange} />
          </div>
        ) : (
          <div className="space-y-8">
            <div className="p-6 bg-black/40 rounded-2xl border border-white/5 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{fileName}</span>
                <Button variant="ghost" size="sm" onClick={() => {setOriginalUri(null); setStems(null);}} className="text-xs rounded-lg">Change File</Button>
              </div>
              <WaveformViewer audioDataUri={originalUri} color="hsl(var(--muted-foreground))" height={60} />
            </div>

            {isProcessing && (
              <div className="space-y-4 px-4">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                  <span>AI Neural Processing...</span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} className="h-1.5 bg-white/5" />
              </div>
            )}

            {!stems && !isProcessing && (
              <Button onClick={processStems} className="w-full h-16 text-lg font-bold bg-primary text-primary-foreground hover:scale-[1.01] transition-all shadow-[0_20px_40px_rgba(140,102,255,0.2)] rounded-2xl">
                Start AI Separation
              </Button>
            )}

            {stems && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-in fade-in slide-in-from-bottom-4">
                {[
                  { id: 'vocals', label: 'Vocals', icon: Mic2, color: 'primary', data: stems.vocals },
                  { id: 'drums', label: 'Drums', icon: Disc, color: 'accent', data: stems.drums },
                  { id: 'bass', label: 'Bass', icon: Layers, color: 'foreground', data: stems.bass },
                  { id: 'other', label: 'Other', icon: Music, color: 'muted-foreground', data: stems.other },
                ].map((stem) => (
                  <Card key={stem.id} className="bg-white/5 border-white/5 hover:border-white/20 transition-all group rounded-2xl overflow-hidden">
                    <CardHeader className="p-4 pb-2">
                      <div className="flex items-center justify-between mb-2">
                        <div className={cn("p-2 rounded-lg bg-black/40", `text-${stem.color}`)}>
                          <stem.icon className="w-4 h-4" />
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 hover:bg-white/10"
                          onClick={() => saveStem(stem.id, stem.data)}
                        >
                          <Save className="w-4 h-4" />
                        </Button>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{stem.label}</span>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <WaveformViewer 
                        audioDataUri={stem.data} 
                        height={35} 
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
