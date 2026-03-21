import { ProductType } from '@prisma/client';
import { GeneratedProductSections, ProductInput } from './types';

const productTypeCopy: Record<ProductType, { noun: string; sectionLabel: string }> = {
  EBOOK: { noun: 'ebook', sectionLabel: 'chapter' },
  PLANNER: { noun: 'planner', sectionLabel: 'planning section' },
  PROMPT_PACK: { noun: 'prompt pack', sectionLabel: 'prompt cluster' },
  JOURNAL: { noun: 'journal', sectionLabel: 'reflection module' },
  WORKBOOK: { noun: 'workbook', sectionLabel: 'exercise module' },
  CHECKLIST: { noun: 'checklist', sectionLabel: 'checklist section' },
  SWIPE_FILE: { noun: 'swipe file', sectionLabel: 'swipe category' },
};

export function createMockGeneration(input: ProductInput): GeneratedProductSections {
  const meta = productTypeCopy[input.productType];
  const titleRoot = `${input.niche} ${meta.noun}`;

  return {
    titleOptions: [
      `${input.audience} ${meta.noun} Blueprint`,
      `${titleRoot}: The Creator Edition`,
      `Profitable ${input.niche} for ${input.audience}`,
    ],
    subtitleOptions: [
      `A ${input.tone.toLowerCase()} roadmap to help ${input.audience.toLowerCase()} reach faster outcomes.`,
      `Turn ${input.niche.toLowerCase()} knowledge into a sellable asset with a ${input.desiredLength.toLowerCase()} format.`,
      `Built to support a ${input.monetizationGoal.toLowerCase()} monetization goal.`,
    ],
    promiseStatement: `This ${meta.noun} helps ${input.audience.toLowerCase()} take focused action in ${input.niche.toLowerCase()} with a ${input.tone.toLowerCase()} voice and a clear path toward ${input.monetizationGoal.toLowerCase()}.`,
    outline: [
      {
        title: `Position the offer for ${input.audience}`,
        bullets: [
          `Clarify the top pain points in ${input.niche.toLowerCase()}.`,
          'Define the transformation buyers want.',
          'Frame the product around a fast initial win.',
        ],
      },
      {
        title: `Build the core ${meta.sectionLabel}`,
        bullets: [
          `Break the process into a ${input.desiredLength.toLowerCase()} format.`,
          'Use checklists, prompts, and examples to make action obvious.',
          'Include quick-start guidance and suggested routines.',
        ],
      },
      {
        title: 'Monetize and extend the customer journey',
        bullets: [
          'Present a direct next step after the core product.',
          'Bundle templates, coaching, or community where relevant.',
          'Use testimonials and FAQs to reduce hesitation.',
        ],
      },
    ],
    contentMarkdown: `# ${input.audience} ${meta.noun} Blueprint\n\n## Promise\n${input.niche} becomes easier to apply when ${input.audience.toLowerCase()} have a focused system they can follow. This product gives them a polished, creator-friendly framework designed for ${input.monetizationGoal.toLowerCase()}.\n\n## Section 1: Quick-start strategy\n- Identify the immediate outcome the buyer wants.\n- Audit what is blocking momentum today.\n- Choose a simple milestone for week one.\n\n## Section 2: Repeatable execution\n1. Create a weekly rhythm.\n2. Use templates to reduce decision fatigue.\n3. Track progress with simple review prompts.\n\n## Section 3: Make the product feel premium\n- Add examples that feel specific to ${input.audience.toLowerCase()}.\n- Layer in prompts, swipe copy, or planning pages.\n- Close with a call to action tied to your next offer.\n\n## Final encouragement\nRemind buyers that consistency beats complexity and that the product is designed to create traction quickly.`,
    gumroadDescription: `## What you'll get\n\nA premium ${meta.noun} built for ${input.audience.toLowerCase()} who want results in ${input.niche.toLowerCase()}.\n\n### Inside the product\n- Clear transformation promise\n- Actionable framework with easy wins\n- Ready-to-use prompts, templates, or planning guidance\n- Upsell pathway aligned to ${input.monetizationGoal.toLowerCase()}\n\n### Best for\nCreators, coaches, and digital entrepreneurs who want a polished asset they can launch fast.`,
    faq: `## Frequently Asked Questions\n\n**Who is this for?**  
This is designed for ${input.audience.toLowerCase()} who want a clear path in ${input.niche.toLowerCase()}.\n\n**How long is it?**  
The current scope is planned as ${input.desiredLength.toLowerCase()}, which keeps it focused but valuable.\n\n**Can I customize it?**  
Yes. Every section is editable so you can refine examples, tone, and calls to action.\n\n**How does it help monetization?**  
The structure supports ${input.monetizationGoal.toLowerCase()} through clearer positioning, stronger outcomes, and logical upsells.`,
    coverImagePrompt: `Modern premium ${meta.noun} cover for ${input.audience.toLowerCase()} in ${input.niche.toLowerCase()}, clean typography, soft gradient, editorial layout, minimal SaaS aesthetic, polished lighting, marketplace-ready mockup.`,
    upsells: [
      `${input.niche} implementation toolkit with templates and worksheets.`,
      `Mini video walkthrough that helps ${input.audience.toLowerCase()} apply the product faster.`,
      `Private prompt or planning vault that expands the ${meta.noun} into an ongoing membership offer.`,
    ],
  };
}

const seedInputs: ProductInput[] = [
  {
    niche: 'personal finance for freelancers',
    audience: 'independent creatives',
    productType: ProductType.EBOOK,
    tone: 'confident',
    desiredLength: '40 pages',
    monetizationGoal: 'selling a premium starter guide',
  },
  {
    niche: 'wellness habit building',
    audience: 'busy professionals',
    productType: ProductType.PLANNER,
    tone: 'encouraging',
    desiredLength: '30 pages',
    monetizationGoal: 'building a recurring customer base',
  },
  {
    niche: 'AI content workflows',
    audience: 'marketing consultants',
    productType: ProductType.PROMPT_PACK,
    tone: 'strategic',
    desiredLength: '60 prompts',
    monetizationGoal: 'launching a high-converting tripwire product',
  },
];

export const seedProducts: Array<ProductInput & GeneratedProductSections> = seedInputs.map((input) => ({
  ...input,
  ...createMockGeneration(input),
}));
