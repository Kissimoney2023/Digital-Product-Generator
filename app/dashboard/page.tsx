import { ProductCard } from '@/components/product-card';
import { ProductWizard } from '@/components/product-wizard';
import { listProducts } from '@/lib/product-service';

export default async function DashboardPage() {
  const products = await listProducts();

  return (
    <main className="space-y-8">
      <ProductWizard />
      <section id="examples" className="rounded-[2rem] border border-white/60 bg-white/70 p-6 shadow-sm backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-600">Dashboard</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-950">Saved products</h2>
          </div>
          <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600">
            {products.length} product{products.length === 1 ? '' : 's'}
          </div>
        </div>

        {products.length === 0 ? (
          <div className="mt-6 rounded-[1.5rem] border border-dashed border-slate-200 bg-slate-50 p-10 text-center">
            <h3 className="text-xl font-semibold text-slate-900">No products yet</h3>
            <p className="mt-3 text-sm text-slate-600">Use the wizard above to create your first digital product. Generated outputs will appear here automatically once saved.</p>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
