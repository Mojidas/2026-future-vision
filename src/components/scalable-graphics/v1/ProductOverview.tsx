export function ProductOverview() {
  return (
    <section className="mt-8">
      <div className="flex items-center justify-between border-b border-border pb-3 mb-5">
        <h2 className="text-xs tracking-[0.18em] uppercase font-bold">
          Product Overview
        </h2>
        <span className="text-xs tracking-[0.1em] uppercase text-foreground/70">
          Unit Price From: $45.00
        </span>
      </div>

      <div className="bg-[#f5f5f5] p-6 mb-4">
        <p className="text-xs text-foreground/70 mb-5">
          Simplified concept of Tiro26 Competition Match Day.
        </p>

        <div className="bg-white p-5 border border-border">
          <h3 className="text-xs tracking-[0.15em] uppercase font-bold mb-1">
            Order Specs
          </h3>
          <p className="text-[11px] text-foreground/60 mb-4">
            Below are some details to keep in mind when creating your order.
          </p>

          <div className="grid grid-cols-4 gap-6 max-md:grid-cols-2 max-sm:grid-cols-1">
            <div>
              <p className="text-[10px] tracking-[0.1em] uppercase text-foreground/60 mb-1">
                Available sizes:
              </p>
              <p className="text-xs font-bold">2XS XS S M L XL</p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.1em] uppercase text-foreground/60 mb-1">
                Available Through:
              </p>
              <p className="text-xs font-bold">Nov. 30 2028</p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.1em] uppercase text-foreground/60 mb-1">
                Min order qty:
              </p>
              <p className="text-xs font-bold">5</p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.1em] uppercase text-foreground/60 mb-1">
                Estimated Delivery Time:
              </p>
              <p className="text-xs font-bold">67 Days</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
