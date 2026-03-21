import { NextResponse } from 'next/server';
import { getProductById, updateProduct } from '@/lib/product-service';
import { productUpdateSchema } from '@/lib/validators';

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const { id } = params;
  const product = await getProductById(id);

  if (!product) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  return NextResponse.json({ product });
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const json = await request.json();
    const payload = productUpdateSchema.parse(json);
    const product = await updateProduct(id, payload);

    return NextResponse.json({ product });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Unable to save product' }, { status: 400 });
  }
}
