'use server';
/**
 * @fileOverview A Genkit flow for designing synthetic sounds based on legacy synthesis engines.
 * Inspired by architectures like 3xOSC (Subtractive), DX10 (FM), Harmor (Additive), and Autogun/Ogun (Metallic).
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NeuralSoundDesignerInputSchema = z.object({
  prompt: z.string().describe("A descriptive prompt for the desired sound, e.g., 'A warm 3xOSC lead with heavy low-pass filtering'."),
  engineType: z.enum(['3xOSC (Subtractive)', 'DX10 (FM)', 'Harmor (Additive)', 'Granular', 'Autogun (Metallic)']).describe("The legacy synthesis engine to emulate."),
});

export type NeuralSoundDesignerInput = z.infer<typeof NeuralSoundDesignerInputSchema>;

const NeuralSoundDesignerOutputSchema = z.object({
  patchName: z.string(),
  description: z.string(),
  parameters: z.object({
    oscillatorConfig: z.array(z.string()).describe("Settings for oscillators/operators (e.g., 'Osc 1: Saw, Detune +12cents')."),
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
    modulationMatrix: z.array(z.string()).describe("LFO and Event mapping (e.g., 'LFO 1 -> Filter Cutoff')."),
    effects: z.array(z.string()),
  }),
  designReasoning: z.string().describe("Explanation of how the legacy engine architecture (like 3xOSC or Harmor) was utilized."),
});

export type NeuralSoundDesignerOutput = z.infer<typeof NeuralSoundDesignerOutputSchema>;

export async function neuralSoundDesigner(input: NeuralSoundDesignerInput): Promise<NeuralSoundDesignerOutput> {
  const prompt = ai.definePrompt({
    name: 'neuralSoundDesignerPrompt',
    input: {schema: NeuralSoundDesignerInputSchema},
    output: {schema: NeuralSoundDesignerOutputSchema},
    prompt: `You are a legendary sound designer specialized in legacy VST architectures like 3xOSC, DX10, Harmor, Autogun, and Ogun.
    
    User Request: {{{prompt}}}
    Engine Emulation: {{{engineType}}}
    
    Your Task:
    1. Construct a professional patch configuration based on the requested engine.
    2. If 3xOSC (Subtractive) is chosen, define the three oscillators, their waveforms, and detune.
    3. If FM (DX10 style) is chosen, specify operators and algorithms.
    4. If Additive/Resynthesis (Harmor style) is chosen, specify spectral partials or resynthesis envelopes.
    5. Define Cutoff & Resonance settings and a Modulation Matrix including LFO assignments.
    6. Provide a detailed design reasoning based on synthesis principles found in professional manuals.`,
  });

  const {output} = await prompt(input);
  return output!;
}
