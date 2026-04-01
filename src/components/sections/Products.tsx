import { FadeIn } from "../ui/FadeIn";

interface Product {
  name: string;
  description: string;
  status: string;
  color: string;
}

// TODO: Replace with your actual products
const PRODUCTS: Product[] = [
  {
    name: "Coming Soon",
    description: "We're working on something. Stay tuned.",
    status: "In Development",
    color: "var(--color-accent)",
  },
];

export function Products() {
  return (
    <section id="products" className="px-6 py-12">
      <div className="container mx-auto flex max-w-narrow flex-col items-start">
        <FadeIn>
          <span className="font-mono text-accent text-xs uppercase tracking-widest">What we make</span>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="mt-4 font-display font-semibold text-3xl lg:text-4xl">Products</h2>
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product, i) => (
            <FadeIn key={product.name} delay={0.1 * (i + 1)}>
              <div className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-6 shadow-sm transition-colors duration-1000 hover:border-border-strong hover:shadow-md">
                <div className="flex items-center gap-3">
                  <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: product.color }} />
                  <span className="font-mono text-[10px] text-text-muted uppercase tracking-widest">
                    {product.status}
                  </span>
                </div>
                <h3 className="font-semibold text-lg">{product.name}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{product.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
