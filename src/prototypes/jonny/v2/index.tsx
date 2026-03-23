const PRODUCTS = [
  { id: 1, name: "Ultraboost 5", price: "£190" },
  { id: 2, name: "Samba OG", price: "£100" },
  { id: 3, name: "NMD_R1", price: "£130" },
];

export function PrototypeV2() {
  return (
    <div className="min-h-screen bg-muted text-foreground">
      <div className="mx-auto max-w-[1200px] px-10 py-10">
        <h1 className="type-heading-lg font-bold text-4xl tracking-tight mb-8">
          All Products
        </h1>
        <div className="grid grid-cols-3 gap-6 max-md:grid-cols-2 max-sm:grid-cols-1">
          {PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="border border-border bg-background p-4"
            >
              <div className="aspect-square bg-muted flex items-center justify-center mb-4">
                <span className="text-2xl font-black text-foreground/10">
                  {product.name.split(" ")[0]}
                </span>
              </div>
              <h3 className="font-semibold text-sm">{product.name}</h3>
              <p className="font-bold text-sm mt-1">{product.price}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
