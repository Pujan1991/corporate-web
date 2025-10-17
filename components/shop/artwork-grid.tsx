"use client"

import { useState, useMemo } from "react"
import { ArtworkCard } from "./artwork-card"
import { ArtworkFilters } from "./artwork-filters"
import { SearchBar } from "./search-bar"
import type { Artwork } from "@/lib/types"

interface ArtworkGridProps {
  artworks: Artwork[]
  showFilters?: boolean
}

export function ArtworkGrid({ artworks, showFilters = false }: ArtworkGridProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000])
  const [sortBy, setSortBy] = useState<string>("featured")

  const filteredAndSortedArtworks = useMemo(() => {
    const filtered = artworks.filter((artwork) => {
      const matchesSearch =
        artwork.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        artwork.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
        artwork.description.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesCategory = selectedCategory === "all" || artwork.category === selectedCategory

      const matchesPrice = artwork.price ? artwork.price >= priceRange[0] && artwork.price <= priceRange[1] : true

      return matchesSearch && matchesCategory && matchesPrice
    })

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return (a.price || 0) - (b.price || 0)
        case "price-high":
          return (b.price || 0) - (a.price || 0)
        case "newest":
          return b.year - a.year
        case "featured":
        default:
          return b.featured === a.featured ? 0 : b.featured ? 1 : -1
      }
    })

    return filtered
  }, [artworks, searchQuery, selectedCategory, priceRange, sortBy])

  return (
    <div>
      <div className="mb-8">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {showFilters && (
          <aside className="lg:w-64 flex-shrink-0">
            <ArtworkFilters
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
              sortBy={sortBy}
              onSortChange={setSortBy}
            />
          </aside>
        )}

        <div className="flex-1">
          {filteredAndSortedArtworks.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">No artworks found matching your criteria.</p>
              <p className="text-sm text-muted-foreground mt-2">Try adjusting your filters or search query.</p>
            </div>
          ) : (
            <>
              <div className="mb-4 text-sm text-muted-foreground">
                Showing {filteredAndSortedArtworks.length}{" "}
                {filteredAndSortedArtworks.length === 1 ? "artwork" : "artworks"}
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAndSortedArtworks.map((artwork) => (
                  <ArtworkCard key={artwork.id} artwork={artwork} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
