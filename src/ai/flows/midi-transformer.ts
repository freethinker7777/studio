'use server';
/**
 * @fileOverview A professional MIDI mutation engine based on Advanced MIDI Renderer logic.
 * Handles transformations like Inversion, Reversal, Quantization, and Humanization.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MIDIEventSchema = z.object({
  pitch: z.number().describe("MIDI pitch (0-127)"),
  startTick: z.number().describe("Timing tick for the start of the note"),
  durationTicks: z.number().describe("Length of the note in ticks"),
  velocity: z.number().describe("Volume of the note (0-127)"),
});

const MIDITransformerInputSchema = z.object({
  notes: z.array(MIDIEventSchema).describe("The sequence of MIDI notes to transform."),
  operation: z.enum([
    'Flip (Invert)',
    'Reverse',
    'Snap to Beat (Quantize)',
    'Add Feel (Humanize)',
    'Fix Harmony (Repair Chords)',
    'Repair Durations',
    'Solo Piano Summary'
  ]).describe("The musical transformation to apply."),
});
export type MIDITransformerInput = z.infer<typeof MIDITransformerInputSchema>;

const MIDITransformerOutputSchema = z.object({
  transformedNotes: z.array(MIDIEventSchema),
  description: z.string().describe("A professional layman's explanation of what was changed."),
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
    - Flip (Invert): Mirror the pitches across the vertical center of the sequence.
    - Reverse: Reverse the sequence in time so the last note plays first.
    - Snap to Beat: Align all start ticks to a 16th note grid (assuming 480 ticks per quarter note).
    - Add Feel: Slightly randomize velocity (+/- 10) and start times for a human, groovy feel.
    - Fix Harmony: Detect and repair chord misalignments.
    - Repair Durations: Standardize note lengths for a cleaner performance.
    - Solo Piano Summary: Consolidate multiple voices into a single melodic line.
    
    Input Notes: {{notes}}
    
    Return the transformed notes and a friendly, encouraging explanation of the musical result in layman's terms.`,
  });

  const {output} = await prompt(input);
  return output!;
}
