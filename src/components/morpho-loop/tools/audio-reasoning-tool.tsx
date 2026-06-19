"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Brain, Sparkles, MessageSquare, Zap, ChevronRight, Cpu, Music2, Quote } from "lucide-react";
import { analyzeAudio } from "@/ai/flows/audio-reasoning";
import { useWorkstation } from "../morpho-shell";
import { Badge } from "@/components/ui/badge";

export function AudioReasoningTool() {
  const { projectSource } = useWorkstation();
  const [question, setQuestion] = useState("Perform a full technical deconstruction. What is the emotional texture, spectral balance, and rhythmic identity of this track?");
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { toast } = useToast();

  const handleReasoning = async () => {
    if (!projectSource) {
      toast({ variant: "destructive", title: "Missing Source", description: "Import a project source to begin cognitive reasoning." });
      return;
    }
    setIsProcessing(true);
    try {
      const output = await analyzeAudio({ 
        audioDataUri: projectSource, 
        question 
      });
      setResult(output);
      toast({ title: "Cognition Success", description: "Neural reasoning complete. Expert insights extracted." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Cognition Fault", description: err.message });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card className="glass-panel border-white/5 bg-white/[0.01] rounded-[4.5rem] overflow-hidden shadow-2xl transition-all duration-700 hover:border-primary/40">
      <CardHeader className="p-20 pb-12 bg-gradient-to-b from-white/[0.04] to-transparent">
        <div className="flex items-center justify-between gap-10">
          <div className="space-y-6">
            <div className="flex items-center gap-6 mb-2">
               <Brain className="w-16 h-16 text-primary neon-pulse" />
               <Badge variant="outline" className="bg-primary/15 text-primary border-primary/25 text-[11px] font-black tracking-[0.5em] px-10 py-4 rounded-full uppercase">Neural Cognition Engine</Badge>
            </div>
            <CardTitle className="text-7xl font-headline font-black tracking-tighter uppercase italic">Audio Intelligence</CardTitle>
            <CardDescription className="text-muted-foreground font-medium text-2xl max-w-2xl leading-relaxed">
              SALMONN-integrated reasoning that understands deep technical and emotional sound characteristics. Optimized for LP-MusicCaps style captioning.
            </CardDescription>
          </div>
          <div className="w-32 h-32 rounded-[4rem] bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-3xl animate-float">
             <Cpu className="w-16 h-16" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-20 pt-0 space-y-20">
        <div className="space-y-10">
          <div className="flex items-center gap-6 ml-8">
             <MessageSquare className="w-6 h-6 text-primary" />
             <span className="text-[13px] font-black uppercase tracking-[0.4em] text-muted-foreground">Inquire about project DNA</span>
          </div>
          <Textarea 
            value={question} 
            onChange={(e) => setQuestion(e.target.value)}
            className="bg-white/5 border-white/10 rounded-[3.5rem] h-56 text-2xl font-medium focus:ring-primary/40 p-16 shadow-inner"
            placeholder="e.g. Describe the rhythmic complexity and spectral balance..."
          />
          <Button 
            onClick={handleReasoning} 
            disabled={isProcessing || !projectSource}
            className="w-full h-36 bg-primary text-primary-foreground font-black text-4xl rounded-[4rem] hover:scale-[1.01] transition-all gap-8 shadow-[0_40px_120px_rgba(168,85,247,0.5)] relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            {isProcessing ? <Zap className="w-14 h-14 animate-spin" /> : <Sparkles className="w-14 h-14 fill-current" />}
            {isProcessing ? "THINKING..." : "EXECUTE NEURAL REASONING"}
          </Button>
        </div>

        {result && (
          <div className="space-y-16 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            {/* Caption Section */}
            <div className="p-16 bg-primary/5 border border-primary/20 rounded-[5rem] space-y-10 shadow-3xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-40" />
              <div className="flex items-center gap-6 relative z-10">
                 <Quote className="w-10 h-10 text-primary animate-pulse" />
                 <span className="text-[13px] font-black uppercase tracking-[0.5em] text-primary">Project Caption (LP-MusicCaps)</span>
              </div>
              <p className="text-4xl leading-tight font-black text-foreground relative z-10 italic uppercase tracking-tighter neon-text-primary">
                "{result.caption}"
              </p>
            </div>

            {/* expert Reasoning */}
            <div className="p-16 bg-black/70 border border-white/10 rounded-[5rem] space-y-10 shadow-3xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-20" />
              <div className="flex items-center gap-6 relative z-10">
                 <div className="w-3.5 h-3.5 rounded-full bg-accent neon-pulse-accent" />
                 <span className="text-[13px] font-black uppercase tracking-[0.5em] text-accent">Technical Reasoning Hub (SALMONN)</span>
              </div>
              <p className="text-2xl leading-relaxed font-medium text-muted-foreground relative z-10">
                {result.expertReasoning}
              </p>
            </div>

            {/* Technical metadata */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              {[
                { label: 'Tempo', value: `${result.technicalDetails.bpm} BPM`, icon: Zap },
                { label: 'Key', value: result.technicalDetails.key, icon: Music2 },
                { label: 'Mood', value: result.technicalDetails.mood, icon: Brain },
                { label: 'Instruments', value: result.technicalDetails.instrumentation.join(', '), icon: ChevronRight },
              ].map((item, i) => (
                <div key={i} className="flex flex-col gap-6 p-10 bg-white/[0.02] border border-white/5 rounded-[3.5rem] transition-all hover:bg-white/[0.04] group hover:border-primary/40">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform shadow-2xl border border-primary/20">
                    <item.icon className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-[11px] font-black uppercase tracking-[0.4em] text-muted-foreground opacity-60">{item.label}</span>
                    <span className="text-2xl font-black uppercase tracking-tight text-foreground group-hover:text-primary transition-colors">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}