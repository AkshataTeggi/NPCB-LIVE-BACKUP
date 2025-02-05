

// import Link from "next/link"
// import { Camera,Download, LogIn, Phone, Mail, Clock } from "lucide-react"

// export function TopBar() {
//     const handleOpenPDF = () => {
//         const pdfUrl = "/download/broucher.pdf"
//         window.open(pdfUrl, "_blank")
//     }

//     return (
//         <div className="bg-primary text-white py-2">
//             <div className="container flex justify-between mx-auto">
//                 <div className="flex items-center space-x-4">
//                     <div className="flex items-center space-x-2 text-xs">
//                         <Phone className="h-4 w-4 flex-shrink-0" />
//                         <span>(408) 943-8760</span>
//                     </div>
//                     <div className="flex items-center space-x-2 text-xs">
//                         <Mail className="h-4 w-4 flex-shrink-0" />
//                         <a href="mailto:info@networkpcb.com" className="hover:underline">
//                             info@networkpcb.com
//                         </a>
//                     </div>
//                     <div className="flex items-center space-x-2 text-xs">
//                         <Clock className="h-4 w-4 flex-shrink-0" />
//                         <span>Mon-Fri: 9AM-5PM</span>
//                     </div>
//                 </div>
//                 <div className="flex items-center space-x-4">
//                     <button onClick={handleOpenPDF} className="flex items-center hover:text-accent">
//                         <Download className="h-4 w-4 mr-2" />
//                         <span className="text-xs">Brochure</span>
//                     </button>
//                     <Link href="/tour" className="flex items-center hover:text-accent transition-colors duration-200">
//                         <Camera className="mr-2 h-4 w-4" aria-hidden="true" />
//                         <span className="text-xs">Virtual Tour</span>
//                     </Link>
//                     <Link href="#" className="flex items-center hover:text-accent transition-colors duration-200">
//                         <LogIn className="mr-2 h-4 w-4" aria-hidden="true" />
//                         <span className="text-xs">Login</span>
//                     </Link>
//                 </div>
//             </div>
//         </div>
//     )
// }






import Link from "next/link"
import { Camera, Download, LogIn, Phone, Mail, Clock } from "lucide-react"

export function TopBar() {
    const handleOpenPDF = () => {
        const pdfUrl = "/download/broucher.pdf"
        window.open(pdfUrl, "_blank")
    }

    return (
        <div className="bg-gradient-to-r from-green-800 to-yellow-800 text-white py-2 hidden sm:block">
            <div className="container flex justify-between mx-auto">
                <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2 text-[10px]">
                        <Phone className="h-4 w-4 flex-shrink-0" />
                        <span>(408) 943-8760</span>
                    </div>
                    <div className="flex items-center space-x-2 text-[10px]">
                        <Mail className="h-4 w-4 flex-shrink-0" />
                        <a href="mailto:info@networkpcb.com" className="hover:underline">
                            info@networkpcb.com
                        </a>
                    </div>
                    <div className="flex items-center space-x-2 text-[10px]">
                        <Clock className="h-4 w-4 flex-shrink-0" />
                        <span>Mon-Fri: 9AM-5PM</span>
                    </div>
                </div>
                <div className="flex items-center space-x-4">
                    <button onClick={handleOpenPDF} className="flex items-center hover:text-accent">
                        <Download className="h-4 w-4 mr-2" />
                        <span className="text-[12px]">Brochure</span>
                    </button>
                    <Link href="/tour" className="flex items-center hover:text-accent transition-colors duration-200">
                        <Camera className="mr-2 h-4 w-4" aria-hidden="true" />
                        <span className="text-[12px]">Virtual Tour</span>
                    </Link>
                    <Link href="/auth//signin" className="flex items-center hover:text-accent transition-colors duration-200">
                        <LogIn className="mr-2 h-4 w-4" aria-hidden="true" />
                        <span className="text-[12px]">Login</span>
                    </Link>
                </div>
            </div>
        </div>
    )
}
