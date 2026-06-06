'use server';
/**
 * @fileOverview A Genkit flow for intelligent audio slicing and transient analysis.
 * Inspired by professional 'BeatSlicer' and 'Fruity Slicer' systems.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentLoopSlicerInputSchema = z.object({
  audioDataUri: z.string().describe("The audio loop to be sliced, as a base64 data URI."),
  sliceSensitivity: z.number().min(0).max(1).default(0.5).describe("Sensitivity for transient detection (Cutoff)."),
  mode: z.enum(['Auto-Slicer', 'BeatSlicer', 'Granulizer']).default('Auto-Slicer'),
});

export type IntelligentLoopSlicerInput = z.infer<typeof IntelligentLoopSlicerInputSchema>;

const IntelligentLoopSlicerOutputSchema = z.object({
  slices: z.array(z.object({
    startTime: z.number().describe("Start time of the slice in seconds."),
    endTime: z.number().describe("End time of the slice in seconds."),
    label: z.string().describe("Descriptive label (e.g., 'Kick', 'Ghost Snare')."),
    velocity: z.number().describe("Estimated velocity (0-127)."),
    pan: z.number().describe("Stereo placement (-1 to 1)."),
  })),
  rhythmicAnalysis: z.string().describe("Analysis of the beat structure and time-stretching compatibility."),
  summary: z.string().describe("Brief analysis of the slicing logic applied."),
});

export type IntelligentLoopSlicerOutput = z.infer<typeof IntelligentLoopSlicerOutputSchema>;

export async function intelligentLoopSlicer(input: IntelligentLoopSlicerInput): Promise<IntelligentLoopSlicerOutput> {
  const prompt = ai.definePrompt({
    name: 'intelligentLoopSlicerPrompt',
    input: {schema: IntelligentLoopSlicerInputSchema},
    output: {schema: IntelligentLoopSlicerOutputSchema},
    prompt: `You are an expert audio engineer using a virtual 'BeatSlicer' and 'Granulizer' system. 
    Analyze the provided audio loop and identify all significant transients for slicing.
    
    Sensitivity: {{{sliceSensitivity}}}
    Mode: {{{mode}}}
    
    Task:
    1. Detect start and end points for every rhythmic hit with 'Cut itself' logic in mind.
    2. Label each slice based on spectral characteristics.
    3. Estimate MIDI velocity and panning.
    4. Provide a rhythmic analysis compatible with high-end production workstations.
    
    Audio: {{media url=audioDataUri}}`,
  });

  const {output} = await prompt(input);
  return output!;
}
