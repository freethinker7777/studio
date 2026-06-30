
import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const openAITest = ai.flow(
  {
    name: 'openAITest',
    inputSchema: z.string(),
    outputSchema: z.string(),
  },
  async (prompt) => {
    const llm = ai.model('openai/gpt-4');
    const response = await llm.generate({
      prompt,
    });
    return response.text();
  }
);
