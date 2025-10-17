import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeading } from "@/components/shared/section-heading"
import { artworks } from "@/lib/data/artworks"
import { testimonials } from "@/lib/data/testimonials"
import { ArrowRight, Palette, ShoppingBag, Truck, Gift } from "lucide-react"
import { TestimonialsCarousel } from "@/components/home/testimonials-carousel"

export default function HomePage() {
  const featuredArtworks = artworks.filter((artwork) => artwork.featured).slice(0, 3)

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/placeholder.svg?height=1080&width=1920"
            alt="Art Gallery Hero"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-background" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center text-white pt-20">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance animate-fade-in-up">
            Quality and Best Arts
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 text-pretty animate-fade-in-up animation-delay-200">
            Art is not a thing, it is a way.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400">
            <Button asChild size="lg" className="text-base">
              <Link href="/shop">
                Shop Now <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-base bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
            >
              <Link href="/gallery">Explore Gallery</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 px-6 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading title="About G Art Gallery" subtitle="Where creativity meets tradition" />
              <p className="mt-6 text-muted-foreground leading-relaxed">
                G Art Gallery is Nepal's premier destination for exceptional art. We showcase talented local artists,
                offer professional art classes, and provide custom commission services. Our mission is to make art
                accessible while celebrating the rich cultural heritage of Nepal.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Whether you're an art collector, aspiring artist, or simply appreciate beauty, we invite you to explore
                our curated collection and join our creative community.
              </p>
              <Button asChild className="mt-6">
                <Link href="/about">
                  Read More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="relative h-[400px] rounded-lg overflow-hidden">
              <Image
                src="/placeholder.svg?height=600&width=800"
                alt="About G Art Gallery"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Art Classes Promotion */}
      <section className="py-20 px-6 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Enroll in Art Classes</h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            G Art Gallery provides the best art classes! Everyone is creative, including YOU!
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link href="/classes">
              Explore Classes <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Featured Artworks */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <SectionHeading
              title="Want to decorate your room with awesome Arts"
              subtitle="Art is a line around your thoughts"
              centered
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredArtworks.map((artwork) => (
              <Card key={artwork.id} className="group overflow-hidden hover:shadow-lg transition-shadow">
                <Link href={`/artwork/${artwork.slug}`}>
                  <div className="relative h-[300px] overflow-hidden">
                    <Image
                      src={artwork.images[0] || "/placeholder.svg"}
                      alt={artwork.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-bold mb-2">{artwork.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">by {artwork.artist}</p>
                    {artwork.price && (
                      <p className="text-lg font-semibold text-primary">
                        ${artwork.price} {artwork.currency}
                      </p>
                    )}
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button asChild size="lg">
              <Link href="/shop">
                Shop More <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-secondary">
        <div className="max-w-5xl mx-auto">
          <SectionHeading title="What Our Clients Say" subtitle="Trusted by art lovers worldwide" centered />
          <div className="mt-12">
            <TestimonialsCarousel testimonials={testimonials} />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="Our Services" subtitle="Everything you need for your art journey" centered />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Palette className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Art Courses</h3>
              <p className="text-sm text-muted-foreground">
                Professional classes for all skill levels taught by experienced artists
              </p>
            </Card>

            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <ShoppingBag className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Online Order</h3>
              <p className="text-sm text-muted-foreground">
                Browse and purchase authentic artworks from the comfort of your home
              </p>
            </Card>

            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Truck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Free Delivery</h3>
              <p className="text-sm text-muted-foreground">
                Complimentary shipping on all orders within Kathmandu Valley
              </p>
            </Card>

            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Gift className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Art as a Gift</h3>
              <p className="text-sm text-muted-foreground">
                Perfect gift wrapping and personalized messages for special occasions
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Hire Artists CTA */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/placeholder.svg?height=800&width=1920" alt="Hire Artists" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto text-center text-white">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Hire Our Artists</h2>
          <p className="text-lg mb-8 text-white/90 leading-relaxed">
            Transform your space with custom murals, ceiling art, and bespoke artwork. Our talented artists bring your
            vision to life with exceptional craftsmanship and creativity.
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link href="/commission">
              Hire Now <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
