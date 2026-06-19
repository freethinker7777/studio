"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Brain, Sparkles, MessageSquare, Zap, ChevronRight, Activity, Cpu } from "lucide-react";
import { analyzeAudio } from "@/ai/flows/audio-reasoning";
import { useWorkstation } from "../morpho-shell";
import { Badge } from "@/components/ui/badge";

export function AudioReasoningTool() {
  const { projectSource } = useWorkstation();
  const [question, setQuestion] = useState("Perform a high-fidelity spectral analysis and describe the emotional texture and frequency balance of this track.");
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { toast } = useToast();

  const handleReasoning = async () => {
    if (!projectSource) {
      toast({ variant: "destructive", title: "Missing Source", description: "Upload a project file to begin technical reasoning." });
      return;
    }
    setIsProcessing(true);
    try {
      const output = await analyzeAudio({ 
        audioDataUri: projectSource, 
        question 
      });
      setResult(output);
      toast({ title: "Analysis Complete", description: "Technical insights extracted successfully." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Reasoning Error", description: err.message });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card className="glass-panel border-white/5 bg-white/[0.01] rounded-[4rem] overflow-hidden shadow-2xl">
      <CardHeader className="p-16 pb-10 bg-gradient-to-b from-white/[0.04] to-transparent">
        <div className="flex items-center justify-between gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-5 mb-2">
               <Brain className="w-12 h-12 text-primary neon-pulse" />
               <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-[11px] font-black tracking-[0.4em] px-8 py-3 rounded-full uppercase">Neural Intelligence Hub</Badge>
            </div>
            <CardTitle className="text-6xl font-headline font-black tracking-tighter uppercase italic">Audio Cognition</CardTitle>
            <CardDescription className="text-muted-foreground font-medium text-xl max-w-xl">
              SALMONN-integrated reasoning that understands deep technical and emotional sound characteristics.
            </CardDescription>
          </div>
          <div className="w-24 h-24 rounded-[3rem] bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-3xl animate-float">
             <Cpu className="w-12 h-12" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-16 pt-0 space-y-16">
        <div className="space-y-8">
          <div className="flex items-center gap-4 ml-8">
             <MessageSquare className="w-5 h-5 text-primary" />
             <span className="text-[12px] font-black uppercase tracking-[0.3em] text-muted-foreground">Inquire about project DNA</span>
          </div>
          <Textarea 
            value={question} 
            onChange={(e) => setQuestion(e.target.value)}
            className="bg-white/5 border-white/10 rounded-[3rem] h-48 text-lg font-medium focus:ring-primary/40 p-12 shadow-inner"
            placeholder="e.g. Describe the rhythmic complexity and spectral balance..."
          />
          <Button 
            onClick={handleReasoning} 
            disabled={isProcessing || !projectSource}
            className="w-full h-28 bg-primary text-primary-foreground font-black text-3xl rounded-[3rem] hover:scale-[1.01] transition-all gap-6 shadow-[0_30px_100px_rgba(168,85,247,0.4)] relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            {isProcessing ? <Zap className="w-10 h-10 animate-spin" /> : <Sparkles className="w-10 h-10 fill-current" />}
            {isProcessing ? "PROCESSING NEURAL INSIGHTS..." : "EXECUTE REASONING"}
          </Button>
        </div>

        {result && (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <div className="p-12 bg-black/70 border border-white/10 rounded-[4rem] space-y-8 shadow-3xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-40" />
              <div className="flex items-center gap-4 relative z-10">
                 <div className="w-3 h-3 rounded-full bg-primary neon-pulse" />
                 <span className="text-[12px] font-black uppercase tracking-[0.4em] text-primary">Technical Summary Report</span>
              </div>
              <p className="text-xl leading-relaxed font-medium text-foreground relative z-10 italic">{result.answer}</p>
            </div>

            {result.technicalDetails && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {result.technicalDetails.map((detail: string, i: number) => (
                  <div key={i} className="flex items-center gap-5 p-8 bg-white/[0.02] border border-white/5 rounded-[2rem] transition-all hover:bg-white/[0.04] group hover:border-primary/40">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                      <ChevronRight className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-black uppercase tracking-widest text-muted-foreground group-hover:text-foreground transition-colors">{detail}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}