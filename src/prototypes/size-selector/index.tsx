import { useState } from "react";
import { Button } from "gts-central-library";

const SIZES = [
  { label: "UK 6", available: true },
  { label: "UK 6.5", available: false },
  { label: "UK 7", available: true },
  { label: "UK 7.5", available: true },
  { label: "UK 8", available: true },
  { label: "UK 8.5", available: false },
  { label: "UK 9", available: true },
  { label: "UK 9.5", available: true },
  { label: "UK 10", available: true },
  { label: "UK 10.5", available: false },
  { label: "UK 11", available: true },
  { label: "UK 12", available: true },
];

const IMAGES = ["Core Black / Cloud White", "Better Scarlet / Core Black", "Shadow Navy / Gum"];

export function PrototypeSizeSelector() {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [addedToBag, setAddedToBag] = useState(false);
  const [error, setError] = useState(false);

  function handleAddToBag() {
    if (!selectedSize) {
      setError(true);
      setTimeout(() => setError(false), 1800);
      return;
    }
    setAddedToBag(true);
    setTimeout(() => setAddedToBag(false), 2000);
  }

  return (
    <div className="min-h-screen bg-muted text-foreground">
      <div className="mx-auto max-w-[1200px] px-10 py-10 max-lg:px-6 max-lg:py-6">
        <div className="grid grid-cols-2 gap-12 max-lg:grid-cols-1 max-lg:gap-8">

          {/* Product image */}
          <div className="aspect-square bg-background border border-border ring-1 ring-ring/20 flex items-center justify-center">
            <span className="text-7xl font-black tracking-tighter text-foreground/10 select-none">
              ULTRA
            </span>
          </div>

          {/* Product details */}
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-foreground/60">
                adidas Running
              </p>
              <h1 className="type-heading-lg font-bold text-3xl tracking-tight mt-1">
                Ultraboost 5
              </h1>
              <p className="text-2xl font-bold mt-2">£190</p>
            </div>

            {/* Color selector */}
            <div>
              <p className="text-sm font-semibold mb-1">
                Colour: <span className="font-normal text-foreground/70">{IMAGES[selectedColor]}</span>
              </p>
              <div className="flex gap-2 mt-2">
                {IMAGES.map((label, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedColor(i)}
                    title={label}
                    className={`w-10 h-10 border-2 transition-all flex items-center justify-center text-xs font-bold ${
                      selectedColor === i
                        ? "border-foreground"
                        : "border-border hover:border-foreground/40"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className={`text-sm font-semibold ${error ? "text-red-500" : ""}`}>
                  {error ? "Please select a size" : "Select Size"}
                </p>
                <button
                  onClick={() => setDrawerOpen(true)}
                  className="text-xs text-foreground/60 underline hover:text-foreground transition-colors"
                >
                  Size Guide
                </button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {SIZES.map((size) => (
                  <button
                    key={size.label}
                    disabled={!size.available}
                    onClick={() => {
                      setSelectedSize(size.label);
                      setError(false);
                    }}
                    className={`py-2.5 text-sm border transition-all ${
                      !size.available
                        ? "border-border text-foreground/25 cursor-not-allowed line-through bg-muted"
                        : selectedSize === size.label
                        ? "border-foreground bg-foreground text-background font-semibold"
                        : "border-border bg-background text-foreground hover:border-foreground/60"
                    }`}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col gap-3 mt-2">
              <Button
                variant="primary-small"
                showArrow={false}
                onClick={handleAddToBag}
                className="w-full py-4 text-base"
              >
                {addedToBag ? "Added to Bag ✓" : "Add to Bag"}
              </Button>
              <Button
                variant="secondary-small"
                showArrow={false}
                className="w-full py-4 text-base"
              >
                Save to Wishlist
              </Button>
            </div>

            {/* Features */}
            <ul className="border-t border-border pt-4 space-y-2 text-sm text-foreground/70">
              <li className="flex items-start gap-2">
                <span className="text-foreground mt-0.5">—</span>
                Boost midsole for energy return
              </li>
              <li className="flex items-start gap-2">
                <span className="text-foreground mt-0.5">—</span>
                Primeknit+ upper for a sock-like fit
              </li>
              <li className="flex items-start gap-2">
                <span className="text-foreground mt-0.5">—</span>
                Linear Energy Push system
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Size guide drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 bg-foreground/30 z-40 flex justify-end"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="w-full max-w-md bg-background h-full overflow-y-auto p-8 border-l border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="type-body-lg font-bold">Size Guide</h2>
              <button
                onClick={() => setDrawerOpen(false)}
                className="text-foreground/50 hover:text-foreground transition-colors text-xl leading-none"
              >
                ✕
              </button>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left pb-2 font-semibold">UK</th>
                  <th className="text-left pb-2 font-semibold">EU</th>
                  <th className="text-left pb-2 font-semibold">US</th>
                  <th className="text-left pb-2 font-semibold">CM</th>
                </tr>
              </thead>
              <tbody className="text-foreground/70">
                {[
                  ["6", "39", "6.5", "24"],
                  ["6.5", "39⅓", "7", "24.5"],
                  ["7", "40", "7.5", "25"],
                  ["7.5", "40⅔", "8", "25.5"],
                  ["8", "41⅓", "8.5", "26"],
                  ["8.5", "42", "9", "26.5"],
                  ["9", "42⅔", "9.5", "27"],
                  ["9.5", "43⅓", "10", "27.5"],
                  ["10", "44", "10.5", "28"],
                  ["10.5", "44⅔", "11", "28.5"],
                  ["11", "45⅓", "11.5", "29"],
                  ["12", "46⅔", "12.5", "30"],
                ].map(([uk, eu, us, cm]) => (
                  <tr key={uk} className="border-b border-border/40">
                    <td className="py-2">{uk}</td>
                    <td className="py-2">{eu}</td>
                    <td className="py-2">{us}</td>
                    <td className="py-2">{cm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
