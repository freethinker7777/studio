
import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const openAITest = ai.defineFlow(
  {
    name: 'openAITest',
    inputSchema: z.string(),
    outputSchema: z.string(),
  },
  async (prompt: string) => {
    const response = await ai.generate({
      model: 'openai/gpt-4',
      prompt,
    });
    return response.text;
  }
);
