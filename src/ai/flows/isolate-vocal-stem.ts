
'use server';
/**
 * @fileOverview A professional Genkit flow for multi-stem audio separation.
 * Isolates vocals, drums, bass, and other instruments using advanced neural networks.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IsolateStemsInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "The audio of a song to separate, as a base64 encoded data URI."
    ),
});
export type IsolateStemsInput = z.infer<typeof IsolateStemsInputSchema>;

const IsolateStemsOutputSchema = z.object({
  vocals: z.string().describe("Base64 audio for isolated vocals."),
  drums: z.string().describe("Base64 audio for isolated drums."),
  bass: z.string().describe("Base64 audio for isolated bass."),
  other: z.string().describe("Base64 audio for remaining instruments."),
  bpm: z.number().describe("Detected BPM of the track."),
  key: z.string().describe("Detected musical key of the track."),
});
export type IsolateStemsOutput = z.infer<typeof IsolateStemsOutputSchema>;

export async function isolateStems(input: IsolateStemsInput): Promise<IsolateStemsOutput> {
  const prompt = ai.definePrompt({
    name: 'isolateStemsPrompt',
    input: {schema: IsolateStemsInputSchema},
    output: {schema: IsolateStemsOutputSchema},
    prompt: `You are an expert AI audio separator like Moises. 
    Analyze the provided audio file and perform a high-fidelity separation into four stems: vocals, drums, bass, and other.
    Also, detect the BPM and musical key.
    
    Output the results as base64 data URIs for each stem.
    
    Audio: {{media url=audioDataUri}}`,
  });

  const {output} = await prompt(input);
  return output!;
}
