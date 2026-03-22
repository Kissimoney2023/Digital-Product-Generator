import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { PRODUCT_TYPE_LABELS, ProductRecord } from '@/lib/types';
import { formatDate } from '@/lib/utils';

export function ProductCard({ product }: { product: ProductRecord }) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group rounded-3xl border border-black/5 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-600">
            {PRODUCT_TYPE_LABELS[product.productType]}
          </p>
          <h3 className="mt-3 text-xl font-semibold text-slate-900">{product.titleOptions[0]}</h3>
          <p className="mt-2 text-sm text-slate-600">{product.promiseStatement}</p>
        </div>
        <div className="rounded-2xl bg-slate-900 p-3 text-white transition group-hover:bg-violet-600">
          <ArrowUpRight className="size-4" />
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-500">
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700">
          <Sparkles className="size-3.5" />
          {product.audience}
        </span>
        <span>{product.niche}</span>
        <span>Updated {formatDate(product.updatedAt)}</span>
      </div>
    </Link>
  );
}
