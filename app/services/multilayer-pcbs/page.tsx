

import PublicLayout from "@/components/layout/PublicLayout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Laptop, Zap, Clock, Shield, ChevronRight, Home} from "lucide-react"
import Link from "next/link"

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
        className="relative w-full h-[60vh]  bg-cover bg-center md:h-[60vh]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1505424297051-c3ad50b055ae?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGNifGVufDB8fDB8fHww')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center text-white p-4">
          <div className="container mx-auto px-4 md:mt-20">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-6 mt-10 md:-mt-8">
              Multilayer PCB Manufacturing Solutions
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl mb-4 md:mb-8 max-w-2xl mx-auto">
              Specializing in high-precision multilayer PCB production to meet the needs of complex electronic designs.
              Reliable, cost-effective, and scalable manufacturing for your projects.
            </p>
            <div className="space-x-4">
              <Link href="/request">
                <Button className="text-sm md:text-base">Request a Quote</Button>
              </Link>
            </div>
            {/* Breadcrumb */}
            <nav className="relative z-10 flex justify-center mt-2 md:mt-4" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-1 md:space-x-3 mt-2 md:mt-4">
                <li className="inline-flex items-center">
                  <Link
                    href="/"
                    className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
                  >
                    <Home className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                    Home
                  </Link>
                </li>
                <li>
                  <div className="flex items-center">
                    <ChevronRight className="w-3 h-3 md:w-4 md:h-4 text-white" />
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
                    <ChevronRight className="w-3 h-3 md:w-4 md:h-4 text-white" />
                    <span className="ml-1 text-xs sm:text-sm font-medium text-gray-200 md:ml-2">Quick-Turn PCB</span>
                  </div>
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

     

<section className="w-full h-[400px] py-8 sm:py-12 md:py-24 lg:py-32 bg-gradient-to-r from-green-100 to-yellow-100 dark:bg-gray-800 md:mb-10 shadow-xl">
<div className="container px-4 md:px-6 md:mb-10 md:-mt-12">
  <h2 className="text-xl sm:text-2xl font-bold tracking-tighter  md:text-4xl text-center mb-8 sm:mb-12 ">
  Why Choose Us for Multilayer PCB Production?
  </h2>
  <div className="grid gap-6 sm:gap-10 sm:grid-cols-2 lg:grid-cols-4">
    <div className="flex flex-col items-center text-center md:mt-10">
      <Zap className="h-8 w-8 sm:h-12 sm:w-12 mb-3 sm:mb-4 bg-gradient-to-r from-green-200 to-yellow-200" />
      <h3 className="text-sm sm:text-md font-bold mb-2">High Layer Count Support</h3>
      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
      Expertise in fabricating multilayer PCBs with high layer counts for complex electronic systems.
      </p>
    </div>
    <div className="flex flex-col items-center text-center md:mt-10">
      <Shield className="h-8 w-8 sm:h-12 sm:w-12 mb-3 sm:mb-4 text-primary bg-gradient-to-r from-green-200 to-yellow-200" />
      <h3 className="text-sm sm:text-md font-bold mb-2">Robust Performance</h3>
      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
      Ensuring durability and reliable performance with advanced manufacturing techniques.
      </p>
    </div>
    <div className="flex flex-col items-center text-center md:mt-10">
      <Laptop className="h-8 w-8 sm:h-12 sm:w-12 mb-3 sm:mb-4 text-primary bg-gradient-to-r from-green-200 to-yellow-200" />
      <h3 className="text-sm sm:text-md font-bold mb-2">Tailored Designs</h3>
      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
      Custom-designed multilayer PCBs tailored to meet the unique requirements of your projects.
      </p>
    </div>
    <div className="flex flex-col items-center text-center md:mt-10">
      <Clock className="h-8 w-8 sm:h-12 sm:w-12 mb-3 sm:mb-4 text-primary bg-gradient-to-r from-green-200 to-yellow-200" />
      <h3 className="text-sm sm:text-md font-bold mb-2">Timely Delivery</h3>
      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
      Fast turnaround times and on-time delivery, even for intricate multilayer PCB designs.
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
      Ready to Take Your Project to the Next Level with Multilayer PCBs?
      </h2>
      <p className="max-w-[600px] text-sm sm:text-base text-gray-500 md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed dark:text-gray-400">
      Partner with us for high-quality multilayer PCB manufacturing. Let us bring your complex designs to life with precision and efficiency.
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





<<<<<<< Updated upstream
    </div>
=======
      <section className="w-full py-8 sm:py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6 md:-mt-20">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tighter md:mt-10">
              Ready to Take Your Project to the Next Level with Multilayer PCBs?
              </h2>
              <p className="max-w-[600px] text-sm sm:text-base text-gray-500 md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed dark:text-gray-400">
              Partner with us for high-quality multilayer PCB manufacturing. Let us bring your complex designs to life with precision and efficiency.
              </p>
            </div>
            <div className="w-full max-w-sm space-y-2">
              <form className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                <Input className="max-w-lg flex-1" placeholder="Enter your email" type="email" />
                <Button type="submit" className="w-full sm:w-auto">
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
>>>>>>> Stashed changes
  )
}

