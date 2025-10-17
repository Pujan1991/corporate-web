import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { artClasses } from "@/lib/data/classes"
import { Clock, Users, Calendar, CheckCircle, ChevronRight } from "lucide-react"

interface ClassPageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: ClassPageProps): Promise<Metadata> {
  const course = artClasses.find((c) => c.slug === params.slug)

  if (!course) {
    return {
      title: "Class Not Found",
    }
  }

  return {
    title: `${course.title} - G Art Gallery Classes`,
    description: course.description,
  }
}

export default function ClassDetailPage({ params }: ClassPageProps) {
  const course = artClasses.find((c) => c.slug === params.slug)

  if (!course) {
    notFound()
  }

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
            <Link href="/classes" className="hover:text-foreground transition-colors">
              Classes
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">{course.title}</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image */}
            <div className="relative h-[400px] rounded-lg overflow-hidden">
              <Image src={course.image || "/placeholder.svg"} alt={course.title} fill className="object-cover" />
            </div>

            {/* Course Info */}
            <div>
              <Badge className="mb-4">{course.level}</Badge>
              <h1 className="font-serif text-4xl font-bold mb-3">{course.title}</h1>
              <p className="text-xl text-muted-foreground mb-6">Instructor: {course.instructor}</p>

              <div className="mb-6">
                <p className="text-3xl font-bold text-primary">
                  ${course.price} {course.currency}
                </p>
                <p className="text-sm text-muted-foreground">Complete course fee</p>
              </div>

              <Separator className="my-6" />

              {/* Course Details */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Duration</p>
                    <p className="font-medium">{course.duration}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Schedule</p>
                    <p className="font-medium">{course.schedule}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Class Size</p>
                    <p className="font-medium">Maximum {course.maxStudents} students</p>
                  </div>
                </div>
              </div>

              <Button size="lg" className="w-full" asChild>
                <Link href="/contact">Enroll Now</Link>
              </Button>
            </div>
          </div>

          {/* Description */}
          <div className="mt-16">
            <Card>
              <CardContent className="p-8">
                <h2 className="font-serif text-2xl font-bold mb-4">About This Course</h2>
                <p className="text-muted-foreground leading-relaxed">{course.description}</p>
              </CardContent>
            </Card>
          </div>

          {/* Curriculum */}
          <div className="mt-8">
            <Card>
              <CardContent className="p-8">
                <h2 className="font-serif text-2xl font-bold mb-6">Course Curriculum</h2>
                <div className="space-y-3">
                  {course.curriculum.map((item: string, index: number) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium">Week {index + 1}</p>
                        <p className="text-sm text-muted-foreground">{item}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
