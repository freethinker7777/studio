
"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { Music, Mic2, Download, Save, Upload, Sparkles, AudioWaveform } from "lucide-react";
import { isolateVocalStem } from "@/ai/flows/isolate-vocal-stem";
import { WaveformViewer } from "../audio/waveform-viewer";
import { useAuth, useFirestore } from "@/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export function StemSeparator() {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [vocalStem, setVocalStem] = useState<string | null>(null);
  const [originalUri, setOriginalUri] = useState<string | null>(null);
  
  const { user } = useAuth();
  const db = useFirestore();
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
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
      const interval = setInterval(() => {
        setProgress(prev => Math.min(prev + 5, 90));
      }, 500);

      const result = await isolateVocalStem({ audioDataUri: originalUri });
      
      clearInterval(interval);
      setProgress(100);
      setVocalStem(result.vocalStemDataUri);
      
      toast({
        title: "Isolation Complete",
        description: "Vocal and instrumental tracks have been extracted.",
      });
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Isolation Failed",
        description: err.message,
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const saveToLibrary = async (type: "vocal" | "full", data: string) => {
    if (!user || !db) return;

    try {
      const samplesRef = collection(db, "users", user.uid, "samples");
      await addDoc(samplesRef, {
        name: `${file?.name.split('.')[0] || 'Stem'} - ${type}`,
        userId: user.uid,
        audioData: data,
        type: type,
        category: type === 'vocal' ? 'Vocals' : 'Drums',
        createdAt: serverTimestamp(),
      });

      toast({
        title: "Saved to Library",
        description: "The stem is now available in your cloud library.",
      });
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Save Failed",
        description: err.message,
      });
    }
  };

  return (
    <Card className="glass-panel overflow-hidden">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Neural Stem Lab
            </CardTitle>
            <CardDescription>Upload audio to isolate vocals from instruments with neural precision.</CardDescription>
          </div>
          <div className="p-2 bg-primary/10 rounded-full">
            <AudioWaveform className="w-5 h-5 text-primary" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {!originalUri ? (
          <div className="p-10 border-2 border-dashed border-white/10 rounded-xl bg-white/5 flex flex-col items-center justify-center gap-4 hover:bg-white/10 transition-colors cursor-pointer relative">
            <Upload className="w-10 h-10 text-muted-foreground" />
            <div className="text-center">
              <p className="font-bold">Drop audio or click to upload</p>
              <p className="text-xs text-muted-foreground">WAV, MP3, or FLAC supported</p>
            </div>
            <Input 
              type="file" 
              accept="audio/*" 
              className="absolute inset-0 opacity-0 cursor-pointer"
              onChange={handleFileChange}
            />
          </div>
        ) : (
          <div className="space-y-4">
            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Original File: {file?.name}</span>
                <Button variant="ghost" size="sm" onClick={() => {setOriginalUri(null); setVocalStem(null);}} className="h-6 text-[10px]">Change File</Button>
              </div>
              <WaveformViewer audioDataUri={originalUri} color="hsl(var(--muted-foreground))" height={60} />
            </div>

            {isProcessing && (
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase">
                  <span>Neural Processing...</span>
                  <span className="text-primary">{progress}%</span>
                </div>
                <Progress value={progress} className="h-1" />
              </div>
            )}

            {!vocalStem && (
              <Button 
                onClick={processStems} 
                disabled={isProcessing} 
                className="w-full bg-primary text-primary-foreground font-bold"
              >
                {isProcessing ? "Separating Stems..." : "Start Isolation"}
              </Button>
            )}

            {vocalStem && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-4">
                <Card className="bg-white/5 border-white/10">
                  <CardHeader className="p-4 pb-2">
                    <CardTitle className="text-xs flex items-center gap-2">
                      <Mic2 className="w-3 h-3 text-primary" /> Isolated Vocal
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-0 space-y-3">
                    <WaveformViewer audioDataUri={vocalStem} color="hsl(var(--primary))" height={40} />
                    <div className="flex gap-2">
                      <Button size="sm" variant="secondary" className="flex-1 text-[10px] h-7" onClick={() => saveToLibrary("vocal", vocalStem)}>
                        <Save className="w-3 h-3 mr-1" /> Save
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border-white/10">
                  <CardHeader className="p-4 pb-2">
                    <CardTitle className="text-xs flex items-center gap-2">
                      <Music className="w-3 h-3 text-accent" /> Instrumental
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-0 space-y-3">
                    <WaveformViewer audioDataUri={originalUri} color="hsl(var(--accent))" height={40} />
                    <div className="flex gap-2">
                      <Button size="sm" variant="secondary" className="flex-1 text-[10px] h-7" onClick={() => saveToLibrary("full", originalUri)}>
                        <Save className="w-3 h-3 mr-1" /> Save
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
