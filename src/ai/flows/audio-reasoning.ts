'use server';
/**
 * @fileOverview A SALMONN-inspired audio reasoning flow that analyzes and describes audio content.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AudioReasoningInputSchema = z.object({
  audioDataUri: z.string().describe("The audio file to analyze as a data URI."),
  question: z.string().describe("The specific question or instruction about the audio."),
});
export type AudioReasoningInput = z.infer<typeof AudioReasoningInputSchema>;

const AudioReasoningOutputSchema = z.object({
  answer: z.string().describe("The generated reasoning or analysis result."),
  technicalDetails: z.array(z.string()).describe("Detailed technical observations."),
});
export type AudioReasoningOutput = z.infer<typeof AudioReasoningOutputSchema>;

export async function analyzeAudio(input: AudioReasoningInput): Promise<AudioReasoningOutput> {
  const prompt = ai.definePrompt({
    name: 'audioReasoningPrompt',
    input: {schema: AudioReasoningInputSchema},
    output: {schema: AudioReasoningOutputSchema},
    prompt: `You are an expert audio reasoning AI (SALMONN). 
    
    Audio Content: {{media url=audioDataUri}}
    User Inquiry: {{{question}}}
    
    Task:
    Provide a detailed, expert-level response to the user's inquiry based on the background audio, rhythm, emotion, and technical characteristics of the file.`,
  });

  const {output} = await prompt(input);
  return output!;
}
