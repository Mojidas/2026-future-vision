import { useState } from "react";

const SIZES = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"];

export function PrototypeV3() {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-muted text-foreground">
      <div className="mx-auto max-w-[1200px] px-10 py-10">
        <div className="grid grid-cols-2 gap-12 max-lg:grid-cols-1">
          <div className="aspect-square bg-background border border-border flex items-center justify-center">
            <span className="text-6xl font-black text-foreground/10">ULTRA</span>
          </div>
          <div className="flex flex-col gap-6">
            <div>
              <h1 className="type-heading-lg font-bold text-3xl tracking-tight">
                Ultraboost 5
              </h1>
              <p className="text-2xl font-bold mt-2">£190</p>
            </div>
            <div>
              <p className="text-sm font-semibold mb-2">Select Size</p>
              <div className="flex flex-wrap gap-2">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 px-4 text-sm border transition-colors ${
                      selectedSize === size
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-background hover:border-foreground/60"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
