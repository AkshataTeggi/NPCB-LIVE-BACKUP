import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Laptop, Zap, Clock, Shield, ChevronRight, Home } from "lucide-react"
import Link from "next/link"

export default function Component() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Banner */}
            <section className="relative w-full h-[50vh] bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1505424297051-c3ad50b055ae?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGNifGVufDB8fDB8fHww')" }}>
                <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center text-white">
                    <h1 className="text-4xl sm:text-5xl font-bold mb-4 mt-5">Multilayer PCB Manufacturing Solutions</h1>
                    <p className="text-lg sm:text-xl mb-8 max-w-lg mx-auto">
                        Specializing in high-precision multilayer PCB production to meet the needs of complex electronic designs. Reliable, cost-effective, and scalable manufacturing for your projects.
                    </p>
                    <div className="space-x-4">
                        <Link href="/request">
                            <Button>Request a Quote</Button>
                        </Link>
                    </div>
                    {/* Breadcrumb */}
                    <nav className="relative z-10 flex mt-4" aria-label="Breadcrumb ">
                        <ol className="inline-flex items-center space-x-1 md:space-x-3 mt-4">
                            <li className="inline-flex items-center">
                                <Link href="/" className="inline-flex items-center text-sm font-medium text-white hover:text-gray-200">
                                    <Home className="w-4 h-4 mr-2" />
                                    Home
                                </Link>
                            </li>
                            <li>
                                <div className="flex items-center">
                                    <ChevronRight className="w-4 h-4 text-white" />
                                    <Link href="/services" className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2">
                                        Services
                                    </Link>
                                </div>
                            </li>
                            <li>
                                <div className="flex items-center">
                                    <ChevronRight className="w-4 h-4 text-white" />
                                    <span className="ml-1 text-sm font-medium text-gray-200 md:ml-2">
                                        Quick-Turn PCB
                                    </span>
                                </div>
                            </li>
                        </ol>
                    </nav>
                </div>
            </section>

            <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
                <div className="container px-4 md:px-6">
                    <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl text-center mb-12">
                        Why Choose Us for Multilayer PCB Production?
                    </h2>
                    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="flex flex-col items-center text-center">
                            <Zap className="h-12 w-12 mb-4 text-primary" />
                            <h3 className="text-md font-bold mb-2">
                                High Layer Count Support
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Expertise in fabricating multilayer PCBs with high layer counts for complex electronic systems.
                            </p>
                        </div>
                        <div className="flex flex-col items-center text-center">
                            <Shield className="h-12 w-12 mb-4 text-primary" />
                            <h3 className="text-md font-bold mb-2">
                                Robust Performance
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Ensuring durability and reliable performance with advanced manufacturing techniques.
                            </p>
                        </div>
                        <div className="flex flex-col items-center text-center">
                            <Laptop className="h-12 w-12 mb-4 text-primary" />
                            <h3 className="text-md font-bold mb-2">
                                Tailored Designs
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Custom-designed multilayer PCBs tailored to meet the unique requirements of your projects.
                            </p>
                        </div>
                        <div className="flex flex-col items-center text-center">
                            <Clock className="h-12 w-12 mb-4 text-primary" />
                            <h3 className="text-md font-bold mb-2">
                                Timely Delivery
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Fast turnaround times and on-time delivery, even for intricate multilayer PCB designs.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full py-12 md:py-24 lg:py-32">
                <div className="container px-4 md:px-6">
                    <div className="flex flex-col items-center justify-center space-y-4 text-center">
                        <div className="space-y-2">
                            <h2 className="text-2xl font-bold tracking-tighter sm:text-4xl">
                                Ready to Take Your Project to the Next Level with Multilayer PCBs?
                            </h2>
                            <p className="max-w-[600px] text-gray-500 md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed dark:text-gray-400">
                                Partner with us for high-quality multilayer PCB manufacturing. Let us bring your complex designs to life with precision and efficiency.
                            </p>
                        </div>
                        <div className="w-full max-w-sm space-y-2">
                            <form className="flex space-x-2">
                                <Input className="max-w-lg flex-1" placeholder="Enter your email" type="email" />
                                <Button type="submit">Contact Us</Button>
                            </form>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                Sign up to receive updates on our advanced multilayer PCB manufacturing capabilities.
                                <Link className="underline underline-offset-2" href="#">
                                    Terms & Conditions
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
