import { Product, ProductType } from '@prisma/client';
import { prisma } from '@/lib/db';
import { GeneratedProductSections, ProductInput, ProductRecord } from '@/lib/types';

function parseJsonField<T>(value: unknown): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function serializeProduct(product: Product): ProductRecord {
  return {
    id: product.id,
    niche: product.niche,
    audience: product.audience,
    productType: product.productType,
    tone: product.tone,
    desiredLength: product.desiredLength,
    monetizationGoal: product.monetizationGoal,
    titleOptions: parseJsonField<string[]>(product.titleOptions),
    subtitleOptions: parseJsonField<string[]>(product.subtitleOptions),
    promiseStatement: product.promiseStatement,
    outline: parseJsonField<Array<{ title: string; bullets: string[] }>>(product.outline),
    contentMarkdown: product.contentMarkdown,
    gumroadDescription: product.gumroadDescription,
    faq: product.faq,
    coverImagePrompt: product.coverImagePrompt,
    upsells: parseJsonField<string[]>(product.upsells),
    createdAt: product.createdAt.toISOString(),
    updatedAt: product.updatedAt.toISOString(),
  };
}

export async function listProducts() {
  const products = await prisma.product.findMany({
    orderBy: { updatedAt: 'desc' },
  });

  return products.map(serializeProduct);
}

export async function getProductById(id: string) {
  const product = await prisma.product.findUnique({ where: { id } });
  return product ? serializeProduct(product) : null;
}

export async function createProduct(input: ProductInput & GeneratedProductSections) {
  const product = await prisma.product.create({
    data: {
      ...input,
      productType: input.productType as ProductType,
      titleOptions: input.titleOptions,
      subtitleOptions: input.subtitleOptions,
      outline: input.outline,
      upsells: input.upsells,
    },
  });

  return serializeProduct(product);
}

export async function updateProduct(id: string, input: Partial<ProductInput & GeneratedProductSections>) {
  const product = await prisma.product.update({
    where: { id },
    data: {
      ...input,
      titleOptions: input.titleOptions,
      subtitleOptions: input.subtitleOptions,
      outline: input.outline,
      upsells: input.upsells,
    },
  });

  return serializeProduct(product);
}
