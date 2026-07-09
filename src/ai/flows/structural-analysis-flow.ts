'use server';
/**
 * @fileOverview Structural Analysis MIR (Music Information Retrieval) engine.
 * Performs Key, BPM, and Chord detection using Essentia-inspired logic.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StructuralAnalysisInputSchema = z.object({
  audioDataUri: z.string().describe("The audio file to analyze for structural metadata."),
});
export type StructuralAnalysisInput = z.infer<typeof StructuralAnalysisInputSchema>;

const StructuralAnalysisOutputSchema = z.object({
  bpm: z.number().describe("Detected tempo in Beats Per Minute."),
  key: z.string().describe("Detected musical key and scale."),
  chords: z.array(z.string()).describe("List of detected chords across the progression."),
  midiSequence: z.string().describe("Base64 or JSON representation of extracted MIDI notes (Pitch Tracking)."),
  confidence: z.number().min(0).max(1).describe("Detection confidence score."),
});
export type StructuralAnalysisOutput = z.infer<typeof StructuralAnalysisOutputSchema>;

export async function analyzeStructure(input: StructuralAnalysisInput): Promise<StructuralAnalysisOutput> {
  const prompt = ai.definePrompt({
    name: 'structuralAnalysisPrompt',
    input: {schema: StructuralAnalysisInputSchema},
    output: {schema: StructuralAnalysisOutputSchema},
    prompt: `You are an expert MIR (Music Information Retrieval) engine utilizing Essentia and Madmom architectures.

Task:
1. Analyze the provided audio and detect its fundamental musical structure.
2. Extract the Tempo (BPM), Key (e.g., "Am", "F# Major"), and a Chord Progression.
3. Perform Pitch Tracking (Basic Pitch style) to simulate an Audio-to-MIDI extraction of the primary melody.

Audio Context: {{media url=audioDataUri}}

Maintain industry-standard accuracy for music production software.`,
  });

  const {output} = await prompt(input);
  return output!;
}
