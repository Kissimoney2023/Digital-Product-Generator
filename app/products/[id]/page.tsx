import { notFound } from 'next/navigation';
import { ExportButtons } from '@/components/export-buttons';
import { OutputTabs } from '@/components/output-tabs';
import { getProductById } from '@/lib/product-service';
import { PRODUCT_TYPE_LABELS } from '@/lib/types';
import { formatDate } from '@/lib/utils';

export default async function ProductEditorPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="space-y-6">
      <section className="rounded-[2rem] border border-white/60 bg-white/80 p-6 shadow-sm backdrop-blur sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-600">
              {PRODUCT_TYPE_LABELS[product.productType]}
            </p>
            <h1 className="mt-2 text-4xl font-semibold text-slate-950">{product.titleOptions[0]}</h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">{product.promiseStatement}</p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-500">
              <span>Audience: {product.audience}</span>
              <span>Niche: {product.niche}</span>
              <span>Updated {formatDate(product.updatedAt)}</span>
            </div>
          </div>
          <ExportButtons product={product} />
        </div>
      </section>
      <OutputTabs initialProduct={product} />
    </main>
  );
}
