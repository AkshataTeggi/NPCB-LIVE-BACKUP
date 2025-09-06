

// import Link from "next/link"
// import { Facebook, Twitter, Linkedin, Phone, Mail, MapPin } from "lucide-react"

// export function LayoutFooter() {
//   const quickLinks = [
//     { name: "Home", href: "/" },
//     { name: "About Us", href: "/about" },
//     { name: "Services", href: "/services" },
//     { name: "Products", href: "/products" },
//   ]

//   const legalLinks = [
//     { name: "Privacy Policy", href: "/privacy-policy" },
//     { name: "Terms and conditions", href: "/terms-conditions" },
//     { name: "Return Policy", href: "/return-policy" },
//   ]

//   const certifications = ["ISO 9001:2015", "ISO 13485", "AS 9100", "UL Certified", "IPC-A-600", "RoHS Compliant","ITAR"]

//   return (
//     <footer className="bg-gradient-to-r from-green-800 to-yellow-800 border-t border-gray-200 text-sm">
//       <div className="container mx-auto px-4 py-8">
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8 mb-8">
//           {/* Quick Links */}
//           <div className="mb-6 sm:mb-0">
//             <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
//             <ul className="space-y-2">
//               {quickLinks.map((link) => (
//                 <li key={link.name}>
//                   <Link
//                     href={link.href}
//                     className="text-gray-300 hover:text-white transition-colors duration-200"
//                     prefetch={false}
//                   >
//                     {link.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Legal */}
//           <div className="mb-6 sm:mb-0">
//             <h3 className="text-white font-semibold text-lg mb-4">Legal</h3>
//             <ul className="space-y-2">
//               {legalLinks.map((link) => (
//                 <li key={link.name}>
//                   <Link
//                     href={link.href}
//                     className="text-gray-300 hover:text-white transition-colors duration-200"
//                     prefetch={false}
//                   >
//                     {link.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Contact Us */}
//           <div className="mb-6 sm:mb-0">
//             <h3 className="text-white font-semibold text-lg mb-4">Contact Us</h3>
//             <ul className="space-y-3">
//               <li className="flex items-center text-gray-300">
//                 <Phone size={16} className="mr-2 flex-shrink-0" />
//                 <span>(408) 943-8760</span>
//               </li>
//               <li className="flex items-center text-gray-300">
//                 <Mail size={16} className="mr-2 flex-shrink-0" />
//                 <a href="mailto:info@networkpcb.com" className="hover:text-white transition-colors duration-200">
//                   info@networkpcb.com
//                 </a>
//               </li>
//               <li className="flex items-start text-gray-300">
//                 <MapPin size={16} className="mr-2 flex-shrink-0 mt-1" />
//                 <span>
//                   1371 Oakland Rd
//                   <br />
//                   San Jose, CA, 95112
//                 </span>
//               </li>
//             </ul>
//           </div>

//           {/* Certifications */}
//           <div className="mb-6 sm:mb-0">
//             <h3 className="text-white font-semibold text-lg mb-4">Certifications</h3>
//             <ul className="grid grid-cols-2 gap-2">
//               {certifications.map((cert) => (
//                 <li key={cert} className="text-gray-300  bg-opacity-50 rounded px-2 py-1 text-xs">
//                   {cert}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Connect With Us */}
//           <div className="col-span-1 sm:col-span-2 lg:col-span-1">
//             <h3 className="text-white font-semibold text-lg mb-4">Connect With Us</h3>
//             <div className="flex space-x-4 mb-4">
//               <Link
//                 href="https://www.facebook.com/networkpcb"
//                 className="text-gray-300 hover:text-white transition-colors duration-200"
//                 prefetch={false}
//               >
//                 <Facebook size={24} />
//                 <span className="sr-only">Facebook</span>
//               </Link>
//               <Link
//                 href="https://x.com/Networkpcb_"
//                 className="text-gray-300 hover:text-white transition-colors duration-200"
//                 prefetch={false}
//               >
//                 <Twitter size={24} />
//                 <span className="sr-only">Twitter</span>
//               </Link>
//               <Link
//                 href="https://linkedin.com/company/network-pcb-inc"
//                 className="text-gray-300 hover:text-white transition-colors duration-200"
//                 prefetch={false}
//               >
//                 <Linkedin size={24} />
//                 <span className="sr-only">LinkedIn</span>
//               </Link>
//             </div>
//           </div>
//         </div>

//         {/* Footer Bottom */}
//         <div className="border-t border-gray-600 pt-6 text-center text-sm text-gray-300">
//           <p>&copy; {new Date().getFullYear()} Network PCB. All rights reserved.</p>
//         </div>
//       </div>
//     </footer>
//   )
// }
























import Link from "next/link"
import { Facebook, Twitter, Linkedin, Phone, Mail, MapPin } from "lucide-react"

export function LayoutFooter() {
  // Get website version from environment variable
  // Default to "v1.0.0" if not set
  const websiteVersion = process.env.NEXT_PUBLIC_WEBSITE_VERSION || "v1.0.0"

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Products", href: "/products" },
    { name: "Manufacturing", href: "/manufacturing" },
    { name: "Capabilities", href: "/capability" },
    { name: "Contact Us", href: "/contact" },
    { name: "Blog", href: "/blog" },
    { name: "Request for Quote", href: "/request" },
  ]

  const legalLinks = [
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms and conditions", href: "/terms-conditions" },
    { name: "Return Policy", href: "/return-policy" },
  ]

  const certifications = [
    "ISO 9001:2015",
    "ISO 13485",
    "AS 9100",
    "UL Certified",
    "IPC-A-600",
    "RoHS Compliant",
    "ITAR",
    "ISO  27001:2022"
  ]

  return (
    <footer className="bg-gradient-to-r from-green-800 to-yellow-800 border-t border-gray-200 text-sm">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8 mb-8">
          {/* Quick Links */}
          <div className="mb-6 sm:mb-0">
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                    prefetch={false}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="mb-6 sm:mb-0">
            <h3 className="text-white font-semibold text-lg mb-4">Legal</h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                    prefetch={false}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div className="mb-6 sm:mb-0">
            <h3 className="text-white font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center text-gray-300">
                <Phone size={16} className="mr-2 flex-shrink-0" />
                <span>(408) 943-8760</span>
              </li>
              <li className="flex items-center text-gray-300">
                <Mail size={16} className="mr-2 flex-shrink-0" />
                <a href="mailto:info@networkpcb.com" className="hover:text-white transition-colors duration-200">
                  info@networkpcb.com
                </a>
              </li>
              <li className="flex items-start text-gray-300">
                <MapPin size={16} className="mr-2 flex-shrink-0 mt-1" />
                <span>
                  1371 Oakland Rd,
                  <br />
                  San Jose, CA 95112
                </span>
              </li>
            </ul>
          </div>

          {/* Certifications */}
          <div className="mb-6 sm:mb-0">
            <h3 className="text-white font-semibold text-lg mb-4">Certifications</h3>
            <ul className="grid grid-cols-2 gap-2">
              {certifications.map((cert) => (
                <li key={cert} className="text-gray-300  bg-opacity-50 rounded px-2 py-1 text-xs">
                  {cert}
                </li>
              ))}
            </ul>
          </div>

          {/* Connect With Us */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <h3 className="text-white font-semibold text-lg mb-4">Connect With Us</h3>
            <div className="flex space-x-4 mb-4">
              <Link
                href="https://www.facebook.com/networkpcb"
                className="text-gray-300 hover:text-white transition-colors duration-200"
                prefetch={false}
              >
                <Facebook size={24} />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link
                href="https://x.com/Networkpcb_"
                className="text-gray-300 hover:text-white transition-colors duration-200"
                prefetch={false}
              >
                <Twitter size={24} />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link
                href="https://linkedin.com/company/network-pcb-inc"
                className="text-gray-300 hover:text-white transition-colors duration-200"
                prefetch={false}
              >
                <Linkedin size={24} />
                <span className="sr-only">LinkedIn</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-600 pt-6 text-center text-sm text-gray-300">
          <p>
            &copy; {new Date().getFullYear()} Network PCB. All rights reserved.{" "}
          {/*   <span className="ml-2">{websiteVersion}</span> */}
          </p>
        </div>
      </div>
    </footer>
  )
}

