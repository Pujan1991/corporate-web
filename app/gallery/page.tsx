import type { Metadata } from "next"
import { PageHero } from "@/components/shared/page-hero"
import { ArtworkGrid } from "@/components/shop/artwork-grid"
import { artworks } from "@/lib/data/artworks"

export const metadata: Metadata = {
  title: "Gallery - G Art Gallery",
  description: "Explore our curated collection of exceptional artworks from Nepal's finest artists.",
}

export default function GalleryPage() {
  return (
    <div>
      <PageHero title="Art Gallery" description="Explore our curated collection of exceptional artworks" />
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <ArtworkGrid artworks={artworks} showFilters />
        </div>
      </section>
    </div>
  )
}
