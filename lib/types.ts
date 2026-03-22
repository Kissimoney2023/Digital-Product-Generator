import { ProductType } from '@prisma/client';

export const PRODUCT_TYPE_LABELS: Record<ProductType, string> = {
  EBOOK: 'Ebook',
  PLANNER: 'Planner',
  PROMPT_PACK: 'Prompt Pack',
  JOURNAL: 'Journal',
  WORKBOOK: 'Workbook',
  CHECKLIST: 'Checklist',
  SWIPE_FILE: 'Swipe File',
};

export type ProductTypeValue = keyof typeof PRODUCT_TYPE_LABELS;

export interface ProductInput {
  niche: string;
  audience: string;
  productType: ProductType;
  tone: string;
  desiredLength: string;
  monetizationGoal: string;
}

export interface GeneratedProductSections {
  titleOptions: string[];
  subtitleOptions: string[];
  promiseStatement: string;
  outline: Array<{ title: string; bullets: string[] }>;
  contentMarkdown: string;
  gumroadDescription: string;
  faq: string;
  coverImagePrompt: string;
  upsells: string[];
}

export interface ProductRecord extends ProductInput, GeneratedProductSections {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export const PRODUCT_TYPE_EXPORTS: Record<ProductType, string[]> = {
  EBOOK: ['markdown', 'json', 'html'],
  PLANNER: ['markdown', 'json', 'html'],
  PROMPT_PACK: ['markdown', 'json', 'html', 'csv'],
  JOURNAL: ['markdown', 'json', 'html'],
  WORKBOOK: ['markdown', 'json', 'html'],
  CHECKLIST: ['markdown', 'json', 'html', 'csv'],
  SWIPE_FILE: ['markdown', 'json', 'html'],
};
