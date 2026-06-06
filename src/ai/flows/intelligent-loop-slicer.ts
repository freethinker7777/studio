'use server';
/**
 * @fileOverview A Genkit flow for intelligent audio slicing and transient analysis.
 * Inspired by professional tools like Fruity Slicer and Granulizer.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentLoopSlicerInputSchema = z.object({
  audioDataUri: z.string().describe("The audio loop to be sliced, as a base64 data URI."),
  sliceSensitivity: z.number().min(0).max(1).default(0.5).describe("Sensitivity for transient detection."),
});

export type IntelligentLoopSlicerInput = z.infer<typeof IntelligentLoopSlicerInputSchema>;

const IntelligentLoopSlicerOutputSchema = z.object({
  slices: z.array(z.object({
    startTime: z.number().describe("Start time of the slice in seconds."),
    endTime: z.number().describe("End time of the slice in seconds."),
    label: z.string().describe("Descriptive label for the slice content (e.g., 'Kick', 'Ghost Snare')."),
    velocity: z.number().describe("Estimated velocity of the transient (0-127)."),
  })),
  summary: z.string().describe("Brief analysis of the rhythmic structure and slicing logic applied."),
});

export type IntelligentLoopSlicerOutput = z.infer<typeof IntelligentLoopSlicerOutputSchema>;

export async function intelligentLoopSlicer(input: IntelligentLoopSlicerInput): Promise<IntelligentLoopSlicerOutput> {
  const prompt = ai.definePrompt({
    name: 'intelligentLoopSlicerPrompt',
    input: {schema: IntelligentLoopSlicerInputSchema},
    output: {schema: IntelligentLoopSlicerOutputSchema},
    prompt: `You are an expert audio engineer using a virtual 'Fruity Slicer' system. 
    Analyze the provided audio loop and identify all significant transients for slicing.
    
    Sensitivity: {{{sliceSensitivity}}}
    
    Your task:
    1. Detect start and end points for every rhythmic hit.
    2. Label each slice based on its spectral characteristics (Kick, Snare, Hi-hat, Perc).
    3. Estimate MIDI velocity for each slice.
    
    Audio: {{media url=audioDataUri}}`,
  });

  const {output} = await prompt(input);
  return output!;
}
