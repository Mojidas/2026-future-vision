import { useState } from "react";
import { Button } from "gts-central-library";

const FILTERS = ["All", "Running", "Training", "Lifestyle", "Football"];

const PRODUCTS = [
  { id: 1, name: "Ultraboost 5", category: "Running", price: "£190", color: "Core Black", badge: "New" },
  { id: 2, name: "Samba OG", category: "Lifestyle", price: "£100", color: "Cloud White", badge: null },
  { id: 3, name: "NMD_R1", category: "Lifestyle", price: "£130", color: "Collegiate Navy", badge: "Sale" },
  { id: 4, name: "Adizero Adios Pro 3", category: "Running", price: "£220", color: "Solar Red", badge: "New" },
  { id: 5, name: "Predator 24 Elite", category: "Football", price: "£280", color: "Core Black", badge: null },
  { id: 6, name: "Gazelle Indoor", category: "Lifestyle", price: "£90", color: "Gum", badge: null },
  { id: 7, name: "Terrex Free Hiker 2", category: "Training", price: "£200", color: "Wonder Steel", badge: null },
  { id: 8, name: "Forum Low", category: "Lifestyle", price: "£85", color: "Cloud White", badge: "Sale" },
];

const SORT_OPTIONS = ["Featured", "Price: Low–High", "Price: High–Low", "Newest"];

export function PrototypeProductGrid() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeSort, setActiveSort] = useState("Featured");
  const [added, setAdded] = useState<number | null>(null);

  const filtered = PRODUCTS.filter(
    (p) => activeFilter === "All" || p.category === activeFilter
  );

  function handleAdd(id: number) {
    setAdded(id);
    setTimeout(() => setAdded(null), 1200);
  }

  return (
    <div className="min-h-screen bg-muted text-foreground">
      <div className="mx-auto max-w-[1200px] px-10 py-10 max-lg:px-6 max-lg:py-6">

        <header className="mb-8">
          <p className="text-sm font-medium tracking-[0.18em] text-foreground/60 uppercase mb-2">
            Men's Shoes
          </p>
          <div className="flex items-end justify-between gap-4 max-sm:flex-col max-sm:items-start">
            <h1 className="type-heading-lg font-bold text-4xl tracking-tight">
              All Products
              <span className="ml-3 text-lg font-normal text-foreground/50">({filtered.length})</span>
            </h1>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-foreground/60">Sort:</span>
              {SORT_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  onClick={() => setActiveSort(opt)}
                  className={`px-3 py-1 border text-sm transition-colors ${
                    activeSort === opt
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-background text-foreground/70 hover:border-foreground/40"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </header>

        <div className="flex gap-8 max-lg:flex-col">
          {/* Filters sidebar */}
          <aside className="w-40 shrink-0 max-lg:w-full">
            <p className="text-xs font-semibold tracking-widest uppercase text-foreground/60 mb-3">
              Category
            </p>
            <ul className="space-y-1 max-lg:flex max-lg:flex-wrap max-lg:gap-2 max-lg:space-y-0">
              {FILTERS.map((f) => (
                <li key={f}>
                  <button
                    onClick={() => setActiveFilter(f)}
                    className={`w-full text-left px-3 py-2 text-sm transition-colors max-lg:w-auto ${
                      activeFilter === f
                        ? "bg-foreground text-background font-medium"
                        : "text-foreground/70 hover:text-foreground hover:bg-background"
                    }`}
                  >
                    {f}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          {/* Product grid */}
          <div className="flex-1 grid grid-cols-4 gap-6 max-xl:grid-cols-3 max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1 content-start">
            {filtered.map((product) => (
              <article
                key={product.id}
                className="group border border-border bg-background ring-1 ring-ring/20 flex flex-col"
              >
                <div className="relative aspect-square bg-muted flex items-center justify-center">
                  <span className="text-4xl font-black tracking-tighter text-foreground/10 select-none">
                    {product.name.split(" ")[0].toUpperCase()}
                  </span>
                  {product.badge && (
                    <span className={`absolute top-3 left-3 px-2 py-0.5 text-xs font-semibold tracking-wide ${
                      product.badge === "Sale"
                        ? "bg-foreground text-background"
                        : "bg-background border border-border text-foreground"
                    }`}>
                      {product.badge}
                    </span>
                  )}
                </div>
                <div className="p-4 flex flex-col gap-2 flex-1">
                  <div>
                    <p className="text-xs text-foreground/50 uppercase tracking-wide">{product.category}</p>
                    <h3 className="font-semibold text-sm mt-0.5">{product.name}</h3>
                    <p className="text-xs text-foreground/60 mt-0.5">{product.color}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                    <span className="font-bold text-sm">{product.price}</span>
                    <Button
                      variant="primary-small"
                      showArrow={false}
                      onClick={() => handleAdd(product.id)}
                    >
                      {added === product.id ? "Added ✓" : "Add to Bag"}
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
