
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Laptop, Zap, Clock, Shield } from "lucide-react"
import Link from "next/link"
import { ChevronRight, Home } from "lucide-react"
import PublicLayout from "@/components/layout/PublicLayout"

export default function Component() {
<<<<<<< Updated upstream
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-r from-green-100 to-yellow-100">
=======
  return (<PublicLayout>
    <div className="flex flex-col min-h-screen">
>>>>>>> Stashed changes
      {/* Hero Banner */}
      <section
        className="relative w-full h-[60vh] sm:h-[50vh] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://plus.unsplash.com/premium_photo-1681426694953-4d78658193dc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGNifGVufDB8fDB8fHww')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center text-white p-4 md:mt-12">
          <h1 className="text-2xl sm:text-4xl font-bold mb-2 sm:mb-4 mt-2 sm:mt-5 ">
            High-Volume PCB Manufacturing Solutions
          </h1>
          <p className="text-sm sm:text-lg mb-4 sm:mb-8 max-w-lg mx-auto">
            Specialized in large-scale PCB production to meet the demands of industries worldwide. Reliable,
            cost-effective, and efficient services tailored to your needs.
          </p>
          <div className="space-x-4">
            <Link href="/request">
              <Button className="text-sm sm:text-base">Request a Quote</Button>
            </Link>
          </div>
          {/* Breadcrumb */}
          <nav className="relative z-10 flex mt-2 sm:mt-4" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1 md:space-x-3 mt-3">
              <li className="inline-flex items-center">
                <Link
                  href="/"
                  className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
                >
                  <Home className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                  Home
                </Link>
              </li>
              <li>
                <div className="flex items-center">
                  <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                  <Link
                    href="/services"
                    className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                  >
                    Services
                  </Link>
                </div>
              </li>
              <li>
                <div className="flex items-center">
                  <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                  <span className="ml-1 text-xs sm:text-sm font-medium text-gray-200 md:ml-2">Quick-Turn PCB</span>
                </div>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="w-full h-[400px] py-8 sm:py-12 md:py-24 lg:py-32 bg-gradient-to-r from-green-100 to-yellow-100 dark:bg-gray-800 md:mb-10 shadow-xl">
        <div className="container px-4 md:px-6 md:mb-10 md:-mt-12">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tighter  md:text-4xl text-center mb-8 sm:mb-12 ">
            Why Choose Us for High-Volume Production
          </h2>
          <div className="grid gap-6 sm:gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col items-center text-center md:mt-10">
              <Zap className="h-8 w-8 sm:h-12 sm:w-12 mb-3 sm:mb-4 bg-gradient-to-r from-green-200 to-yellow-200" />
              <h3 className="text-sm sm:text-md font-bold mb-2">Efficient Production</h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                Advanced manufacturing processes to deliver high volumes on time.
              </p>
            </div>
            <div className="flex flex-col items-center text-center md:mt-10">
              <Shield className="h-8 w-8 sm:h-12 sm:w-12 mb-3 sm:mb-4 text-primary bg-gradient-to-r from-green-200 to-yellow-200" />
              <h3 className="text-sm sm:text-md font-bold mb-2">Unmatched Quality</h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                Industry-leading quality control ensures consistent excellence.
              </p>
            </div>
            <div className="flex flex-col items-center text-center md:mt-10">
              <Laptop className="h-8 w-8 sm:h-12 sm:w-12 mb-3 sm:mb-4 text-primary bg-gradient-to-r from-green-200 to-yellow-200" />
              <h3 className="text-sm sm:text-md font-bold mb-2">Custom Solutions</h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                Tailored manufacturing services to match your specific requirements.
              </p>
            </div>
            <div className="flex flex-col items-center text-center md:mt-10">
              <Clock className="h-8 w-8 sm:h-12 sm:w-12 mb-3 sm:mb-4 text-primary bg-gradient-to-r from-green-200 to-yellow-200" />
              <h3 className="text-sm sm:text-md font-bold mb-2">Timely Delivery</h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                On-time delivery, even for large orders, to keep your operations running smoothly.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-8 sm:py-12 md:py-24 lg:py-32 bg-gradient-to-r from-green-100 to-yellow-100 ">
        <div className="container px-4 md:px-6 md:-mt-20">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tighter ">
                Ready for High-Volume Production?
              </h2>
              <p className="max-w-[600px] text-sm sm:text-base text-gray-500 md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed dark:text-gray-400">
                Partner with us for seamless large-scale PCB manufacturing. Let us handle your high-volume needs with
                efficiency and reliability.
              </p>
            </div>
            <div className="w-full max-w-sm space-y-2">
              <form className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                <Input className="max-w-lg flex-1 bg-gradient-to-r from-green-200 to-yellow-200" placeholder="Enter your email" type="email" />
                <Button type="submit" className="w-full sm:w-auto bg-gradient-to-r from-green-300 to-yellow-200 text-black">
                  Contact Us
                </Button>
              </form>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Sign up to get updates on our large-scale manufacturing capabilities.
                <Link className="underline underline-offset-2 ml-1" href="#">
                  Terms & Conditions
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div></PublicLayout>
  )
}

