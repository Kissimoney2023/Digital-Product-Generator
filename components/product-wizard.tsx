'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ProductType } from '@prisma/client';
import { LoaderCircle, Sparkles } from 'lucide-react';
import { PRODUCT_TYPE_LABELS } from '@/lib/types';

const steps = [
  ['niche', 'audience'],
  ['productType', 'tone'],
  ['desiredLength', 'monetizationGoal'],
] as const;

const defaults = {
  niche: '',
  audience: '',
  productType: ProductType.EBOOK,
  tone: 'Confident',
  desiredLength: '25 pages',
  monetizationGoal: 'Create a premium lead magnet that converts to a core offer',
};

export function ProductWizard() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [form, setForm] = useState(defaults);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState<'idle' | 'generating'>('idle');

  const progress = useMemo(() => ((currentStep + 1) / steps.length) * 100, [currentStep]);

  function validateStep() {
    const nextErrors: Record<string, string> = {};
    for (const field of steps[currentStep]) {
      if (!String(form[field as keyof typeof form]).trim()) {
        nextErrors[field] = 'This field is required.';
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit() {
    if (!validateStep()) return;

    setLoading('generating');
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    setLoading('idle');
    if (!response.ok) {
      setErrors({ submit: 'Generation failed. Please review your inputs and try again.' });
      return;
    }

    const payload = (await response.json()) as { productId: string };
    router.push(`/products/${payload.productId}`);
    router.refresh();
  }

  return (
    <section className="rounded-[2rem] border border-white/60 bg-white/80 p-6 shadow-xl shadow-slate-200/50 backdrop-blur sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-600">Create Product</p>
          <h2 className="mt-2 text-3xl font-semibold text-slate-950">Guided generator wizard</h2>
        </div>
        <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600">Step {currentStep + 1} of {steps.length}</div>
      </div>
      <div className="mt-6 h-2 rounded-full bg-slate-100">
        <div className="h-2 rounded-full bg-violet-600 transition-all" style={{ width: `${progress}%` }} />
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">Niche</span>
          <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-400" value={form.niche} onChange={(event) => setForm((current) => ({ ...current, niche: event.target.value }))} placeholder="e.g. AI productivity for coaches" />
          {errors.niche ? <span className="text-sm text-rose-500">{errors.niche}</span> : null}
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">Audience</span>
          <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-400" value={form.audience} onChange={(event) => setForm((current) => ({ ...current, audience: event.target.value }))} placeholder="e.g. early-stage course creators" />
          {errors.audience ? <span className="text-sm text-rose-500">{errors.audience}</span> : null}
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">Product type</span>
          <select className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-400" value={form.productType} onChange={(event) => setForm((current) => ({ ...current, productType: event.target.value as ProductType }))}>
            {Object.entries(PRODUCT_TYPE_LABELS).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">Tone</span>
          <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-400" value={form.tone} onChange={(event) => setForm((current) => ({ ...current, tone: event.target.value }))} placeholder="e.g. strategic and warm" />
          {errors.tone ? <span className="text-sm text-rose-500">{errors.tone}</span> : null}
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">Desired length</span>
          <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-400" value={form.desiredLength} onChange={(event) => setForm((current) => ({ ...current, desiredLength: event.target.value }))} placeholder="e.g. 20 pages or 50 prompts" />
          {errors.desiredLength ? <span className="text-sm text-rose-500">{errors.desiredLength}</span> : null}
        </label>
        <label className="space-y-2 sm:col-span-2">
          <span className="text-sm font-semibold text-slate-700">Monetization goal</span>
          <textarea className="min-h-28 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-400" value={form.monetizationGoal} onChange={(event) => setForm((current) => ({ ...current, monetizationGoal: event.target.value }))} placeholder="Describe how this product should support revenue" />
          {errors.monetizationGoal ? <span className="text-sm text-rose-500">{errors.monetizationGoal}</span> : null}
        </label>
      </div>

      <div className="mt-8 flex flex-col gap-4 rounded-[1.5rem] bg-slate-950 p-5 text-white sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="rounded-2xl bg-white/10 p-3">
            <Sparkles className="size-5" />
          </div>
          <div>
            <p className="font-semibold">Generate complete product assets in one flow</p>
            <p className="mt-1 text-sm text-slate-300">Titles, outline, markdown, sales copy, FAQs, cover prompts, and upsells are created and saved automatically.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={() => setCurrentStep((step) => Math.max(0, step - 1))} disabled={currentStep === 0 || loading !== 'idle'} className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white/90 disabled:opacity-40">Back</button>
          {currentStep < steps.length - 1 ? (
            <button type="button" onClick={() => validateStep() && setCurrentStep((step) => Math.min(steps.length - 1, step + 1))} className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-950">Continue</button>
          ) : (
            <button type="button" onClick={handleSubmit} disabled={loading !== 'idle'} className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-5 py-2 text-sm font-semibold text-white disabled:opacity-60">
              {loading === 'generating' ? <LoaderCircle className="size-4 animate-spin" /> : null}
              {loading === 'generating' ? 'Generating product...' : 'Generate product'}
            </button>
          )}
        </div>
      </div>
      {errors.submit ? <p className="mt-4 text-sm text-rose-500">{errors.submit}</p> : null}
    </section>
  );
}
