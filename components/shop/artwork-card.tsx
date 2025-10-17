import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Artwork } from "@/lib/types"

interface ArtworkCardProps {
  artwork: Artwork
}

export function ArtworkCard({ artwork }: ArtworkCardProps) {
  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300">
      <Link href={`/artwork/${artwork.slug}`}>
        <div className="relative h-[280px] overflow-hidden bg-muted">
          <Image
            src={artwork.images[0] || "/placeholder.svg"}
            alt={artwork.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {artwork.featured && (
            <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground">Featured</Badge>
          )}
          {!artwork.availability && (
            <Badge className="absolute top-3 left-3 bg-destructive text-destructive-foreground">Sold</Badge>
          )}
        </div>
        <CardContent className="p-5">
          <div className="mb-2">
            <Badge variant="secondary" className="text-xs">
              {artwork.category}
            </Badge>
          </div>
          <h3 className="font-serif text-lg font-bold mb-1 group-hover:text-primary transition-colors">
            {artwork.title}
          </h3>
          <p className="text-sm text-muted-foreground mb-3">by {artwork.artist}</p>
          <div className="flex items-center justify-between">
            {artwork.price ? (
              <p className="text-lg font-semibold text-primary">
                ${artwork.price} {artwork.currency}
              </p>
            ) : (
              <p className="text-sm text-muted-foreground">Price on request</p>
            )}
            <p className="text-xs text-muted-foreground">{artwork.medium}</p>
          </div>
        </CardContent>
      </Link>
    </Card>
  )
}
