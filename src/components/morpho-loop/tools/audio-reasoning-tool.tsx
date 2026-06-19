"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Brain, Sparkles, MessageSquare, Zap, ChevronRight, BarChart2 } from "lucide-react";
import { analyzeAudio } from "@/ai/flows/audio-reasoning";
import { useWorkstation } from "../morpho-shell";

export function AudioReasoningTool() {
  const { projectSource } = useWorkstation();
  const [question, setQuestion] = useState("Perform a high-fidelity spectral analysis and describe the emotional texture of this track.");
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
      toast({ title: "Reasoning Complete", description: "Technical insights extracted successfully." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Reasoning Error", description: err.message });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card className="glass-panel border-white/5 bg-white/[0.02] rounded-[2.5rem] overflow-hidden shadow-2xl">
      <CardHeader className="p-10 pb-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-3xl font-headline font-black flex items-center gap-4 uppercase tracking-tighter">
              <Brain className="w-8 h-8 text-primary neon-pulse" />
              Intelligence Hub
            </CardTitle>
            <CardDescription className="text-muted-foreground font-medium">
              SALMONN-integrated reasoning that understands technical and emotional sound characteristics.
            </CardDescription>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
             <BarChart2 className="w-6 h-6" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-10 pt-4 space-y-8">
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-2">
             <MessageSquare className="w-4 h-4 text-primary" />
             <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Inquire about your project DNA</span>
          </div>
          <Textarea 
            value={question} 
            onChange={(e) => setQuestion(e.target.value)}
            className="bg-white/5 border-white/10 rounded-2xl h-32 text-sm font-medium focus:ring-primary/40"
            placeholder="e.g. Describe the rhythmic complexity and frequency balance."
          />
          <Button 
            onClick={handleReasoning} 
            disabled={isProcessing || !projectSource}
            className="w-full h-16 bg-primary text-primary-foreground font-black text-lg rounded-2xl hover:scale-[1.01] transition-all gap-3 shadow-[0_10px_40px_rgba(168,85,247,0.3)]"
          >
            {isProcessing ? <Zap className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5 fill-current" />}
            {isProcessing ? "PROCESSING NEURAL INSIGHTS..." : "EXECUTE REASONING"}
          </Button>
        </div>

        {result && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="p-8 bg-white/5 border border-white/10 rounded-[2rem] space-y-4 shadow-inner">
              <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-primary neon-pulse" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-primary">Technical Analysis</span>
              </div>
              <p className="text-sm leading-relaxed font-medium text-foreground">{result.answer}</p>
            </div>

            {result.technicalDetails && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.technicalDetails.map((detail: string, i: number) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-white/[0.02] border border-white/5 rounded-xl transition-all hover:bg-white/[0.04]">
                    <ChevronRight className="w-4 h-4 text-primary/60" />
                    <span className="text-xs font-bold text-muted-foreground">{detail}</span>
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