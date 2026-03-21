import { ProductType } from '@prisma/client';
import { z } from 'zod';

const outlineItemSchema = z.object({
  title: z.string().min(1),
  bullets: z.array(z.string().min(1)).min(1),
});

export const productInputSchema = z.object({
  niche: z.string().min(2).max(120),
  audience: z.string().min(2).max(120),
  productType: z.nativeEnum(ProductType),
  tone: z.string().min(2).max(60),
  desiredLength: z.string().min(2).max(60),
  monetizationGoal: z.string().min(2).max(180),
});

export const generatedProductSchema = productInputSchema.extend({
  titleOptions: z.array(z.string().min(3)).min(3).max(6),
  subtitleOptions: z.array(z.string().min(3)).min(3).max(6),
  promiseStatement: z.string().min(12),
  outline: z.array(outlineItemSchema).min(3),
  contentMarkdown: z.string().min(50),
  gumroadDescription: z.string().min(50),
  faq: z.string().min(50),
  coverImagePrompt: z.string().min(12),
  upsells: z.array(z.string().min(3)).min(3).max(5),
});

export const exportRequestSchema = z.object({
  productId: z.string().cuid(),
  format: z.enum(['markdown', 'json', 'html', 'csv']),
});

export const productUpdateSchema = generatedProductSchema.partial().extend({
  titleOptions: z.array(z.string()).min(1).optional(),
  subtitleOptions: z.array(z.string()).min(1).optional(),
  outline: z.array(outlineItemSchema).min(1).optional(),
  upsells: z.array(z.string()).min(1).optional(),
});
