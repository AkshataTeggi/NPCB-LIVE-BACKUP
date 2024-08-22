'use client'
import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, Camera, Edit, LogIn } from 'lucide-react';
import Link from 'next/link';

export function LayoutHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const dropdownRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const resizeDropdowns = () => {
      dropdownRefs.current.forEach((dropdown) => {
        if (dropdown) {
          const items = dropdown.querySelectorAll('a');
          const maxWidth = Math.max(...Array.from(items).map((item) => item.offsetWidth));
          dropdown.style.width = `${maxWidth + 32}px`; // Add some padding
        }
      });
    };

    resizeDropdowns();
    window.addEventListener('resize', resizeDropdowns);
    return () => window.removeEventListener('resize', resizeDropdowns);
  }, []);

  const isHomePage = pathname === '/';

  const MenuItem = ({ label, href, children }: { label: string; href?: string; children?: React.ReactNode }) => (
    <div className="relative group">
      <Link href={href || "#"} className="px-2 py-1 rounded-md text-sm font-medium text-white hover:bg-accent transition-colors duration-200 flex items-center">
        {label}
        {children && <ChevronDown className="ml-1 h-3 w-3" />}
      </Link>
      {children && (
        <div
          ref={(el) => {
            if (el && !dropdownRefs.current.includes(el)) {
              dropdownRefs.current.push(el);
            }
          }}
          className="absolute left-0 mt-1 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-in-out z-10"
        >
          <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
            {children}
          </div>
        </div>
      )}
    </div>
  );

  const SubMenuItem = ({ href, label }: { href: string; label: string }) => (
    <Link href={href} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200 whitespace-nowrap" role="menuitem">
      {label}
    </Link>
  );

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out shadow-2xl ${
      isScrolled && isHomePage ? 'bg-primary py-1 shadow-2xl' : (isHomePage ? 'bg-primary shadow-2xl border-secondary border-b-1' : 'bg-primary shadow-2xl')
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <div className={`flex-shrink-0 flex items-center transition-all duration-300 ${isScrolled ? 'scale-75' : 'scale-90'}`}>
            <Link href="/">
              <img className="h-16 w-auto cursor-pointer" src="/logo.png" alt="Logo" />
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-3">
            <MenuItem label="Home" href="/" />
            <MenuItem label="About">
              <SubMenuItem href="/about" label="Our Journey" />
              <SubMenuItem href="/about/team" label="Our Team" />
              <SubMenuItem href="/about/certificates" label="Certificates" />
              <SubMenuItem href="/about/partners" label="Partners" />
            </MenuItem>
            <MenuItem label="Services" href="/services" />
            <MenuItem label="Products">
              <SubMenuItem href="/gallery" label="Gallery" />
              <SubMenuItem href="/product/bib" label="BIB - Burn In Board" />
              <SubMenuItem href="#" label="........." />
              <SubMenuItem href="#" label="........." />
              <SubMenuItem href="#" label="........." />
              <SubMenuItem href="#" label="........." />
            </MenuItem>
            <MenuItem label="Design">
              <SubMenuItem href="/design" label="Manufacturing Walkthrough" />
              <SubMenuItem href="/design/pcb-design-guideline" label="Design Guidelines" />
              <SubMenuItem href="#" label="........." />
            </MenuItem>
            <MenuItem label="Capabilities">
              <SubMenuItem href="/capability" label="Specifications & Tolerances" />
              <SubMenuItem href="#" label="........." />
              <SubMenuItem href="#" label="........." />
              <SubMenuItem href="#" label="........." />
              <SubMenuItem href="#" label="........." />
            </MenuItem>
            <MenuItem label="Blogs" href="#" />
            <MenuItem label="Contact Us" href="/contact" />
          </div>

          <div className="hidden md:flex items-center space-x-3">
            <Link 
              href="/tour" 
              className="flex items-center text-white hover:text-accent transition-colors duration-200"
            >
              <Camera className="mr-2 h-5 w-5" aria-hidden="true" /> {/* Camera icon */}
              <span className="text-sm font-medium">Virtual Tour</span>
            </Link>

            <div className="border-l border-gray-400 h-6" aria-hidden="true" /> {/* Vertical line */}

            <Link 
              href="/request" 
              className="flex items-center text-white hover:text-accent transition-colors duration-200"
            >
              <Edit className="mr-2 h-5 w-5" aria-hidden="true" /> {/* Icon representing a request */}
              <span className="text-sm font-medium">Request Quote</span>
            </Link>

            <div className="border-l border-gray-400 h-6" aria-hidden="true" /> {/* Vertical line */}

            <Link 
              href="https://newpcbnetworkui-vinsmarttechs-projects-7577a339.vercel.app/" 
              className="flex items-center text-white hover:text-accent transition-colors duration-200"
            >
              <LogIn className="mr-2 h-5 w-5" aria-hidden="true" /> {/* Login icon */}
              <span className="text-sm font-medium">Login</span>
            </Link>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-accent focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden">
          {/* Mobile menu content */}
        </div>
      )}
    </header>
  );
}
