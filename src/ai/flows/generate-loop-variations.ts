'use server';
/**
 * @fileOverview This file implements a Genkit flow that generates stylistic and rhythmic variations of a given audio loop.
 * Inspired by controllable music generation models like MusicGen.
 * 
 * - generateLoopVariations - A function that generates variations of a musical loop.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import chordData from '@/app/lib/chords.json';

// Input Schema
const GenerateLoopVariationsInputSchema = z.object({
  loopDescription: z.string().describe('A descriptive text of the original musical loop or desired style (e.g., "a funky drum beat with a tight snare" or "80s synthwave with a driving bass").'),
  loopAudioDataUri: z
    .string()
    .optional()
    .describe(
      "Optional: The audio of the original loop as a data URI for melody-conditioned generation."
    ),
  variationStyleDescription: z.string().describe('Instructions for stylistic and rhythmic evolution (e.g., "increase syncopation," "transform into a dark ambient sound").'),
});
export type GenerateLoopVariationsInput = z.infer<typeof GenerateLoopVariationsInputSchema>;

// Output Schema
const VariationOutputSchema = z.object({
  description: z.string().describe('Concise description of the mutation.'),
  midiSequenceDescription: z.string().describe('Textual representation of rhythmic and melodic elements.'),
  harmonicAnalysis: z.string().describe('Breakdown of chords following industry-standard naming conventions.'),
  audioDataUriPlaceholder: z.string().describe('Base64 placeholder representing the generated high-fidelity audio.'),
});

const GenerateLoopVariationsOutputSchema = z.object({
  variations: z.array(VariationOutputSchema).describe('An array of generated loop variations.'),
});
export type GenerateLoopVariationsOutput = z.infer<typeof GenerateLoopVariationsOutputSchema>;

// Prompt definition
const generateVariationsPrompt = ai.definePrompt({
  name: 'generateLoopVariationsPrompt',
  input: { schema: GenerateLoopVariationsInputSchema },
  output: { schema: GenerateLoopVariationsOutputSchema },
  prompt: `You are a controllable generative AI music engine inspired by MusicGen (FAIR Meta AI). 

Your task is to architect 3 distinct stylistic and rhythmic variations based on the original audio DNA.

**Controllable Generation Principles:**
- **Melody Guidance:** If an audio reference is provided, you must respect its melodic structure (Chroma similarity).
- **Stylistic Mutation:** Apply the user's instructions using high-parameter neural reasoning (simulating 3.3B parameter transformer models).
- **Professional Notation:** Apply industry-standard chord naming conventions:
{{#each chordNamingConventions}}
- {{name}}: {{#each alternates}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}
{{/each}}

Original Context: {{{loopDescription}}}
Mutation Instructions: {{{variationStyleDescription}}}
{{#if loopAudioDataUri}}Reference Melody DNA Provided: {{media url=loopAudioDataUri}}{{/if}}

Output exactly 3 variations. For each, provide a description of the mutation, a textual sequence breakdown, and a placeholder for high-fidelity audio.`,
});

const generateLoopVariationsFlow = ai.defineFlow(
  {
    name: 'generateLoopVariationsFlow',
    inputSchema: GenerateLoopVariationsInputSchema,
    outputSchema: GenerateLoopVariationsOutputSchema,
  },
  async (input) => {
    const { output } = await generateVariationsPrompt({
      ...input,
      chordNamingConventions: chordData.chordNamingConventions
    } as any);
    return output!;
  }
);

// Wrapper function
export async function generateLoopVariations(
  input: GenerateLoopVariationsInput
): Promise<GenerateLoopVariationsOutput> {
  return generateLoopVariationsFlow(input);
}
