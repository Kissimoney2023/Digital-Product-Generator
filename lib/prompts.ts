import { ProductInput } from '@/lib/types';

export function buildSystemPrompt() {
  return [
    'You are an expert digital product strategist for solo creators.',
    'Return valid JSON only.',
    'Create premium, actionable, specific assets that are easy to sell online.',
    'Keep outputs commercially useful and avoid generic filler.',
  ].join(' ');
}

export function buildUserPrompt(input: ProductInput) {
  return JSON.stringify({
    task: 'Generate a digital product kit.',
    schema: {
      titleOptions: ['string'],
      subtitleOptions: ['string'],
      promiseStatement: 'string',
      outline: [{ title: 'string', bullets: ['string'] }],
      contentMarkdown: 'markdown string',
      gumroadDescription: 'markdown string',
      faq: 'markdown string',
      coverImagePrompt: 'string',
      upsells: ['string'],
    },
    input,
    constraints: [
      'Write for the specified audience and tone.',
      'Make the outline cohesive and monetizable.',
      'Ensure markdown content is directly editable and exportable.',
      'FAQ should include objections, outcomes, and delivery expectations.',
      'Upsells should logically extend the core offer.',
    ],
  });
}
