import type { Artist } from "@/lib/types"

export const artists: Artist[] = [
  {
    id: "1",
    name: "Rajesh Sharma",
    bio: "Rajesh is a renowned landscape artist with over 15 years of experience. His work captures the breathtaking beauty of the Himalayas and rural Nepal. He specializes in oil paintings and teaches advanced landscape techniques.",
    image: "/placeholder.svg?height=400&width=400",
    specialization: "Landscape Painting",
    artworks: ["1", "4", "8"],
  },
  {
    id: "2",
    name: "Sita Thapa",
    bio: "Sita is a contemporary abstract artist known for her bold use of color and innovative techniques. Her work has been exhibited in galleries across Asia. She brings a fresh, modern perspective to traditional themes.",
    image: "/placeholder.svg?height=400&width=400",
    specialization: "Abstract Art",
    artworks: ["2", "5"],
  },
  {
    id: "3",
    name: "Bikram Rai",
    bio: "Bikram specializes in portraiture and figurative art. His attention to detail and ability to capture emotion make his portraits truly exceptional. He has trained under master artists in both Nepal and India.",
    image: "/placeholder.svg?height=400&width=400",
    specialization: "Portrait & Figurative Art",
    artworks: ["3", "6"],
  },
  {
    id: "4",
    name: "Priya Gurung",
    bio: "Priya is a master of traditional Nepali art forms including mandala and Thangka painting. She combines ancient techniques with contemporary aesthetics to create unique spiritual artworks.",
    image: "/placeholder.svg?height=400&width=400",
    specialization: "Traditional & Mandala Art",
    artworks: ["7"],
  },
]
