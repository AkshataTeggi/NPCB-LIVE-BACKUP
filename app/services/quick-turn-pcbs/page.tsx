import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Laptop, Zap, Clock, Shield } from "lucide-react"
import Link from "next/link"

export default function Component() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Banner */}
            <section className="relative w-full h-[80vh] bg-cover bg-center" style={{ backgroundImage: "url('data:image/jpeg;base64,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')" }}>
                <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center text-white">
                    <h1 className="text-4xl sm:text-5xl font-bold mb-4">Quick-Turn PCB Manufacturing Solutions</h1>
                    <p className="text-lg sm:text-xl mb-8 max-w-lg mx-auto">
                        Specialized in rapid PCB production to meet the urgent needs of industries. Fast, reliable, and cost-effective services tailored to your timeline.
                    </p>
                    <div className="space-x-4">
                        <Link href="/request">
                            <Button>Request a Quote</Button>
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
