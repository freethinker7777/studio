'use server';
/**
 * @fileOverview A professional MIDI mutation engine.
 * Handles advanced transformations like Inversion (Flip), Reversal, Quantization, and Humanization.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MIDIEventSchema = z.object({
  pitch: z.number(),
  startTick: z.number(),
  durationTicks: z.number(),
  velocity: z.number(),
});

const MIDITransformerInputSchema = z.object({
  notes: z.array(MIDIEventSchema).describe("The sequence of MIDI notes to transform."),
  operation: z.enum([
    'Flip (Invert)',
    'Reverse',
    'Snap to Beat (Quantize)',
    'Add Feel (Humanize)',
    'Fix Harmony (Repair Chords)',
    'Piano Summary'
  ]).describe("The musical transformation to apply."),
});
export type MIDITransformerInput = z.infer<typeof MIDITransformerInputSchema>;

const MIDITransformerOutputSchema = z.object({
  transformedNotes: z.array(MIDIEventSchema),
  description: z.string().describe("A layman's explanation of what was changed."),
});
export type MIDITransformerOutput = z.infer<typeof MIDITransformerOutputSchema>;

export async function transformMIDI(input: MIDITransformerInput): Promise<MIDITransformerOutput> {
  const prompt = ai.definePrompt({
    name: 'midiTransformerPrompt',
    input: {schema: MIDITransformerInputSchema},
    output: {schema: MIDITransformerOutputSchema},
    prompt: `You are a master MIDI engineer and musical theorist. 
    
    Transform the provided MIDI notes based on the operation: {{{operation}}}.
    
    Operations Guide:
    - Flip (Invert): Mirror the pitches around the average pitch.
    - Reverse: Keep pitches the same but play them in backward order.
    - Snap to Beat: Align start times to the nearest 16th note grid.
    - Add Feel: Slightly randomize velocities and timings for a human groove.
    - Fix Harmony: Adjust notes in a chord to be perfectly aligned and harmonically sound.
    
    Input Notes: {{notes}}
    
    Return the new notes and a friendly explanation of the musical result.`,
  });

  const {output} = await prompt(input);
  return output!;
}
