


// import Link from "next/link"
// import Image from "next/image"
// import { notFound } from "next/navigation"
// import { ChevronRight, Home } from "lucide-react"
// import PublicLayout from "@/components/layout/PublicLayout"

// // This would typically come from a database or API
// const blogPosts = [
//   {
//     id: 1,
//     title: "The Convenience of a 'One Stop Solution' for PCB Fabrication and Assembly Needs",
//     image: "/about/blog-pcb-fabrication.jpg",
//   },
//   {
//     id: 2,
//     title: "The Capabilities of Multilayer PCBs: From Individual Prototypes to Mass Production",
//     image: "/about/blog-multilayer.jpg",
//   },
//   {
//     id: 3,
//     title: "Why Choose Network PCB",
//     image: "/about/blog-why-pcb.jpg",
//   },
// ]

// export function generateStaticParams() {
//   return blogPosts.map((post) => ({
//     id: post.id.toString(),
//   }))
// }

// export function generateMetadata({ params }: { params: { id: string } }) {
//   const post = blogPosts.find((post) => post.id.toString() === params.id)

//   if (!post) {
//     return {
//       title: "Post Not Found",
//     }
//   }

//   return {
//     title: post.title,
//     description: `Read more about ${post.title}`,
//   }
// }

// export default function BlogPost({ params }: { params: { id: string } }) {
//   // Ensure params.id exists and is a string
//   if (!params || !params.id) {
//     notFound()
//   }

//   const post = blogPosts.find((p) => p.id.toString() === params.id)

//   // If post not found, show 404
//   if (!post) {
//     notFound()
//   }

//   // Function to render post content based on ID
//   const renderPostContent = () => {
//     switch (post.id) {
//       case 1:
//         return (
//           <>
//             <h2 className="text-xl font-bold mb-4">Advantages of a One-Stop Solution:</h2>
//             <ol className="list-decimal pl-6 space-y-4 mb-8">
//               <li>
//                 <h3 className="text-lg font-semibold mb-2">Streamlined Process</h3>
//                 <p>
//                   With a single provider, the PCB design and fabrication process becomes more streamlined, reducing the
//                   time and effort required to manage multiple suppliers.
//                 </p>
//               </li>
//               <li>
//                 <h3 className="text-lg font-semibold mb-2">Cost Savings</h3>
//                 <p>
//                   Working with one supplier for both fabrication and assembly can result in significant cost savings.
//                   This is because the supplier can offer bulk discounts and better pricing due to the combined volume of
//                   work.
//                 </p>
//               </li>
//               <li>
//                 <h3 className="text-lg font-semibold mb-2">Improved Quality Control</h3>
//                 <p>
//                   By using the same provider for both fabrication and assembly, it is easier to ensure quality control
//                   throughout the entire process. This minimizes the risk of errors and defects, which can result in
//                   costly repairs or delays.
//                 </p>
//               </li>
//               <li>
//                 <h3 className="text-lg font-semibold mb-2">Easier Communication</h3>
//                 <p>
//                   Communication with a single supplier is easier, as all information and updates can be communicated
//                   directly to the responsible party. This reduces the risk of miscommunication or delays between
//                   multiple suppliers.
//                 </p>
//               </li>
//               <li>
//                 <h3 className="text-lg font-semibold mb-2">Reduced Lead Time</h3>
//                 <p>
//                   Working with a single supplier can reduce lead time, as there is no need to wait for approvals or
//                   quotes from multiple suppliers. This results in faster time to market for new products and quicker
//                   project completion times.
//                 </p>
//               </li>
//             </ol>
//             <h3 className="text-xl font-semibold mb-2">Conclusion</h3>
//             <p>
//               In conclusion, opting for a one stop solution for PCB fabrication and assembly needs provides numerous
//               benefits, including streamlined processes, cost savings, improved quality control, easier communication,
//               and reduced lead times. By choosing a reliable supplier with a proven track record, you can be confident
//               that your PCB project will be completed efficiently and effectively.
//             </p>
//           </>
//         )
//       case 2:
//         return (
//           <>
//             <h2 className="text-xl font-bold mb-4">Advantages of Multilayer PCBs:</h2>
//             <ol className="list-decimal pl-6 space-y-4 mb-8">
//               <li>
//                 <h3 className="text-lg font-semibold mb-2">Increased Density</h3>
//                 <p>
//                   Multilayer PCBs allow for increased density of components on a single board, resulting in a more
//                   compact and efficient design.
//                 </p>
//               </li>
//               <li>
//                 <h3 className="text-lg font-semibold mb-2">Improved Electrical Performance</h3>
//                 <p>
//                   By having multiple layers, multilayer PCBs can provide improved electrical performance, as each layer
//                   can be used for a specific purpose, such as power distribution or signal routing.
//                 </p>
//               </li>
//               <li>
//                 <h3 className="text-lg font-semibold mb-2">Reduced Component Count</h3>
//                 <p>
//                   With the ability to integrate multiple functions onto a single board, multilayer PCBs can reduce the
//                   component count, resulting in a more cost-effective solution.
//                 </p>
//               </li>
//               <li>
//                 <h3 className="text-lg font-semibold mb-2">Increased Reliability</h3>
//                 <p>
//                   By having multiple layers, multilayer PCBs can provide increased reliability and reduce the risk of
//                   electrical failures.
//                 </p>
//               </li>
//               <li>
//                 <h3 className="text-lg font-semibold mb-2">Small Batch and Mass Production</h3>
//                 <p>
//                   Multilayer PCBs can be manufactured in both small batches and mass production quantities, making them
//                   a versatile solution for a wide range of projects.
//                 </p>
//               </li>
//             </ol>
//             <h3 className="text-xl font-semibold mb-2">Conclusion</h3>
//             <p>
//               In conclusion, multilayer PCBs provide a versatile solution for a wide range of applications, from
//               individual prototypes to small batches and mass production. With the capacity to manufacture up to 36
//               layers, multilayer PCBs provide increased density, improved electrical performance, reduced component
//               count, increased reliability, and the ability to accommodate both small and large quantities. When
//               choosing a supplier for your multilayer PCB needs, be sure to choose a company with experience and a
//               proven track record for delivering high-quality, reliable solutions.
//             </p>
//           </>
//         )
//       case 3:
//         return (
//           <>
//             <h2 className="text-xl font-bold mb-4">Why Choose Network PCB:</h2>
//             <ol className="list-decimal pl-6 space-y-4 mb-8">
//               <li>
//                 <h3 className="text-lg font-semibold mb-2">Reliable PCB Manufacturing & Assembly</h3>
//                 <p>
//                   Network PCB has built a reputation for providing reliable PCB manufacturing and assembly services,
//                   with a team of highly skilled engineers and technicians ensuring every project is handled with utmost
//                   care and attention to detail.
//                 </p>
//               </li>
//               <li>
//                 <h3 className="text-lg font-semibold mb-2">Excellent Track Record of On-Time Delivery</h3>
//                 <p>
//                   With a well-established supply chain management system and efficient manufacturing processes, Network
//                   PCB has a proven track record of delivering projects on time, every time.
//                 </p>
//               </li>
//               <li>
//                 <h3 className="text-lg font-semibold mb-2">Globally Competitive Pricing</h3>
//                 <p>
//                   Network PCB offers globally competitive pricing without compromising on quality or reliability, thanks
//                   to their streamlined manufacturing and assembly processes.
//                 </p>
//               </li>
//               <li>
//                 <h3 className="text-lg font-semibold mb-2">Comprehensive Services</h3>
//                 <p>
//                   From design to final assembly, Network PCB has the expertise and resources to ensure that your PCB
//                   project is completed to your exact specifications.
//                 </p>
//               </li>
//               <li>
//                 <h3 className="text-lg font-semibold mb-2">Cost-Saving Options</h3>
//                 <p>
//                   Network PCB offers various cost-saving options, such as panelization and efficient use of components,
//                   to further reduce costs and ensure that you get the best value for your money.
//                 </p>
//               </li>
//             </ol>
//             <h3 className="text-xl font-semibold mb-2">Conclusion</h3>
//             <p>
//               In conclusion, choosing Network PCB for your PCB manufacturing and assembly needs is a smart decision.
//               They offer reliable PCB manufacturing and assembly services, have an excellent track record of on-time
//               delivery, and offer globally competitive pricing. Contact them today to learn more about their services
//               and how they can help you with your next PCB project.
//             </p>
//           </>
//         )
//       default:
//         return <p>No content available for this post.</p>
//     }
//   }

//   // Function to render post introduction
//   const renderPostIntro = () => {
//     switch (post.id) {
//       case 1:
//         return (
//           <div className="space-y-1">
//             <p className="text-gray-600 leading-relaxed">
//               When it comes to PCB fabrication and assembly, finding a reliable one-stop solution can significantly
//               streamline your project workflow. This article explores the key advantages of working with a single
//               provider for all your PCB needs, from design to final assembly.
//             </p>
//             <p className="text-gray-600 leading-relaxed">
//               Network PCB offers complete end-to-end services including design review, component sourcing, fabrication,
//               assembly, testing, and quality assurance. This integrated approach ensures seamless coordination between
//               all stages of production, resulting in higher quality products delivered on time and within budget.
//             </p>
//           </div>
//         )
//       case 2:
//         return (
//           <div className="space-y-3">
//             <p className="text-gray-600 leading-relaxed">
//               At Network PCB, we specialize in manufacturing multilayer PCBs with up to 36 layers, supporting both
//               high-mix, low-volume prototyping and high-volume production runs. Our advanced manufacturing capabilities
//               include HDI (High-Density Interconnect) technology, blind and buried vias, and impedance control for
//               demanding applications in telecommunications, medical devices, and aerospace.
//             </p>
//           </div>
//         )
//       case 3:
//         return (
//           <div className="space-y-1">
//             <p className="text-gray-600 leading-relaxed">
//               Selecting the right PCB manufacturing partner is crucial for project success. This article highlights the
//               key reasons why Network PCB stands out in the industry, from our technical expertise to our commitment to
//               quality and customer satisfaction.
//             </p>

//             <p className="text-gray-600 leading-relaxed">
//               We maintain ISO 9001, ISO 14001, and IPC-A-600 certifications, ensuring adherence to the highest quality
//               and environmental standards. Our engineering team provides expert design for manufacturability (DFM)
//               feedback, helping clients optimize their designs for cost-effectiveness and reliability before production
//               begins.
//             </p>
//           </div>
//         )
//       default:
//         return <p>No introduction available for this post.</p>
//     }
//   }

//   return (
//     <PublicLayout>
//       <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white w-full">
//         {/* Blog Post Content */}
//         <article className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
//           <div className="max-w-4xl mx-auto bg-white rounded-lg sm:rounded-xl shadow-sm overflow-hidden">
//             {/* Breadcrumb */}
//             <div className="px-6 pt-6">
//               <nav className="flex" aria-label="Breadcrumb">
//                 {/* <ol className="inline-flex items-center space-x-1 md:space-x-2">
//                   <li className="inline-flex items-center">
//                     <Link href="/" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700">
//                       <Home className="w-4 h-4 mr-2" />
//                       Home
//                     </Link>
//                   </li>
//                   <li>
//                     <div className="flex items-center">
//                       <ChevronRight className="w-4 h-4 text-gray-400" />
//                       <Link href="/about/blog" className="ml-1 text-sm text-gray-500 hover:text-gray-700 md:ml-2">
//                         Blog
//                       </Link>
//                     </div>
//                   </li>
//                   <li>
//                     <div className="flex items-center">
//                       <ChevronRight className="w-4 h-4 text-gray-400" />
//                       <span className="ml-1 text-sm text-gray-500 md:ml-2 truncate max-w-[200px]">{post.title}</span>
//                     </div>
//                   </li>
//                 </ol> */}
//               </nav>
//             </div>

//             <div className="p-6">
//               {/* Title */}
//               <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-gray-900 mt-6 sm:mt-10">
//                 {post.title}
//               </h1>

//               {/* Image and content in a two-column layout on larger screens */}
//               <div className="md:flex md:gap-6 mb-6 sm:mb-8">
//                 {/* Image - smaller and floated */}
//                 <div className="md:w-2/5 mb-4 sm:mb-6 md:mb-0">
//                   <div className="rounded-lg overflow-hidden shadow-md max-w-sm mx-auto md:mx-0">
//                     <Image
//                       src={post.image || "/placeholder.svg?height=300&width=400"}
//                       alt={post.title}
//                       width={400}
//                       height={300}
//                       className="w-full h-auto object-cover"
//                       priority
//                     />
//                   </div>
//                 </div>

//                 {/* Initial content preview */}
//                 <div className="md:w-3/5 mt-4 md:mt-0">
//                   <div className="prose prose-sm sm:prose lg:prose-lg max-w-none">{renderPostIntro()}</div>
//                 </div>
//               </div>

//               {/* Main content */}
//               <div className="prose prose-sm sm:prose lg:prose-lg max-w-none">{renderPostContent()}</div>

//               {/* Share and navigation section */}
//               <div className="mt-10 pt-6 border-t border-gray-200">
//                 <div className="flex flex-wrap justify-between items-center">
//                   {/* Back to Blog Button */}
//                   <Link
//                     href="/blog"
//                     className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 bg-black text-white text-xs sm:text-sm font-medium rounded-lg shadow hover:bg-gray-800 transition-colors"
//                   >
//                     <ChevronRight className="w-4 h-4 mr-2 rotate-180" />
//                     Back to Blog
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </article>
//       </div>
//     </PublicLayout>
//   )
// }



























import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { ChevronRight } from "lucide-react"
import PublicLayout from "@/components/layout/PublicLayout"

// This would typically come from a database or API
const blogPosts = [
  {
    id: 1,
    title: "The Convenience of a 'One Stop Solution' for PCB Fabrication and Assembly Needs",
    image: "/about/blog-pcb-fabrication.jpg",
  },
  {
    id: 2,
    title: "The Capabilities of Multilayer PCBs: From Individual Prototypes to Mass Production",
    image: "/about/blog-multilayer.jpg",
  },
  {
    id: 3,
    title: "Why Choose Network PCB",
    image: "/about/blog-why-pcb.jpg",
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
  // Ensure params.id exists and is a string
  if (!params || !params.id) {
    notFound()
  }

  const post = blogPosts.find((p) => p.id.toString() === params.id)

  // If post not found, show 404
  if (!post) {
    notFound()
  }

  // Function to render post content based on ID
  const renderPostContent = () => {
    switch (post.id) {
      case 1:
        return (
          <>
            <h2 className="text-xl font-bold mb-4">Advantages of a One-Stop Solution:</h2>
            <ol className="list-decimal pl-6 space-y-4 mb-8">
              <li>
                <h3 className="text-lg font-semibold mb-2">Streamlined Process</h3>
                <p>
                  With a single provider, the PCB design and fabrication process becomes more streamlined, reducing the
                  time and effort required to manage multiple suppliers.
                </p>
              </li>
              <li>
                <h3 className="text-lg font-semibold mb-2">Cost Savings</h3>
                <p>
                  Working with one supplier for both fabrication and assembly can result in significant cost savings.
                  This is because the supplier can offer bulk discounts and better pricing due to the combined volume of
                  work.
                </p>
              </li>
              <li>
                <h3 className="text-lg font-semibold mb-2">Improved Quality Control</h3>
                <p>
                  By using the same provider for both fabrication and assembly, it is easier to ensure quality control
                  throughout the entire process. This minimizes the risk of errors and defects, which can result in
                  costly repairs or delays.
                </p>
              </li>
              <li>
                <h3 className="text-lg font-semibold mb-2">Easier Communication</h3>
                <p>
                  Communication with a single supplier is easier, as all information and updates can be communicated
                  directly to the responsible party. This reduces the risk of miscommunication or delays between
                  multiple suppliers.
                </p>
              </li>
              <li>
                <h3 className="text-lg font-semibold mb-2">Reduced Lead Time</h3>
                <p>
                  Working with a single supplier can reduce lead time, as there is no need to wait for approvals or
                  quotes from multiple suppliers. This results in faster time to market for new products and quicker
                  project completion times.
                </p>
              </li>
            </ol>
            <h3 className="text-xl font-semibold mb-2">Conclusion</h3>
            <p>
              In conclusion, opting for a one stop solution for PCB fabrication and assembly needs provides numerous
              benefits, including streamlined processes, cost savings, improved quality control, easier communication,
              and reduced lead times. By choosing a reliable supplier with a proven track record, you can be confident
              that your PCB project will be completed efficiently and effectively.
            </p>
          </>
        )
      case 2:
        return (
          <>
            <h2 className="text-xl font-bold mb-4">Advantages of Multilayer PCBs:</h2>
            <ol className="list-decimal pl-6 space-y-4 mb-8">
              <li>
                <h3 className="text-lg font-semibold mb-2">Increased Density</h3>
                <p>
                  Multilayer PCBs allow for increased density of components on a single board, resulting in a more
                  compact and efficient design.
                </p>
              </li>
              <li>
                <h3 className="text-lg font-semibold mb-2">Improved Electrical Performance</h3>
                <p>
                  By having multiple layers, multilayer PCBs can provide improved electrical performance, as each layer
                  can be used for a specific purpose, such as power distribution or signal routing.
                </p>
              </li>
              <li>
                <h3 className="text-lg font-semibold mb-2">Reduced Component Count</h3>
                <p>
                  With the ability to integrate multiple functions onto a single board, multilayer PCBs can reduce the
                  component count, resulting in a more cost-effective solution.
                </p>
              </li>
              <li>
                <h3 className="text-lg font-semibold mb-2">Increased Reliability</h3>
                <p>
                  By having multiple layers, multilayer PCBs can provide increased reliability and reduce the risk of
                  electrical failures.
                </p>
              </li>
              <li>
                <h3 className="text-lg font-semibold mb-2">Small Batch and Mass Production</h3>
                <p>
                  Multilayer PCBs can be manufactured in both small batches and mass production quantities, making them
                  a versatile solution for a wide range of projects.
                </p>
              </li>
            </ol>
            <h3 className="text-xl font-semibold mb-2">Conclusion</h3>
            <p>
              In conclusion, multilayer PCBs provide a versatile solution for a wide range of applications, from
              individual prototypes to small batches and mass production. With the capacity to manufacture up to 36
              layers, multilayer PCBs provide increased density, improved electrical performance, reduced component
              count, increased reliability, and the ability to accommodate both small and large quantities. When
              choosing a supplier for your multilayer PCB needs, be sure to choose a company with experience and a
              proven track record for delivering high-quality, reliable solutions.
            </p>
          </>
        )
      case 3:
        return (
          <>
            <h2 className="text-xl font-bold mb-4">Why Choose Network PCB:</h2>
            <ol className="list-decimal pl-6 space-y-4 mb-8">
              <li>
                <h3 className="text-lg font-semibold mb-2">Reliable PCB Manufacturing & Assembly</h3>
                <p>
                  Network PCB has built a reputation for providing reliable PCB manufacturing and assembly services,
                  with a team of highly skilled engineers and technicians ensuring every project is handled with utmost
                  care and attention to detail.
                </p>
              </li>
              <li>
                <h3 className="text-lg font-semibold mb-2">Excellent Track Record of On-Time Delivery</h3>
                <p>
                  With a well-established supply chain management system and efficient manufacturing processes, Network
                  PCB has a proven track record of delivering projects on time, every time.
                </p>
              </li>
              <li>
                <h3 className="text-lg font-semibold mb-2">Globally Competitive Pricing</h3>
                <p>
                  Network PCB offers globally competitive pricing without compromising on quality or reliability, thanks
                  to their streamlined manufacturing and assembly processes.
                </p>
              </li>
              <li>
                <h3 className="text-lg font-semibold mb-2">Comprehensive Services</h3>
                <p>
                  From design to final assembly, Network PCB has the expertise and resources to ensure that your PCB
                  project is completed to your exact specifications.
                </p>
              </li>
              <li>
                <h3 className="text-lg font-semibold mb-2">Cost-Saving Options</h3>
                <p>
                  Network PCB offers various cost-saving options, such as panelization and efficient use of components,
                  to further reduce costs and ensure that you get the best value for your money.
                </p>
              </li>
            </ol>
            <h3 className="text-xl font-semibold mb-2">Conclusion</h3>
            <p>
              In conclusion, choosing Network PCB for your PCB manufacturing and assembly needs is a smart decision.
              They offer reliable PCB manufacturing and assembly services, have an excellent track record of on-time
              delivery, and offer globally competitive pricing. Contact them today to learn more about their services
              and how they can help you with your next PCB project.
            </p>
          </>
        )
      default:
        return <p>No content available for this post.</p>
    }
  }

  // Function to render post introduction
  const renderPostIntro = () => {
    switch (post.id) {
      case 1:
        return (
          <div className="space-y-1">
            <p className="text-gray-600 leading-relaxed">
              When it comes to PCB fabrication and assembly, finding a reliable one-stop solution can significantly
              streamline your project workflow. This article explores the key advantages of working with a single
              provider for all your PCB needs, from design to final assembly.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Network PCB offers complete end-to-end services including design review, component sourcing, fabrication,
              assembly, testing, and quality assurance. This integrated approach ensures seamless coordination between
              all stages of production, resulting in higher quality products delivered on time and within budget.
            </p>
          </div>
        )
      case 2:
        return (
          <div className="space-y-3">
            <p className="text-gray-600 leading-relaxed">
              At Network PCB, we specialize in manufacturing multilayer PCBs with up to 36 layers, supporting both
              high-mix, low-volume prototyping and high-volume production runs. Our advanced manufacturing capabilities
              include HDI (High-Density Interconnect) technology, blind and buried vias, and impedance control for
              demanding applications in telecommunications, medical devices, and aerospace.
            </p>
          </div>
        )
      case 3:
        return (
          <div className="space-y-1">
            <p className="text-gray-600 leading-relaxed">
              Selecting the right PCB manufacturing partner is crucial for project success. This article highlights the
              key reasons why Network PCB stands out in the industry, from our technical expertise to our commitment to
              quality and customer satisfaction.
            </p>

            <p className="text-gray-600 leading-relaxed">
              We maintain ISO 9001, ISO 14001, and IPC-A-600 certifications, ensuring adherence to the highest quality
              and environmental standards. Our engineering team provides expert design for manufacturability (DFM)
              feedback, helping clients optimize their designs for cost-effectiveness and reliability before production
              begins.
            </p>
          </div>
        )
      default:
        return <p>No introduction available for this post.</p>
    }
  }

   return (
    <PublicLayout>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white w-full ">
        <article className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 ">
          <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
            {/* Breadcrumb */}
            {/* <div className="px-4 pt-4 sm:px-6 sm:pt-6">
              <nav className="flex text-sm sm:text-base" aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center space-x-2 sm:space-x-3">
                  <li className="flex items-center">
                    <Link href="/" className="text-gray-500 hover:text-gray-700 inline-flex items-center">
                      <Home className="w-4 h-4 mr-1" /> Home
                    </Link>
                  </li>
                  <li className="flex items-center text-gray-400">
                    <ChevronRight className="w-4 h-4" />
                    <Link href="/about/blog" className="ml-1 text-gray-500 hover:text-gray-700">Blog</Link>
                  </li>
                  <li className="flex items-center text-gray-400">
                    <ChevronRight className="w-4 h-4" />
                    <span className="ml-1 truncate max-w-[150px] text-gray-500">{post.title}</span>
                  </li>
                </ol>
              </nav>
            </div> */}

            {/* Title */}
            <div className="px-4 sm:px-6 mt-6 sm:mt-10">
              <h1 className="text-xl sm:text-3xl md:text-3xl font-bold text-gray-900 mt-20 md:mt-32 sm:mt-32">{post.title}</h1>
            </div>

            {/* Image and Intro */}
            <div className="flex flex-col md:flex-row gap-6 px-4 sm:px-6 py-6">
              <div className="md:w-2/5">
                <Image
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  width={400}
                  height={300}
                  className="w-full h-auto object-cover rounded-md shadow-sm"
                  priority
                />
              </div>
              <div className="md:w-3/5 mt-4 md:mt-0 text-sm sm:text-base">
                {renderPostIntro()}
              </div>
            </div>

            {/* Main Content */}
            <div className="px-4 sm:px-6 pb-8 text-sm sm:text-base">
              {renderPostContent()}
            </div>

            {/* Footer Action */}
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex justify-start">
              <Link
                href="/blog"
                className="inline-flex items-center px-4 py-2 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-800"
              >
                <ChevronRight className="w-4 h-4 mr-2 rotate-180" />
                Back to Blog
              </Link>
            </div>
          </div>
        </article>
      </div>
    </PublicLayout>
  );
}

