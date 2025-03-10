import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import PublicLayout from "@/components/layout/PublicLayout"

// This would typically come from a database or API
const blogPosts = [
  {
    id: 1,
    title: "The Convenience of a 'One Stop Solution' for PCB Fabrication and Assembly Needs",
    image:"/about/vishnu-mohanan-yQpAaMsQzYE-unsplash.jpg",
  },
  {
    id: 2,
    title: "The Capabilities of Multilayer PCBs: From Individual Prototypes to Mass Production",
    image: "/about/blog-multilayer.webp",
  },
  {
    id: 3,
    title: "Why Choose Network PCB",
    image: "/about/blog-npcb.webp",
  },
]

export default function BlogPage() {
  return (
    <PublicLayout>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        {/* Blog Posts Section */}
        <section className="container mx-auto px-4 py-16 my-20 ">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-32">
            {blogPosts.map((post) => (
              <Card key={post.id} className="flex flex-col">
                <CardHeader className="p-0">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    width={400}
                    height={200}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                </CardHeader>
                <CardContent className="flex-grow p-6">
                  <CardTitle className="text-xl font-bold mb-2">{post.title}</CardTitle>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button asChild>
                    <Link href={`/about/blog/${post.id}`}>Read More</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </PublicLayout>
  )
}

