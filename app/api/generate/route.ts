import { NextResponse } from 'next/server';
import { generateProduct } from '@/lib/ai';
import { createProduct } from '@/lib/product-service';
import { productInputSchema } from '@/lib/validators';

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const input = productInputSchema.parse(json);
    const generated = await generateProduct(input);
    const product = await createProduct({ ...input, ...generated });

    return NextResponse.json({ productId: product.id, product });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Unable to generate product' }, { status: 400 });
  }
}
