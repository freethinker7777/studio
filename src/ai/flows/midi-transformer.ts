'use server';
/**
 * @fileOverview A professional MIDI mutation engine based on Advanced MIDI Renderer logic.
 * Handles transformations like Inversion, Reversal, Quantization, and Humanization.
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
    
    Operations Guide (Layman Terms):
    - Flip (Invert): Mirror the pitches (make high notes low and low notes high).
    - Reverse: Play the sequence backward.
    - Snap to Beat: Align all notes perfectly to a 16th note grid.
    - Add Feel: Slightly randomize volume and timing for a more human, groovy feel.
    - Fix Harmony: Align and repair chords for perfect harmony.
    - Repair Durations: Even out note lengths for a cleaner performance.
    
    Input Notes: {{notes}}
    
    Return the transformed notes and a friendly explanation of the musical result.`,
  });

  const {output} = await prompt(input);
  return output!;
}
