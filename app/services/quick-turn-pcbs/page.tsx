import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Laptop, Zap, Clock, Shield } from "lucide-react"
import Link from "next/link"

export default function Component() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Banner */}
            <section className="relative w-full h-[80vh] bg-cover bg-center" style={{ backgroundImage: "url('/image/certi/quick-turn.jpg')" }}>
                <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center text-white">
                    <h1 className="text-4xl sm:text-5xl font-bold mb-4">Quick-Turn PCB Manufacturing Solutions</h1>
                    <p className="text-lg sm:text-xl mb-8 max-w-lg mx-auto">
                        Specialized in rapid PCB production to meet the urgent needs of industries. Fast, reliable, and cost-effective services tailored to your timeline.
                    </p>
                    <div className="space-x-4">
                        <Link href="/request">
                            <Button className="bg-primary text-white hover:bg-primary/90 px-6 py-3 rounded-md">
                                Request a Quote
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
                <div className="container px-4 md:px-6">
                    <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl text-center mb-12">
                        Why Choose Us for Quick-Turn PCB Manufacturing
                    </h2>
                    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="flex flex-col items-center text-center">
                            <Zap className="h-12 w-12 mb-4 text-primary" />
                            <h3 className="text-md font-bold mb-2">
                                Rapid Production
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Advanced processes for rapid turnaround without compromising quality.
                            </p>
                        </div>
                        <div className="flex flex-col items-center text-center">
                            <Shield className="h-12 w-12 mb-4 text-primary" />
                            <h3 className="text-md font-bold mb-2">
                                High-Quality Standards
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Our rigorous quality control ensures flawless PCBs in every order.
                            </p>
                        </div>
                        <div className="flex flex-col items-center text-center">
                            <Laptop className="h-12 w-12 mb-4 text-primary" />
                            <h3 className="text-md font-bold mb-2">
                                Customizable Options
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Tailored solutions to fit your specific project needs and requirements.
                            </p>
                        </div>
                        <div className="flex flex-col items-center text-center">
                            <Clock className="h-12 w-12 mb-4 text-primary" />
                            <h3 className="text-md font-bold mb-2">
                                Fast Lead Times
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Get your PCBs delivered on time, even with tight deadlines.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="w-full py-12 md:py-24 lg:py-32">
                <div className="container px-4 md:px-6">
                    <div className="flex flex-col items-center justify-center space-y-4 text-center">
                        <div className="space-y-2">
                            <h2 className="text-2xl font-bold tracking-tighter sm:text-4xl">
                                Ready for Quick-Turn PCB Manufacturing?
                            </h2>
                            <p className="max-w-[600px] text-gray-500 md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed dark:text-gray-400">
                                Partner with us for rapid PCB production. We handle your quick-turn needs with speed and precision.
                            </p>
                        </div>
                        <div className="w-full max-w-sm space-y-2">
                            <form className="flex space-x-2">
                                <Input className="max-w-lg flex-1" placeholder="Enter your email" type="email" />
                                <Button type="submit">Contact Us</Button>
                            </form>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                Sign up for updates on our quick-turn PCB solutions.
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
