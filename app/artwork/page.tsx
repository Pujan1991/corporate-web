import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { artworks } from "@/lib/data/artworks"
import { artists } from "@/lib/data/artists"
import { ImageGallery } from "@/components/shared/image-gallery"
import { SectionHeading } from "@/components/shared/section-heading"
import { ArtworkCard } from "@/components/shop/artwork-card"
import { ShoppingCart, Ruler, Calendar, Palette, Package, ChevronRight } from "lucide-react"

interface ArtworkPageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: ArtworkPageProps): Promise<Metadata> {
  const artwork = artworks.find((a) => a.slug === params.slug)

  if (!artwork) {
    return {
      title: "Artwork Not Found",
    }
  }

  return {
    title: `${artwork.title} by ${artwork.artist} - G Art Gallery`,
    description: artwork.description,
  }
}

export default function ArtworkPage({ params }: ArtworkPageProps) {
  const artwork = artworks.find((a) => a.slug === params.slug)

  if (!artwork) {
    notFound()
  }

  const artist = artists.find((a) => a.artworks.includes(artwork.id))
  const relatedArtworks = artworks.filter((a) => a.category === artwork.category && a.id !== artwork.id).slice(0, 3)

  return (
    <div className="pt-20">
      {/* Breadcrumbs */}
      <div className="px-6 py-4 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/shop" className="hover:text-foreground transition-colors">
              Shop
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">{artwork.title}</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div>
              <ImageGallery images={artwork.images} title={artwork.title} />
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-4">
                <Badge variant="secondary">{artwork.category}</Badge>
              </div>

              <h1 className="font-serif text-4xl font-bold mb-3">{artwork.title}</h1>

              <p className="text-xl text-muted-foreground mb-6">by {artwork.artist}</p>

              {artwork.price ? (
                <div className="mb-6">
                  <p className="text-3xl font-bold text-primary">
                    ${artwork.price} {artwork.currency}
                  </p>
                </div>
              ) : (
                <div className="mb-6">
                  <p className="text-lg text-muted-foreground">Price available on request</p>
                </div>
              )}

              <div className="mb-6">
                {artwork.availability ? (
                  <Badge className="bg-green-500 text-white">Available</Badge>
                ) : (
                  <Badge variant="destructive">Sold Out</Badge>
                )}
              </div>

              <Separator className="my-6" />

              {/* Description */}
              <div className="mb-6">
                <h2 className="font-semibold text-lg mb-3">Description</h2>
                <p className="text-muted-foreground leading-relaxed">{artwork.description}</p>
              </div>

              <Separator className="my-6" />

              {/* Details */}
              <div className="space-y-4 mb-8">
                <h2 className="font-semibold text-lg">Details</h2>

                <div className="grid gap-3">
                  <div className="flex items-center gap-3">
                    <Palette className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Medium</p>
                      <p className="font-medium">{artwork.medium}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Ruler className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Dimensions</p>
                      <p className="font-medium">
                        {artwork.dimensions.width} × {artwork.dimensions.height} {artwork.dimensions.unit}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Year</p>
                      <p className="font-medium">{artwork.year}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Package className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Shipping</p>
                      <p className="font-medium">Free delivery within Kathmandu Valley</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="flex-1" disabled={!artwork.availability}>
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Add to Cart
                </Button>
                <Button size="lg" variant="outline" asChild className="flex-1 bg-transparent">
                  <Link href="/contact">Inquire</Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Artist Info */}
          {artist && (
            <div className="mt-16">
              <Card>
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row gap-6 items-start">
                    <div className="relative w-24 h-24 rounded-full overflow-hidden flex-shrink-0">
                      <Image src={artist.image || "/placeholder.svg"} alt={artist.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-serif text-2xl font-bold mb-2">About the Artist</h3>
                      <p className="text-lg font-semibold mb-2">{artist.name}</p>
                      <p className="text-sm text-muted-foreground mb-3">{artist.specialization}</p>
                      <p className="text-muted-foreground leading-relaxed">{artist.bio}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Related Artworks */}
          {relatedArtworks.length > 0 && (
            <div className="mt-16">
              <SectionHeading title="Related Artworks" subtitle="You might also like these pieces" />
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                {relatedArtworks.map((artwork) => (
                  <ArtworkCard key={artwork.id} artwork={artwork} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
