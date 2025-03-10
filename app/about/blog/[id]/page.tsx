import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { ChevronRight, Home } from "lucide-react"
import PublicLayout from "@/components/layout/PublicLayout"

// This would typically come from a database or API
const blogPosts = [
  {
    id: 1,
    title: "The Convenience of a 'One Stop Solution' for PCB Fabrication and Assembly Needs",
    image: "/about/vishnu-mohanan-yQpAaMsQzYE-unsplash.jpg",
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

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    id: post.id.toString(),
  }))
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const post = blogPosts.find((post) => post.id.toString() === params.id)

  if (!post) {
    return {
      title: "Post Not Found",
    }
  }

  return {
    title: post.title,
    description: `Read more about ${post.title}`,
  }
}

export default function BlogPost({ params }: { params: { id: string } }) {
  const post = blogPosts.find((post) => post.id.toString() === params.id)

  if (!post) {
    notFound()
  }

  return (
    <PublicLayout>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white w-full">


        {/* Blog Post Content */}
        <article className="container mx-auto px-4 py-12">
          <div className="w-3xl mx-auto">
            {/* Title */}
            <h1 className="text-2xl sm:text-3xl md:text-xl mt-32 font-bold mb-4 text-gray-900">{post.title}</h1>

            {/* Image */}
            <div className="mb-8 rounded-lg overflow-hidden shadow-lg ">
              <Image
                src={post.image || "/placeholder.svg?height=500&width=1000"}
                alt={post.title}
                width={300}
                height={300}
                className="w-full h-auto object-cover"
                priority
              />
            </div>

            {post.id === 1 && (
              <>
                <h2 className="text-2xl font-bold mb-4">Advantages of a One-Stop Solution:</h2>
                <ol className="list-decimal pl-6 space-y-4 mb-8">
                  <li>
                    <h3 className="text-xl font-semibold mb-2">Streamlined Process</h3>
                    <p>
                      With a single provider, the PCB design and fabrication process becomes more streamlined, reducing
                      the time and effort required to manage multiple suppliers.
                    </p>
                  </li>
                  <li>
                    <h3 className="text-xl font-semibold mb-2">Cost Savings</h3>
                    <p>
                      Working with one supplier for both fabrication and assembly can result in significant cost
                      savings. This is because the supplier can offer bulk discounts and better pricing due to the
                      combined volume of work.
                    </p>
                  </li>
                  <li>
                    <h3 className="text-xl font-semibold mb-2">Improved Quality Control</h3>
                    <p>
                      By using the same provider for both fabrication and assembly, it is easier to ensure quality
                      control throughout the entire process. This minimizes the risk of errors and defects, which can
                      result in costly repairs or delays.
                    </p>
                  </li>
                  <li>
                    <h3 className="text-xl font-semibold mb-2">Easier Communication</h3>
                    <p>
                      Communication with a single supplier is easier, as all information and updates can be communicated
                      directly to the responsible party. This reduces the risk of miscommunication or delays between
                      multiple suppliers.
                    </p>
                  </li>
                  <li>
                    <h3 className="text-xl font-semibold mb-2">Reduced Lead Time</h3>
                    <p>
                      Working with a single supplier can reduce lead time, as there is no need to wait for approvals or
                      quotes from multiple suppliers. This results in faster time to market for new products and quicker
                      project completion times.
                    </p>
                  </li>
                </ol>
                <h3 className="text-2xl font-semibold mb-2">Conclusion</h3>
                <p>
                  In conclusion, opting for a one stop solution for PCB fabrication and assembly needs provides numerous benefits, including streamlined processes, cost savings, improved quality control, easier communication, and reduced lead times.
              
                  By choosing a reliable supplier with a proven track record, you can be confident that your PCB project will be completed efficiently and effectively.
                </p>
              </>
            )}

            {post.id === 2 && (
              <>
                <h2 className="text-2xl font-bold mb-4">Advantages of Multilayer PCBs:</h2>
                <ol className="list-decimal pl-6 space-y-4 mb-8">
                  <li>
                    <h3 className="text-xl font-semibold mb-2">Increased Density</h3>
                    <p>
                      Multilayer PCBs allow for increased density of components on a single board, resulting in a more
                      compact and efficient design.
                    </p>
                  </li>
                  <li>
                    <h3 className="text-xl font-semibold mb-2">Improved Electrical Performance</h3>
                    <p>
                      By having multiple layers, multilayer PCBs can provide improved electrical performance, as each
                      layer can be used for a specific purpose, such as power distribution or signal routing.
                    </p>
                  </li>
                  <li>
                    <h3 className="text-xl font-semibold mb-2">Reduced Component Count</h3>
                    <p>
                      With the ability to integrate multiple functions onto a single board, multilayer PCBs can reduce
                      the component count, resulting in a more cost-effective solution.
                    </p>
                  </li>
                  <li>
                    <h3 className="text-xl font-semibold mb-2">Increased Reliability</h3>
                    <p>
                      By having multiple layers, multilayer PCBs can provide increased reliability and reduce the risk
                      of electrical failures.
                    </p>
                  </li>
                  <li>
                    <h3 className="text-xl font-semibold mb-2">Small Batch and Mass Production</h3>
                    <p>
                      Multilayer PCBs can be manufactured in both small batches and mass production quantities, making
                      them a versatile solution for a wide range of projects.
                    </p>
                  </li>
                </ol>
                <h3 className="text-2xl font-semibold mb-2">Conclusion</h3>
                <p>
                In conclusion, multilayer PCBs provide a versatile solution for a wide range of applications, from individual prototypes to small batches and mass production. With the capacity to manufacture up to 36 layers, multilayer PCBs provide increased density, improved electrical performance, reduced component count, increased reliability, and the ability to accommodate both 
                small and large quantities. When choosing a supplier for your multilayer PCB needs, be sure to choose
                 a company with experience and a proven track record for delivering high-quality, reliable solutions. 
                 </p>
              </>
            )}

            {post.id === 3 && (
              <>
                <h2 className="text-2xl font-bold mb-4">Why Choose Network PCB:</h2>
                <ol className="list-decimal pl-6 space-y-4 mb-8">
                  <li>
                    <h3 className="text-xl font-semibold mb-2">Reliable PCB Manufacturing & Assembly</h3>
                    <p>
                      Network PCB has built a reputation for providing reliable PCB manufacturing and assembly services,
                      with a team of highly skilled engineers and technicians ensuring every project is handled with
                      utmost care and attention to detail.
                    </p>
                  </li>
                  <li>
                    <h3 className="text-xl font-semibold mb-2">Excellent Track Record of On-Time Delivery</h3>
                    <p>
                      With a well-established supply chain management system and efficient manufacturing processes,
                      Network PCB has a proven track record of delivering projects on time, every time.
                    </p>
                  </li>
                  <li>
                    <h3 className="text-xl font-semibold mb-2">Globally Competitive Pricing</h3>
                    <p>
                      Network PCB offers globally competitive pricing without compromising on quality or reliability,
                      thanks to their streamlined manufacturing and assembly processes.
                    </p>
                  </li>
                  <li>
                    <h3 className="text-xl font-semibold mb-2">Comprehensive Services</h3>
                    <p>
                      From design to final assembly, Network PCB has the expertise and resources to ensure that your PCB
                      project is completed to your exact specifications.
                    </p>
                  </li>
                  <li>
                    <h3 className="text-xl font-semibold mb-2">Cost-Saving Options</h3>
                    <p>
                      Network PCB offers various cost-saving options, such as panelization and efficient use of
                      components, to further reduce costs and ensure that you get the best value for your money.
                    </p>
                  </li>
                </ol>
                <h3 className="text-2xl font-semibold mb-2">Conclusion</h3>
                <p>In conclusion, choosing Network PCB for your PCB manufacturing and assembly needs is a smart decision. They offer reliable PCB manufacturing and assembly services, have an excellent track record of on-time delivery, and offer globally competitive pricing. Contact them
                   today to learn more about their services and how they can help you with your next PCB project. 
                   </p>
              </>
            )}

            {/* Back to Blog Button */}
            <div className="mt-12 text-center">
              <Link
                href="/about/blog"
                className="inline-flex items-center px-6 py-3 bg-black text-white font-medium rounded-lg shadow hover:bg-black transition-colors"
              >
                <ChevronRight className="w-4 h-4 mr-2 rotate-180" />
                Back to Blog
              </Link>
            </div>
          </div>
        </article>
      </div>
    </PublicLayout>
  )
}



