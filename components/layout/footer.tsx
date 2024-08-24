import Link from 'next/link'
import { Facebook, Twitter, Linkedin, Instagram, Phone, Mail, MapPin } from 'lucide-react'

export   function LayoutFooter() {
  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Products', href: '/products' },
   
  ]

  const legalLinks = [
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms of Service', href: '/terms-of-service' },
    { name: 'Cookie Policy', href: '/cookie-policy' },
    { name: 'Sitemap', href: '/sitemap' },
  ]

  const certifications = [
    'ISO 9001:2015',
    'ISO 14001:2015',
   
    'IATF 16949:2016',
    'UL Certified',
    'IPC-A-600',
    'RoHS Compliant',
  ]

  return (
    <footer className="bg-gray-100 border-t border-gray-200 text-sm">
      
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <div>
            <h3 className="text-base font-semibold text-custom-black mb-3">Quick Links</h3>
            <ul className="space-y-1">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-custom-black/70 hover:text-custom-green transition-colors duration-200"
                    prefetch={false}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-base font-semibold text-custom-black mb-3">Legal</h3>
            <ul className="space-y-1">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-custom-black/70 hover:text-custom-green transition-colors duration-200"
                    prefetch={false}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-base font-semibold text-custom-black mb-3">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center text-custom-black/70">
                <Phone size={14} className="mr-2 flex-shrink-0" />
                <span>(408) 943-8760</span>
              </li>
              <li className="flex items-center text-custom-black/70">
                <Mail size={14} className="mr-2 flex-shrink-0" />
                <a href="mailto:info@networkpcb.com" className="hover:text-custom-green transition-colors duration-200">
                  info@networkpcb.com
                </a>
              </li>
              <li className="flex items-start text-custom-black/70">
                <MapPin size={14} className="mr-2 flex-shrink-0 mt-1" />
                <span>371 Old Oakland Rd. San Jose,
               <br /> CA, 95112</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-base font-semibold text-custom-black mb-3">Connect With Us</h3>
            <div className="flex space-x-3 mb-3">
              <Link href="#" className="text-custom-black/70 hover:text-custom-green transition-colors duration-200" prefetch={false}>
                <Facebook size={20} />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="text-custom-black/70 hover:text-custom-green transition-colors duration-200" prefetch={false}>
                <Twitter size={20} />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" className="text-custom-black/70 hover:text-custom-green transition-colors duration-200" prefetch={false}>
                <Linkedin size={20} />
                <span className="sr-only">LinkedIn</span>
              </Link>
              <Link href="#" className="text-custom-black/70 hover:text-custom-green transition-colors duration-200" prefetch={false}>
                <Instagram size={20} />
                <span className="sr-only">Instagram</span>
              </Link>
            </div>
            <h4 className="text-xs font-semibold text-custom-black mb-2">Certifications</h4>
            <ul className="flex flex-wrap gap-1">
              {certifications.map((cert) => (
                <li key={cert} className="bg-white px-1.5 py-0.5 rounded-full text-xs text-custom-black/70 border border-gray-200">
                  {cert}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 pt-4 text-center text-xs text-custom-black/70">
          <p>&copy; {new Date().getFullYear()} Network PCB. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}