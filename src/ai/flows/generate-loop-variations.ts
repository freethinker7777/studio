'use server';
/**
 * @fileOverview This file implements a Genkit flow that generates stylistic and rhythmic variations of a given audio loop.
 *
 * - generateLoopVariations - A function that generates variations of a musical loop.
 * - GenerateLoopVariationsInput - The input type for the generateLoopVariations function.
 * - GenerateLoopVariationsOutput - The return type for the generateLoopVariations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const GenerateLoopVariationsInputSchema = z.object({
  loopDescription: z.string().describe('A descriptive text of the original musical loop, e.g., "a funky drum beat with a tight snare."'),
  loopAudioDataUri: z
    .string()
    .describe(
      "The audio of the original loop, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  variationStyleDescription: z.string().describe('A description of the desired stylistic and rhythmic changes for the variations, e.g., "make it more syncopated with a swing feel," or "transform it into a driving techno groove."'),
});
export type GenerateLoopVariationsInput = z.infer<typeof GenerateLoopVariationsInputSchema>;

// Output Schema
const VariationOutputSchema = z.object({
  description: z.string().describe('A concise description of the generated variation, highlighting its stylistic and rhythmic changes from the original loop.'),
  midiSequenceDescription: z.string().describe('A textual representation of the key rhythmic and melodic elements of the variation, similar to a MIDI sequence (e.g., "Kick on 1, Snare on 2&4, Hi-hats on 16ths with open hat on every 3rd beat").'),
  audioDataUriPlaceholder: z.string().describe('A placeholder string representing where the generated audio data URI would be. For example, "data:audio/mp3;base64,<generated_audio_content>". Note: Actual audio generation is a separate process and this field serves as a conceptual representation.'),
});

const GenerateLoopVariationsOutputSchema = z.object({
  variations: z.array(VariationOutputSchema).describe('An array of generated loop variations.'),
});
export type GenerateLoopVariationsOutput = z.infer<typeof GenerateLoopVariationsOutputSchema>;

// Wrapper function
export async function generateLoopVariations(
  input: GenerateLoopVariationsInput
):
  Promise<GenerateLoopVariationsOutput> {
  return generateLoopVariationsFlow(input);
}

// Prompt definition
const generateVariationsPrompt = ai.definePrompt({
  name: 'generateLoopVariationsPrompt',
  input: { schema: GenerateLoopVariationsInputSchema },
  output: { schema: GenerateLoopVariationsOutputSchema },
  prompt: `You are a generative AI music assistant, part of the MorphoLoop application. Your task is to analyze an existing musical loop and create multiple distinct stylistic and rhythmic variations based on a requested style.\n\nAnalyze the following original loop information:\nOriginal Loop Description: {{{loopDescription}}}\nDesired Variation Style: {{{variationStyleDescription}}}\nOriginal Loop Audio: {{media url=loopAudioDataUri}}\n\nGenerate exactly 3 distinct variations. For each variation, provide:\n1.  A concise 'description' highlighting its stylistic and rhythmic changes from the original.\n2.  A 'midiSequenceDescription' which is a textual representation of the key rhythmic and melodic elements, akin to a MIDI pattern (e.g., "Kick on 1, Snare on 2&4, Hi-hats on 16ths with open hat on every 3rd beat").\n3.  An 'audioDataUriPlaceholder' which is a string indicating where the generated audio data URI would conceptually be. For example, 'data:audio/mp3;base64,<generated_audio_content>'. This field is for conceptual representation; actual audio generation occurs in a separate, dedicated process outside of this prompt's direct output.\n\nEnsure the output adheres strictly to the JSON schema provided.`,
});

// Flow definition
const generateLoopVariationsFlow = ai.defineFlow(
  {
    name: 'generateLoopVariationsFlow',
    inputSchema: GenerateLoopVariationsInputSchema,
    outputSchema: GenerateLoopVariationsOutputSchema,
  },
  async (input) => {
    const { output } = await generateVariationsPrompt(input);
    return output!;
  }
);
