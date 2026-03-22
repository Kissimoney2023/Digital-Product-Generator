'use client';

import { useMemo, useState, useTransition } from 'react';
import { AlertCircle, CheckCircle2, Save } from 'lucide-react';
import { ProductRecord } from '@/lib/types';
import { cn } from '@/lib/utils';

type TabKey = 'titles' | 'promise' | 'outline' | 'content' | 'sales' | 'faq' | 'cover' | 'upsells';

const tabs: Array<{ key: TabKey; label: string }> = [
  { key: 'titles', label: 'Titles' },
  { key: 'promise', label: 'Promise' },
  { key: 'outline', label: 'Outline' },
  { key: 'content', label: 'Markdown' },
  { key: 'sales', label: 'Gumroad' },
  { key: 'faq', label: 'FAQ' },
  { key: 'cover', label: 'Cover Prompt' },
  { key: 'upsells', label: 'Upsells' },
];

export function OutputTabs({ initialProduct }: { initialProduct: ProductRecord }) {
  const [activeTab, setActiveTab] = useState<TabKey>('titles');
  const [product, setProduct] = useState(initialProduct);
  const [message, setMessage] = useState('');
  const [outlineDraft, setOutlineDraft] = useState(JSON.stringify(initialProduct.outline, null, 2));
  const [outlineError, setOutlineError] = useState('');
  const [isPending, startTransition] = useTransition();

  const titleText = useMemo(() => product.titleOptions.join('\n'), [product.titleOptions]);
  const subtitleText = useMemo(() => product.subtitleOptions.join('\n'), [product.subtitleOptions]);
  const upsellText = useMemo(() => product.upsells.join('\n'), [product.upsells]);

  function updateField<K extends keyof ProductRecord>(key: K, value: ProductRecord[K]) {
    setProduct((current) => ({ ...current, [key]: value }));
  }

  function saveProduct() {
    setMessage('');
    setOutlineError('');

    let nextOutline = product.outline;
    try {
      nextOutline = JSON.parse(outlineDraft) as ProductRecord['outline'];
    } catch {
      setOutlineError('Outline must be valid JSON before saving.');
      return;
    }

    startTransition(async () => {
      const response = await fetch(`/api/products/${product.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...product, outline: nextOutline }),
      });

      if (!response.ok) {
        setMessage('Unable to save changes.');
        return;
      }

      const payload = (await response.json()) as { product: ProductRecord };
      setProduct(payload.product);
      setOutlineDraft(JSON.stringify(payload.product.outline, null, 2));
      setMessage('Saved successfully.');
    });
  }

  return (
    <section className="rounded-[2rem] border border-black/5 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-6 py-5">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-semibold transition',
                activeTab === tab.key ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          {message ? <span className="text-sm text-emerald-600">{message}</span> : null}
          <button
            type="button"
            onClick={saveProduct}
            disabled={isPending}
            className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:opacity-60"
          >
            {message ? <CheckCircle2 className="size-4" /> : <Save className="size-4" />}
            {isPending ? 'Saving...' : 'Save changes'}
          </button>
        </div>
      </div>
      <div className="p-6">
        {activeTab === 'titles' ? (
          <div className="grid gap-6 lg:grid-cols-2">
            <label className="space-y-3">
              <span className="text-sm font-semibold text-slate-700">Title options</span>
              <textarea
                className="min-h-48 w-full rounded-3xl border border-slate-200 p-4 text-sm text-slate-700 outline-none ring-0 focus:border-violet-400"
                value={titleText}
                onChange={(event) => updateField('titleOptions', event.target.value.split('\n').filter(Boolean))}
              />
            </label>
            <label className="space-y-3">
              <span className="text-sm font-semibold text-slate-700">Subtitle options</span>
              <textarea
                className="min-h-48 w-full rounded-3xl border border-slate-200 p-4 text-sm text-slate-700 outline-none ring-0 focus:border-violet-400"
                value={subtitleText}
                onChange={(event) => updateField('subtitleOptions', event.target.value.split('\n').filter(Boolean))}
              />
            </label>
          </div>
        ) : null}

        {activeTab === 'promise' ? (
          <textarea className="min-h-52 w-full rounded-3xl border border-slate-200 p-4 text-sm text-slate-700 focus:border-violet-400" value={product.promiseStatement} onChange={(event) => updateField('promiseStatement', event.target.value)} />
        ) : null}

        {activeTab === 'outline' ? (
          <div className="space-y-3">
            <textarea className="min-h-80 w-full rounded-3xl border border-slate-200 p-4 font-mono text-sm text-slate-700 focus:border-violet-400" value={outlineDraft} onChange={(event) => setOutlineDraft(event.target.value)} />
            {outlineError ? <p className="inline-flex items-center gap-2 text-sm text-rose-500"><AlertCircle className="size-4" />{outlineError}</p> : null}
          </div>
        ) : null}

        {activeTab === 'content' ? (
          <textarea className="min-h-[32rem] w-full rounded-3xl border border-slate-200 p-4 text-sm text-slate-700 focus:border-violet-400" value={product.contentMarkdown} onChange={(event) => updateField('contentMarkdown', event.target.value)} />
        ) : null}

        {activeTab === 'sales' ? (
          <textarea className="min-h-80 w-full rounded-3xl border border-slate-200 p-4 text-sm text-slate-700 focus:border-violet-400" value={product.gumroadDescription} onChange={(event) => updateField('gumroadDescription', event.target.value)} />
        ) : null}

        {activeTab === 'faq' ? (
          <textarea className="min-h-80 w-full rounded-3xl border border-slate-200 p-4 text-sm text-slate-700 focus:border-violet-400" value={product.faq} onChange={(event) => updateField('faq', event.target.value)} />
        ) : null}

        {activeTab === 'cover' ? (
          <textarea className="min-h-52 w-full rounded-3xl border border-slate-200 p-4 text-sm text-slate-700 focus:border-violet-400" value={product.coverImagePrompt} onChange={(event) => updateField('coverImagePrompt', event.target.value)} />
        ) : null}

        {activeTab === 'upsells' ? (
          <textarea className="min-h-52 w-full rounded-3xl border border-slate-200 p-4 text-sm text-slate-700 focus:border-violet-400" value={upsellText} onChange={(event) => updateField('upsells', event.target.value.split('\n').filter(Boolean))} />
        ) : null}
      </div>
    </section>
  );
}
