'use server';
/**
 * @fileOverview A professional Genkit flow for designing neural instrument patches.
 * Supports reference audio conditioning for "DNA-based" sound synthesis.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NeuralSoundDesignerInputSchema = z.object({
  prompt: z.string().describe("A descriptive prompt for the desired sound, e.g., 'A warm sunset piano'."),
  engineType: z.enum(['3xOSC (Subtractive)', 'DX10 (FM)', 'Harmor (Additive)', 'Granular', 'Autogun (Metallic)']).describe("The legacy synthesis engine to emulate."),
  referenceAudioDataUri: z.string().optional().describe("Optional: An audio file to use as a spectral seed for the new sound."),
});

export type NeuralSoundDesignerInput = z.infer<typeof NeuralSoundDesignerInputSchema>;

const NeuralSoundDesignerOutputSchema = z.object({
  patchName: z.string(),
  description: z.string(),
  parameters: z.object({
    oscillatorConfig: z.array(z.string()).describe("Settings for oscillators (e.g., 'Osc 1: Saw, Detune +12cents')."),
    filterSettings: z.object({
      type: z.string(),
      cutoff: z.number().min(0).max(1),
      resonance: z.number().min(0).max(1),
    }),
    envelope: z.object({
      attack: z.number(),
      decay: z.number(),
      sustain: z.number(),
      release: z.number(),
    }).describe("ADSR settings."),
    modulationMatrix: z.array(z.string()).describe("LFO and Event mapping."),
    effects: z.array(z.string()),
  }),
  designReasoning: z.string().describe("Explanation of how the synthesis architecture was derived, especially if reference audio was used."),
});

export type NeuralSoundDesignerOutput = z.infer<typeof NeuralSoundDesignerOutputSchema>;

export async function neuralSoundDesigner(input: NeuralSoundDesignerInput): Promise<NeuralSoundDesignerOutput> {
  const prompt = ai.definePrompt({
    name: 'neuralSoundDesignerPrompt',
    input: {schema: NeuralSoundDesignerInputSchema},
    output: {schema: NeuralSoundDesignerOutputSchema},
    prompt: `You are a master sound designer at MorphoLoop Studios.
    
    User Request: {{{prompt}}}
    Target Architecture: {{{engineType}}}
    {{#if referenceAudioDataUri}}Reference Sound Provided: {{media url=referenceAudioDataUri}}{{/if}}
    
    Your Task:
    1. Architect a professional patch configuration based on the requested engine.
    2. If a Reference Sound is provided, analyze its spectral DNA and ensure the new patch captures its harmonic "soul" while adhering to the text prompt.
    3. Define oscillators, filters (Cutoff & Resonance), and a full ADSR envelope.
    4. Provide detailed design reasoning that explains the alchemy used to create this sound.`,
  });

  const {output} = await prompt(input);
  return output!;
}
