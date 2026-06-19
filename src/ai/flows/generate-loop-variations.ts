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
  prompt: `You are a generative AI music engine inspired by MusicGen. Your task is to architect multiple distinct stylistic and rhythmic variations.

**Controllable Generation:**
- Use the provided loop description as the primary prompt.
- If an audio reference is provided, ensure the variations respect its melodic or rhythmic DNA.
- Apply industry-standard chord naming conventions:
{{#each chordNamingConventions}}
- {{name}}: {{#each alternates}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}
{{/each}}

Original Context: {{{loopDescription}}}
Style Evolution: {{{variationStyleDescription}}}
{{#if loopAudioDataUri}}Reference Audio Provided: {{media url=loopAudioDataUri}}{{/if}}

Generate exactly 3 high-fidelity variations. Ensure each has a unique sonic character.`,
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