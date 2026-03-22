import OpenAI from 'openai';
import { GeneratedProductSections, ProductInput } from '@/lib/types';
import { createMockGeneration } from '@/lib/mock-data';
import { buildSystemPrompt, buildUserPrompt } from '@/lib/prompts';
import { generatedProductSchema } from '@/lib/validators';

function getClient() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return null;
  }

  return new OpenAI({ apiKey });
}

export async function generateProduct(input: ProductInput): Promise<GeneratedProductSections> {
  const client = getClient();

  if (!client) {
    return createMockGeneration(input);
  }

  const response = await client.responses.create({
    model: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
    temperature: 0.9,
    instructions: buildSystemPrompt(),
    input: buildUserPrompt(input),
    text: {
      format: {
        type: 'json_schema',
        name: 'digital_product_output',
        schema: {
          type: 'object',
          additionalProperties: false,
          properties: {
            titleOptions: { type: 'array', items: { type: 'string' }, minItems: 3 },
            subtitleOptions: { type: 'array', items: { type: 'string' }, minItems: 3 },
            promiseStatement: { type: 'string' },
            outline: {
              type: 'array',
              items: {
                type: 'object',
                additionalProperties: false,
                properties: {
                  title: { type: 'string' },
                  bullets: { type: 'array', items: { type: 'string' }, minItems: 1 },
                },
                required: ['title', 'bullets'],
              },
              minItems: 3,
            },
            contentMarkdown: { type: 'string' },
            gumroadDescription: { type: 'string' },
            faq: { type: 'string' },
            coverImagePrompt: { type: 'string' },
            upsells: { type: 'array', items: { type: 'string' }, minItems: 3, maxItems: 3 },
          },
          required: [
            'titleOptions',
            'subtitleOptions',
            'promiseStatement',
            'outline',
            'contentMarkdown',
            'gumroadDescription',
            'faq',
            'coverImagePrompt',
            'upsells'
          ],
        },
      },
    },
  });

  const rawText = response.output_text;
  if (!rawText) {
    return createMockGeneration(input);
  }

  const parsed = JSON.parse(rawText);
  return generatedProductSchema.pick({
    titleOptions: true,
    subtitleOptions: true,
    promiseStatement: true,
    outline: true,
    contentMarkdown: true,
    gumroadDescription: true,
    faq: true,
    coverImagePrompt: true,
    upsells: true,
  }).parse(parsed);
}
