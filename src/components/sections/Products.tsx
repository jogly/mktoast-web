import { FadeIn } from "../ui/FadeIn";

interface ProductTag {
  label: string;
  color: string;
}

interface Product {
  name: string;
  tagline: string;
  description: string;
  status: string;
  statusColor: string;
  url: string;
  platform: string;
  tags: ProductTag[];
  preview: string[];
}

const PRODUCTS: Product[] = [
  {
    name: "SlashTable",
    tagline: "Your database, navigable.",
    description:
      "Schema-aware desktop database browser with an embedded MCP server, a plugin system, and keyboard-first navigation. Built native in Rust.",
    status: "Early Access",
    statusColor: "#44ff88",
    url: "https://slashtable.dev",
    platform: "macOS",
    tags: [
      { label: "MCP Server", color: "#00d4ff" },
      { label: "Plugin System", color: "#cc44ff" },
      { label: "Vim Bindings", color: "#ffcc00" },
    ],
    preview: ["SELECT * FROM orders", "  WHERE user_id = :id", "  LIMIT 100;"],
  },
];

export function Products() {
  return (
    <section id="products" className="px-6 py-16">
      <div className="container mx-auto flex max-w-narrow flex-col items-start">
        <FadeIn>
          <span className="font-mono text-accent text-xs uppercase tracking-widest">What we make</span>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="mt-4 font-display font-semibold text-3xl lg:text-4xl">Products</h2>
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {PRODUCTS.map((product, i) => (
            <FadeIn key={product.name} delay={0.1 * (i + 1)}>
              <a
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-0 overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-lg"
              >
                {/* Code preview strip */}
                <div className="relative overflow-hidden border-border border-b bg-surface-2 px-5 py-4 font-mono text-text-muted text-xs leading-relaxed">
                  <div className="absolute inset-0 bg-linear-to-br from-[#00d4ff] to-[#cc44ff] opacity-[0.03]" />
                  {/* Traffic lights */}
                  <div className="mb-3 flex gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#ff5f57] opacity-70" />
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#febc2e] opacity-70" />
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#28c840] opacity-70" />
                  </div>
                  {product.preview.map((line, j) => (
                    <div key={line} className="opacity-60">
                      <span className="mr-3 select-none text-text-muted">{j + 1}</span>
                      <span>{line}</span>
                    </div>
                  ))}
                </div>

                {/* Card body */}
                <div className="flex flex-col gap-4 p-5">
                  {/* Status + platform */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-block h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: product.statusColor }}
                      />
                      <span className="font-mono text-[10px] text-text-muted uppercase tracking-widest">
                        {product.status}
                      </span>
                    </div>
                    <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[10px] text-text-muted uppercase tracking-widest">
                      {product.platform}
                    </span>
                  </div>

                  {/* Name + tagline */}
                  <div>
                    <h3 className="font-semibold text-xl leading-tight transition-colors duration-200 group-hover:text-accent">
                      {product.name}
                    </h3>
                    <p className="mt-0.5 font-display text-sm text-text-secondary italic">{product.tagline}</p>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-text-secondary leading-relaxed">{product.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <span
                        key={tag.label}
                        className="flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 font-mono text-[10px] text-text-muted uppercase tracking-widest"
                      >
                        <span
                          className="inline-block h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: tag.color }}
                        />
                        {tag.label}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="mt-1 flex items-center gap-1 font-mono text-accent text-xs uppercase tracking-widest">
                    <span>Visit {product.url.replace("https://", "")}</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-0.5">&rsaquo;</span>
                  </div>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
