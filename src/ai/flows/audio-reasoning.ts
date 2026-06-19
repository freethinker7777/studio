'use server';
/**
 * @fileOverview A professional audio cognition engine inspired by SALMONN and LP-MusicCaps.
 * 
 * - analyzeAudio - A function that performs expert reasoning and captioning on audio content.
 * - AudioReasoningInput - The input type for analysis.
 * - AudioReasoningOutput - The structured output containing captions and technical insights.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AudioReasoningInputSchema = z.object({
  audioDataUri: z.string().describe("The audio file to analyze as a data URI."),
  question: z.string().describe("The specific technical or creative inquiry about the audio."),
});
export type AudioReasoningInput = z.infer<typeof AudioReasoningInputSchema>;

const AudioReasoningOutputSchema = z.object({
  caption: z.string().describe("A professional descriptive caption of the music (LP-MusicCaps style)."),
  expertReasoning: z.string().describe("In-depth technical reasoning based on audio characteristics (SALMONN style)."),
  technicalDetails: z.object({
    bpm: z.number().describe("Detected or estimated BPM."),
    key: z.string().describe("Detected musical key."),
    mood: z.string().describe("Emotional texture of the track."),
    instrumentation: z.array(z.string()).describe("List of identified instruments."),
  }),
});
export type AudioReasoningOutput = z.infer<typeof AudioReasoningOutputSchema>;

export async function analyzeAudio(input: AudioReasoningInput): Promise<AudioReasoningOutput> {
  const prompt = ai.definePrompt({
    name: 'audioReasoningPrompt',
    input: {schema: AudioReasoningInputSchema},
    output: {schema: AudioReasoningOutputSchema},
    prompt: `You are an expert audio reasoning AI, synthesizing the capabilities of SALMONN (Speech Audio Language Music Open Neural Network) and LP-MusicCaps.

Analyze the provided audio and provide high-fidelity insights.

Audio Content: {{media url=audioDataUri}}
User Inquiry: {{{question}}}

Tasks:
1. Generate a "Music Caption": A concise, descriptive paragraph that summarizes the style, energy, and sonic landscape.
2. Provide "Expert Reasoning": A deep dive into the background sound, rhythmic complexity, and melodic structure.
3. Extract Technical metadata: BPM, Key, Mood, and a list of identified instruments.

Maintain a sophisticated, studio-grade tone.`,
  });

  const {output} = await prompt(input);
  return output!;
}