import Link from "next/link"
import { Camera, BookText, Download, LogIn, Phone, Mail, Clock } from "lucide-react"


export function TopBar() {
    const handleOpenPDF = () => {
        const pdfUrl = "/download/broucher.pdf"
        window.open(pdfUrl, "_blank")
    }

    return (
        <div className="bg-green-800 text-white py-2  ">
            <div className=" container   flex  mx-auto">
                <div className="  flex flex-grow justify-end items-center space-x-4">
                    <div className="  mx-auto px-4">
                        <div className="flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0">
                            <div className="flex items-center space-x-2">
                                <Phone className="h-4 w-4 flex-shrink-0" />
                                <span className="text-sm sm:text-base">(408) 943-8760</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Mail className="h-4 w-4 flex-shrink-0" />
                                <a href="mailto:info@networkpcb.com" className="text-sm sm:text-base hover:underline">
                                    info@networkpcb.com
                                </a>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Clock className="h-4 w-4 flex-shrink-0" />
                                <span className="text-sm sm:text-base">Mon-Fri: 9AM-5PM</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="   flex justify-end items-center space-x-4 mx-4">
                    <Link href="/request" className="flex items-center hover:text-accent transition-colors duration-200">
                        <BookText className="mr-2 h-4 w-4" aria-hidden="true" />
                        <span className="text-xs">Request for Quote</span>
                    </Link>
                    <button onClick={handleOpenPDF} className="flex items-center hover:text-accent">
                        <Download className="h-4 w-4 mr-2" />
                        <span className="text-xs">Brochure</span>
                    </button>
                    <Link href="/tour" className="flex items-center hover:text-accent transition-colors duration-200">
                        <Camera className="mr-2 h-4 w-4" aria-hidden="true" />
                        <span className="text-xs">Virtual Tour</span>
                    </Link>
                    <Link href="#" className="flex items-center hover:text-accent transition-colors duration-200">
                        <LogIn className="mr-2 h-4 w-4" aria-hidden="true" />
                        <span className="text-xs">Login</span>
                    </Link>
                </div></div>
        </div>
    )
}

