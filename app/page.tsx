import Link from 'next/link';
import { ArrowRight, FileOutput, Layers3, WandSparkles } from 'lucide-react';

const features = [
  {
    title: 'Structured generation',
    description: 'Turn a niche, audience, and monetization goal into titles, outlines, content, and sales copy.',
    icon: WandSparkles,
  },
  {
    title: 'Editable workspace',
    description: 'Refine every output in organized tabs and keep your best product ideas saved in one place.',
    icon: Layers3,
  },
  {
    title: 'Ready-to-export formats',
    description: 'Download markdown, JSON, print-friendly HTML, and CSV for checklist or prompt-pack style products.',
    icon: FileOutput,
  },
];

export default function LandingPage() {
  return (
    <main className="space-y-10">
      <section className="grid gap-8 rounded-[2rem] border border-white/60 bg-white/80 p-8 shadow-xl shadow-slate-200/50 backdrop-blur lg:grid-cols-[1.2fr_0.8fr] lg:p-12">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-violet-600">Creator SaaS MVP</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
            Generate polished digital products that are ready to sell.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Build ebooks, planners, journals, workbooks, checklists, swipe files, and prompt packs with a guided wizard, AI-assisted outputs, and clean exports.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-600">
              Open dashboard
              <ArrowRight className="size-4" />
            </Link>
            <Link href="/dashboard#examples" className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-violet-200 hover:text-violet-700">
              View seeded examples
            </Link>
          </div>
        </div>
        <div className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-2xl shadow-violet-950/20">
          <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-300">What ships in the MVP</p>
            <ul className="mt-6 space-y-4 text-sm text-slate-200">
              <li>• Dashboard with saved products and graceful empty states.</li>
              <li>• Wizard-driven creation flow with strong validation and loading feedback.</li>
              <li>• Product editor tabs for titles, outline, markdown, sales assets, and upsells.</li>
              <li>• Export API for creator-friendly file formats.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <article key={feature.title} className="rounded-[2rem] border border-white/60 bg-white/80 p-6 shadow-sm backdrop-blur">
              <div className="inline-flex rounded-2xl bg-violet-100 p-3 text-violet-700">
                <Icon className="size-5" />
              </div>
              <h2 className="mt-5 text-xl font-semibold text-slate-900">{feature.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{feature.description}</p>
            </article>
          );
        })}
      </section>
    </main>
  );
}
