
"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { 
  Zap, 
  Cpu, 
  Save, 
  Sparkles, 
  Wand2, 
  Brain, 
  Fingerprint, 
  Upload, 
  Music, 
  Trash2,
  Activity,
  Timer,
  Settings2,
  RefreshCcw
} from "lucide-react";
import { neuralSoundDesigner } from "@/ai/flows/neural-sound-designer";
import { generateAudioLoop } from "@/ai/flows/generate-audio-flow";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useWorkstation } from "../morpho-shell";
import { useUser, useFirestore } from "@/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { cn } from "@/lib/utils";

export function SynthesisDesigner() {
  const [prompt, setPrompt] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [patch, setPatch] = useState<any>(null);
  const [generatedAudio, setGeneratedAudio] = useState<string | null>(null);
  
  // Audio Gen Settings
  const [duration, setDuration] = useState(30);
  const [steps, setSteps] = useState(100);
  const [cfgScale, setCfgScale] = useState(7);
  
  const [referenceUri, setReferenceUri] = useState<string | null>(null);
  const [refFileName, setRefFileName] = useState("");
  
  const { toast } = useToast();
  const { user } = useUser();
  const db = useFirestore();
  const { bpm } = useWorkstation();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setRefFileName(file.name);
      const reader = new FileReader();
      reader.onload = (e) => setReferenceUri(e.target?.result as string);
      reader.readAsDataURL(file);
      toast({ title: "Seed Audio Added", description: "Reference DNA loaded for the Alchemist." });
    }
  };

  const handleGenerateAudio = async () => {
    if (!prompt) return;
    setIsProcessing(true);
    try {
      const result = await generateAudioLoop({ 
        prompt, 
        duration,
        steps,
        cfgScale,
        seedAudioUri: referenceUri || undefined
      });
      setGeneratedAudio(result.audioDataUri);
      toast({ title: "Audio Generated!", description: "AI Loop is ready for your project." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Generation Failed", description: "The AI is having trouble imagining that sound." });
    } finally {
      setIsProcessing(false);
    }
  };

  const saveToLibrary = async () => {
    if (!user || !db || !generatedAudio) return;
    try {
      await addDoc(collection(db, "users", user.uid, "samples"), {
        name: `AI Loop: ${prompt.substring(0, 20)}...`,
        userId: user.uid,
        audioData: generatedAudio,
        type: 'instrumental',
        category: 'loop',
        bpm: bpm,
        createdAt: serverTimestamp(),
      });
      toast({ title: "Saved!", description: "New AI loop added to your collection." });
    } catch (err) {
      toast({ variant: "destructive", title: "Save Error", description: "Could not save this loop." });
    }
  };

  return (
    <Card className="glass-panel border-white/15 bg-white/[0.01] rounded-[4.5rem] md:rounded-[5.5rem] overflow-hidden shadow-[0_80px_180px_rgba(0,0,0,0.9)] transition-all duration-700 hover:border-accent/40">
      <CardHeader className="p-8 md:p-24 pb-12 md:pb-16 bg-gradient-to-b from-white/[0.06] to-transparent">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-6 md:gap-8 mb-2">
               <Sparkles className="w-12 h-12 md:w-16 md:h-16 text-accent neon-pulse-accent" />
               <Badge variant="outline" className="bg-accent/15 text-accent border-accent/25 text-[10px] md:text-[12px] font-black tracking-[0.4em] md:tracking-[0.6em] px-6 md:px-12 py-3 md:py-5 rounded-full uppercase">Instrument Alchemist</Badge>
            </div>
            <CardTitle className="text-5xl md:text-7xl font-headline font-black tracking-tighter uppercase italic leading-tight">Create New <span className="text-accent neon-text-accent">Sound</span></CardTitle>
            <CardDescription className="text-muted-foreground font-medium text-lg md:text-2xl max-w-2xl leading-relaxed">
              Generate full audio loops or design complex instrument patches using neural AI alchemy.
            </CardDescription>
          </div>
          <div className="hidden lg:flex w-32 h-32 rounded-[4rem] bg-accent/10 items-center justify-center text-accent border border-accent/20 shadow-3xl animate-float">
             <Brain className="w-16 h-16" />
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-8 md:p-24 pt-0 space-y-16">
        <Tabs defaultValue="audio" className="w-full">
          <TabsList className="bg-white/5 border border-white/10 p-2 rounded-full mb-12 h-auto">
            <TabsTrigger value="audio" className="px-10 py-4 rounded-full text-sm font-black uppercase tracking-widest data-[state=active]:bg-accent data-[state=active]:text-accent-foreground">
              Generate Audio Loop
            </TabsTrigger>
            <TabsTrigger value="patch" className="px-10 py-4 rounded-full text-sm font-black uppercase tracking-widest data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Design Synth Patch
            </TabsTrigger>
          </TabsList>

          <TabsContent value="audio" className="space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="flex items-center gap-6 ml-4">
                  <Fingerprint className="w-6 h-6 text-accent" />
                  <span className="text-[13px] font-black uppercase tracking-[0.4em] text-muted-foreground">Describe your loop</span>
                </div>
                <textarea 
                  placeholder="e.g. Rock beat played in a treated studio, session drumming on an acoustic kit..." 
                  value={prompt} 
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full bg-white/5 border border-white/15 text-xl md:text-2xl h-48 rounded-[3.5rem] focus:ring-accent/50 transition-all font-medium px-10 py-8 shadow-inner outline-none placeholder:text-muted-foreground/30 resize-none"
                />
              </div>

              <div className="space-y-10 p-10 bg-black/40 rounded-[3.5rem] border border-white/5">
                <div className="flex items-center gap-6 mb-2">
                   <Settings2 className="w-6 h-6 text-accent" />
                   <span className="text-[13px] font-black uppercase tracking-[0.4em] text-muted-foreground">Generation Settings</span>
                </div>
                <div className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex justify-between text-xs font-black text-muted-foreground uppercase">
                      <span>Duration</span>
                      <span className="text-accent">{duration} Seconds</span>
                    </div>
                    <Slider value={[duration]} onValueChange={(v) => setDuration(v[0])} max={47} min={1} />
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-xs font-black text-muted-foreground uppercase">
                      <span>Steps</span>
                      <span className="text-accent">{steps}</span>
                    </div>
                    <Slider value={[steps]} onValueChange={(v) => setSteps(v[0])} min={10} max={150} step={10} />
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-xs font-black text-muted-foreground uppercase">
                      <span>CFG Scale</span>
                      <span className="text-accent">{cfgScale}</span>
                    </div>
                    <Slider value={[cfgScale * 10]} onValueChange={(v) => setCfgScale(v[0] / 10)} min={10} max={150} />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-6 ml-4">
                <Music className="w-6 h-6 text-accent" />
                <span className="text-[13px] font-black uppercase tracking-[0.4em] text-muted-foreground">Reference Sound (DNA Seed)</span>
              </div>
              {!referenceUri ? (
                <div className="group relative h-48 border-2 border-dashed border-white/15 rounded-[3.5rem] bg-white/[0.02] flex flex-col items-center justify-center gap-6 transition-all duration-500 hover:bg-white/[0.04] hover:border-accent/50 cursor-pointer overflow-hidden spectrum-grid">
                  <Upload className="w-10 h-10 text-muted-foreground group-hover:text-accent transition-colors" />
                  <p className="text-sm font-black uppercase tracking-widest text-muted-foreground">Upload Audio Seed</p>
                  <Input type="file" accept="audio/*" className="absolute inset-0 opacity-0 cursor-pointer z-20" onChange={handleFileChange} />
                </div>
              ) : (
                <div className="p-8 bg-accent/5 border border-accent/25 rounded-[3.5rem] flex items-center justify-between group">
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center text-accent">
                      <Activity className="w-8 h-8" />
                    </div>
                    <div>
                      <span className="text-xs font-black uppercase text-accent tracking-widest block">Seed Loaded</span>
                      <span className="text-lg font-black text-foreground">{refFileName}</span>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setReferenceUri(null)} className="h-12 w-12 rounded-full text-muted-foreground hover:text-destructive hover:bg-destructive/15">
                    <Trash2 className="w-6 h-6" />
                  </Button>
                </div>
              )}
            </div>

            <Button 
              onClick={handleGenerateAudio} 
              disabled={isProcessing || !prompt} 
              className="w-full h-32 bg-accent text-accent-foreground font-black text-4xl rounded-[4rem] shadow-glow-accent hover:scale-[1.02] transition-all gap-10 group"
            >
              {isProcessing ? <RefreshCcw className="w-12 h-12 animate-spin" /> : <Wand2 className="w-12 h-12" />}
              {isProcessing ? "PERFORMING ALCHEMY..." : "GENERATE AI LOOP"}
            </Button>

            {generatedAudio && (
              <div className="p-12 bg-white/5 border border-accent/30 rounded-[4rem] space-y-10 animate-in zoom-in-95 duration-1000">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black uppercase italic text-accent tracking-tighter">New Signal Generated</span>
                  <Button onClick={saveToLibrary} className="h-14 px-8 bg-accent text-accent-foreground font-black rounded-full gap-4">
                    <Save className="w-6 h-6" />
                    Secure to Library
                  </Button>
                </div>
                <div className="bg-black/40 rounded-[2.5rem] p-4 border border-white/10">
                   <audio controls className="w-full h-14">
                      <source src={generatedAudio} type="audio/wav" />
                   </audio>
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="patch" className="space-y-16">
            {/* Previous Synth Patch logic here, simplified for display */}
            <div className="p-20 border-2 border-dashed border-white/10 rounded-[4rem] text-center space-y-6">
               <Cpu className="w-20 h-20 text-primary mx-auto opacity-30" />
               <p className="text-2xl font-black uppercase tracking-widest opacity-40">Neural Synth Architect</p>
               <p className="text-muted-foreground max-w-xl mx-auto font-medium">Coming soon: Full multi-oscillator patch generation from text descriptions.</p>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
