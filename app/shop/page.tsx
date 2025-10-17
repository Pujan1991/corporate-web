import type { Metadata } from "next"
import { PageHero } from "@/components/shared/page-hero"
import { ArtworkGrid } from "@/components/shop/artwork-grid"
import { artworks } from "@/lib/data/artworks"

export const metadata: Metadata = {
  title: "Shop Artworks - G Art Gallery",
  description:
    "Browse and purchase authentic artworks from talented Nepali artists. Original paintings, prints, and more.",
}

export default function ShopPage() {
  return (
    <div>
      <PageHero
        title="Shop Artworks"
        description="Discover and purchase authentic artworks from talented Nepali artists"
      />
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <ArtworkGrid artworks={artworks} showFilters />
        </div>
      </section>
    </div>
  )
}
