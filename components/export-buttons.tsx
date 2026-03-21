'use client';

import { useState } from 'react';
import { Download } from 'lucide-react';
import { PRODUCT_TYPE_EXPORTS, ProductRecord } from '@/lib/types';

export function ExportButtons({ product }: { product: ProductRecord }) {
  const [loadingFormat, setLoadingFormat] = useState<string | null>(null);

  async function handleExport(format: string) {
    setLoadingFormat(format);
    try {
      const response = await fetch('/api/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id, format }),
      });

      if (!response.ok) {
        throw new Error('Export failed');
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${product.titleOptions[0].toLowerCase().replace(/[^a-z0-9]+/g, '-')}.${format === 'markdown' ? 'md' : format}`;
      link.click();
      URL.revokeObjectURL(url);
    } finally {
      setLoadingFormat(null);
    }
  }

  return (
    <div className="flex flex-wrap gap-3">
      {PRODUCT_TYPE_EXPORTS[product.productType].map((format) => (
        <button
          key={format}
          type="button"
          onClick={() => handleExport(format)}
          disabled={loadingFormat === format}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-violet-200 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Download className="size-4" />
          {loadingFormat === format ? `Exporting ${format}...` : `Export ${format.toUpperCase()}`}
        </button>
      ))}
    </div>
  );
}
