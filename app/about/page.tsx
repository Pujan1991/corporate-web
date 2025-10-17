import type { Metadata } from "next"
import Image from "next/image"
import { PageHero } from "@/components/shared/page-hero"
import { SectionHeading } from "@/components/shared/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import { artists } from "@/lib/data/artists"
import { Heart, Users, Award, Globe } from "lucide-react"

export const metadata: Metadata = {
  title: "About Us - G Art Gallery",
  description:
    "Learn about G Art Gallery's mission to celebrate Nepali art and support talented artists. Meet our team and discover our story.",
}

export default function AboutPage() {
  return (
    <div>
      <PageHero
        title="About G Art Gallery"
        description="Celebrating art, culture, and creativity in Nepal"
        backgroundImage="/placeholder.svg?height=600&width=1920"
      />

      {/* Mission Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeading title="Our Mission" centered />
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            G Art Gallery is dedicated to promoting exceptional Nepali art and supporting talented artists. We believe
            art has the power to inspire, connect, and transform lives. Our gallery serves as a bridge between artists
            and art lovers, providing a platform for creativity to flourish.
          </p>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Through our curated exhibitions, educational programs, and commission services, we strive to make art
            accessible to everyone while preserving Nepal's rich artistic heritage.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="Our Values" subtitle="What drives us every day" centered />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            <Card className="text-center">
              <CardContent className="pt-8 pb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Passion</h3>
                <p className="text-sm text-muted-foreground">
                  We're deeply passionate about art and committed to excellence in everything we do.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-8 pb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Community</h3>
                <p className="text-sm text-muted-foreground">
                  Building a vibrant community of artists, collectors, and art enthusiasts.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-8 pb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Quality</h3>
                <p className="text-sm text-muted-foreground">
                  Curating only the finest artworks and providing exceptional service.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-8 pb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <Globe className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Heritage</h3>
                <p className="text-sm text-muted-foreground">
                  Preserving and promoting Nepal's rich artistic traditions and culture.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[500px] rounded-lg overflow-hidden">
              <Image
                src="/placeholder.svg?height=800&width=600"
                alt="G Art Gallery Interior"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <SectionHeading title="Our Story" subtitle="A journey of passion and dedication" />
              <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2015, G Art Gallery began as a small exhibition space in the heart of Kathmandu. Our
                  founder, inspired by Nepal's incredible artistic talent, envisioned a place where artists could
                  showcase their work and connect with appreciative audiences.
                </p>
                <p>
                  Over the years, we've grown into one of Nepal's most respected art galleries, representing dozens of
                  talented artists and hosting hundreds of exhibitions. We've expanded our services to include art
                  education, custom commissions, and online sales, making art more accessible than ever.
                </p>
                <p>
                  Today, G Art Gallery continues to champion Nepali art on both local and international stages. We're
                  proud to have helped launch the careers of many successful artists and to have brought joy to
                  countless art collectors and enthusiasts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Artists */}
      <section className="py-20 px-6 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="Meet Our Artists" subtitle="The talented creators behind our collection" centered />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {artists.map((artist) => (
              <Card key={artist.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-[280px]">
                  <Image src={artist.image || "/placeholder.svg"} alt={artist.name} fill className="object-cover" />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="font-serif text-xl font-bold mb-2">{artist.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{artist.specialization}</p>
                  <p className="text-sm text-muted-foreground line-clamp-3">{artist.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
