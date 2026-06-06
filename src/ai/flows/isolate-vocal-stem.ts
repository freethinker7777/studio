'use server';
/**
 * @fileOverview A Genkit flow for isolating the vocal track from an uploaded song.
 *
 * - isolateVocalStem - A function that handles the vocal stem isolation process.
 * - IsolateVocalStemInput - The input type for the isolateVocalStem function.
 * - IsolateVocalStemOutput - The return type for the isolateVocalStem function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IsolateVocalStemInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "The audio of a song, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type IsolateVocalStemInput = z.infer<typeof IsolateVocalStemInputSchema>;

const IsolateVocalStemOutputSchema = z.object({
  vocalStemDataUri: z
    .string()
    .describe(
      "The isolated vocal stem as a data URI. The format must be 'data:<mimetype>;base64,<encoded_data>', where mimetype is typically audio/wav or audio/mpeg, and encoded_data is the Base64 representation of the vocal track."
    ),
});
export type IsolateVocalStemOutput = z.infer<typeof IsolateVocalStemOutputSchema>;

export async function isolateVocalStem(input: IsolateVocalStemInput): Promise<IsolateVocalStemOutput> {
  return isolateVocalStemFlow(input);
}

const isolateVocalStemPrompt = ai.definePrompt({
  name: 'isolateVocalStemPrompt',
  input: {schema: IsolateVocalStemInputSchema},
  output: {schema: IsolateVocalStemOutputSchema},
  prompt: `You are an expert audio engineer AI specializing in high-fidelity vocal and instrument separation using advanced neural network techniques.
  Your task is to take the provided audio file and perform a precise separation to isolate only the vocal track.
  After isolating the vocal track, encode it as a Base64 data URI and return it within a JSON object conforming to the specified output schema.
  Ensure the output is a valid JSON string with the 'vocalStemDataUri' field containing the complete data URI (including MIME type).

  Audio to process: {{media url=audioDataUri}}`,
});

const isolateVocalStemFlow = ai.defineFlow(
  {
    name: 'isolateVocalStemFlow',
    inputSchema: IsolateVocalStemInputSchema,
    outputSchema: IsolateVocalStemOutputSchema,
  },
  async (input) => {
    // Calling the prompt, which is expected to return a JSON object with the vocalStemDataUri.
    const {output} = await isolateVocalStemPrompt(input);

    if (!output || !output.vocalStemDataUri) {
        throw new Error('Failed to isolate vocal stem or the output format was incorrect.');
    }

    // Optional: Add basic validation for the returned data URI format.
    // A more robust validation would involve parsing the MIME type and checking base64 encoding.
    if (!output.vocalStemDataUri.startsWith('data:audio/') || !output.vocalStemDataUri.includes(';base64,')) {
        console.warn('The AI returned a vocalStemDataUri that does not appear to be a valid audio data URI. Attempting to proceed.');
    }

    return output;
  }
);
