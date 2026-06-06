'use server';
/**
 * @fileOverview A Genkit flow for designing synthetic sounds based on legacy synthesis engines.
 * Inspired by architectures like DX10 (FM), Harmor (Additive/Resynthesis), and Ogun (Metallic).
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NeuralSoundDesignerInputSchema = z.object({
  prompt: z.string().describe("A descriptive prompt for the desired sound, e.g., 'A metallic FM bell with a long tail'."),
  engineType: z.enum(['FM', 'Additive', 'Granular', 'Subtractive']).describe("The synthesis engine to emulate."),
});

export type NeuralSoundDesignerInput = z.infer<typeof NeuralSoundDesignerInputSchema>;

const NeuralSoundDesignerOutputSchema = z.object({
  patchName: z.string(),
  description: z.string(),
  parameters: z.object({
    oscillators: z.array(z.string()),
    filterSettings: z.string(),
    modulationMatrix: z.array(z.string()),
    effects: z.array(z.string()),
  }),
  designReasoning: z.string().describe("Explanation of how the legacy engine architecture was utilized to meet the prompt."),
});

export type NeuralSoundDesignerOutput = z.infer<typeof NeuralSoundDesignerOutputSchema>;

export async function neuralSoundDesigner(input: NeuralSoundDesignerInput): Promise<NeuralSoundDesignerOutput> {
  const prompt = ai.definePrompt({
    name: 'neuralSoundDesignerPrompt',
    input: {schema: NeuralSoundDesignerInputSchema},
    output: {schema: NeuralSoundDesignerOutputSchema},
    prompt: `You are a legendary sound designer specialized in legacy VST architectures like DX10, Harmor, and Ogun.
    
    User Request: {{{prompt}}}
    Engine Emulation: {{{engineType}}}
    
    Task:
    1. Construct a professional patch configuration.
    2. If FM is chosen (DX10 style), specify operators and algorithms.
    3. If Additive/Resynthesis is chosen (Harmor/Ogun style), specify spectral partials or resynthesis envelopes.
    4. Provide a detailed design reasoning based on synthesis principles.`,
  });

  const {output} = await prompt(input);
  return output!;
}
