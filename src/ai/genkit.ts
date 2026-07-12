import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {openAICompatible} from '@genkit-ai/compat-oai';

export const ai = genkit({
  plugins: [
    googleAI(),
    openAICompatible({
      name: 'openai',
      apiKey: process.env.OPENAI_API_KEY || '<YOUR_OPENAI_API_KEY>',
    }),
  ],
  model: 'googleai/gemini-2.5-flash',
});
