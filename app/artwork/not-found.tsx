import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <h1 className="font-serif text-6xl font-bold mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-4">Artwork Not Found</h2>
        <p className="text-muted-foreground mb-8">
          Sorry, we couldn't find the artwork you're looking for. It may have been sold or removed from our collection.
        </p>
        <Button asChild>
          <Link href="/shop">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Shop
          </Link>
        </Button>
      </div>
    </div>
  )
}
