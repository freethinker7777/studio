'use server';
/**
 * @fileOverview A Genkit flow for harmonizing or re-keying a melodic line or an entire track to a chosen musical key.
 *
 * - harmonizeAndRekeyTrack - A function that handles the audio re-keying process.
 * - HarmonizeAndRekeyTrackInput - The input type for the harmonizeAndRekeyTrack function.
 * - HarmonizeAndRekeyTrackOutput - The return type for the harmonizeAndRekeyTrack function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import chordData from '@/app/lib/chords.json';

// Input Schema
const HarmonizeAndRekeyTrackInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "The audio track or melodic line to re-key, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  targetKey: z.string().describe('The musical key to re-key the audio to (e.g., "C Major", "A Minor", "E♭ Dorian").'),
  harmonizationStyle: z
    .string()
    .optional()
    .describe(
      'Optional: A description of the desired harmonization or re-keying style (e.g., "jazzy chords", "classical counterpoint", "simple triads", "experimental").'
    ),
});
export type HarmonizeAndRekeyTrackInput = z.infer<typeof HarmonizeAndRekeyTrackInputSchema>;

// Output Schema
const HarmonizeAndRekeyTrackOutputSchema = z.object({
  rekeyedAudioDataUri: z
    .string()
    .describe(
      "The re-keyed and/or harmonized audio track as a data URI. This will be a base64 encoded WAV file."
    ),
  originalKeyDetected: z.string().optional().describe('The musical key detected in the original audio track.'),
  descriptionOfChanges: z
    .string()
    .describe(
      'A detailed description of how the audio was re-keyed or harmonized, including the original key detected and the techniques applied.'
    ),
});
export type HarmonizeAndRekeyTrackOutput = z.infer<typeof HarmonizeAndRekeyTrackOutputSchema>;

// Define a placeholder tool for re-keying audio.
const rekeyAudioTool = ai.defineTool(
  {
    name: 'rekeyAudioTool',
    description: 'Re-keys and/or harmonizes an audio track to a specified musical key and style, returning the processed audio as a data URI.',
    inputSchema: z.object({
      originalAudio: z.string().describe('The original audio track as a data URI.'),
      targetKey: z.string().describe('The musical key to re-key to (e.g., "C Major").'),
      style: z.string().optional().describe('Optional: The desired harmonization or re-keying style.'),
    }),
    outputSchema: z.object({
      rekeyedAudio: z.string().describe('The re-keyed audio track as a data URI.'),
      detectedOriginalKey: z.string().optional().describe('The musical key detected in the original audio.'),
      processingSummary: z.string().describe('Summary of the re-keying process.'),
    }),
  },
  async (input) => {
    console.log(`Simulating audio re-keying to ${input.targetKey} with style: ${input.style || 'default'}.`);
    const mockWavBase64 = "data:audio/wav;base64,UklGRiX/AQBXQVZFZm10IBAAAAABAAEARKwAAEByAAABAAgAZGF0YQH/AQAAAA==";
    const detectedKey = "C Major";
    const summary = `Audio was conceptually re-keyed from ${detectedKey} to ${input.targetKey} using a ${input.style || 'standard'} harmonization approach.`;

    return {
      rekeyedAudio: mockWavBase64,
      detectedOriginalKey: detectedKey,
      processingSummary: summary,
    };
  }
);

// Define the prompt
const harmonizeAndRekeyTrackPrompt = ai.definePrompt({
  name: 'harmonizeAndRekeyTrackPrompt',
  input: {schema: HarmonizeAndRekeyTrackInputSchema},
  output: {schema: HarmonizeAndRekeyTrackOutputSchema},
  tools: [rekeyAudioTool],
  prompt: `You are an expert music producer and harmonic analysis AI. 

When re-keying or harmonizing, follow these chord naming and symbol conventions for professional accuracy:
{{#each chordNamingConventions}}
- {{name}}: {{#each alternates}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}
{{/each}}

Based on the user's request, you will use the 'rekeyAudioTool' to perform the necessary audio processing.

Input audio: {{media url=audioDataUri}}
Target key: {{{targetKey}}}
Harmonization style: {{{harmonizationStyle}}}

**Your Task:**
1. Call the 'rekeyAudioTool' with the provided inputs.
2. Construct a JSON response following the HarmonizeAndRekeyTrackOutputSchema.
3. In 'descriptionOfChanges', explain the musical reasoning behind the transformation, especially how you handled the requested key and style using the chord conventions provided above.`,
});

// Define the Genkit flow
const harmonizeAndRekeyTrackFlow = ai.defineFlow(
  {
    name: 'harmonizeAndRekeyTrackFlow',
    inputSchema: HarmonizeAndRekeyTrackInputSchema,
    outputSchema: HarmonizeAndRekeyTrackOutputSchema,
  },
  async (input) => {
    const {output} = await harmonizeAndRekeyTrackPrompt({
      ...input,
      chordNamingConventions: chordData.chordNamingConventions
    } as any);
    return output!;
  }
);

// Wrapper function to call the flow
export async function harmonizeAndRekeyTrack(
  input: HarmonizeAndRekeyTrackInput
): Promise<HarmonizeAndRekeyTrackOutput> {
  return harmonizeAndRekeyTrackFlow(input);
}
