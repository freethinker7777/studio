'use server';
/**
 * @fileOverview This file implements a Genkit flow that generates stylistic and rhythmic variations of a given audio loop.
 * It strictly adheres to the professional "Gig Bag Series: Picture Chords" naming conventions for all melodic variations.
 *
 * - generateLoopVariations - A function that generates variations of a musical loop.
 * - GenerateLoopVariationsInput - The input type for the generateLoopVariations function.
 * - GenerateLoopVariationsOutput - The return type for the generateLoopVariations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import chordData from '@/app/lib/chords.json';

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
  harmonicAnalysis: z.string().describe('A breakdown of the chords and voicings used, following the professional "Picture Chords" standards.'),
  audioDataUriPlaceholder: z.string().describe('A placeholder string representing where the generated audio data URI would be.'),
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
  prompt: `You are a generative AI music assistant, part of the MorphoLoop application. Your task is to analyze an existing musical loop and create multiple distinct stylistic and rhythmic variations based on a requested style.

**Professional Harmonic Standard:**
You MUST adhere to the following chord naming and symbol conventions for all melodic/harmonic content. These are based on the industry-standard "Gig Bag Series: Picture Chords" library:
{{#each chordNamingConventions}}
- {{name}}: {{#each alternates}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}
{{/each}}

Analyze the following original loop information:
Original Loop Description: {{{loopDescription}}}
Desired Variation Style: {{{variationStyleDescription}}}
Original Loop Audio: {{media url=loopAudioDataUri}}

Generate exactly 3 distinct variations. For each variation, provide:
1.  A concise 'description' highlighting its stylistic and rhythmic changes from the original.
2.  A 'midiSequenceDescription' which is a textual representation of the key rhythmic and melodic elements, akin to a MIDI pattern.
3.  A 'harmonicAnalysis' explaining how the chords were constructed using the professional naming conventions provided above.
4.  An 'audioDataUriPlaceholder' string.

Ensure the output adheres strictly to the JSON schema provided.`,
});

// Flow definition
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
