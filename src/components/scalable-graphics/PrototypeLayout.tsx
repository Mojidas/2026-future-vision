import type { ReactNode } from 'react'
import { ActionBar, Footer, Header, USPBar } from 'gts-central-library'

interface PrototypeLayoutProps {
  children: ReactNode
}

export function PrototypeLayout({ children }: PrototypeLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-foreground">
      <USPBar
        message="Updates to Adizero Impact [Football] Collection"
        showChevron={true}
      />

      <Header
        retailerName="GTS Test US - WHS (60203119000)"
        retailerEmail="White, Jonathan (External)"
        links={[
          { label: 'Orders', href: '#', active: false },
          { label: 'Designs', href: '#', active: false },
          { label: 'Catalog', href: '#', active: false },
          { label: 'Image Library', href: '#', active: false },
        ]}
        searchPlaceholder="Search"
      />

      <main className="flex-1 mx-auto w-full max-w-[1280px] px-6 py-6">
        {children}
      </main>

      <ActionBar
        variant="centered-primary"
        primaryAction={{
          id: 'done',
          label: "I'm Done Designing",
          showArrow: true,
          onClick: () => {},
        }}
      />

      <Footer user="retailer">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 py-4 text-[10px] tracking-[0.1em] uppercase text-foreground/50">
          {[
            'Sales Tools/Help?',
            'Terms & Conditions',
            'FAQ',
            'Privacy Notice',
            'Color Chart',
            'Size Chart',
            'Lifestyle Chart',
            'Artwork Guidelines',
            'Need Help?',
            'Print Instructions',
          ].map((section) => (
            <a
              key={section}
              href="#"
              className="hover:text-foreground transition-colors"
            >
              {section}
            </a>
          ))}
          <span>&copy; 2026 adidas</span>
        </div>
      </Footer>
    </div>
  )
}
