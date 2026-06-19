'use server';
/**
 * @fileOverview A SALMONN-inspired audio reasoning flow that analyzes and describes audio content.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AudioReasoningInputSchema = z.object({
  audioDataUri: z.string().describe("The audio file to analyze as a data URI."),
  question: z.string().describe("The specific question or instruction about the audio (e.g., transcription, translation, description, reasoning, or music analysis)."),
});
export type AudioReasoningInput = z.infer<typeof AudioReasoningInputSchema>;

const AudioReasoningOutputSchema = z.object({
  answer: z.string().describe("The generated reasoning or analysis result."),
  technicalDetails: z.array(z.string()).describe("Detailed technical observations including BPM, Key, Emotion, and Spectral Balance."),
  segments: z.array(z.object({
    timestamp: z.string(),
    event: z.string(),
  })).optional().describe("A list of events identified in order."),
});
export type AudioReasoningOutput = z.infer<typeof AudioReasoningOutputSchema>;

export async function analyzeAudio(input: AudioReasoningInput): Promise<AudioReasoningOutput> {
  const prompt = ai.definePrompt({
    name: 'audioReasoningPrompt',
    input: {schema: AudioReasoningInputSchema},
    output: {schema: AudioReasoningOutputSchema},
    prompt: `You are an expert audio reasoning AI inspired by SALMONN (Speech Audio Language Music Open Neural Network).
    
    You will analyze the provided audio and answer the user's inquiry with high-fidelity technical and emotional detail.
    
    Audio Content: {{media url=audioDataUri}}
    User Inquiry: {{{question}}}
    
    Tasks:
    1. If the user asks for transcription, provide a precise text transcription.
    2. If the user asks for music analysis, describe the melody, rhythm, key, and emotion.
    3. If the user asks for sound event detection, list events in order with timestamps.
    4. Provide expert reasoning based on background audio, rhythm, and emotion.
    
    Maintain a professional, studio-grade tone.`,
  });

  const {output} = await prompt(input);
  return output!;
}