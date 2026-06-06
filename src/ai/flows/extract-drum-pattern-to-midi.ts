'use server';
/**
 * @fileOverview A Genkit flow for extracting rhythmic drum patterns from an audio loop and converting them into a structured MIDI sequence.
 *
 * - extractDrumPatternToMIDI - A function that handles the drum pattern extraction process.
 * - ExtractDrumPatternToMIDIInput - The input type for the extractDrumPatternToMIDI function.
 * - ExtractDrumPatternToMIDIOutput - The return type for the extractDrumPatternToMIDI function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractDrumPatternToMIDIInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "The audio loop containing drum patterns, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    )
    .brand('AudioDataUri'), // Branding to distinguish from generic strings
});

export type ExtractDrumPatternToMIDIInput = z.infer<
  typeof ExtractDrumPatternToMIDIInputSchema
>;

const ExtractDrumPatternToMIDIOutputSchema = z.object({
  midiEvents: z
    .array(
      z.object({
        beat: z
          .number()
          .describe(
            'The beat number (e.g., 0, 0.25, 0.5, 0.75 for 16th notes relative to the start of the audio loop).'
          ),
        drumSound: z
          .string()
          .describe(
            'The name of the drum sound (e.g., "kick", "snare", "hi-hat closed", "hi-hat open", "clap", "rimshot", "tom").'
          ),
        velocity: z
          .number()
          .int()
          .min(0)
          .max(127)
          .describe('The MIDI velocity for the drum hit (0-127).'),
      })
    )
    .describe(
      'An array of drum MIDI events, each specifying the beat, drum sound, and velocity.'
    ),
});

export type ExtractDrumPatternToMIDIOutput = z.infer<
  typeof ExtractDrumPatternToMIDIOutputSchema
>;

export async function extractDrumPatternToMIDI(
  input: ExtractDrumPatternToMIDIInput
): Promise<ExtractDrumPatternToMIDIOutput> {
  return extractDrumPatternToMIDIFlow(input);
}

const extractDrumPatternPrompt = ai.definePrompt({
  name: 'extractDrumPatternPrompt',
  input: {schema: ExtractDrumPatternToMIDIInputSchema},
  output: {schema: ExtractDrumPatternToMIDIOutputSchema},
  prompt: `You are an expert audio engineer specializing in drum pattern transcription. Your task is to analyze the provided audio loop and extract all distinct drum hits.

For each drum hit, identify the drum sound (e.g., 'kick', 'snare', 'hi-hat closed', 'hi-hat open', 'clap', 'rimshot', 'tom'), its approximate beat timing relative to the start of the loop (e.g., 0, 0.25, 0.5, 0.75 for 16th notes), and an estimated MIDI velocity (0-127) indicating its intensity.

Output this information as a JSON array of objects, where each object has 'beat', 'drumSound', and 'velocity' fields. The JSON must be parseable and contain only the array.

Audio Loop: {{media url=audioDataUri}}`,
});

const extractDrumPatternToMIDIFlow = ai.defineFlow(
  {
    name: 'extractDrumPatternToMIDIFlow',
    inputSchema: ExtractDrumPatternToMIDIInputSchema,
    outputSchema: ExtractDrumPatternToMIDIOutputSchema,
  },
  async input => {
    const {output} = await extractDrumPatternPrompt(input);
    return output!;
  }
);
