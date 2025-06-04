


// "use client"

// import { useState, useEffect, useRef } from "react"
// import { useParams, useRouter } from "next/navigation"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { AlertCircle, ArrowLeft } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"
// import { Label } from "@/components/ui/label"
// import { Separator } from "@/components/ui/separator"
// import { Archive, Download, Printer, Trash2 } from "lucide-react"
// import Image from "next/image"
// import {
//   Dialog,
//   DialogTrigger,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,
//   DialogFooter,
// } from "@/components/ui/dialog"
// import { toast } from "@/components/ui/toast"
// import { jsPDF } from "jspdf"
// import autoTable from "jspdf-autotable"

// // Update the printStyles variable to be more comprehensive and hide more UI elements
// const printStyles = `
//   @media print {
//     .no-print, 
//     header, 
//     nav, 
//     footer, 
//     button, 
//     .navbar, 
//     .header, 
//     .footer, 
//     .menu-bar,
//     [role="navigation"],
//     [role="banner"],
//     [role="complementary"],
//     .notification-icon,
//     .profile-icon,
//     .user-menu,
//     .action-buttons {
//       display: none !important;
//     }
//     .print-only {
//       display: block !important;
//     }
//     @page {
//       size: A4;
//       margin: 1cm;
//     }
//     body {
//       font-size: 12pt;
//       background-color: white !important;
//       color: black !important;
//     }
//     /* Ensure the content takes full width when printing */
//     .container {
//       width: 100% !important;
//       max-width: 100% !important;
//       padding: 0 !important;
//       margin: 0 !important;
//     }
//     /* Remove shadows and borders that don't print well */
//     .card, .shadow, .border {
//       box-shadow: none !important;
//       border: 1px solid #ddd !important;
//     }
//     /* Hide URL, date and time from the printed page */
//     @page {
//       margin-left: 0.5cm;
//       margin-right: 0.5cm;
//       margin-top: 0.5cm;
//       margin-bottom: 0.5cm;
//     }
//     @page :first {
//       margin-top: 0.5cm;
//     }
//     @page :left {
//       margin-left: 0.5cm;
//       margin-right: 0.5cm;
//     }
//     @page :right {
//       margin-left: 0.5cm;
//       margin-right: 0.5cm;
//     }
//     html {
//       margin: 0;
//       padding: 0;
//     }
//     /* Hide browser-added headers and footers */
//     html {
//       -webkit-print-color-adjust: exact;
//       print-color-adjust: exact;
//     }
//   }
//   .print-only {
//     display: none;
//   }
// `

// interface File {
//   id: string
//   filename: string
//   path: string
//   storageType: string
//   modelType: string
//   modelId: string
//   version: number
//   isActive: boolean
//   metadata: null | any
//   originalname: string
//   mimetype: string
//   size: number
//   createdAt: string
//   updatedAt: string
// }

// interface RFQ {
//   services: { id: string; name: string }[]
//   id: string
//   rfqId: string
//   name: string
//   customerId: string | null
//   createdAt: string
//   projectName: string
//   company: string
//   mobile: string
//   email: string
//   address: string
//   description: string
//   partNumber: string
//   quantity: string
//   newsletter: boolean
//   updatedAt: string
//   deletedAt: string | null
//   createdBy: string | null
//   status: string
//   files: File[]
//   rfqSpecifications: {
//     id: string
//     value: string
//     specificationId: string
//     specification: { id: string; name: string }
//   }[]
// }

// export default function RFQDetails() {
//   const { id } = useParams()
//   const router = useRouter()
//   const [rfq, setRfq] = useState<RFQ | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const componentRef = useRef<HTMLDivElement>(null)

//   const [archiveDialogOpen, setArchiveDialogOpen] = useState(false)
//   const [trashDialogOpen, setTrashDialogOpen] = useState(false)
//   const [isProcessing, setIsProcessing] = useState(false)

//   // Modify the useEffect hook to handle missing ID and 404 errors better
//   useEffect(() => {
//     const fetchRFQDetails = async () => {
//       try {
//         // Check if ID is available and valid
//         if (!id || id === "") {
//           setError("No RFQ ID provided. Please select an RFQ to view details.")
//           setLoading(false)
//           return
//         }

//         console.log(`Fetching RFQ details for ID: ${id}`)
//         const response = await fetch(`https://server.networkpcb.com/rfq/${id}`)

//         if (response.status === 404) {
//           setError(`RFQ with ID ${id} not found. It may have been deleted or you may not have permission to view it.`)
//           setLoading(false)
//           return
//         }

//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`)
//         }

//         const data = await response.json()
//         console.log("Received data:", JSON.stringify(data, null, 2))

//         if (data?.status === "success" && data.data) {
//           setRfq(data.data)
//         } else {
//           throw new Error("No RFQ data received from the server")
//         }
//       } catch (error) {
//         console.error("Error fetching RFQ details:", error)
//         setError(error instanceof Error ? error.message : "An unexpected error occurred")
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchRFQDetails()
//   }, [id])

//   // Completely revised handleExportPDF function to optimize space usage and fix page breaks
//   const handleExportPDF = async () => {
//     if (rfq) {
//       try {
//         // Create a new PDF document with A4 size
//         const doc = new jsPDF({
//           orientation: "portrait",
//           unit: "mm",
//           format: "a4",
//         })

//         // Define constants for page layout - reduced margins for better space usage
//         const pageWidth = 210 // A4 width in mm
//         const pageHeight = 297 // A4 height in mm
//         const margin = 8 // Reduced margin on each side
//         const footerMargin = 10 // Reduced footer margin
//         const contentWidth = pageWidth - 2 * margin
//         const leftColumnX = margin
//         const rightColumnX = pageWidth / 2 + 2 // Slightly adjusted for better alignment
//         const columnWidth = contentWidth / 2 - 3 // Slightly reduced for better spacing

//         // Set default font
//         doc.setFont("helvetica")

//         // Improved function to check if we need a new page - more conservative with space
//         const checkForNewPage = (currentY: number, requiredSpace: number) => {
//           // Reserve space for footer but be more conservative
//           if (currentY + requiredSpace > pageHeight - footerMargin) {
//             doc.addPage()
//             return margin + 5 // Reduced padding at top of new page
//           }
//           return currentY
//         }

//         // Optimized function to add a section header - reduced spacing
//         const addSectionHeader = (text: string, y: number) => {
//           y = checkForNewPage(y, 12) // Reduced required space
//           doc.setFontSize(13) // Slightly smaller font
//           doc.setTextColor(0, 0, 0)
//           doc.text(text, leftColumnX, y)
//           return y + 6 // Reduced spacing after header
//         }

//         // Optimized function to add a field with label and value - better space usage
//         const addField = (x: number, y: number, label: string, value: string, maxWidth = columnWidth) => {
//           // Calculate the height needed more accurately
//           doc.setFontSize(10)
//           const splitValue = doc.splitTextToSize(value || "N/A", maxWidth)
//           const fieldHeight = 4 + splitValue.length * 4 + 2 // Reduced spacing

//           // Check if we need a new page for the ENTIRE field
//           if (y + fieldHeight > pageHeight - footerMargin) {
//             doc.addPage()
//             y = margin + 5 // Reduced padding at top of new page
//           }

//           // Add the label
//           doc.setFontSize(9) // Smaller font for label
//           doc.setTextColor(80, 80, 80)
//           doc.text(label, x, y)

//           // Add the value
//           doc.setFontSize(10)
//           doc.setTextColor(0, 0, 0)
//           doc.text(splitValue, x, y + 4) // Reduced spacing

//           // Return the new Y position after this field
//           return y + fieldHeight
//         }

//         // Start building the PDF
//         let currentY = margin

//         // Add company logo or header
//         const logoUrl = "/npcb_logo.png"
//         try {
//           // Create an image element to load the logo
//           const img = new Image()
//           img.crossOrigin = "anonymous" // Handle CORS

//           // Wait for the image to load with retry logic
//           await new Promise((resolve, reject) => {
//             let attempts = 0
//             const maxAttempts = 3

//             const tryLoadImage = () => {
//               attempts++
//               img.onload = resolve
//               img.onerror = () => {
//                 if (attempts < maxAttempts) {
//                   console.log(`Attempt ${attempts} to load logo failed, retrying...`)
//                   setTimeout(tryLoadImage, 500) // Wait 500ms before retry
//                 } else {
//                   console.error(`Failed to load logo after ${maxAttempts} attempts`)
//                   // Even if we fail, we'll still resolve the promise to continue
//                   resolve()
//                 }
//               }
//               img.src = logoUrl
//             }

//             tryLoadImage()
//           })

//           // If the image loaded successfully, add it to the PDF
//           if (img.complete && img.naturalWidth > 0) {
//             // Add the logo to the PDF
//             const canvas = document.createElement("canvas")
//             const ctx = canvas.getContext("2d")
//             canvas.width = img.width
//             canvas.height = img.height
//             ctx?.drawImage(img, 0, 0)
//             const imgData = canvas.toDataURL("image/png")

//             // Calculate dimensions to maintain aspect ratio
//             const maxHeight = 12 // Reduced height
//             const aspectRatio = img.width / img.height
//             const height = Math.min(maxHeight, 12)
//             const width = height * aspectRatio

//             // Center the logo horizontally
//             const xPosition = (pageWidth - width) / 2

//             doc.addImage(imgData, "PNG", xPosition, currentY, width, height)
//             currentY += height + 6 // Reduced spacing after logo
//           } else {
//             // If image failed to load, just add some space
//             // No colored rectangle or text
//             currentY += 6 // Just add a little space
//           }
//         } catch (error) {
//           console.error("Error handling logo:", error)
//           // Just continue without adding any placeholder
//           currentY += 6 // Just add a little space
//         }

//         // Add RFQ title and ID - more compact
//         doc.setFontSize(14) // Smaller font
//         doc.text("Request For Quote (RFQ)", pageWidth / 2, currentY, { align: "center" })
//         currentY += 5 // Reduced spacing

//         // Add status badge - more compact
//         doc.setFontSize(10) // Smaller font
//         doc.setTextColor(80, 80, 80)
//         doc.text(`Status: ${rfq.status}`, pageWidth / 2, currentY, { align: "center" })
//         currentY += 5 // Reduced spacing

//         // Add horizontal line
//         doc.setDrawColor(200, 200, 200)
//         doc.line(margin, currentY, pageWidth - margin, currentY)
//         currentY += 6 // Reduced spacing after line

//         // Basic information section
//         currentY = addSectionHeader("Basic Information", currentY)

//         // Create a two-column layout for basic info
//         let leftColumnY = currentY
//         let rightColumnY = currentY

//         // Left column fields - more compact
//         leftColumnY = addField(leftColumnX, leftColumnY, "RFQ ID:", rfq.id)
//         leftColumnY = addField(leftColumnX, leftColumnY + 2, "Name:", rfq.name) // Reduced spacing
//         leftColumnY = addField(leftColumnX, leftColumnY + 2, "Project Name:", rfq.projectName) // Reduced spacing
//         leftColumnY = addField(leftColumnX, leftColumnY + 2, "Company:", rfq.company) // Reduced spacing

//         // Right column fields - more compact
//         rightColumnY = addField(rightColumnX, rightColumnY, "Customer ID:", rfq.customerId || "N/A")
//         rightColumnY = addField(rightColumnX, rightColumnY + 2, "Mobile:", rfq.mobile) // Reduced spacing
//         rightColumnY = addField(rightColumnX, rightColumnY + 2, "Email:", rfq.email) // Reduced spacing

//         // Use the higher of the two columns as the current Y
//         currentY = Math.max(leftColumnY, rightColumnY) + 3 // Reduced spacing

//         // Address and Description (full width) - more compact
//         currentY = addField(leftColumnX, currentY, "Address:", rfq.address, contentWidth)
//         currentY = addField(leftColumnX, currentY + 2, "Description:", rfq.description, contentWidth) // Reduced spacing
//         currentY += 3 // Reduced spacing

//         // Services and Quantity section
//         currentY = addSectionHeader("Services and Quantity", currentY)

//         // Calculate approximate height needed for the services table
//         const estimatedRowHeight = 8 // Reduced height per row
//         const servicesText = rfq.services.map((service) => service.name).join(", ")
//         const wrappedServicesText = doc.splitTextToSize(servicesText, contentWidth * 0.7)
//         const estimatedServicesRows = Math.max(1, wrappedServicesText.length)
//         const estimatedServicesTableHeight = (estimatedServicesRows + 1) * estimatedRowHeight

//         // Check if we need a new page for the entire table
//         if (currentY + estimatedServicesTableHeight > pageHeight - footerMargin) {
//           doc.addPage()
//           currentY = margin + 5 // Reduced padding at top of new page
//         }

//         // Fix for services and quantity table - ensure it fits within page width
//         const actualTableWidth = contentWidth - 0.5 // Slightly less than content width to avoid border issues

//         autoTable(doc, {
//           startY: currentY,
//           head: [["Services", "Quantity"]],
//           body: [[rfq.services.map((service) => service.name).join(", "), rfq.quantity]],
//           theme: "grid",
//           headStyles: {
//             fillColor: [240, 240, 240],
//             textColor: [0, 0, 0],
//             fontStyle: "bold",
//             fontSize: 9, // Smaller font
//             cellPadding: 3, // Reduced padding
//           },
//           styles: {
//             fontSize: 9, // Smaller font
//             cellPadding: 3, // Reduced padding
//             overflow: "linebreak",
//             lineWidth: 0.1,
//           },
//           columnStyles: {
//             0: { cellWidth: actualTableWidth * 0.7 }, // 70% for services
//             1: { cellWidth: actualTableWidth * 0.3 }, // 30% for quantity
//           },
//           tableLineWidth: 0.5,
//           tableLineColor: [200, 200, 200],
//           margin: { left: margin, right: margin, bottom: 5 }, // Reduced bottom margin
//           tableWidth: actualTableWidth,
//           didDrawPage: (data) => {
//             data.settings.margin.top = margin
//           },
//         })

//         // Update currentY to after the table
//         currentY = (doc as any).lastAutoTable.finalY + 6 // Reduced spacing after table

//         // Specifications section
//         currentY = addSectionHeader("Specifications", currentY)

//         // Also update the table handling for specifications to ensure they stay together
//         if (rfq.rfqSpecifications && rfq.rfqSpecifications.length > 0) {
//           // Create a table for specifications
//           const specTableData = rfq.rfqSpecifications.map((spec) => [spec.specification.name, spec.value])

//           // Calculate approximate height needed for the specifications table
//           const estimatedRowHeight = 8 // Reduced height per row
//           const estimatedSpecTableHeight = (specTableData.length + 1) * estimatedRowHeight + 3 // Reduced margin

//           // Check if we need a new page for the entire table
//           if (currentY + estimatedSpecTableHeight > pageHeight - footerMargin) {
//             doc.addPage()
//             currentY = margin + 5 // Reduced padding at top of new page
//           }

//           autoTable(doc, {
//             startY: currentY,
//             head: [["Specification", "Value"]],
//             body: specTableData,
//             theme: "grid",
//             headStyles: {
//               fillColor: [240, 240, 240],
//               textColor: [0, 0, 0],
//               fontStyle: "bold",
//               fontSize: 9, // Smaller font
//               cellPadding: 3, // Reduced padding
//             },
//             styles: {
//               fontSize: 9, // Smaller font
//               cellPadding: 3, // Reduced padding
//               overflow: "linebreak",
//               lineWidth: 0.1,
//             },
//             columnStyles: {
//               0: { cellWidth: actualTableWidth * 0.4 }, // 40% for specification name
//               1: { cellWidth: actualTableWidth * 0.6 }, // 60% for value
//             },
//             tableLineWidth: 0.5,
//             tableLineColor: [200, 200, 200],
//             margin: { left: margin, right: margin, bottom: 5 }, // Reduced bottom margin
//             tableWidth: actualTableWidth,
//             showHead: "firstPage",
//             didDrawPage: (data) => {
//               data.settings.margin.top = margin
//             },
//           })

//           // Update currentY to after the table
//           currentY = (doc as any).lastAutoTable.finalY + 6 // Reduced spacing after table
//         } else {
//           doc.setFontSize(9) // Smaller font
//           doc.text("No specifications available", leftColumnX, currentY + 4)
//           currentY += 10 // Reduced spacing
//         }

//         // Files section
//         currentY = addSectionHeader("Uploaded Files", currentY)

//         // Similarly update the files table to ensure it stays together
//         if (rfq.files && rfq.files.length > 0) {
//           // Create a table for files
//           const filesTableData = rfq.files.map((file) => [
//             file.filename,
//             `${(file.size / 1024).toFixed(2)} KB`,
//             file.mimetype,
//           ])

//           // Calculate approximate height needed for the files table
//           const estimatedRowHeight = 8 // Reduced height per row
//           const estimatedTableHeight = (filesTableData.length + 1) * estimatedRowHeight + 3 // Reduced margin

//           // Check if we need a new page for the entire table
//           if (currentY + estimatedTableHeight > pageHeight - footerMargin) {
//             doc.addPage()
//             currentY = margin + 5 // Reduced padding at top of new page
//           }

//           autoTable(doc, {
//             startY: currentY,
//             head: [["Filename", "Size", "Type"]],
//             body: filesTableData,
//             theme: "grid",
//             headStyles: {
//               fillColor: [240, 240, 240],
//               textColor: [0, 0, 0],
//               fontStyle: "bold",
//               fontSize: 9, // Smaller font
//               cellPadding: 3, // Reduced padding
//             },
//             styles: {
//               fontSize: 9, // Smaller font
//               cellPadding: 3, // Reduced padding
//               overflow: "linebreak",
//               lineWidth: 0.1,
//             },
//             columnStyles: {
//               0: { cellWidth: actualTableWidth * 0.6 }, // 60% for filename
//               1: { cellWidth: actualTableWidth * 0.2 }, // 20% for size
//               2: { cellWidth: actualTableWidth * 0.2 }, // 20% for type
//             },
//             tableLineWidth: 0.5,
//             tableLineColor: [200, 200, 200],
//             margin: { left: margin, right: margin, bottom: 5 }, // Reduced bottom margin
//             tableWidth: actualTableWidth,
//             showHead: "firstPage",
//             didDrawPage: (data) => {
//               data.settings.margin.top = margin
//             },
//           })

//           // Update currentY to after the table
//           currentY = (doc as any).lastAutoTable.finalY + 6 // Reduced spacing after table
//         } else {
//           doc.setFontSize(9) // Smaller font
//           doc.text("No files uploaded", leftColumnX, currentY + 4)
//           currentY += 10 // Reduced spacing
//         }

//         // Check if we have enough space for timestamps
//         if (currentY + 15 > pageHeight - footerMargin) {
//           doc.addPage()
//           currentY = margin + 5 // Reduced padding at top of new page
//         }

//         // Add timestamps at the bottom - more compact
//         doc.setFontSize(8) // Smaller font
//         doc.setTextColor(100, 100, 100)
//         doc.text(`Created: ${new Date(rfq.createdAt).toLocaleString()}`, leftColumnX, currentY)
//         currentY += 4 // Reduced spacing
//         doc.text(`Last Updated: ${new Date(rfq.updatedAt).toLocaleString()}`, leftColumnX, currentY)

//         // Add page number at the bottom of each page with a footer line
//         const pageCount = doc.getNumberOfPages()
//         for (let i = 1; i <= pageCount; i++) {
//           doc.setPage(i)

//           // Add a footer separator line
//           doc.setDrawColor(200, 200, 200)
//           doc.line(margin, pageHeight - footerMargin + 3, pageWidth - margin, pageHeight - footerMargin + 3)

//           // Add page number below the line
//           doc.setFontSize(8)
//           doc.setTextColor(100, 100, 100)
//           doc.text(`Page ${i} of ${pageCount}`, pageWidth / 2, pageHeight - 4, { align: "center" })
//         }

//         // Save the PDF with a meaningful filename
//         doc.save(`RFQ_${rfq.id}_${rfq.projectName.replace(/\s+/g, "_")}.pdf`)

//         // Show success message
//         toast({
//           title: "Success",
//           description: "PDF exported successfully",
//           variant: "default",
//         })
//       } catch (error) {
//         console.error("Error exporting PDF:", error)
//         toast({
//           title: "Error",
//           description: `Failed to export PDF: ${error instanceof Error ? error.message : "Unknown error"}`,
//           variant: "destructive",
//         })
//       }
//     }
//   }

//   const handlePrint = () => {
//     window.print()
//   }

//   const handleArchiveRFQ = async () => {
//     setIsProcessing(true)
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/archive`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         throw new Error(`Failed to archive RFQ: ${response.statusText}`)
//       }

//       toast({
//         title: "Success",
//         description: "RFQ archived successfully",
//         variant: "default",
//       })
//       setArchiveDialogOpen(false)
//       // Redirect back to RFQ list
//       router.push("/admin/rfq")
//     } catch (error) {
//       console.error("Error archiving RFQ:", error)
//       toast({
//         title: "Error",
//         description: `Failed to archive RFQ: ${error instanceof Error ? error.message : "Unknown error"}`,
//         variant: "destructive",
//       })
//     } finally {
//       setIsProcessing(false)
//     }
//   }

//   const handleTrashRFQ = async () => {
//     setIsProcessing(true)
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/trash`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         throw new Error(`Failed to trash RFQ: ${response.statusText}`)
//       }

//       toast({
//         title: "Success",
//         description: "RFQ moved to trash successfully",
//         variant: "default",
//       })
//       setTrashDialogOpen(false)
//       // Redirect back to RFQ list
//       router.push("/admin/rfq")
//     } catch (error) {
//       console.error("Error trashing RFQ:", error)
//       toast({
//         title: "Error",
//         description: `Failed to trash RFQ: ${error instanceof Error ? error.message : "Unknown error"}`,
//         variant: "destructive",
//       })
//     } finally {
//       setIsProcessing(false)
//     }
//   }

//   // Modify the error display to be more user-friendly
//   if (loading)
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
//           <p className="mt-4">Loading RFQ details...</p>
//         </div>
//       </div>
//     )

//   if (error)
//     return (
//       <div className="container mx-auto py-6">
//         <Card className="w-full max-w-4xl mx-auto">
//           <CardContent className="pt-6">
//             <Alert variant="destructive">
//               <AlertCircle className="h-4 w-4" />
//               <AlertTitle>Error Loading RFQ Details</AlertTitle>
//               <AlertDescription>
//                 {error}
//                 <div className="mt-4">
//                   <Button
//                     variant="outline"
//                     onClick={() => router.push("/admin/rfq")}
//                     className="flex items-center gap-2"
//                   >
//                     <ArrowLeft className="h-4 w-4" />
//                     <span>Back to RFQ List</span>
//                   </Button>
//                 </div>
//               </AlertDescription>
//             </Alert>
//           </CardContent>
//         </Card>
//       </div>
//     )
//   if (!rfq) return <div>RFQ not found</div>

//   return (
//     <div className="container mx-auto py-6">
//       {/* Add print styles */}
//       <style>{printStyles}</style>

//       {/* Navigation and action buttons above the card */}
//       <div className="flex justify-between items-center mb-4 no-print">
//         <Button variant="outline" onClick={() => router.back()} className="flex items-center gap-2 ml-4 sm:ml-48">
//           <ArrowLeft className="h-4 w-4" />
//           <span>Back</span>
//         </Button>

//         <div className="flex gap-2 mr-4 sm:mr-48">
//           <Button size="sm" onClick={handlePrint} className="flex items-center gap-2">
//             <Printer className="h-4 w-4" />
//             <span>Print</span>
//           </Button>
//           <Button size="sm" onClick={handleExportPDF} className="flex items-center gap-2">
//             <Download className="h-4 w-4" />
//             <span>Export</span>
//           </Button>
//         </div>
//       </div>

//       <div ref={componentRef}>
//         <Card className="w-full max-w-4xl mx-auto">
//           <CardHeader>
//             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 sm:pb-8 gap-4">
//               {/* Add logo for printing */}
//               <div className="print-only w-full text-center mb-4">
//                 <img src="/npcb_logo.png" alt="Network PCB Logo" className="h-16 mx-auto" />
//               </div>

//               <div className="flex flex-col sm:flex-row sm:items-center">
//                 <CardTitle className="text-lg sm:text-xl">RFQ Details</CardTitle>

//                 <Badge variant="outline" className="mt-2 sm:mt-0 sm:mx-8 self-start">
//                   {rfq.status}
//                 </Badge>
//               </div>
//               <div className="flex flex-wrap gap-2 no-print">
//                 <Dialog open={archiveDialogOpen} onOpenChange={setArchiveDialogOpen}>
//                   <DialogTrigger asChild>
//                     <Button size="sm" className="sm:size-default" variant="outline">
//                       <Archive className="h-4 w-4 mr-1 sm:mr-2" />
//                       <span>Archive</span>
//                     </Button>
//                   </DialogTrigger>
//                   <DialogContent>
//                     <DialogHeader>
//                       <DialogTitle>Archive RFQ</DialogTitle>
//                       <DialogDescription>Are you sure you want to archive this RFQ?</DialogDescription>
//                     </DialogHeader>
//                     <DialogFooter>
//                       <Button variant="secondary" onClick={() => setArchiveDialogOpen(false)}>
//                         Cancel
//                       </Button>
//                       <Button variant="destructive" onClick={handleArchiveRFQ} disabled={isProcessing}>
//                         {isProcessing ? "Archiving..." : "Archive"}
//                       </Button>
//                     </DialogFooter>
//                   </DialogContent>
//                 </Dialog>

//                 <Dialog open={trashDialogOpen} onOpenChange={setTrashDialogOpen}>
//                   <DialogTrigger asChild>
//                     <Button size="sm" className="sm:size-default bg-white text-black" variant="outline">
//                       <Trash2 className="h-4 w-4 mr-1 sm:mr-2 " />
//                       <span>Trash</span>
//                     </Button>
//                   </DialogTrigger>
//                   <DialogContent>
//                     <DialogHeader>
//                       <DialogTitle>Move RFQ to Trash</DialogTitle>
//                       <DialogDescription>Are you sure you want to move this RFQ to trash?</DialogDescription>
//                     </DialogHeader>
//                     <DialogFooter>
//                       <Button variant="secondary" onClick={() => setTrashDialogOpen(false)}>
//                         Cancel
//                       </Button>
//                       <Button variant="destructive" onClick={handleTrashRFQ} disabled={isProcessing}>
//                         {isProcessing ? "Move to Trash" : "Move to Trash"}
//                       </Button>
//                     </DialogFooter>
//                   </DialogContent>
//                 </Dialog>
//               </div>
//             </div>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-6">
//               {/* RFQ Information */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//                 <div className="space-y-1 col-span-full">
//                   <Label className="text-sm font-medium">RFQID</Label>
//                   <p className="text-sm break-words">{rfq.id}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Name</Label>
//                   <p className="text-sm break-words">{rfq.name}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Project Name</Label>
//                   <p className="text-sm break-words">{rfq.projectName}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Company</Label>
//                   <p className="text-sm break-words">{rfq.company}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Customer ID</Label>
//                   <p className="text-sm break-words">{rfq.customerId || "N/A"}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Mobile</Label>
//                   <p className="text-sm break-words">{rfq.mobile}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Email</Label>
//                   <p className="text-sm break-words">{rfq.email}</p>
//                 </div>
//                 <div className="space-y-1 col-span-full">
//                   <Label className="text-xs">Address</Label>
//                   <p className="text-sm break-words">{rfq.address}</p>
//                 </div>
//                 <div className="space-y-1 col-span-full">
//                   <Label className="text-xs">Description</Label>
//                   <p className="text-sm whitespace-pre-wrap break-words">{rfq.description}</p>
//                 </div>

//                 <Separator className="col-span-full" />

//                 {/* Services and Quantity in the same row */}
//                 <div className="col-span-full mt-6">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     {/* Services Section */}
//                     <div>
//                       <h3 className="text-lg font-semibold mb-3">Services</h3>
//                       <div className="">
//                         <p className="text-sm">{rfq.services.map((service) => service.name).join(", ")}</p>
//                       </div>
//                     </div>

//                     {/* Quantity Section */}
//                     <div>
//                       <h3 className="text-lg font-semibold mb-3">Quantity</h3>
//                       <div className="">
//                         <p className="text-sm font-medium">{rfq.quantity}</p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Specifications Section as a table */}
//                 <div className="col-span-full mt-6">
//                   <h3 className="text-lg font-semibold mb-3">Specifications</h3>
//                   {rfq.rfqSpecifications.length > 0 ? (
//                     <div className="overflow-x-auto ">
//                       <table className="w-full border-collapse">
//                         <thead>
//                           <tr className="bg-gray-100">
//                             <th className="text-left py-3 px-4 text-sm font-medium border border-gray-200 rounded-tl-md">
//                               Specification
//                             </th>
//                             <th className="text-left py-3 px-4 text-sm font-medium border border-gray-200 rounded-tr-md">
//                               Value
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {rfq.rfqSpecifications.map((spec, index) => (
//                             <tr key={spec.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
//                               <td className="py-3 px-4 text-sm border border-gray-200">{spec.specification.name}</td>
//                               <td className="py-3 px-4 text-sm border border-gray-200">{spec.value}</td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   ) : (
//                     <p className="text-sm">No specifications available</p>
//                   )}
//                 </div>

//                 {/* Uploaded Files Section */}
//                 <div className="col-span-full mt-6">
//                   <h3 className="text-lg font-semibold mb-3">Uploaded Files</h3>
//                   {rfq.files && rfq.files.length > 0 ? (
//                     <div className="overflow-x-auto bg-gray-50 p-4 rounded-md">
//                       <table className="w-full">
//                         <thead>
//                           <tr>
//                             <th className="text-left py-2 px-4 text-sm font-medium border-b">Filename</th>
//                             <th className="text-left py-2 px-4 text-sm font-medium border-b">Size</th>
//                             <th className="text-left py-2 px-4 text-sm font-medium border-b">Type</th>
//                             <th className="text-left py-2 px-4 text-sm font-medium border-b">Action</th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {rfq.files.map((file) => (
//                             <tr key={file.id}>
//                               <td className="py-2 px-4 text-sm border-b">{file.filename}</td>
//                               <td className="py-2 px-4 text-sm border-b">{(file.size / 1024).toFixed(2)} KB</td>
//                               <td className="py-2 px-4 text-sm border-b">{file.mimetype}</td>
//                               <td className="py-2 px-4 text-sm border-b">
//                                 <a
//                                   href={`https://server.networkpcb.com/upload/download/${rfq.id}/${file.filename}`}
//                                   className="text-blue-600 hover:text-blue-800 hover:underline"
//                                   onClick={(e) => e.stopPropagation()}
//                                   rel="noopener noreferrer"
//                                 >
//                                   Download
//                                 </a>
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   ) : (
//                     <p className="text-sm">No files uploaded</p>
//                   )}
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Created At</Label>
//                   <p className="text-sm break-words">{new Date(rfq.createdAt).toLocaleString()}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Updated At</Label>
//                   <p className="text-sm break-words">{new Date(rfq.updatedAt).toLocaleString()}</p>
//                 </div>
//               </div>

//               <Separator />

//               {/* Uploaded Files */}
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   )
// }










// "use client"

// import { useState, useEffect, useRef } from "react"
// import { useParams, useRouter } from "next/navigation"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { AlertCircle, ArrowLeft } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"
// import { Label } from "@/components/ui/label"
// import { Separator } from "@/components/ui/separator"
// import { Archive, Download, Printer, Trash2 } from "lucide-react"
// import NextImage from "next/image"
// import {
//   Dialog,
//   DialogTrigger,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,
//   DialogFooter,
// } from "@/components/ui/dialog"
// import { toast } from "@/components/ui/toast"
// import { jsPDF } from "jspdf"

// // Update the printStyles variable to be more comprehensive and hide more UI elements
// const printStyles = `
//   @media print {
//     .no-print, 
//     header, 
//     nav, 
//     footer, 
//     button, 
//     .navbar, 
//     .header, 
//     .footer, 
//     .menu-bar,
//     [role="navigation"],
//     [role="banner"],
//     [role="complementary"],
//     .notification-icon,
//     .profile-icon,
//     .user-menu,
//     .action-buttons {
//       display: none !important;
//     }
//     .print-only {
//       display: block !important;
//     }
//     @page {
//       size: A4;
//       margin: 1cm;
//     }
//     body {
//       font-size: 12pt;
//       background-color: white !important;
//       color: black !important;
//     }
//     /* Ensure the content takes full width when printing */
//     .container {
//       width: 100% !important;
//       max-width: 100% !important;
//       padding: 0 !important;
//       margin: 0 !important;
//     }
//     /* Remove shadows and borders that don't print well */
//     .card, .shadow, .border {
//       box-shadow: none !important;
//       border: 1px solid #ddd !important;
//     }
//     /* Hide URL, date and time from the printed page */
//     @page {
//       margin-left: 0.5cm;
//       margin-right: 0.5cm;
//       margin-top: 0.5cm;
//       margin-bottom: 0.5cm;
//     }
//     @page :first {
//       margin-top: 0.5cm;
//     }
//     @page :left {
//       margin-left: 0.5cm;
//       margin-right: 0.5cm;
//     }
//     @page :right {
//       margin-left: 0.5cm;
//       margin-right: 0.5cm;
//     }
//     html {
//       margin: 0;
//       padding: 0;
//     }
//     /* Hide browser-added headers and footers */
//     html {
//       -webkit-print-color-adjust: exact;
//       print-color-adjust: exact;
//     }
//   }
//   .print-only {
//     display: none;
//   }
// `

// interface File {
//   id: string
//   filename: string
//   path: string
//   storageType: string
//   modelType: string
//   modelId: string
//   version: number
//   isActive: boolean
//   metadata: null | any
//   originalname: string
//   mimetype: string
//   size: number
//   createdAt: string
//   updatedAt: string
// }

// interface RFQ {
//   services: { id: string; name: string }[]
//   id: string
//   rfqId: string
//   name: string
//   customerId: string | null
//   createdAt: string
//   projectName: string
//   company: string
//   mobile: string
//   email: string
//   address: string
//   description: string
//   partNumber: string
//   quantity: string
//   newsletter: boolean
//   updatedAt: string
//   deletedAt: string | null
//   createdBy: string | null
//   status: string
//   files: File[]
//   rfqSpecifications: {
//     id: string
//     value: string
//     specificationId: string
//     specification: { id: string; name: string }
//   }[]
// }

// export default function RFQDetails() {
//   const { id } = useParams()
//   const router = useRouter()
//   const [rfq, setRfq] = useState<RFQ | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const componentRef = useRef<HTMLDivElement>(null)
//   const logoRef = useRef<HTMLImageElement | null>(null)

//   const [archiveDialogOpen, setArchiveDialogOpen] = useState(false)
//   const [trashDialogOpen, setTrashDialogOpen] = useState(false)
//   const [isProcessing, setIsProcessing] = useState(false)

//   // Create a ref for the logo image that we'll use for PDF export
//   useEffect(() => {
//     // Create an image element for the logo that we'll keep in memory
//     const img = new window.Image()
//     img.crossOrigin = "anonymous" // Handle CORS
//     img.src = "/npcb_logo.png"
//     img.onload = () => {
//       console.log("Logo image loaded successfully")
//     }
//     img.onerror = (e) => {
//       console.error("Error loading logo image:", e)
//     }
//     logoRef.current = img
//   }, [])

//   // Modify the useEffect hook to handle missing ID and 404 errors better
//   useEffect(() => {
//     const fetchRFQDetails = async () => {
//       try {
//         // Check if ID is available and valid
//         if (!id || id === "") {
//           setError("No RFQ ID provided. Please select an RFQ to view details.")
//           setLoading(false)
//           return
//         }

//         console.log(`Fetching RFQ details for ID: ${id}`)
//         const response = await fetch(`https://server.networkpcb.com/rfq/${id}`)

//         if (response.status === 404) {
//           setError(`RFQ with ID ${id} not found. It may have been deleted or you may not have permission to view it.`)
//           setLoading(false)
//           return
//         }

//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`)
//         }

//         const data = await response.json()
//         console.log("Received data:", JSON.stringify(data, null, 2))

//         if (data?.status === "success" && data.data) {
//           setRfq(data.data)
//         } else {
//           throw new Error("No RFQ data received from the server")
//         }
//       } catch (error) {
//         console.error("Error fetching RFQ details:", error)
//         setError(error instanceof Error ? error.message : "An unexpected error occurred")
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchRFQDetails()
//   }, [id])

//   // Completely revised handleExportPDF function to optimize space usage and fix page breaks
//   const handleExportPDF = async () => {
//     if (rfq) {
//       try {
//         // Create a new PDF document with A4 size
//         const doc = new jsPDF({
//           orientation: "portrait",
//           unit: "mm",
//           format: "a4",
//         })

//         // Define constants for page layout
//         const pageWidth = 210 // A4 width in mm
//         const pageHeight = 297 // A4 height in mm
//         const margin = 15 // Increased margin for better spacing
//         const contentWidth = pageWidth - 2 * margin
//         const leftColumnX = margin
//         const rightColumnX = pageWidth / 2 + 5 // Increased spacing between columns
//         const labelWidth = 25 // Fixed width for labels
//         const valueX = leftColumnX + labelWidth + 2 // Position for values with some spacing

//         // Set default font
//         doc.setFont("helvetica")

//         // Start building the PDF
//         let currentY = margin

//         // Try to add the logo using the preloaded image
//         try {
//           // First check if we have a preloaded logo image
//           if (logoRef.current && logoRef.current.complete && logoRef.current.naturalWidth > 0) {
//             console.log("Using preloaded logo image")

//             // Create a canvas to draw the image
//             const canvas = document.createElement("canvas")
//             canvas.width = logoRef.current.naturalWidth
//             canvas.height = logoRef.current.naturalHeight
//             const ctx = canvas.getContext("2d")

//             // Draw the image to canvas
//             if (ctx) {
//               ctx.drawImage(logoRef.current, 0, 0)

//               try {
//                 // Get the image data as base64
//                 const imgData = canvas.toDataURL("image/png")

//                 // Calculate dimensions to maintain aspect ratio
//                 const aspectRatio = logoRef.current.naturalWidth / logoRef.current.naturalHeight
//                 const height = 12 // Reduced height for PDF
//                 const width = height * aspectRatio

//                 // Add the image to the PDF
//                 doc.addImage(imgData, "PNG", leftColumnX, currentY, width, height)

//                 // Add title in the middle on the same line as the logo
//                 doc.setFontSize(12)
//                 doc.setTextColor(0, 0, 0)
//                 doc.text("Request For Quote (RFQ)", pageWidth / 2, currentY + height / 2, { align: "center" })

//                 // Add RFQ ID and date on the right side on the same line
//                 doc.setFontSize(8)
//                 doc.text(`RFQ Number: ${rfq.rfqId || rfq.id}`, pageWidth - margin, currentY + height / 2 - 2, {
//                   align: "right",
//                 })
//                 doc.text(
//                   `Date: ${new Date(rfq.createdAt).toLocaleDateString()}`,
//                   pageWidth - margin,
//                   currentY + height / 2 + 3,
//                   {
//                     align: "right",
//                   },
//                 )

//                 currentY += height + 10 // Increased space after logo and title
//                 console.log("Logo added to PDF successfully")
//               } catch (e) {
//                 console.error("Error adding logo to PDF:", e)
//                 // If there's an error with the image data, continue without the logo
//                 currentY += 5
//                 doc.setFontSize(12)
//                 doc.setTextColor(0, 0, 0)
//                 doc.text("Request For Quote (RFQ)", pageWidth / 2, currentY, { align: "center" })
//                 currentY += 10
//               }
//             } else {
//               // If canvas context is not available, continue without the logo
//               currentY += 5
//               doc.setFontSize(12)
//               doc.setTextColor(0, 0, 0)
//               doc.text("Request For Quote (RFQ)", pageWidth / 2, currentY, { align: "center" })
//               currentY += 10
//             }
//           } else {
//             // If the preloaded image is not available, try to load it now
//             console.log("Preloaded logo not available, trying to load now")

//             // Create a new image
//             const newImg = new window.Image()
//             newImg.crossOrigin = "anonymous"

//             // Try to find the logo in the DOM
//             const logoInDOM = document.querySelector('img[src="/npcb_logo.png"]') as HTMLImageElement

//             if (logoInDOM && logoInDOM.complete && logoInDOM.naturalWidth > 0) {
//               console.log("Found logo in DOM")

//               // Create a canvas to draw the image
//               const canvas = document.createElement("canvas")
//               canvas.width = logoInDOM.naturalWidth
//               canvas.height = logoInDOM.naturalHeight
//               const ctx = canvas.getContext("2d")

//               // Draw the image to canvas
//               if (ctx) {
//                 ctx.drawImage(logoInDOM, 0, 0)

//                 try {
//                   // Get the image data as base64
//                   const imgData = canvas.toDataURL("image/png")

//                   // Calculate dimensions to maintain aspect ratio
//                   const aspectRatio = logoInDOM.naturalWidth / logoInDOM.naturalHeight
//                   const height = 12 // Reduced height for PDF
//                   const width = height * aspectRatio

//                   // Add the image to the PDF
//                   doc.addImage(imgData, "PNG", leftColumnX, currentY, width, height)

//                   // Add title in the middle on the same line as the logo
//                   doc.setFontSize(12)
//                   doc.setTextColor(0, 0, 0)
//                   doc.text("Request For Quote (RFQ)", pageWidth / 2, currentY + height / 2, { align: "center" })

//                   // Add RFQ ID and date on the right side on the same line
//                   doc.setFontSize(8)
//                   doc.text(`RFQ Number: ${rfq.rfqId || rfq.id}`, pageWidth - margin, currentY + height / 2 - 2, {
//                     align: "right",
//                   })
//                   doc.text(
//                     `Date: ${new Date(rfq.createdAt).toLocaleDateString()}`,
//                     pageWidth - margin,
//                     currentY + height / 2 + 3,
//                     {
//                       align: "right",
//                     },
//                   )

//                   currentY += height + 10 // Increased space after logo and title
//                   console.log("Logo from DOM added to PDF successfully")
//                 } catch (e) {
//                   console.error("Error adding logo from DOM to PDF:", e)
//                   // If there's an error with the image data, continue without the logo
//                   currentY += 5
//                   doc.setFontSize(12)
//                   doc.setTextColor(0, 0, 0)
//                   doc.text("Request For Quote (RFQ)", pageWidth / 2, currentY, { align: "center" })
//                   currentY += 10
//                 }
//               } else {
//                 // If canvas context is not available, continue without the logo
//                 currentY += 5
//                 doc.setFontSize(12)
//                 doc.setTextColor(0, 0, 0)
//                 doc.text("Request For Quote (RFQ)", pageWidth / 2, currentY, { align: "center" })
//                 currentY += 10
//               }
//             } else {
//               // If we can't find the logo in the DOM, continue without it
//               console.log("Logo not found in DOM, continuing without logo")
//               currentY += 5
//               doc.setFontSize(12)
//               doc.setTextColor(0, 0, 0)
//               doc.text("Request For Quote (RFQ)", pageWidth / 2, currentY, { align: "center" })

//               // Add RFQ ID and date on the right side on the same line
//               doc.setFontSize(8)
//               doc.text(`RFQ Number: ${rfq.rfqId || rfq.id}`, pageWidth - margin, currentY - 2, { align: "right" })
//               doc.text(`Date: ${new Date(rfq.createdAt).toLocaleDateString()}`, pageWidth - margin, currentY + 3, {
//                 align: "right",
//               })
//               currentY += 10
//             }
//           }
//         } catch (error) {
//           console.error("Error handling logo:", error)
//           // Continue without the logo
//           currentY += 5
//           doc.setFontSize(12)
//           doc.setTextColor(0, 0, 0)
//           doc.text("Request For Quote (RFQ)", pageWidth / 2, currentY, { align: "center" })

//           // Add RFQ ID and date on the right side on the same line
//           doc.setFontSize(8)
//           doc.text(`RFQ Number: ${rfq.rfqId || rfq.id}`, pageWidth - margin, currentY - 2, { align: "right" })
//           doc.text(`Date: ${new Date(rfq.createdAt).toLocaleDateString()}`, pageWidth - margin, currentY + 3, {
//             align: "right",
//           })
//           currentY += 10
//         }

//         // Add horizontal line
//         doc.setDrawColor(200, 200, 200)
//         doc.line(margin, currentY, pageWidth - margin, currentY)
//         currentY += 8

//         // Basic Information section
//         doc.setFontSize(11)
//         doc.setFont("helvetica", "bold")
//         doc.text("Basic Information", leftColumnX, currentY)
//         doc.setFont("helvetica", "normal")
//         currentY += 7

//         // Create a two-column layout for basic info with fixed label width
//         let leftColumnY = currentY
//         let rightColumnY = currentY

//         // Left column fields
//         doc.setFontSize(9)
//         doc.setTextColor(80, 80, 80)
//         doc.text("Name:", leftColumnX, leftColumnY)
//         doc.setTextColor(0, 0, 0)
//         doc.text(rfq.name, valueX, leftColumnY)
//         leftColumnY += 7

//         doc.setTextColor(80, 80, 80)
//         doc.text("Company:", leftColumnX, leftColumnY)
//         doc.setTextColor(0, 0, 0)
//         doc.text(rfq.company, valueX, leftColumnY)
//         leftColumnY += 7

//         doc.setTextColor(80, 80, 80)
//         doc.text("Project Name:", leftColumnX, leftColumnY)
//         doc.setTextColor(0, 0, 0)
//         doc.text(rfq.projectName, valueX, leftColumnY)
//         leftColumnY += 7

//         // Right column fields - with fixed label width
//         const rightValueX = rightColumnX + labelWidth + 2

//         doc.setTextColor(80, 80, 80)
//         doc.text("Email:", rightColumnX, rightColumnY)
//         doc.setTextColor(0, 0, 0)
//         doc.text(rfq.email, rightValueX, rightColumnY)
//         rightColumnY += 7

//         doc.setTextColor(80, 80, 80)
//         doc.text("Mobile:", rightColumnX, rightColumnY)
//         doc.setTextColor(0, 0, 0)
//         doc.text(rfq.mobile, rightValueX, rightColumnY)
//         rightColumnY += 7

//         doc.setTextColor(80, 80, 80)
//         doc.text("Customer ID:", rightColumnX, rightColumnY)
//         doc.setTextColor(0, 0, 0)
//         doc.text(rfq.customerId || "N/A", rightValueX, rightColumnY)
//         rightColumnY += 7

//         // Use the higher of the two columns as the current Y
//         currentY = Math.max(leftColumnY, rightColumnY) + 3

//         // Address and Description (full width)
//         doc.setTextColor(80, 80, 80)
//         doc.text("Address:", leftColumnX, currentY)
//         currentY += 5
//         doc.setTextColor(0, 0, 0)
//         const addressLines = doc.splitTextToSize(rfq.address, contentWidth - labelWidth)
//         doc.text(addressLines, valueX, currentY)
//         currentY += addressLines.length * 5 + 5

//         doc.setTextColor(80, 80, 80)
//         doc.text("Description:", leftColumnX, currentY)
//         currentY += 5
//         doc.setTextColor(0, 0, 0)
//         const descriptionLines = doc.splitTextToSize(rfq.description, contentWidth - labelWidth)
//         doc.text(descriptionLines, valueX, currentY)
//         currentY += descriptionLines.length * 5 + 7

//         // Services and Quantity section
//         doc.setFontSize(11)
//         doc.setFont("helvetica", "bold")
//         doc.text("Services and Quantity", leftColumnX, currentY)
//         doc.setFont("helvetica", "normal")
//         currentY += 7

//         // Display services and quantity as text
//         doc.setFontSize(9)
//         doc.setTextColor(80, 80, 80)
//         doc.text("Services:", leftColumnX, currentY)
//         doc.setTextColor(0, 0, 0)
//         const servicesText = rfq.services.map((service) => service.name).join(", ")
//         const servicesLines = doc.splitTextToSize(servicesText, contentWidth - labelWidth)
//         doc.text(servicesLines, valueX, currentY)
//         currentY += servicesLines.length * 5 + 5

//         doc.setTextColor(80, 80, 80)
//         doc.text("Quantity:", leftColumnX, currentY)
//         doc.setTextColor(0, 0, 0)
//         doc.text(rfq.quantity, valueX, currentY)
//         currentY += 7

//         // Specifications section
//         doc.setFontSize(11)
//         doc.setFont("helvetica", "bold")
//         doc.text("Specifications", leftColumnX, currentY)
//         doc.setFont("helvetica", "normal")
//         currentY += 7

//         if (rfq.rfqSpecifications && rfq.rfqSpecifications.length > 0) {
//           // Display specifications as key-value pairs in two columns
//           let specLeftColumnY = currentY
//           let specRightColumnY = currentY
//           let isLeftColumn = true

//           doc.setFontSize(9)
//           rfq.rfqSpecifications.forEach((spec) => {
//             const currentSpecY = isLeftColumn ? specLeftColumnY : specRightColumnY
//             const currentSpecX = isLeftColumn ? leftColumnX : rightColumnX
//             const currentValueX = isLeftColumn ? valueX : rightValueX

//             // Calculate available width for this column
//             const availableWidth = contentWidth / 2 - labelWidth

//             doc.setTextColor(80, 80, 80)
//             doc.text(`${spec.specification.name}:`, currentSpecX, currentSpecY)
//             doc.setTextColor(0, 0, 0)

//             // Handle potential long specification values with proper wrapping
//             const specValueLines = doc.splitTextToSize(spec.value, availableWidth)
//             doc.text(specValueLines, currentValueX, currentSpecY)

//             // Increase Y position based on number of lines in the value
//             const lineHeight = 5
//             const yIncrement = Math.max(specValueLines.length * lineHeight, 7)

//             if (isLeftColumn) {
//               specLeftColumnY += yIncrement
//             } else {
//               specRightColumnY += yIncrement
//             }

//             // Toggle between left and right columns
//             isLeftColumn = !isLeftColumn
//           })

//           // Use the higher of the two columns as the current Y
//           currentY = Math.max(specLeftColumnY, specRightColumnY) + 3
//         } else {
//           doc.setFontSize(9)
//           doc.text("No specifications available", leftColumnX, currentY)
//           currentY += 7
//         }

//         // Files section
//         doc.setFontSize(11)
//         doc.setFont("helvetica", "bold")
//         doc.text("Uploaded Files", leftColumnX, currentY)
//         doc.setFont("helvetica", "normal")
//         currentY += 7

//         if (rfq.files && rfq.files.length > 0) {
//           // Display files as compact list
//           doc.setFontSize(9)
//           rfq.files.forEach((file, index) => {
//             const fileText = `${index + 1}. ${file.filename} (${(file.size / 1024).toFixed(2)} KB, ${file.mimetype})`
//             const fileLines = doc.splitTextToSize(fileText, contentWidth)
//             doc.text(fileLines, leftColumnX, currentY)
//             currentY += fileLines.length * 5 + 2
//           })
//         } else {
//           doc.setFontSize(9)
//           doc.text("No files uploaded", leftColumnX, currentY)
//           currentY += 7
//         }

//         currentY += 5

//         // Add timestamps at the bottom
//         doc.setFontSize(7)
//         doc.setTextColor(100, 100, 100)
//         doc.text(`Created: ${new Date(rfq.createdAt).toLocaleString()}`, leftColumnX, currentY)
//         doc.text(`Last Updated: ${new Date(rfq.updatedAt).toLocaleString()}`, pageWidth - margin, currentY, {
//           align: "right",
//         })

//         // Save the PDF with a meaningful filename
//         doc.save(`RFQ_${rfq.id}_${rfq.projectName.replace(/\s+/g, "_")}.pdf`)

//         // Show success message
//         toast({
//           title: "Success",
//           description: "PDF exported successfully",
//           variant: "default",
//         })
//       } catch (error) {
//         console.error("Error exporting PDF:", error)
//         toast({
//           title: "Error",
//           description: `Failed to export PDF: ${error instanceof Error ? error.message : "Unknown error"}`,
//           variant: "destructive",
//         })
//       }
//     }
//   }

//   const handlePrint = () => {
//     window.print()
//   }

//   const handleArchiveRFQ = async () => {
//     setIsProcessing(true)
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/archive`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         throw new Error(`Failed to archive RFQ: ${response.statusText}`)
//       }

//       toast({
//         title: "Success",
//         description: "RFQ archived successfully",
//         variant: "default",
//       })
//       setArchiveDialogOpen(false)
//       // Redirect back to RFQ list
//       router.push("/admin/rfq")
//     } catch (error) {
//       console.error("Error archiving RFQ:", error)
//       toast({
//         title: "Error",
//         description: `Failed to archive RFQ: ${error instanceof Error ? error.message : "Unknown error"}`,
//         variant: "destructive",
//       })
//     } finally {
//       setIsProcessing(false)
//     }
//   }

//   const handleTrashRFQ = async () => {
//     setIsProcessing(true)
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/trash`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         throw new Error(`Failed to trash RFQ: ${response.statusText}`)
//       }

//       toast({
//         title: "Success",
//         description: "RFQ moved to trash successfully",
//         variant: "default",
//       })
//       setTrashDialogOpen(false)
//       // Redirect back to RFQ list
//       router.push("/admin/rfq")
//     } catch (error) {
//       console.error("Error trashing RFQ:", error)
//       toast({
//         title: "Error",
//         description: `Failed to trash RFQ: ${error instanceof Error ? error.message : "Unknown error"}`,
//         variant: "destructive",
//       })
//     } finally {
//       setIsProcessing(false)
//     }
//   }

//   // Modify the error display to be more user-friendly
//   if (loading)
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
//           <p className="mt-4">Loading RFQ details...</p>
//         </div>
//       </div>
//     )

//   if (error)
//     return (
//       <div className="container mx-auto py-6">
//         <Card className="w-full max-w-4xl mx-auto">
//           <CardContent className="pt-6">
//             <Alert variant="destructive">
//               <AlertCircle className="h-4 w-4" />
//               <AlertTitle>Error Loading RFQ Details</AlertTitle>
//               <AlertDescription>
//                 {error}
//                 <div className="mt-4">
//                   <Button
//                     variant="outline"
//                     onClick={() => router.push("/admin/rfq")}
//                     className="flex items-center gap-2"
//                   >
//                     <ArrowLeft className="h-4 w-4" />
//                     <span>Back to RFQ List</span>
//                   </Button>
//                 </div>
//               </AlertDescription>
//             </Alert>
//           </CardContent>
//         </Card>
//       </div>
//     )
//   if (!rfq) return <div>RFQ not found</div>

//   return (
//     <div className="container mx-auto py-6">
//       {/* Add print styles */}
//       <style>{printStyles}</style>

//       {/* Navigation and action buttons above the card */}
//       <div className="flex justify-between items-center mb-4 no-print">
//         <Button variant="outline" onClick={() => router.back()} className="flex items-center gap-2 ml-4 sm:ml-48">
//           <ArrowLeft className="h-4 w-4" />
//           <span>Back</span>
//         </Button>

//         <div className="flex gap-2 mr-4 sm:mr-48">
//           <Button size="sm" onClick={handlePrint} className="flex items-center gap-2">
//             <Printer className="h-4 w-4" />
//             <span>Print</span>
//           </Button>
//           <Button size="sm" onClick={handleExportPDF} className="flex items-center gap-2">
//             <Download className="h-4 w-4" />
//             <span>Export</span>
//           </Button>
//         </div>
//       </div>

//       <div ref={componentRef}>
//         <Card className="w-full max-w-4xl mx-auto">
//           <CardHeader>
//             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 sm:pb-8 gap-4">
//               {/* Add logo for printing */}
//               <div className="print-only w-full text-center mb-4">
//                 <NextImage src="/npcb_logo.png" alt="Network PCB Logo" width={210} height={64} />
//               </div>

//               <div className="flex flex-col sm:flex-row sm:items-center">
//                 <CardTitle className="text-lg sm:text-xl">RFQ Details</CardTitle>

//                 <Badge variant="outline" className="mt-2 sm:mt-0 sm:mx-8 self-start">
//                   {rfq.status}
//                 </Badge>
//               </div>
//               <div className="flex flex-wrap gap-2 no-print">
//                 <Dialog open={archiveDialogOpen} onOpenChange={setArchiveDialogOpen}>
//                   <DialogTrigger asChild>
//                     <Button size="sm" className="sm:size-default" variant="outline">
//                       <Archive className="h-4 w-4 mr-1 sm:mr-2" />
//                       <span>Archive</span>
//                     </Button>
//                   </DialogTrigger>
//                   <DialogContent>
//                     <DialogHeader>
//                       <DialogTitle>Archive RFQ</DialogTitle>
//                       <DialogDescription>Are you sure you want to archive this RFQ?</DialogDescription>
//                     </DialogHeader>
//                     <DialogFooter>
//                       <Button variant="secondary" onClick={() => setArchiveDialogOpen(false)}>
//                         Cancel
//                       </Button>
//                       <Button variant="destructive" onClick={handleArchiveRFQ} disabled={isProcessing}>
//                         {isProcessing ? "Archiving..." : "Archive"}
//                       </Button>
//                     </DialogFooter>
//                   </DialogContent>
//                 </Dialog>

//                 <Dialog open={trashDialogOpen} onOpenChange={setTrashDialogOpen}>
//                   <DialogTrigger asChild>
//                     <Button size="sm" className="sm:size-default bg-white text-black" variant="outline">
//                       <Trash2 className="h-4 w-4 mr-1 sm:mr-2 " />
//                       <span>Trash</span>
//                     </Button>
//                   </DialogTrigger>
//                   <DialogContent>
//                     <DialogHeader>
//                       <DialogTitle>Move RFQ to Trash</DialogTitle>
//                       <DialogDescription>Are you sure you want to move this RFQ to trash?</DialogDescription>
//                     </DialogHeader>
//                     <DialogFooter>
//                       <Button variant="secondary" onClick={() => setTrashDialogOpen(false)}>
//                         Cancel
//                       </Button>
//                       <Button variant="destructive" onClick={handleTrashRFQ} disabled={isProcessing}>
//                         {isProcessing ? "Move to Trash" : "Move to Trash"}
//                       </Button>
//                     </DialogFooter>
//                   </DialogContent>
//                 </Dialog>
//               </div>
//             </div>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-6">
//               {/* RFQ Information */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//                 <div className="space-y-1 col-span-full">
//                   <Label className="text-sm font-medium">RFQID</Label>
//                   <p className="text-sm break-words">{rfq.id}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Name</Label>
//                   <p className="text-sm break-words">{rfq.name}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Project Name</Label>
//                   <p className="text-sm break-words">{rfq.projectName}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Company</Label>
//                   <p className="text-sm break-words">{rfq.company}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Customer ID</Label>
//                   <p className="text-sm break-words">{rfq.customerId || "N/A"}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Mobile</Label>
//                   <p className="text-sm break-words">{rfq.mobile}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Email</Label>
//                   <p className="text-sm break-words">{rfq.email}</p>
//                 </div>
//                 <div className="space-y-1 col-span-full">
//                   <Label className="text-xs">Address</Label>
//                   <p className="text-sm break-words">{rfq.address}</p>
//                 </div>
//                 <div className="space-y-1 col-span-full">
//                   <Label className="text-xs">Description</Label>
//                   <p className="text-sm whitespace-pre-wrap break-words">{rfq.description}</p>
//                 </div>

//                 <Separator className="col-span-full" />

//                 {/* Services and Quantity in the same row */}
//                 <div className="col-span-full mt-6">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     {/* Services Section */}
//                     <div>
//                       <h3 className="text-lg font-semibold mb-3">Services</h3>
//                       <div className="">
//                         <p className="text-sm">{rfq.services.map((service) => service.name).join(", ")}</p>
//                       </div>
//                     </div>

//                     {/* Quantity Section */}
//                     <div>
//                       <h3 className="text-lg font-semibold mb-3">Quantity</h3>
//                       <div className="">
//                         <p className="text-sm font-medium">{rfq.quantity}</p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Specifications Section as a table */}
//                 <div className="col-span-full mt-6">
//                   <h3 className="text-lg font-semibold mb-3">Specifications</h3>
//                   {rfq.rfqSpecifications.length > 0 ? (
//                     <div className="overflow-x-auto ">
//                       <table className="w-full border-collapse">
//                         <thead>
//                           <tr className="bg-gray-100">
//                             <th className="text-left py-3 px-4 text-sm font-medium border border-gray-200 rounded-tl-md">
//                               Specification
//                             </th>
//                             <th className="text-left py-3 px-4 text-sm font-medium border border-gray-200 rounded-tr-md">
//                               Value
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {rfq.rfqSpecifications.map((spec, index) => (
//                             <tr key={spec.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
//                               <td className="py-3 px-4 text-sm border border-gray-200">{spec.specification.name}</td>
//                               <td className="py-3 px-4 text-sm border border-gray-200">{spec.value}</td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   ) : (
//                     <p className="text-sm">No specifications available</p>
//                   )}
//                 </div>

//                 {/* Uploaded Files Section */}
//                 <div className="col-span-full mt-6">
//                   <h3 className="text-lg font-semibold mb-3">Uploaded Files</h3>
//                   {rfq.files && rfq.files.length > 0 ? (
//                     <div className="overflow-x-auto bg-gray-50 p-4 rounded-md">
//                       <table className="w-full">
//                         <thead>
//                           <tr>
//                             <th className="text-left py-2 px-4 text-sm font-medium border-b">Filename</th>
//                             <th className="text-left py-2 px-4 text-sm font-medium border-b">Size</th>
//                             <th className="text-left py-2 px-4 text-sm font-medium border-b">Type</th>
//                             <th className="text-left py-2 px-4 text-sm font-medium border-b">Action</th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {rfq.files.map((file) => (
//                             <tr key={file.id}>
//                               <td className="py-2 px-4 text-sm border-b">{file.filename}</td>
//                               <td className="py-2 px-4 text-sm border-b">{(file.size / 1024).toFixed(2)} KB</td>
//                               <td className="py-2 px-4 text-sm border-b">{file.mimetype}</td>
//                               <td className="py-2 px-4 text-sm border-b">
//                                 <a
//                                   href={`https://server.networkpcb.com/upload/download/${rfq.id}/${file.filename}`}
//                                   className="text-blue-600 hover:text-blue-800 hover:underline"
//                                   onClick={(e) => e.stopPropagation()}
//                                   rel="noopener noreferrer"
//                                 >
//                                   Download
//                                 </a>
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   ) : (
//                     <p className="text-sm">No files uploaded</p>
//                   )}
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Created At</Label>
//                   <p className="text-sm break-words">{new Date(rfq.createdAt).toLocaleString()}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Updated At</Label>
//                   <p className="text-sm break-words">{new Date(rfq.updatedAt).toLocaleString()}</p>
//                 </div>
//               </div>

//               <Separator />

//               {/* Uploaded Files */}
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   )
// }














// "use client"

// import { useState, useEffect, useRef } from "react"
// import { useParams, useRouter } from "next/navigation"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { AlertCircle, ArrowLeft } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"
// import { Label } from "@/components/ui/label"
// import { Separator } from "@/components/ui/separator"
// import { Archive, Download, Printer, Trash2 } from "lucide-react"
// import NextImage from "next/image"
// import {
//   Dialog,
//   DialogTrigger,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,
//   DialogFooter,
// } from "@/components/ui/dialog"
// import { toast } from "@/components/ui/toast"
// import { jsPDF } from "jspdf"

// // Update the printStyles variable to be more comprehensive and hide more UI elements
// const printStyles = `
//   @media print {
//     .no-print, 
//     header, 
//     nav, 
//     footer, 
//     button, 
//     .navbar, 
//     .header, 
//     .footer, 
//     .menu-bar,
//     [role="navigation"],
//     [role="banner"],
//     [role="complementary"],
//     .notification-icon,
//     .profile-icon,
//     .user-menu,
//     .action-buttons {
//       display: none !important;
//     }
//     .print-only {
//       display: block !important;
//     }
//     @page {
//       size: A4;
//       margin: 1cm;
//     }
//     body {
//       font-size: 12pt;
//       background-color: white !important;
//       color: black !important;
//     }
//     /* Ensure the content takes full width when printing */
//     .container {
//       width: 100% !important;
//       max-width: 100% !important;
//       padding: 0 !important;
//       margin: 0 !important;
//     }
//     /* Remove shadows and borders that don't print well */
//     .card, .shadow, .border {
//       box-shadow: none !important;
//       border: 1px solid #ddd !important;
//     }
//     /* Hide URL, date and time from the printed page */
//     @page {
//       margin-left: 0.5cm;
//       margin-right: 0.5cm;
//       margin-top: 0.5cm;
//       margin-bottom: 0.5cm;
//     }
//     @page :first {
//       margin-top: 0.5cm;
//     }
//     @page :left {
//       margin-left: 0.5cm;
//       margin-right: 0.5cm;
//     }
//     @page :right {
//       margin-left: 0.5cm;
//       margin-right: 0.5cm;
//     }
//     html {
//       margin: 0;
//       padding: 0;
//     }
//     /* Hide browser-added headers and footers */
//     html {
//       -webkit-print-color-adjust: exact;
//       print-color-adjust: exact;
//     }
//   }
//   .print-only {
//     display: none;
//   }
// `

// interface File {
//   id: string
//   filename: string
//   path: string
//   storageType: string
//   modelType: string
//   modelId: string
//   version: number
//   isActive: boolean
//   metadata: null | any
//   originalname: string
//   mimetype: string
//   size: number
//   createdAt: string
//   updatedAt: string
// }

// interface RFQ {
//   services: { id: string; name: string }[]
//   id: string
//   rfqId: string
//   name: string
//   customerId: string | null
//   createdAt: string
//   projectName: string
//   company: string
//   mobile: string
//   email: string
//   address: string
//   description: string
//   partNumber: string
//   quantity: string
//   newsletter: boolean
//   updatedAt: string
//   deletedAt: string | null
//   createdBy: string | null
//   status: string
//   files: File[]
//   rfqSpecifications: {
//     id: string
//     value: string
//     specificationId: string
//     specification: { id: string; name: string }
//   }[]
// }

// export default function RFQDetails() {
//   const { id } = useParams()
//   const router = useRouter()
//   const [rfq, setRfq] = useState<RFQ | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const componentRef = useRef<HTMLDivElement>(null)
//   const logoRef = useRef<HTMLImageElement | null>(null)

//   const [archiveDialogOpen, setArchiveDialogOpen] = useState(false)
//   const [trashDialogOpen, setTrashDialogOpen] = useState(false)
//   const [isProcessing, setIsProcessing] = useState(false)

//   // Create a ref for the logo image that we'll use for PDF export
//   useEffect(() => {
//     // Create an image element for the logo that we'll keep in memory
//     const img = new window.Image()
//     img.crossOrigin = "anonymous" // Handle CORS
//     img.src = "/npcb_logo.png"
//     img.onload = () => {
//       console.log("Logo image loaded successfully")
//     }
//     img.onerror = (e) => {
//       console.error("Error loading logo image:", e)
//     }
//     logoRef.current = img
//   }, [])

//   // Modify the useEffect hook to handle missing ID and 404 errors better
//   useEffect(() => {
//     const fetchRFQDetails = async () => {
//       try {
//         // Check if ID is available and valid
//         if (!id || id === "") {
//           setError("No RFQ ID provided. Please select an RFQ to view details.")
//           setLoading(false)
//           return
//         }

//         console.log(`Fetching RFQ details for ID: ${id}`)
//         const response = await fetch(`https://server.networkpcb.com/rfq/${id}`)

//         if (response.status === 404) {
//           setError(`RFQ with ID ${id} not found. It may have been deleted or you may not have permission to view it.`)
//           setLoading(false)
//           return
//         }

//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`)
//         }

//         const data = await response.json()
//         console.log("Received data:", JSON.stringify(data, null, 2))

//         if (data?.status === "success" && data.data) {
//           setRfq(data.data)
//         } else {
//           throw new Error("No RFQ data received from the server")
//         }
//       } catch (error) {
//         console.error("Error fetching RFQ details:", error)
//         setError(error instanceof Error ? error.message : "An unexpected error occurred")
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchRFQDetails()
//   }, [id])

//   // Replace the entire handleExportPDF function with this improved version:

//   const handleExportPDF = async () => {
//     if (rfq) {
//       try {
//         // Create a new PDF document with A4 size
//         const doc = new jsPDF({
//           orientation: "portrait",
//           unit: "mm",
//           format: "a4",
//         })

//         // Define constants for page layout
//         const pageWidth = 210 // A4 width in mm
//         const pageHeight = 297 // A4 height in mm
//         const margin = 15 // Margin for better spacing
//         const contentWidth = pageWidth - 2 * margin
//         const labelWidth = 30 // Fixed width for labels
//         const valueX = margin + labelWidth + 2 // Position for values with some spacing

//         // Set default font
//         doc.setFont("helvetica")

//         // Start building the PDF
//         let currentY = margin

//         // Add title
//         doc.setFontSize(16)
//         doc.setTextColor(0, 0, 0)
//         doc.text("Request For Quote (RFQ)", pageWidth / 2, currentY, { align: "center" })
//         currentY += 10

//         // Add RFQ ID and date
//         doc.setFontSize(10)
//         doc.text(`RFQ Number: ${rfq.rfqId || rfq.id}`, pageWidth - margin, currentY, { align: "right" })
//         currentY += 5
//         doc.text(`Date: ${new Date(rfq.createdAt).toLocaleDateString()}`, pageWidth - margin, currentY, {
//           align: "right",
//         })
//         currentY += 10

//         // Add horizontal line
//         doc.setDrawColor(200, 200, 200)
//         doc.line(margin, currentY, pageWidth - margin, currentY)
//         currentY += 8

//         // Basic Information section
//         doc.setFontSize(14)
//         doc.setFont("helvetica", "bold")
//         doc.text("Basic Information", margin, currentY)
//         doc.setFont("helvetica", "normal")
//         currentY += 8

//         // Function to add a field with label and value
//         const addField = (label, value, indent = 0) => {
//           doc.setFontSize(10)
//           doc.setTextColor(80, 80, 80)
//           doc.text(label, margin + indent, currentY)

//           doc.setTextColor(0, 0, 0)

//           // Calculate available width for the value
//           const availableWidth = contentWidth - labelWidth - indent - 5

//           // Handle multi-line text
//           if (value) {
//             const valueLines = doc.splitTextToSize(value.toString(), availableWidth)
//             doc.text(valueLines, valueX + indent, currentY)

//             // Increase Y position based on number of lines
//             currentY += Math.max(valueLines.length * 5, 6)
//           } else {
//             doc.text("N/A", valueX + indent, currentY)
//             currentY += 6
//           }
//         }

//         // Add basic information fields
//         addField("Name:", rfq.name)
//         addField("Company:", rfq.company)
//         addField("Project Name:", rfq.projectName)
//         addField("Email:", rfq.email)
//         addField("Mobile:", rfq.mobile)
//         addField("Customer ID:", rfq.customerId || "N/A")

//         // Add address with proper spacing
//         currentY += 2 // Add a little extra space before address
//         addField("Address:", rfq.address)

//         // Add description with proper spacing
//         currentY += 2 // Add a little extra space before description
//         addField("Description:", rfq.description)

//         currentY += 5 // Add space after basic information section

//         // Add horizontal line
//         doc.setDrawColor(200, 200, 200)
//         doc.line(margin, currentY, pageWidth - margin, currentY)
//         currentY += 8

//         // Services and Quantity section
//         doc.setFontSize(14)
//         doc.setFont("helvetica", "bold")
//         doc.text("Services and Quantity", margin, currentY)
//         doc.setFont("helvetica", "normal")
//         currentY += 8

//         // Add services
//         addField("Services:", rfq.services.map((service) => service.name).join(", "))

//         // Add quantity
//         addField("Quantity:", rfq.quantity)

//         currentY += 5 // Add space after services section

//         // Add horizontal line
//         doc.setDrawColor(200, 200, 200)
//         doc.line(margin, currentY, pageWidth - margin, currentY)
//         currentY += 8

//         // Specifications section
//         doc.setFontSize(14)
//         doc.setFont("helvetica", "bold")
//         doc.text("Specifications", margin, currentY)
//         doc.setFont("helvetica", "normal")
//         currentY += 8

//         if (rfq.rfqSpecifications && rfq.rfqSpecifications.length > 0) {
//           rfq.rfqSpecifications.forEach((spec) => {
//             addField(`${spec.specification.name}:`, spec.value)
//           })
//         } else {
//           doc.setFontSize(10)
//           doc.text("No specifications available", margin, currentY)
//           currentY += 6
//         }

//         currentY += 5 // Add space after specifications section

//         // Check if we need to add a new page for files
//         if (currentY > pageHeight - 50) {
//           doc.addPage()
//           currentY = margin
//         }

//         // Add horizontal line
//         doc.setDrawColor(200, 200, 200)
//         doc.line(margin, currentY, pageWidth - margin, currentY)
//         currentY += 8

//         // Files section
//         doc.setFontSize(14)
//         doc.setFont("helvetica", "bold")
//         doc.text("Uploaded Files", margin, currentY)
//         doc.setFont("helvetica", "normal")
//         currentY += 8

//         if (rfq.files && rfq.files.length > 0) {
//           doc.setFontSize(10)
//           rfq.files.forEach((file, index) => {
//             const fileText = `${index + 1}. ${file.filename} (${(file.size / 1024).toFixed(2)} KB, ${file.mimetype})`
//             const fileLines = doc.splitTextToSize(fileText, contentWidth)
//             doc.text(fileLines, margin, currentY)
//             currentY += fileLines.length * 5 + 2
//           })
//         } else {
//           doc.setFontSize(10)
//           doc.text("No files uploaded", margin, currentY)
//           currentY += 6
//         }

//         currentY += 5

//         // Add timestamps at the bottom
//         doc.setFontSize(8)
//         doc.setTextColor(100, 100, 100)
//         doc.text(`Created: ${new Date(rfq.createdAt).toLocaleString()}`, margin, pageHeight - margin)
//         doc.text(`Last Updated: ${new Date(rfq.updatedAt).toLocaleString()}`, pageWidth - margin, pageHeight - margin, {
//           align: "right",
//         })

//         // Save the PDF with a meaningful filename
//         doc.save(`RFQ_${rfq.id}_${rfq.projectName.replace(/\s+/g, "_")}.pdf`)

//         // Show success message
//         toast({
//           title: "Success",
//           description: "PDF exported successfully",
//           variant: "default",
//         })
//       } catch (error) {
//         console.error("Error exporting PDF:", error)
//         toast({
//           title: "Error",
//           description: `Failed to export PDF: ${error instanceof Error ? error.message : "Unknown error"}`,
//           variant: "destructive",
//         })
//       }
//     }
//   }

//   const handlePrint = () => {
//     window.print()
//   }

//   const handleArchiveRFQ = async () => {
//     setIsProcessing(true)
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/archive`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         throw new Error(`Failed to archive RFQ: ${response.statusText}`)
//       }

//       toast({
//         title: "Success",
//         description: "RFQ archived successfully",
//         variant: "default",
//       })
//       setArchiveDialogOpen(false)
//       // Redirect back to RFQ list
//       router.push("/admin/rfq")
//     } catch (error) {
//       console.error("Error archiving RFQ:", error)
//       toast({
//         title: "Error",
//         description: `Failed to archive RFQ: ${error instanceof Error ? error.message : "Unknown error"}`,
//         variant: "destructive",
//       })
//     } finally {
//       setIsProcessing(false)
//     }
//   }

//   const handleTrashRFQ = async () => {
//     setIsProcessing(true)
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/trash`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         throw new Error(`Failed to trash RFQ: ${response.statusText}`)
//       }

//       toast({
//         title: "Success",
//         description: "RFQ moved to trash successfully",
//         variant: "default",
//       })
//       setTrashDialogOpen(false)
//       // Redirect back to RFQ list
//       router.push("/admin/rfq")
//     } catch (error) {
//       console.error("Error trashing RFQ:", error)
//       toast({
//         title: "Error",
//         description: `Failed to trash RFQ: ${error instanceof Error ? error.message : "Unknown error"}`,
//         variant: "destructive",
//       })
//     } finally {
//       setIsProcessing(false)
//     }
//   }

//   // Modify the error display to be more user-friendly
//   if (loading)
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
//           <p className="mt-4">Loading RFQ details...</p>
//         </div>
//       </div>
//     )

//   if (error)
//     return (
//       <div className="container mx-auto py-6">
//         <Card className="w-full max-w-4xl mx-auto">
//           <CardContent className="pt-6">
//             <Alert variant="destructive">
//               <AlertCircle className="h-4 w-4" />
//               <AlertTitle>Error Loading RFQ Details</AlertTitle>
//               <AlertDescription>
//                 {error}
//                 <div className="mt-4">
//                   <Button
//                     variant="outline"
//                     onClick={() => router.push("/admin/rfq")}
//                     className="flex items-center gap-2"
//                   >
//                     <ArrowLeft className="h-4 w-4" />
//                     <span>Back to RFQ List</span>
//                   </Button>
//                 </div>
//               </AlertDescription>
//             </Alert>
//           </CardContent>
//         </Card>
//       </div>
//     )
//   if (!rfq) return <div>RFQ not found</div>

//   return (
//     <div className="container mx-auto py-6">
//       {/* Add print styles */}
//       <style>{printStyles}</style>

//       {/* Navigation and action buttons above the card */}
//       <div className="flex justify-between items-center mb-4 no-print">
//         <Button variant="outline" onClick={() => router.back()} className="flex items-center gap-2 ml-4 sm:ml-48">
//           <ArrowLeft className="h-4 w-4" />
//           <span>Back</span>
//         </Button>

//         <div className="flex gap-2 mr-4 sm:mr-48">
//           <Button size="sm" onClick={handlePrint} className="flex items-center gap-2">
//             <Printer className="h-4 w-4" />
//             <span>Print</span>
//           </Button>
//           <Button size="sm" onClick={handleExportPDF} className="flex items-center gap-2">
//             <Download className="h-4 w-4" />
//             <span>Export</span>
//           </Button>
//         </div>
//       </div>

//       <div ref={componentRef}>
//         <Card className="w-full max-w-4xl mx-auto">
//           <CardHeader>
//             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 sm:pb-8 gap-4">
//               {/* Add logo for printing */}
//               <div className="print-only w-full text-center mb-4">
//                 <NextImage src="/npcb_logo.png" alt="Network PCB Logo" width={210} height={64} />
//               </div>

//               <div className="flex flex-col sm:flex-row sm:items-center">
//                 <CardTitle className="text-lg sm:text-xl">RFQ Details</CardTitle>

//                 <Badge variant="outline" className="mt-2 sm:mt-0 sm:mx-8 self-start">
//                   {rfq.status}
//                 </Badge>
//               </div>
//               <div className="flex flex-wrap gap-2 no-print">
//                 <Dialog open={archiveDialogOpen} onOpenChange={setArchiveDialogOpen}>
//                   <DialogTrigger asChild>
//                     <Button size="sm" className="sm:size-default" variant="outline">
//                       <Archive className="h-4 w-4 mr-1 sm:mr-2" />
//                       <span>Archive</span>
//                     </Button>
//                   </DialogTrigger>
//                   <DialogContent>
//                     <DialogHeader>
//                       <DialogTitle>Archive RFQ</DialogTitle>
//                       <DialogDescription>Are you sure you want to archive this RFQ?</DialogDescription>
//                     </DialogHeader>
//                     <DialogFooter>
//                       <Button variant="secondary" onClick={() => setArchiveDialogOpen(false)}>
//                         Cancel
//                       </Button>
//                       <Button variant="destructive" onClick={handleArchiveRFQ} disabled={isProcessing}>
//                         {isProcessing ? "Archiving..." : "Archive"}
//                       </Button>
//                     </DialogFooter>
//                   </DialogContent>
//                 </Dialog>

//                 <Dialog open={trashDialogOpen} onOpenChange={setTrashDialogOpen}>
//                   <DialogTrigger asChild>
//                     <Button size="sm" className="sm:size-default bg-white text-black" variant="outline">
//                       <Trash2 className="h-4 w-4 mr-1 sm:mr-2 " />
//                       <span>Trash</span>
//                     </Button>
//                   </DialogTrigger>
//                   <DialogContent>
//                     <DialogHeader>
//                       <DialogTitle>Move RFQ to Trash</DialogTitle>
//                       <DialogDescription>Are you sure you want to move this RFQ to trash?</DialogDescription>
//                     </DialogHeader>
//                     <DialogFooter>
//                       <Button variant="secondary" onClick={() => setTrashDialogOpen(false)}>
//                         Cancel
//                       </Button>
//                       <Button variant="destructive" onClick={handleTrashRFQ} disabled={isProcessing}>
//                         {isProcessing ? "Move to Trash" : "Move to Trash"}
//                       </Button>
//                     </DialogFooter>
//                   </DialogContent>
//                 </Dialog>
//               </div>
//             </div>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-6">
//               {/* RFQ Information */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//                 <div className="space-y-1 col-span-full">
//                   <Label className="text-sm font-medium">RFQID</Label>
//                   <p className="text-sm break-words">{rfq.id}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Name</Label>
//                   <p className="text-sm break-words">{rfq.name}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Project Name</Label>
//                   <p className="text-sm break-words">{rfq.projectName}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Company</Label>
//                   <p className="text-sm break-words">{rfq.company}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Customer ID</Label>
//                   <p className="text-sm break-words">{rfq.customerId || "N/A"}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Mobile</Label>
//                   <p className="text-sm break-words">{rfq.mobile}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Email</Label>
//                   <p className="text-sm break-words">{rfq.email}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Address</Label>
//                   <p className="text-sm break-words">{rfq.address}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Description</Label>
//                   <p className="text-sm whitespace-pre-wrap break-words">{rfq.description}</p>
//                 </div>

//                 <Separator className="col-span-full" />

//                 {/* Services and Quantity in the same row */}
//                 <div className="col-span-full mt-6">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     {/* Services Section */}
//                     <div>
//                       <h3 className="text-lg font-semibold mb-3">Services</h3>
//                       <div className="">
//                         <p className="text-sm">{rfq.services.map((service) => service.name).join(", ")}</p>
//                       </div>
//                     </div>

//                     {/* Quantity Section */}
//                     <div>
//                       <h3 className="text-lg font-semibold mb-3">Quantity</h3>
//                       <div className="">
//                         <p className="text-sm font-medium">{rfq.quantity}</p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Specifications Section as a table */}
//                 <div className="col-span-full mt-6">
//                   <h3 className="text-lg font-semibold mb-3">Specifications</h3>
//                   {rfq.rfqSpecifications.length > 0 ? (
//                     <div className="overflow-x-auto ">
//                       <table className="w-full border-collapse">
//                         <thead>
//                           <tr className="bg-gray-100">
//                             <th className="text-left py-3 px-4 text-sm font-medium border border-gray-200 rounded-tl-md">
//                               Specification
//                             </th>
//                             <th className="text-left py-3 px-4 text-sm font-medium border border-gray-200 rounded-tr-md">
//                               Value
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {rfq.rfqSpecifications.map((spec, index) => (
//                             <tr key={spec.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
//                               <td className="py-3 px-4 text-sm border border-gray-200">{spec.specification.name}</td>
//                               <td className="py-3 px-4 text-sm border border-gray-200">{spec.value}</td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   ) : (
//                     <p className="text-sm">No specifications available</p>
//                   )}
//                 </div>

//                 {/* Uploaded Files Section */}
//                 <div className="col-span-full mt-6">
//                   <h3 className="text-lg font-semibold mb-3">Uploaded Files</h3>
//                   {rfq.files && rfq.files.length > 0 ? (
//                     <div className="overflow-x-auto bg-gray-50 p-4 rounded-md">
//                       <table className="w-full">
//                         <thead>
//                           <tr>
//                             <th className="text-left py-2 px-4 text-sm font-medium border-b">Filename</th>
//                             <th className="text-left py-2 px-4 text-sm font-medium border-b">Size</th>
//                             <th className="text-left py-2 px-4 text-sm font-medium border-b">Type</th>
//                             <th className="text-left py-2 px-4 text-sm font-medium border-b">Action</th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {rfq.files.map((file) => (
//                             <tr key={file.id}>
//                               <td className="py-2 px-4 text-sm border-b">{file.filename}</td>
//                               <td className="py-2 px-4 text-sm border-b">{(file.size / 1024).toFixed(2)} KB</td>
//                               <td className="py-2 px-4 text-sm border-b">{file.mimetype}</td>
//                               <td className="py-2 px-4 text-sm border-b">
//                                 <a
//                                   href={`https://server.networkpcb.com/upload/download/${rfq.id}/${file.filename}`}
//                                   className="text-blue-600 hover:text-blue-800 hover:underline"
//                                   onClick={(e) => e.stopPropagation()}
//                                   rel="noopener noreferrer"
//                                 >
//                                   Download
//                                 </a>
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   ) : (
//                     <p className="text-sm">No files uploaded</p>
//                   )}
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Created At</Label>
//                   <p className="text-sm break-words">{new Date(rfq.createdAt).toLocaleString()}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Updated At</Label>
//                   <p className="text-sm break-words">{new Date(rfq.updatedAt).toLocaleString()}</p>
//                 </div>
//               </div>

//               <Separator />

//               {/* Uploaded Files */}
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   )
// }

















// "use client"

// import { useState, useEffect, useRef } from "react"
// import { useParams, useRouter } from "next/navigation"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { AlertCircle, ArrowLeft } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"
// import { Label } from "@/components/ui/label"
// import { Separator } from "@/components/ui/separator"
// import { Archive, Download, Printer, Trash2 } from "lucide-react"
// import NextImage from "next/image"
// import {
//   Dialog,
//   DialogTrigger,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,
//   DialogFooter,
// } from "@/components/ui/dialog"
// import { toast } from "@/components/ui/toast"
// import { jsPDF } from "jspdf"

// // Update the printStyles variable to be more comprehensive and hide more UI elements
// const printStyles = `
//   @media print {
//     .no-print, 
//     header, 
//     nav, 
//     footer, 
//     button, 
//     .navbar, 
//     .header, 
//     .footer, 
//     .menu-bar,
//     [role="navigation"],
//     [role="banner"],
//     [role="complementary"],
//     .notification-icon,
//     .profile-icon,
//     .user-menu,
//     .action-buttons {
//       display: none !important;
//     }
//     .print-only {
//       display: block !important;
//     }
//     @page {
//       size: A4;
//       margin: 1cm;
//     }
//     body {
//       font-size: 12pt;
//       background-color: white !important;
//       color: black !important;
//     }
//     /* Ensure the content takes full width when printing */
//     .container {
//       width: 100% !important;
//       max-width: 100% !important;
//       padding: 0 !important;
//       margin: 0 !important;
//     }
//     /* Remove shadows and borders that don't print well */
//     .card, .shadow, .border {
//       box-shadow: none !important;
//       border: 1px solid #ddd !important;
//     }
//     /* Hide URL, date and time from the printed page */
//     @page {
//       margin-left: 0.5cm;
//       margin-right: 0.5cm;
//       margin-top: 0.5cm;
//       margin-bottom: 0.5cm;
//     }
//     @page :first {
//       margin-top: 0.5cm;
//     }
//     @page :left {
//       margin-left: 0.5cm;
//       margin-right: 0.5cm;
//     }
//     @page :right {
//       margin-left: 0.5cm;
//       margin-right: 0.5cm;
//     }
//     html {
//       margin: 0;
//       padding: 0;
//     }
//     /* Hide browser-added headers and footers */
//     html {
//       -webkit-print-color-adjust: exact;
//       print-color-adjust: exact;
//     }
//   }
//   .print-only {
//     display: none;
//   }
// `

// interface File {
//   id: string
//   filename: string
//   path: string
//   storageType: string
//   modelType: string
//   modelId: string
//   version: number
//   isActive: boolean
//   metadata: null | any
//   originalname: string
//   mimetype: string
//   size: number
//   createdAt: string
//   updatedAt: string
// }

// interface RFQ {
//   services: { id: string; name: string }[]
//   id: string
//   rfqId: string
//   name: string
//   customerId: string | null
//   createdAt: string
//   projectName: string
//   company: string
//   mobile: string
//   email: string
//   address: string
//   description: string
//   partNumber: string
//   quantity: string
//   newsletter: boolean
//   updatedAt: string
//   deletedAt: string | null
//   createdBy: string | null
//   status: string
//   files: File[]
//   rfqSpecifications: {
//     id: string
//     value: string
//     specificationId: string
//     specification: { id: string; name: string }
//   }[]
// }

// export default function RFQDetails() {
//   const { id } = useParams()
//   const router = useRouter()
//   const [rfq, setRfq] = useState<RFQ | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const componentRef = useRef<HTMLDivElement>(null)
//   const logoRef = useRef<HTMLImageElement | null>(null)

//   const [archiveDialogOpen, setArchiveDialogOpen] = useState(false)
//   const [trashDialogOpen, setTrashDialogOpen] = useState(false)
//   const [isProcessing, setIsProcessing] = useState(false)

//   // Create a ref for the logo image that we'll use for PDF export
//   useEffect(() => {
//     // Create an image element for the logo that we'll keep in memory
//     const img = new window.Image()
//     img.crossOrigin = "anonymous" // Handle CORS
//     img.src = "/npcb_logo.png"
//     img.onload = () => {
//       console.log("Logo image loaded successfully")
//     }
//     img.onerror = (e) => {
//       console.error("Error loading logo image:", e)
//     }
//     logoRef.current = img
//   }, [])

//   // Modify the useEffect hook to handle missing ID and 404 errors better
//   useEffect(() => {
//     const fetchRFQDetails = async () => {
//       try {
//         // Check if ID is available and valid
//         if (!id || id === "") {
//           setError("No RFQ ID provided. Please select an RFQ to view details.")
//           setLoading(false)
//           return
//         }

//         console.log(`Fetching RFQ details for ID: ${id}`)
//         const response = await fetch(`https://server.networkpcb.com/rfq/${id}`)

//         if (response.status === 404) {
//           setError(`RFQ with ID ${id} not found. It may have been deleted or you may not have permission to view it.`)
//           setLoading(false)
//           return
//         }

//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`)
//         }

//         const data = await response.json()
//         console.log("Received data:", JSON.stringify(data, null, 2))

//         if (data?.status === "success" && data.data) {
//           setRfq(data.data)
//         } else {
//           throw new Error("No RFQ data received from the server")
//         }
//       } catch (error) {
//         console.error("Error fetching RFQ details:", error)
//         setError(error instanceof Error ? error.message : "An unexpected error occurred")
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchRFQDetails()
//   }, [id])

//   const createFileTable = (doc: jsPDF, files: any[], startY: number, margin: number, contentWidth: number, pageHeight: number) => {
//     let currentY = startY
//     const rowHeight = 10
//     const colWidths = {
//       filename: contentWidth * 0.6,
//       size: contentWidth * 0.2,
//       type: contentWidth * 0.2,
//     }

//     // Table header
//     doc.setFillColor(240, 240, 240)
//     doc.rect(margin, currentY, contentWidth, rowHeight, "F")
//     doc.setFont("helvetica", "bold")
//     doc.setTextColor(0, 0, 0)
//     doc.text("Filename", margin + 2, currentY + 7)
//     doc.text("Size", margin + colWidths.filename + 2, currentY + 7)
//     doc.text("Type", margin + colWidths.filename + colWidths.size + 2, currentY + 7)
//     currentY += rowHeight

//     // Table rows
//     doc.setFont("helvetica", "normal")
//     files.forEach((file: { filename: any; size: number; mimetype: any }, index: number) => {
//       // Check if we need a new page
//       if (currentY > pageHeight - 20) {
//         doc.addPage()
//         currentY = margin

//         // Repeat the header on the new page
//         doc.setFillColor(240, 240, 240)
//         doc.rect(margin, currentY, contentWidth, rowHeight, "F")
//         doc.setFont("helvetica", "bold")
//         doc.text("Filename", margin + 2, currentY + 7)
//         doc.text("Size", margin + colWidths.filename + 2, currentY + 7)
//         doc.text("Type", margin + colWidths.filename + colWidths.size + 2, currentY + 7)
//         currentY += rowHeight
//         doc.setFont("helvetica", "normal")
//       }

//       // Alternate row colors
//       if (index % 2 === 1) {
//         doc.setFillColor(248, 248, 248)
//         doc.rect(margin, currentY, contentWidth, rowHeight, "F")
//       }

//       // Row content
//       doc.setTextColor(0, 0, 0)

//       // Handle long filenames
//       const filenameLines = doc.splitTextToSize(file.filename, colWidths.filename - 4)
//       doc.text(filenameLines, margin + 2, currentY + 7)

//       doc.text(`${(file.size / 1024).toFixed(2)} KB`, margin + colWidths.filename + 2, currentY + 7)
//       doc.text(file.mimetype, margin + colWidths.filename + colWidths.size + 2, currentY + 7)

//       // Adjust row height for multi-line filenames
//       const rowHeightAdjusted = Math.max(rowHeight, filenameLines.length * 5)
//       currentY += rowHeightAdjusted
//     })

//     return currentY
//   }

//   // Replace the entire handleExportPDF function with this improved version:

//   const handleExportPDF = async () => {
//     if (rfq) {
//       try {
//         // Create a new PDF document with A4 size
//         const doc = new jsPDF({
//           orientation: "portrait",
//           unit: "mm",
//           format: "a4",
//         })

//         // Define constants for page layout
//         const pageWidth = 210 // A4 width in mm
//         const pageHeight = 297 // A4 height in mm
//         const margin = 15 // Margin for better spacing
//         const contentWidth = pageWidth - 2 * margin
//         const labelWidth = 30 // Fixed width for labels
//         const valueX = margin + labelWidth + 2 // Position for values with some spacing

//         // Set default font
//         doc.setFont("helvetica")

//         // Start building the PDF
//         let currentY = margin

//         // Add title
//         doc.setFontSize(16)
//         doc.setTextColor(0, 0, 0)
//         doc.text("Request For Quote (RFQ)", pageWidth / 2, currentY, { align: "center" })
//         currentY += 10

//         // Add RFQ ID and date
//         doc.setFontSize(10)
//         doc.text(`RFQ Number: ${rfq.rfqId || rfq.id}`, pageWidth - margin, currentY, { align: "right" })
//         currentY += 5
//         doc.text(`Date: ${new Date(rfq.createdAt).toLocaleDateString()}`, pageWidth - margin, currentY, {
//           align: "right",
//         })
//         currentY += 10

//         // Add horizontal line
//         doc.setDrawColor(200, 200, 200)
//         doc.line(margin, currentY, pageWidth - margin, currentY)
//         currentY += 8

//         // Basic Information section
//         doc.setFontSize(14)
//         doc.setFont("helvetica", "bold")
//         doc.text("Basic Information", margin, currentY)
//         doc.setFont("helvetica", "normal")
//         currentY += 8

//         // Function to add a field with label and value
//         const addField = (label: string | string[], value: string, indent = 0) => {
//           doc.setFontSize(10)
//           doc.setTextColor(80, 80, 80)
//           doc.text(label, margin + indent, currentY)

//           doc.setTextColor(0, 0, 0)

//           // Calculate available width for the value
//           const availableWidth = contentWidth - labelWidth - indent - 5

//           // Handle multi-line text
//           if (value) {
//             const valueLines = doc.splitTextToSize(value.toString(), availableWidth)
//             doc.text(valueLines, valueX + indent, currentY)

//             // Increase Y position based on number of lines
//             currentY += Math.max(valueLines.length * 5, 6)
//           } else {
//             doc.text("N/A", valueX + indent, currentY)
//             currentY += 6
//           }
//         }

//         // Add basic information fields
//         addField("Name:", rfq.name)
//         addField("Company:", rfq.company)
//         addField("Project Name:", rfq.projectName)
//         addField("Email:", rfq.email)
//         addField("Mobile:", rfq.mobile)
//         addField("Customer ID:", rfq.customerId || "N/A")

//         // Add address with proper spacing
//         currentY += 2 // Add a little extra space before address
//         addField("Address:", rfq.address)

//         // Add description with proper spacing
//         currentY += 2 // Add a little extra space before description
//         addField("Description:", rfq.description)

//         currentY += 5 // Add space after basic information section

//         // Add horizontal line
//         doc.setDrawColor(200, 200, 200)
//         doc.line(margin, currentY, pageWidth - margin, currentY)
//         currentY += 8

//         // Services and Quantity section
//         doc.setFontSize(14)
//         doc.setFont("helvetica", "bold")
//         doc.text("Services and Quantity", margin, currentY)
//         doc.setFont("helvetica", "normal")
//         currentY += 8

//         // Add services
//         addField("Services:", rfq.services.map((service) => service.name).join(", "))

//         // Add quantity
//         addField("Quantity:", rfq.quantity)

//         currentY += 5 // Add space after services section

//         // Add horizontal line
//         doc.setDrawColor(200, 200, 200)
//         doc.line(margin, currentY, pageWidth - margin, currentY)
//         currentY += 8

//         // Specifications section
//         doc.setFontSize(14)
//         doc.setFont("helvetica", "bold")
//         doc.text("Specifications", margin, currentY)
//         doc.setFont("helvetica", "normal")
//         currentY += 8

//         if (rfq.rfqSpecifications && rfq.rfqSpecifications.length > 0) {
//           rfq.rfqSpecifications.forEach((spec) => {
//             addField(`${spec.specification.name}:`, spec.value)
//           })
//         } else {
//           doc.setFontSize(10)
//           doc.text("No specifications available", margin, currentY)
//           currentY += 6
//         }

//         currentY += 5 // Add space after specifications section

//         // Check if we need to add a new page for files
//         if (currentY > pageHeight - 50) {
//           doc.addPage()
//           currentY = margin
//         }

//         // Add horizontal line
//         doc.setDrawColor(200, 200, 200)
//         doc.line(margin, currentY, pageWidth - margin, currentY)
//         currentY += 8

//         // Files section
//         doc.setFontSize(14)
//         doc.setFont("helvetica", "bold")
//         doc.text("Uploaded Files", margin, currentY)
//         doc.setFont("helvetica", "normal")
//         currentY += 8

//         if (rfq.files && rfq.files.length > 0) {
//           // Check if we need to add a new page for files if there are many
//           if (rfq.files.length > 5 && currentY > pageHeight - 80) {
//             doc.addPage()
//             currentY = margin

//             // Re-add the section title on the new page
//             doc.setFontSize(14)
//             doc.setFont("helvetica", "bold")
//             doc.text("Uploaded Files", margin, currentY)
//             doc.setFont("helvetica", "normal")
//             currentY += 8
//           }

//           // Create a table of files
//           currentY = createFileTable(doc, rfq.files, currentY, margin, contentWidth, pageHeight)
//         } else {
//           doc.setFontSize(10)
//           doc.text("No files uploaded", margin, currentY)
//           currentY += 6
//         }

//         currentY += 5

//         // Add timestamps at the bottom
//         doc.setFontSize(8)
//         doc.setTextColor(100, 100, 100)
//         doc.text(`Created: ${new Date(rfq.createdAt).toLocaleString()}`, margin, pageHeight - margin)
//         doc.text(`Last Updated: ${new Date(rfq.updatedAt).toLocaleString()}`, pageWidth - margin, pageHeight - margin, {
//           align: "right",
//         })

//         // Save the PDF with a meaningful filename
//         doc.save(`RFQ_${rfq.id}_${rfq.projectName.replace(/\s+/g, "_")}.pdf`)

//         // Show success message
//         toast({
//           title: "Success",
//           description: "PDF exported successfully",
//           variant: "default",
//         })
//       } catch (error) {
//         console.error("Error exporting PDF:", error)
//         toast({
//           title: "Error",
//           description: `Failed to export PDF: ${error instanceof Error ? error.message : "Unknown error"}`,
//           variant: "destructive",
//         })
//       }
//     }
//   }

//   const handlePrint = () => {
//     window.print()
//   }

//   const handleArchiveRFQ = async () => {
//     setIsProcessing(true)
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/archive`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         throw new Error(`Failed to archive RFQ: ${response.statusText}`)
//       }

//       toast({
//         title: "Success",
//         description: "RFQ archived successfully",
//         variant: "default",
//       })
//       setArchiveDialogOpen(false)
//       // Redirect back to RFQ list
//       router.push("/admin/rfq")
//     } catch (error) {
//       console.error("Error archiving RFQ:", error)
//       toast({
//         title: "Error",
//         description: `Failed to archive RFQ: ${error instanceof Error ? error.message : "Unknown error"}`,
//         variant: "destructive",
//       })
//     } finally {
//       setIsProcessing(false)
//     }
//   }

//   const handleTrashRFQ = async () => {
//     setIsProcessing(true)
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/trash`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         throw new Error(`Failed to trash RFQ: ${response.statusText}`)
//       }

//       toast({
//         title: "Success",
//         description: "RFQ moved to trash successfully",
//         variant: "default",
//       })
//       setTrashDialogOpen(false)
//       // Redirect back to RFQ list
//       router.push("/admin/rfq")
//     } catch (error) {
//       console.error("Error trashing RFQ:", error)
//       toast({
//         title: "Error",
//         description: `Failed to trash RFQ: ${error instanceof Error ? error.message : "Unknown error"}`,
//         variant: "destructive",
//       })
//     } finally {
//       setIsProcessing(false)
//     }
//   }

//   // Modify the error display to be more user-friendly
//   if (loading)
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
//           <p className="mt-4">Loading RFQ details...</p>
//         </div>
//       </div>
//     )

//   if (error)
//     return (
//       <div className="container mx-auto py-6">
//         <Card className="w-full max-w-4xl mx-auto">
//           <CardContent className="pt-6">
//             <Alert variant="destructive">
//               <AlertCircle className="h-4 w-4" />
//               <AlertTitle>Error Loading RFQ Details</AlertTitle>
//               <AlertDescription>
//                 {error}
//                 <div className="mt-4">
//                   <Button
//                     variant="outline"
//                     onClick={() => router.push("/admin/rfq")}
//                     className="flex items-center gap-2"
//                   >
//                     <ArrowLeft className="h-4 w-4" />
//                     <span>Back to RFQ List</span>
//                   </Button>
//                 </div>
//               </AlertDescription>
//             </Alert>
//           </CardContent>
//         </Card>
//       </div>
//     )
//   if (!rfq) return <div>RFQ not found</div>

//   return (
//     <div className="container mx-auto py-6">
//       {/* Add print styles */}
//       <style>{printStyles}</style>

//       {/* Navigation and action buttons above the card */}
//       <div className="flex justify-between items-center mb-4 no-print">
//         <Button variant="outline" onClick={() => router.back()} className="flex items-center gap-2 ml-4 sm:ml-48">
//           <ArrowLeft className="h-4 w-4" />
//           <span>Back</span>
//         </Button>

//         <div className="flex gap-2 mr-4 sm:mr-48">
//           <Button size="sm" onClick={handlePrint} className="flex items-center gap-2">
//             <Printer className="h-4 w-4" />
//             <span>Print</span>
//           </Button>
//           <Button size="sm" onClick={handleExportPDF} className="flex items-center gap-2">
//             <Download className="h-4 w-4" />
//             <span>Export</span>
//           </Button>
//         </div>
//       </div>

//       <div ref={componentRef}>
//         <Card className="w-full max-w-4xl mx-auto">
//           <CardHeader>
//             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 sm:pb-8 gap-4">
//               {/* Add logo for printing */}
//               <div className="print-only w-full text-center mb-4">
//                 <NextImage src="/npcb_logo.png" alt="Network PCB Logo" width={210} height={64} />
//               </div>

//               <div className="flex flex-col sm:flex-row sm:items-center">
//                 <CardTitle className="text-lg sm:text-xl">RFQ Details</CardTitle>

//                 <Badge variant="outline" className="mt-2 sm:mt-0 sm:mx-8 self-start">
//                   {rfq.status}
//                 </Badge>
//               </div>
//               <div className="flex flex-wrap gap-2 no-print">
//                 <Dialog open={archiveDialogOpen} onOpenChange={setArchiveDialogOpen}>
//                   <DialogTrigger asChild>
//                     <Button size="sm" className="sm:size-default" variant="outline">
//                       <Archive className="h-4 w-4 mr-1 sm:mr-2" />
//                       <span>Archive</span>
//                     </Button>
//                   </DialogTrigger>
//                   <DialogContent>
//                     <DialogHeader>
//                       <DialogTitle>Archive RFQ</DialogTitle>
//                       <DialogDescription>Are you sure you want to archive this RFQ?</DialogDescription>
//                     </DialogHeader>
//                     <DialogFooter>
//                       <Button variant="secondary" onClick={() => setArchiveDialogOpen(false)}>
//                         Cancel
//                       </Button>
//                       <Button variant="destructive" onClick={handleArchiveRFQ} disabled={isProcessing}>
//                         {isProcessing ? "Archiving..." : "Archive"}
//                       </Button>
//                     </DialogFooter>
//                   </DialogContent>
//                 </Dialog>

//                 <Dialog open={trashDialogOpen} onOpenChange={setTrashDialogOpen}>
//                   <DialogTrigger asChild>
//                     <Button size="sm" className="sm:size-default bg-white text-black" variant="outline">
//                       <Trash2 className="h-4 w-4 mr-1 sm:mr-2 " />
//                       <span>Trash</span>
//                     </Button>
//                   </DialogTrigger>
//                   <DialogContent>
//                     <DialogHeader>
//                       <DialogTitle>Move RFQ to Trash</DialogTitle>
//                       <DialogDescription>Are you sure you want to move this RFQ to trash?</DialogDescription>
//                     </DialogHeader>
//                     <DialogFooter>
//                       <Button variant="secondary" onClick={() => setTrashDialogOpen(false)}>
//                         Cancel
//                       </Button>
//                       <Button variant="destructive" onClick={handleTrashRFQ} disabled={isProcessing}>
//                         {isProcessing ? "Move to Trash" : "Move to Trash"}
//                       </Button>
//                     </DialogFooter>
//                   </DialogContent>
//                 </Dialog>
//               </div>
//             </div>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-6">
//               {/* RFQ Information */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//                 <div className="space-y-1 col-span-full">
//                   <Label className="text-sm font-medium">RFQID</Label>
//                   <p className="text-sm break-words">{rfq.id}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Name</Label>
//                   <p className="text-sm break-words">{rfq.name}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Project Name</Label>
//                   <p className="text-sm break-words">{rfq.projectName}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Company</Label>
//                   <p className="text-sm break-words">{rfq.company}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Customer ID</Label>
//                   <p className="text-sm break-words">{rfq.customerId || "N/A"}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Mobile</Label>
//                   <p className="text-sm break-words">{rfq.mobile}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Email</Label>
//                   <p className="text-sm break-words">{rfq.email}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Address</Label>
//                   <p className="text-sm break-words">{rfq.address}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Description</Label>
//                   <p className="text-sm whitespace-pre-wrap break-words">{rfq.description}</p>
//                 </div>

//                 <Separator className="col-span-full" />

//                 {/* Services and Quantity in the same row */}
//                 <div className="col-span-full mt-6">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     {/* Services Section */}
//                     <div>
//                       <h3 className="text-lg font-semibold mb-3">Services</h3>
//                       <div className="">
//                         <p className="text-sm">{rfq.services.map((service) => service.name).join(", ")}</p>
//                       </div>
//                     </div>

//                     {/* Quantity Section */}
//                     <div>
//                       <h3 className="text-lg font-semibold mb-3">Quantity</h3>
//                       <div className="">
//                         <p className="text-sm font-medium">{rfq.quantity}</p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Specifications Section as a table */}
//                 <div className="col-span-full mt-6">
//                   <h3 className="text-lg font-semibold mb-3">Specifications</h3>
//                   {rfq.rfqSpecifications.length > 0 ? (
//                     <div className="overflow-x-auto ">
//                       <table className="w-full border-collapse">
//                         <thead>
//                           <tr className="bg-gray-100">
//                             <th className="text-left py-3 px-4 text-sm font-medium border border-gray-200 rounded-tl-md">
//                               Specification
//                             </th>
//                             <th className="text-left py-3 px-4 text-sm font-medium border border-gray-200 rounded-tr-md">
//                               Value
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {rfq.rfqSpecifications.map((spec, index) => (
//                             <tr key={spec.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
//                               <td className="py-3 px-4 text-sm border border-gray-200">{spec.specification.name}</td>
//                               <td className="py-3 px-4 text-sm border border-gray-200">{spec.value}</td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   ) : (
//                     <p className="text-sm">No specifications available</p>
//                   )}
//                 </div>

//                 {/* Uploaded Files Section */}
//                 <div className="col-span-full mt-6">
//                   <h3 className="text-lg font-semibold mb-3">Uploaded Files</h3>
//                   {rfq.files && rfq.files.length > 0 ? (
//                     <div className="overflow-x-auto bg-gray-50 p-4 rounded-md">
//                       <div className="max-h-[300px] overflow-y-auto">
//                         <table className="w-full">
//                           <thead className="sticky top-0 bg-gray-50 z-10">
//                             <tr>
//                               <th className="text-left py-2 px-4 text-sm font-medium border-b">Filename</th>
//                               <th className="text-left py-2 px-4 text-sm font-medium border-b">Size</th>
//                               <th className="text-left py-2 px-4 text-sm font-medium border-b">Type</th>
//                               <th className="text-left py-2 px-4 text-sm font-medium border-b">Action</th>
//                             </tr>
//                           </thead>
//                           <tbody>
//                             {rfq.files.map((file) => (
//                               <tr key={file.id}>
//                                 <td className="py-2 px-4 text-sm border-b">{file.filename}</td>
//                                 <td className="py-2 px-4 text-sm border-b">{(file.size / 1024).toFixed(2)} KB</td>
//                                 <td className="py-2 px-4 text-sm border-b">{file.mimetype}</td>
//                                 <td className="py-2 px-4 text-sm border-b">
//                                   <a
//                                     href={`https://server.networkpcb.com/upload/download/${rfq.id}/${file.filename}`}
//                                     className="text-blue-600 hover:text-blue-800 hover:underline"
//                                     onClick={(e) => e.stopPropagation()}
//                                     rel="noopener noreferrer"
//                                   >
//                                     Download
//                                   </a>
//                                 </td>
//                               </tr>
//                             ))}
//                           </tbody>
//                         </table>
//                       </div>
//                     </div>
//                   ) : (
//                     <p className="text-sm">No files uploaded</p>
//                   )}
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Created At</Label>
//                   <p className="text-sm break-words">{new Date(rfq.createdAt).toLocaleString()}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Updated At</Label>
//                   <p className="text-sm break-words">{new Date(rfq.updatedAt).toLocaleString()}</p>
//                 </div>
//               </div>

//               <Separator />

//               {/* Uploaded Files */}
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   )
// }










// "use client"

// import { useState, useEffect, useRef } from "react"
// import { useParams, useRouter } from "next/navigation"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { AlertCircle, ArrowLeft } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"
// import { Label } from "@/components/ui/label"
// import { Separator } from "@/components/ui/separator"
// import { Archive, Download, Printer, Trash2 } from "lucide-react"
// import NextImage from "next/image"
// import {
//   Dialog,
//   DialogTrigger,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,
//   DialogFooter,
// } from "@/components/ui/dialog"
// import { toast } from "@/components/ui/toast"
// import { jsPDF } from "jspdf"

// // Update the printStyles variable to be more comprehensive and hide more UI elements
// const printStyles = `
//   @media print {
//     .no-print, 
//     header, 
//     nav, 
//     footer, 
//     button, 
//     .navbar, 
//     .header, 
//     .footer, 
//     .menu-bar,
//     [role="navigation"],
//     [role="banner"],
//     [role="complementary"],
//     .notification-icon,
//     .profile-icon,
//     .user-menu,
//     .action-buttons {
//       display: none !important;
//     }
//     .print-only {
//       display: block !important;
//     }
//     @page {
//       size: A4;
//       margin: 1cm;
//     }
//     body {
//       font-size: 12pt;
//       background-color: white !important;
//       color: black !important;
//     }
//     /* Ensure the content takes full width when printing */
//     .container {
//       width: 100% !important;
//       max-width: 100% !important;
//       padding: 0 !important;
//       margin: 0 !important;
//     }
//     /* Remove shadows and borders that don't print well */
//     .card, .shadow, .border {
//       box-shadow: none !important;
//       border: 1px solid #ddd !important;
//     }
//     /* Hide URL, date and time from the printed page */
//     @page {
//       margin-left: 0.5cm;
//       margin-right: 0.5cm;
//       margin-top: 0.5cm;
//       margin-bottom: 0.5cm;
//     }
//     @page :first {
//       margin-top: 0.5cm;
//     }
//     @page :left {
//       margin-left: 0.5cm;
//       margin-right: 0.5cm;
//     }
//     @page :right {
//       margin-left: 0.5cm;
//       margin-right: 0.5cm;
//     }
//     html {
//       margin: 0;
//       padding: 0;
//     }
//     /* Hide browser-added headers and footers */
//     html {
//       -webkit-print-color-adjust: exact;
//       print-color-adjust: exact;
//     }
//   }
//   .print-only {
//     display: none;
//   }
// `

// interface File {
//   id: string
//   filename: string
//   path: string
//   storageType: string
//   modelType: string
//   modelId: string
//   version: number
//   isActive: boolean
//   metadata: null | any
//   originalname: string
//   mimetype: string
//   size: number
//   createdAt: string
//   updatedAt: string
// }

// interface RFQ {
//   services: { id: string; name: string }[]
//   id: string
//   rfqId: string
//   name: string
//   customerId: string | null
//   createdAt: string
//   projectName: string
//   company: string
//   mobile: string
//   email: string
//   address: string
//   description: string
//   partNumber: string
//   quantity: string
//   newsletter: boolean
//   updatedAt: string
//   deletedAt: string | null
//   createdBy: string | null
//   status: string
//   files: File[]
//   rfqSpecifications: {
//     id: string
//     value: string
//     specificationId: string
//     specification: { id: string; name: string }
//   }[]
// }

// export default function RFQDetails() {
//   const { id } = useParams()
//   const router = useRouter()
//   const [rfq, setRfq] = useState<RFQ | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const componentRef = useRef<HTMLDivElement>(null)
//   const logoRef = useRef<HTMLImageElement | null>(null)

//   const [archiveDialogOpen, setArchiveDialogOpen] = useState(false)
//   const [trashDialogOpen, setTrashDialogOpen] = useState(false)
//   const [isProcessing, setIsProcessing] = useState(false)

//   // Create a ref for the logo image that we'll use for PDF export
//   useEffect(() => {
//     // Create an image element for the logo that we'll keep in memory
//     const img = new window.Image()
//     img.crossOrigin = "anonymous" // Handle CORS
//     img.src = "/npcb_logo.png"
//     img.onload = () => {
//       console.log("Logo image loaded successfully")
//     }
//     img.onerror = (e) => {
//       console.error("Error loading logo image:", e)
//     }
//     logoRef.current = img
//   }, [])

//   // Modify the useEffect hook to handle missing ID and 404 errors better
//   useEffect(() => {
//     const fetchRFQDetails = async () => {
//       try {
//         // Check if ID is available and valid
//         if (!id || id === "") {
//           setError("No RFQ ID provided. Please select an RFQ to view details.")
//           setLoading(false)
//           return
//         }

//         console.log(`Fetching RFQ details for ID: ${id}`)
//         const response = await fetch(`https://server.networkpcb.com/rfq/${id}`)

//         if (response.status === 404) {
//           setError(`RFQ with ID ${id} not found. It may have been deleted or you may not have permission to view it.`)
//           setLoading(false)
//           return
//         }

//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`)
//         }

//         const data = await response.json()
//         console.log("Received data:", JSON.stringify(data, null, 2))

//         if (data?.status === "success" && data.data) {
//           setRfq(data.data)
//         } else {
//           throw new Error("No RFQ data received from the server")
//         }
//       } catch (error) {
//         console.error("Error fetching RFQ details:", error)
//         setError(error instanceof Error ? error.message : "An unexpected error occurred")
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchRFQDetails()
//   }, [id])

//   const createFileTable = (
//     doc: jsPDF,
//     files: any[],
//     startY: number,
//     margin: number,
//     contentWidth: number,
//     pageHeight: number,
//   ) => {
//     let currentY = startY
//     const rowHeight = 10
//     const colWidths = {
//       filename: contentWidth * 0.6,
//       size: contentWidth * 0.2,
//       type: contentWidth * 0.2,
//     }

//     // Table header
//     doc.setFillColor(240, 240, 240)
//     doc.rect(margin, currentY, contentWidth, rowHeight, "F")
//     doc.setFont("helvetica", "bold")
//     doc.setTextColor(0, 0, 0)
//     doc.text("Filename", margin + 2, currentY + 7)
//     doc.text("Size", margin + colWidths.filename + 2, currentY + 7)
//     doc.text("Type", margin + colWidths.filename + colWidths.size + 2, currentY + 7)
//     currentY += rowHeight

//     // Table rows
//     doc.setFont("helvetica", "normal")
//     files.forEach((file: { originalname: any; size: number; mimetype: any }, index: number) => {
//       // Check if we need a new page
//       if (currentY > pageHeight - 20) {
//         doc.addPage()
//         currentY = margin

//         // Repeat the header on the new page
//         doc.setFillColor(240, 240, 240)
//         doc.rect(margin, currentY, contentWidth, rowHeight, "F")
//         doc.setFont("helvetica", "bold")
//         doc.text("Filename", margin + 2, currentY + 7)
//         doc.text("Size", margin + colWidths.filename + 2, currentY + 7)
//         doc.text("Type", margin + colWidths.filename + colWidths.size + 2, currentY + 7)
//         currentY += rowHeight
//         doc.setFont("helvetica", "normal")
//       }

//       // Alternate row colors
//       if (index % 2 === 1) {
//         doc.setFillColor(248, 248, 248)
//         doc.rect(margin, currentY, contentWidth, rowHeight, "F")
//       }

//       // Row content
//       doc.setTextColor(0, 0, 0)

//       // Handle long filenames - use originalname instead of filename
//       const filenameLines = doc.splitTextToSize(file.originalname, colWidths.filename - 4)
//       doc.text(filenameLines, margin + 2, currentY + 7)

//       doc.text(`${(file.size / 1024).toFixed(2)} KB`, margin + colWidths.filename + 2, currentY + 7)
//       doc.text(file.mimetype, margin + colWidths.filename + colWidths.size + 2, currentY + 7)

//       // Adjust row height for multi-line filenames
//       const rowHeightAdjusted = Math.max(rowHeight, filenameLines.length * 5)
//       currentY += rowHeightAdjusted
//     })

//     return currentY
//   }

//   // Replace the entire handleExportPDF function with this improved version:

//   const handleExportPDF = async () => {
//     if (rfq) {
//       try {
//         // Create a new PDF document with A4 size
//         const doc = new jsPDF({
//           orientation: "portrait",
//           unit: "mm",
//           format: "a4",
//         })

//         // Define constants for page layout
//         const pageWidth = 210 // A4 width in mm
//         const pageHeight = 297 // A4 height in mm
//         const margin = 15 // Margin for better spacing
//         const contentWidth = pageWidth - 2 * margin
//         const labelWidth = 30 // Fixed width for labels
//         const valueX = margin + labelWidth + 2 // Position for values with some spacing

//         // Set default font
//         doc.setFont("helvetica")

//         // Start building the PDF
//         let currentY = margin

//         // Add title
//         doc.setFontSize(16)
//         doc.setTextColor(0, 0, 0)
//         doc.text("Request For Quote (RFQ)", pageWidth / 2, currentY, { align: "center" })
//         currentY += 10

//         // Add RFQ ID and date
//         doc.setFontSize(10)
//         doc.text(`RFQ Number: ${rfq.rfqId || rfq.id}`, pageWidth - margin, currentY, { align: "right" })
//         currentY += 5
//         doc.text(`Date: ${new Date(rfq.createdAt).toLocaleDateString()}`, pageWidth - margin, currentY, {
//           align: "right",
//         })
//         currentY += 10

//         // Add horizontal line
//         doc.setDrawColor(200, 200, 200)
//         doc.line(margin, currentY, pageWidth - margin, currentY)
//         currentY += 8

//         // Basic Information section
//         doc.setFontSize(14)
//         doc.setFont("helvetica", "bold")
//         doc.text("Basic Information", margin, currentY)
//         doc.setFont("helvetica", "normal")
//         currentY += 8

//         // Function to add a field with label and value
//         const addField = (label: string | string[], value: string, indent = 0) => {
//           doc.setFontSize(10)
//           doc.setTextColor(80, 80, 80)
//           doc.text(label, margin + indent, currentY)

//           doc.setTextColor(0, 0, 0)

//           // Calculate available width for the value
//           const availableWidth = contentWidth - labelWidth - indent - 5

//           // Handle multi-line text
//           if (value) {
//             const valueLines = doc.splitTextToSize(value.toString(), availableWidth)
//             doc.text(valueLines, valueX + indent, currentY)

//             // Increase Y position based on number of lines
//             currentY += Math.max(valueLines.length * 5, 6)
//           } else {
//             doc.text("N/A", valueX + indent, currentY)
//             currentY += 6
//           }
//         }

//         // Add basic information fields
//         addField("Name:", rfq.name)
//         addField("Company:", rfq.company)
//         addField("Project Name:", rfq.projectName)
//         addField("Email:", rfq.email)
//         addField("Mobile:", rfq.mobile)
//         addField("Customer ID:", rfq.customerId || "N/A")

//         // Add address with proper spacing
//         currentY += 2 // Add a little extra space before address
//         addField("Address:", rfq.address)

//         // Add description with proper spacing
//         currentY += 2 // Add a little extra space before description
//         addField("Description:", rfq.description)

//         currentY += 5 // Add space after basic information section

//         // Add horizontal line
//         doc.setDrawColor(200, 200, 200)
//         doc.line(margin, currentY, pageWidth - margin, currentY)
//         currentY += 8

//         // Services and Quantity section
//         doc.setFontSize(14)
//         doc.setFont("helvetica", "bold")
//         doc.text("Services and Quantity", margin, currentY)
//         doc.setFont("helvetica", "normal")
//         currentY += 8

//         // Add services
//         addField("Services:", rfq.services.map((service) => service.name).join(", "))

//         // Add quantity
//         addField("Quantity:", rfq.quantity)

//         currentY += 5 // Add space after services section

//         // Add horizontal line
//         doc.setDrawColor(200, 200, 200)
//         doc.line(margin, currentY, pageWidth - margin, currentY)
//         currentY += 8

//         // Specifications section
//         doc.setFontSize(14)
//         doc.setFont("helvetica", "bold")
//         doc.text("Specifications", margin, currentY)
//         doc.setFont("helvetica", "normal")
//         currentY += 8

//         if (rfq.rfqSpecifications && rfq.rfqSpecifications.length > 0) {
//           rfq.rfqSpecifications.forEach((spec) => {
//             addField(`${spec.specification.name}:`, spec.value)
//           })
//         } else {
//           doc.setFontSize(10)
//           doc.text("No specifications available", margin, currentY)
//           currentY += 6
//         }

//         currentY += 5 // Add space after specifications section

//         // Check if we need to add a new page for files
//         if (currentY > pageHeight - 50) {
//           doc.addPage()
//           currentY = margin
//         }

//         // Add horizontal line
//         doc.setDrawColor(200, 200, 200)
//         doc.line(margin, currentY, pageWidth - margin, currentY)
//         currentY += 8

//         // Files section
//         doc.setFontSize(14)
//         doc.setFont("helvetica", "bold")
//         doc.text("Uploaded Files", margin, currentY)
//         doc.setFont("helvetica", "normal")
//         currentY += 8

//         if (rfq.files && rfq.files.length > 0) {
//           // Check if we need to add a new page for files if there are many
//           if (rfq.files.length > 5 && currentY > pageHeight - 80) {
//             doc.addPage()
//             currentY = margin

//             // Re-add the section title on the new page
//             doc.setFontSize(14)
//             doc.setFont("helvetica", "bold")
//             doc.text("Uploaded Files", margin, currentY)
//             doc.setFont("helvetica", "normal")
//             currentY += 8
//           }

//           // Create a table of files
//           currentY = createFileTable(doc, rfq.files, currentY, margin, contentWidth, pageHeight)
//         } else {
//           doc.setFontSize(10)
//           doc.text("No files uploaded", margin, currentY)
//           currentY += 6
//         }

//         currentY += 5

//         // Add timestamps at the bottom
//         doc.setFontSize(8)
//         doc.setTextColor(100, 100, 100)
//         doc.text(`Created: ${new Date(rfq.createdAt).toLocaleString()}`, margin, pageHeight - margin)
//         doc.text(`Last Updated: ${new Date(rfq.updatedAt).toLocaleString()}`, pageWidth - margin, pageHeight - margin, {
//           align: "right",
//         })

//         // Save the PDF with a meaningful filename
//         doc.save(`RFQ_${rfq.id}_${rfq.projectName.replace(/\s+/g, "_")}.pdf`)

//         // Show success message
//         toast({
//           title: "Success",
//           description: "PDF exported successfully",
//           variant: "default",
//         })
//       } catch (error) {
//         console.error("Error exporting PDF:", error)
//         toast({
//           title: "Error",
//           description: `Failed to export PDF: ${error instanceof Error ? error.message : "Unknown error"}`,
//           variant: "destructive",
//         })
//       }
//     }
//   }

//   const handlePrint = () => {
//     window.print()
//   }

//   const handleArchiveRFQ = async () => {
//     setIsProcessing(true)
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/archive`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         throw new Error(`Failed to archive RFQ: ${response.statusText}`)
//       }

//       toast({
//         title: "Success",
//         description: "RFQ archived successfully",
//         variant: "default",
//       })
//       setArchiveDialogOpen(false)
//       // Redirect back to RFQ list
//       router.push("/admin/rfq")
//     } catch (error) {
//       console.error("Error archiving RFQ:", error)
//       toast({
//         title: "Error",
//         description: `Failed to archive RFQ: ${error instanceof Error ? error.message : "Unknown error"}`,
//         variant: "destructive",
//       })
//     } finally {
//       setIsProcessing(false)
//     }
//   }

//   const handleTrashRFQ = async () => {
//     setIsProcessing(true)
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/trash`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         throw new Error(`Failed to trash RFQ: ${response.statusText}`)
//       }

//       toast({
//         title: "Success",
//         description: "RFQ moved to trash successfully",
//         variant: "default",
//       })
//       setTrashDialogOpen(false)
//       // Redirect back to RFQ list
//       router.push("/admin/rfq")
//     } catch (error) {
//       console.error("Error trashing RFQ:", error)
//       toast({
//         title: "Error",
//         description: `Failed to trash RFQ: ${error instanceof Error ? error.message : "Unknown error"}`,
//         variant: "destructive",
//       })
//     } finally {
//       setIsProcessing(false)
//     }
//   }

//   // Modify the error display to be more user-friendly
//   if (loading)
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
//           <p className="mt-4">Loading RFQ details...</p>
//         </div>
//       </div>
//     )

//   if (error)
//     return (
//       <div className="container mx-auto py-6">
//         <Card className="w-full max-w-4xl mx-auto">
//           <CardContent className="pt-6">
//             <Alert variant="destructive">
//               <AlertCircle className="h-4 w-4" />
//               <AlertTitle>Error Loading RFQ Details</AlertTitle>
//               <AlertDescription>
//                 {error}
//                 <div className="mt-4">
//                   <Button
//                     variant="outline"
//                     onClick={() => router.push("/admin/rfq")}
//                     className="flex items-center gap-2"
//                   >
//                     <ArrowLeft className="h-4 w-4" />
//                     <span>Back to RFQ List</span>
//                   </Button>
//                 </div>
//               </AlertDescription>
//             </Alert>
//           </CardContent>
//         </Card>
//       </div>
//     )
//   if (!rfq) return <div>RFQ not found</div>

//   return (
//     <div className="container mx-auto py-6">
//       {/* Add print styles */}
//       <style>{printStyles}</style>

//       {/* Navigation and action buttons above the card */}
//       <div className="flex justify-between items-center mb-4 no-print">
//         <Button variant="outline" onClick={() => router.back()} className="flex items-center gap-2 ml-4 sm:ml-48">
//           <ArrowLeft className="h-4 w-4" />
//           <span>Back</span>
//         </Button>

//         <div className="flex gap-2 mr-4 sm:mr-48">
//           <Button size="sm" onClick={handlePrint} className="flex items-center gap-2">
//             <Printer className="h-4 w-4" />
//             <span>Print</span>
//           </Button>
//           <Button size="sm" onClick={handleExportPDF} className="flex items-center gap-2">
//             <Download className="h-4 w-4" />
//             <span>Export</span>
//           </Button>
//         </div>
//       </div>

//       <div ref={componentRef}>
//         <Card className="w-full max-w-4xl mx-auto">
//           <CardHeader>
//             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 sm:pb-8 gap-4">
//               {/* Add logo for printing */}
//               <div className="print-only w-full text-center mb-4">
//                 <NextImage src="/npcb_logo.png" alt="Network PCB Logo" width={210} height={64} />
//               </div>

//               <div className="flex flex-col sm:flex-row sm:items-center">
//                 <CardTitle className="text-lg sm:text-xl">RFQ Details</CardTitle>

//                 <Badge variant="outline" className="mt-2 sm:mt-0 sm:mx-8 self-start">
//                   {rfq.status}
//                 </Badge>
//               </div>
//               <div className="flex flex-wrap gap-2 no-print">
//                 <Dialog open={archiveDialogOpen} onOpenChange={setArchiveDialogOpen}>
//                   <DialogTrigger asChild>
//                     <Button size="sm" className="sm:size-default" variant="outline">
//                       <Archive className="h-4 w-4 mr-1 sm:mr-2" />
//                       <span>Archive</span>
//                     </Button>
//                   </DialogTrigger>
//                   <DialogContent>
//                     <DialogHeader>
//                       <DialogTitle>Archive RFQ</DialogTitle>
//                       <DialogDescription>Are you sure you want to archive this RFQ?</DialogDescription>
//                     </DialogHeader>
//                     <DialogFooter>
//                       <Button variant="secondary" onClick={() => setArchiveDialogOpen(false)}>
//                         Cancel
//                       </Button>
//                       <Button variant="destructive" onClick={handleArchiveRFQ} disabled={isProcessing}>
//                         {isProcessing ? "Archiving..." : "Archive"}
//                       </Button>
//                     </DialogFooter>
//                   </DialogContent>
//                 </Dialog>

//                 <Dialog open={trashDialogOpen} onOpenChange={setTrashDialogOpen}>
//                   <DialogTrigger asChild>
//                     <Button size="sm" className="sm:size-default bg-white text-black" variant="outline">
//                       <Trash2 className="h-4 w-4 mr-1 sm:mr-2 " />
//                       <span>Trash</span>
//                     </Button>
//                   </DialogTrigger>
//                   <DialogContent>
//                     <DialogHeader>
//                       <DialogTitle>Move RFQ to Trash</DialogTitle>
//                       <DialogDescription>Are you sure you want to move this RFQ to trash?</DialogDescription>
//                     </DialogHeader>
//                     <DialogFooter>
//                       <Button variant="secondary" onClick={() => setTrashDialogOpen(false)}>
//                         Cancel
//                       </Button>
//                       <Button variant="destructive" onClick={handleTrashRFQ} disabled={isProcessing}>
//                         {isProcessing ? "Move to Trash" : "Move to Trash"}
//                       </Button>
//                     </DialogFooter>
//                   </DialogContent>
//                 </Dialog>
//               </div>
//             </div>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-6">
//               {/* RFQ Information */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//                 <div className="space-y-1 col-span-full">
//                   <Label className="text-sm font-medium">RFQID</Label>
//                   <p className="text-sm break-words">{rfq.id}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Name</Label>
//                   <p className="text-sm break-words">{rfq.name}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Project Name</Label>
//                   <p className="text-sm break-words">{rfq.projectName}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Company</Label>
//                   <p className="text-sm break-words">{rfq.company}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Customer ID</Label>
//                   <p className="text-sm break-words">{rfq.customerId || "N/A"}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Mobile</Label>
//                   <p className="text-sm break-words">{rfq.mobile}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Email</Label>
//                   <p className="text-sm break-words">{rfq.email}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Address</Label>
//                   <p className="text-sm break-words">{rfq.address}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Description</Label>
//                   <p className="text-sm whitespace-pre-wrap break-words">{rfq.description}</p>
//                 </div>

//                 <Separator className="col-span-full" />

//                 {/* Services and Quantity in the same row */}
//                 <div className="col-span-full mt-6">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     {/* Services Section */}
//                     <div>
//                       <h3 className="text-lg font-semibold mb-3">Services</h3>
//                       <div className="">
//                         <p className="text-sm">{rfq.services.map((service) => service.name).join(", ")}</p>
//                       </div>
//                     </div>

//                     {/* Quantity Section */}
//                     <div>
//                       <h3 className="text-lg font-semibold mb-3">Quantity</h3>
//                       <div className="">
//                         <p className="text-sm font-medium">{rfq.quantity}</p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Specifications Section as a table */}
//                 <div className="col-span-full mt-6">
//                   <h3 className="text-lg font-semibold mb-3">Specifications</h3>
//                   {rfq.rfqSpecifications.length > 0 ? (
//                     <div className="overflow-x-auto ">
//                       <table className="w-full border-collapse">
//                         <thead>
//                           <tr className="bg-gray-100">
//                             <th className="text-left py-3 px-4 text-sm font-medium border border-gray-200 rounded-tl-md">
//                               Specification
//                             </th>
//                             <th className="text-left py-3 px-4 text-sm font-medium border border-gray-200 rounded-tr-md">
//                               Value
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {rfq.rfqSpecifications.map((spec, index) => (
//                             <tr key={spec.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
//                               <td className="py-3 px-4 text-sm border border-gray-200">{spec.specification.name}</td>
//                               <td className="py-3 px-4 text-sm border border-gray-200">{spec.value}</td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   ) : (
//                     <p className="text-sm">No specifications available</p>
//                   )}
//                 </div>

//                 {/* Uploaded Files Section */}
//                 <div className="col-span-full mt-6">
//                   <h3 className="text-lg font-semibold mb-3">Uploaded Files</h3>
//                   {rfq.files && rfq.files.length > 0 ? (
//                     <div className="overflow-x-auto bg-gray-50 p-4 rounded-md">
//                       <div className="max-h-[300px] overflow-y-auto">
//                         <table className="w-full">
//                           <thead className="sticky top-0 bg-gray-50 z-10">
//                             <tr>
//                               <th className="text-left py-2 px-4 text-sm font-medium border-b">Filename</th>
//                               <th className="text-left py-2 px-4 text-sm font-medium border-b">Size</th>
//                               <th className="text-left py-2 px-4 text-sm font-medium border-b">Type</th>
//                               <th className="text-left py-2 px-4 text-sm font-medium border-b">Action</th>
//                             </tr>
//                           </thead>
//                           <tbody>
//                             {rfq.files.map((file) => (
//                               <tr key={file.id}>
//                                 <td className="py-2 px-4 text-sm border-b">{file.originalname}</td>
//                                 <td className="py-2 px-4 text-sm border-b">{(file.size / 1024).toFixed(2)} KB</td>
//                                 <td className="py-2 px-4 text-sm border-b">{file.mimetype}</td>
//                                 <td className="py-2 px-4 text-sm border-b">
//                                   <a
//                                     href={`https://server.networkpcb.com/upload/download/${rfq.id}/${file.filename}`}
//                                     className="text-blue-600 hover:text-blue-800 hover:underline"
//                                     onClick={(e) => e.stopPropagation()}
//                                     rel="noopener noreferrer"
//                                   >
//                                     Download
//                                   </a>
//                                 </td>
//                               </tr>
//                             ))}
//                           </tbody>
//                         </table>
//                       </div>
//                     </div>
//                   ) : (
//                     <p className="text-sm">No files uploaded</p>
//                   )}
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Created At</Label>
//                   <p className="text-sm break-words">{new Date(rfq.createdAt).toLocaleString()}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Updated At</Label>
//                   <p className="text-sm break-words">{new Date(rfq.updatedAt).toLocaleString()}</p>
//                 </div>
//               </div>

//               <Separator />

//               {/* Uploaded Files */}
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   )
// }



















// "use client"

// import { useState, useEffect, useRef } from "react"
// import { useParams, useRouter } from "next/navigation"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { AlertCircle, ArrowLeft } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"
// import { Label } from "@/components/ui/label"
// import { Separator } from "@/components/ui/separator"
// import { Archive, Download, Printer, Trash2 } from "lucide-react"
// import NextImage from "next/image"
// import {
//   Dialog,
//   DialogTrigger,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,
//   DialogFooter,
// } from "@/components/ui/dialog"
// import { useToast } from "@/app/hooks/use-toast"
// import { jsPDF } from "jspdf"

// // Update the printStyles variable to be more comprehensive and hide more UI elements
// const printStyles = `
//   @media print {
//     .no-print, 
//     header, 
//     nav, 
//     footer, 
//     button, 
//     .navbar, 
//     .header, 
//     .footer, 
//     .menu-bar,
//     [role="navigation"],
//     [role="banner"],
//     [role="complementary"],
//     .notification-icon,
//     .profile-icon,
//     .user-menu,
//     .action-buttons {
//       display: none !important;
//     }
//     .print-only {
//       display: block !important;
//     }
//     @page {
//       size: A4;
//       margin: 1cm;
//     }
//     body {
//       font-size: 12pt;
//       background-color: white !important;
//       color: black !important;
//     }
//     /* Ensure the content takes full width when printing */
//     .container {
//       width: 100% !important;
//       max-width: 100% !important;
//       padding: 0 !important;
//       margin: 0 !important;
//     }
//     /* Remove shadows and borders that don't print well */
//     .card, .shadow, .border {
//       box-shadow: none !important;
//       border: 1px solid #ddd !important;
//     }
//     /* Hide URL, date and time from the printed page */
//     @page {
//       margin-left: 0.5cm;
//       margin-right: 0.5cm;
//       margin-top: 0.5cm;
//       margin-bottom: 0.5cm;
//     }
//     @page :first {
//       margin-top: 0.5cm;
//     }
//     @page :left {
//       margin-left: 0.5cm;
//       margin-right: 0.5cm;
//     }
//     @page :right {
//       margin-left: 0.5cm;
//       margin-right: 0.5cm;
//     }
//     html {
//       margin: 0;
//       padding: 0;
//     }
//     /* Hide browser-added headers and footers */
//     html {
//       -webkit-print-color-adjust: exact;
//       print-color-adjust: exact;
//     }
//   }
//   .print-only {
//     display: none;
//   }
// `

// interface File {
//   id: string
//   filename: string
//   path: string
//   storageType: string
//   modelType: string
//   modelId: string
//   version: number
//   isActive: boolean
//   metadata: null | any
//   originalname: string
//   mimetype: string
//   size: number
//   createdAt: string
//   updatedAt: string
// }

// interface RFQ {
//   services: { id: string; name: string }[]
//   id: string
//   rfqId: string
//   name: string
//   customerId: string | null
//   createdAt: string
//   projectName: string
//   company: string
//   mobile: string
//   email: string
//   address: string
//   description: string
//   partNumber: string
//   quantity: string
//   newsletter: boolean
//   updatedAt: string
//   deletedAt: string | null
//   createdBy: string | null
//   status: string
//   files: File[]
//   rfqSpecifications: {
//     id: string
//     value: string
//     specificationId: string
//     specification: { id: string; name: string }
//   }[]
// }

// export default function RFQDetails() {
//   const { id } = useParams()
//   const router = useRouter()
//   const { toast } = useToast()
//   const [rfq, setRfq] = useState<RFQ | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const componentRef = useRef<HTMLDivElement>(null)
//   const logoRef = useRef<HTMLImageElement | null>(null)

//   const [archiveDialogOpen, setArchiveDialogOpen] = useState(false)
//   const [trashDialogOpen, setTrashDialogOpen] = useState(false)
//   const [isProcessing, setIsProcessing] = useState(false)

//   // Create a ref for the logo image that we'll use for PDF export
//   useEffect(() => {
//     // Create an image element for the logo that we'll keep in memory
//     const img = new window.Image()
//     img.crossOrigin = "anonymous" // Handle CORS
//     img.src = "/npcb_logo.png"
//     img.onload = () => {
//       console.log("Logo image loaded successfully")
//     }
//     img.onerror = (e) => {
//       console.error("Error loading logo image:", e)
//     }
//     logoRef.current = img
//   }, [])

//   // Modify the useEffect hook to handle missing ID and 404 errors better
//   useEffect(() => {
//     const fetchRFQDetails = async () => {
//       try {
//         // Check if ID is available and valid
//         if (!id || id === "") {
//           setError("No RFQ ID provided. Please select an RFQ to view details.")
//           setLoading(false)
//           return
//         }

//         console.log(`Fetching RFQ details for ID: ${id}`)
//         const response = await fetch(`https://server.networkpcb.com/rfq/${id}`)

//         if (response.status === 404) {
//           setError(`RFQ with ID ${id} not found. It may have been deleted or you may not have permission to view it.`)
//           setLoading(false)
//           return
//         }

//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`)
//         }

//         const data = await response.json()
//         console.log("Received data:", JSON.stringify(data, null, 2))

//         if (data?.status === "success" && data.data) {
//           setRfq(data.data)
//         } else {
//           throw new Error("No RFQ data received from the server")
//         }
//       } catch (error) {
//         console.error("Error fetching RFQ details:", error)
//         setError(error instanceof Error ? error.message : "An unexpected error occurred")
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchRFQDetails()
//   }, [id])

//   const createFileTable = (
//     doc: jsPDF,
//     files: any[],
//     startY: number,
//     margin: number,
//     contentWidth: number,
//     pageHeight: number,
//   ) => {
//     let currentY = startY
//     const rowHeight = 10
//     const colWidths = {
//       filename: contentWidth * 0.6,
//       size: contentWidth * 0.2,
//       type: contentWidth * 0.2,
//     }

//     // Table header
//     doc.setFillColor(240, 240, 240)
//     doc.rect(margin, currentY, contentWidth, rowHeight, "F")
//     doc.setFont("helvetica", "bold")
//     doc.setTextColor(0, 0, 0)
//     doc.text("Filename", margin + 2, currentY + 7)
//     doc.text("Size", margin + colWidths.filename + 2, currentY + 7)
//     doc.text("Type", margin + colWidths.filename + colWidths.size + 2, currentY + 7)
//     currentY += rowHeight

//     // Table rows
//     doc.setFont("helvetica", "normal")
//     files.forEach((file: { originalname: any; size: number; mimetype: any }, index: number) => {
//       // Check if we need a new page
//       if (currentY > pageHeight - 20) {
//         doc.addPage()
//         currentY = margin

//         // Repeat the header on the new page
//         doc.setFillColor(240, 240, 240)
//         doc.rect(margin, currentY, contentWidth, rowHeight, "F")
//         doc.setFont("helvetica", "bold")
//         doc.text("Filename", margin + 2, currentY + 7)
//         doc.text("Size", margin + colWidths.filename + 2, currentY + 7)
//         doc.text("Type", margin + colWidths.filename + colWidths.size + 2, currentY + 7)
//         currentY += rowHeight
//         doc.setFont("helvetica", "normal")
//       }

//       // Alternate row colors
//       if (index % 2 === 1) {
//         doc.setFillColor(248, 248, 248)
//         doc.rect(margin, currentY, contentWidth, rowHeight, "F")
//       }

//       // Row content
//       doc.setTextColor(0, 0, 0)

//       // Handle long filenames - use originalname instead of filename
//       const filenameLines = doc.splitTextToSize(file.originalname, colWidths.filename - 4)
//       doc.text(filenameLines, margin + 2, currentY + 7)

//       doc.text(`${(file.size / 1024).toFixed(2)} KB`, margin + colWidths.filename + 2, currentY + 7)
//       doc.text(file.mimetype, margin + colWidths.filename + colWidths.size + 2, currentY + 7)

//       // Adjust row height for multi-line filenames
//       const rowHeightAdjusted = Math.max(rowHeight, filenameLines.length * 5)
//       currentY += rowHeightAdjusted
//     })

//     return currentY
//   }

//   // Replace the entire handleExportPDF function with this improved version:

//   const handleExportPDF = async () => {
//     if (rfq) {
//       try {
//         // Create a new PDF document with A4 size
//         const doc = new jsPDF({
//           orientation: "portrait",
//           unit: "mm",
//           format: "a4",
//         })

//         // Define constants for page layout
//         const pageWidth = 210 // A4 width in mm
//         const pageHeight = 297 // A4 height in mm
//         const margin = 15 // Margin for better spacing
//         const contentWidth = pageWidth - 2 * margin
//         const labelWidth = 30 // Fixed width for labels
//         const valueX = margin + labelWidth + 2 // Position for values with some spacing

//         // Set default font
//         doc.setFont("helvetica")

//         // Start building the PDF
//         let currentY = margin

//         // Add title
//         doc.setFontSize(16)
//         doc.setTextColor(0, 0, 0)
//         doc.text("Request For Quote (RFQ)", pageWidth / 2, currentY, { align: "center" })
//         currentY += 10

//         // Add RFQ ID and date
//         doc.setFontSize(10)
//         doc.text(`RFQ Number: ${rfq.rfqId || rfq.id}`, pageWidth - margin, currentY, { align: "right" })
//         currentY += 5
//         doc.text(`Date: ${new Date(rfq.createdAt).toLocaleDateString()}`, pageWidth - margin, currentY, {
//           align: "right",
//         })
//         currentY += 10

//         // Add horizontal line
//         doc.setDrawColor(200, 200, 200)
//         doc.line(margin, currentY, pageWidth - margin, currentY)
//         currentY += 8

//         // Basic Information section
//         doc.setFontSize(14)
//         doc.setFont("helvetica", "bold")
//         doc.text("Basic Information", margin, currentY)
//         doc.setFont("helvetica", "normal")
//         currentY += 8

//         // Function to add a field with label and value
//         const addField = (label: string | string[], value: string, indent = 0) => {
//           doc.setFontSize(10)
//           doc.setTextColor(80, 80, 80)
//           doc.text(label, margin + indent, currentY)

//           doc.setTextColor(0, 0, 0)

//           // Calculate available width for the value
//           const availableWidth = contentWidth - labelWidth - indent - 5

//           // Handle multi-line text
//           if (value) {
//             const valueLines = doc.splitTextToSize(value.toString(), availableWidth)
//             doc.text(valueLines, valueX + indent, currentY)

//             // Increase Y position based on number of lines
//             currentY += Math.max(valueLines.length * 5, 6)
//           } else {
//             doc.text("N/A", valueX + indent, currentY)
//             currentY += 6
//           }
//         }

//         // Add basic information fields
//         addField("Name:", rfq.name)
//         addField("Company:", rfq.company)
//         addField("Project Name:", rfq.projectName)
//         addField("Email:", rfq.email)
//         addField("Mobile:", rfq.mobile)
//         addField("Customer ID:", rfq.customerId || "N/A")

//         // Add address with proper spacing
//         currentY += 2 // Add a little extra space before address
//         addField("Address:", rfq.address)

//         // Add description with proper spacing
//         currentY += 2 // Add a little extra space before description
//         addField("Description:", rfq.description)

//         currentY += 5 // Add space after basic information section

//         // Add horizontal line
//         doc.setDrawColor(200, 200, 200)
//         doc.line(margin, currentY, pageWidth - margin, currentY)
//         currentY += 8

//         // Services and Quantity section
//         doc.setFontSize(14)
//         doc.setFont("helvetica", "bold")
//         doc.text("Services and Quantity", margin, currentY)
//         doc.setFont("helvetica", "normal")
//         currentY += 8

//         // Add services
//         addField("Services:", rfq.services.map((service) => service.name).join(", "))

//         // Add quantity
//         addField("Quantity:", rfq.quantity)

//         currentY += 5 // Add space after services section

//         // Add horizontal line
//         doc.setDrawColor(200, 200, 200)
//         doc.line(margin, currentY, pageWidth - margin, currentY)
//         currentY += 8

//         // Specifications section
//         doc.setFontSize(14)
//         doc.setFont("helvetica", "bold")
//         doc.text("Specifications", margin, currentY)
//         doc.setFont("helvetica", "normal")
//         currentY += 8

//         if (rfq.rfqSpecifications && rfq.rfqSpecifications.length > 0) {
//           rfq.rfqSpecifications.forEach((spec) => {
//             addField(`${spec.specification.name}:`, spec.value)
//           })
//         } else {
//           doc.setFontSize(10)
//           doc.text("No specifications available", margin, currentY)
//           currentY += 6
//         }

//         currentY += 5 // Add space after specifications section

//         // Check if we need to add a new page for files
//         if (currentY > pageHeight - 50) {
//           doc.addPage()
//           currentY = margin
//         }

//         // Add horizontal line
//         doc.setDrawColor(200, 200, 200)
//         doc.line(margin, currentY, pageWidth - margin, currentY)
//         currentY += 8

//         // Files section
//         doc.setFontSize(14)
//         doc.setFont("helvetica", "bold")
//         doc.text("Uploaded Files", margin, currentY)
//         doc.setFont("helvetica", "normal")
//         currentY += 8

//         if (rfq.files && rfq.files.length > 0) {
//           // Check if we need to add a new page for files if there are many
//           if (rfq.files.length > 5 && currentY > pageHeight - 80) {
//             doc.addPage()
//             currentY = margin

//             // Re-add the section title on the new page
//             doc.setFontSize(14)
//             doc.setFont("helvetica", "bold")
//             doc.text("Uploaded Files", margin, currentY)
//             doc.setFont("helvetica", "normal")
//             currentY += 8
//           }

//           // Create a table of files
//           currentY = createFileTable(doc, rfq.files, currentY, margin, contentWidth, pageHeight)
//         } else {
//           doc.setFontSize(10)
//           doc.text("No files uploaded", margin, currentY)
//           currentY += 6
//         }

//         currentY += 5

//         // Add timestamps at the bottom
//         doc.setFontSize(8)
//         doc.setTextColor(100, 100, 100)
//         doc.text(`Created: ${new Date(rfq.createdAt).toLocaleString()}`, margin, pageHeight - margin)
//         doc.text(`Last Updated: ${new Date(rfq.updatedAt).toLocaleString()}`, pageWidth - margin, pageHeight - margin, {
//           align: "right",
//         })

//         // Save the PDF with a meaningful filename
//         doc.save(`RFQ_${rfq.id}_${rfq.projectName.replace(/\s+/g, "_")}.pdf`)

//         // Show success message
//         toast({
//           title: "Success",
//           description: "PDF exported successfully",
//         })
//       } catch (error) {
//         console.error("Error exporting PDF:", error)
//         toast({
//           title: "Error",
//           description: `Failed to export PDF: ${error instanceof Error ? error.message : "Unknown error"}`,
//           variant: "destructive",
//         })
//       }
//     }
//   }

//   const handlePrint = () => {
//     window.print()
//   }

//   const handleArchiveRFQ = async () => {
//     setIsProcessing(true)
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/archive`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         throw new Error(`Failed to archive RFQ: ${response.statusText}`)
//       }

//       toast({
//         title: "Success",
//         description: "RFQ archived successfully",
//       })
//       setArchiveDialogOpen(false)
//       // Redirect back to RFQ list
//       router.push("/admin/rfq")
//     } catch (error) {
//       console.error("Error archiving RFQ:", error)
//       toast({
//         title: "Error",
//         description: `Failed to archive RFQ: ${error instanceof Error ? error.message : "Unknown error"}`,
//         variant: "destructive",
//       })
//     } finally {
//       setIsProcessing(false)
//     }
//   }

//   const handleTrashRFQ = async () => {
//     setIsProcessing(true)
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/trash`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         throw new Error(`Failed to trash RFQ: ${response.statusText}`)
//       }

//       toast({
//         title: "Success",
//         description: "RFQ moved to trash successfully",
//       })
//       setTrashDialogOpen(false)
//       // Redirect back to RFQ list
//       router.push("/admin/rfq")
//     } catch (error) {
//       console.error("Error trashing RFQ:", error)
//       toast({
//         title: "Error",
//         description: `Failed to trash RFQ: ${error instanceof Error ? error.message : "Unknown error"}`,
//         variant: "destructive",
//       })
//     } finally {
//       setIsProcessing(false)
//     }
//   }

//   // Function to handle file download with original filename - FIXED VERSION
//   const handleFileDownload = async (file: File) => {
//     try {
//       toast({
//         title: "Downloading...",
//         description: `Starting download of ${file.originalname}`,
//       })

//       const downloadUrl = `https://server.networkpcb.com/upload/download/${rfq?.id}/${file.filename}`

//       // Fetch the file as blob
//       const response = await fetch(downloadUrl, {
//         method: "GET",
//         headers: {
//           Accept: "*/*",
//         },
//       })

//       if (!response.ok) {
//         throw new Error(`Failed to download file: ${response.status} ${response.statusText}`)
//       }

//       // Get the file as blob
//       const blob = await response.blob()

//       // Create object URL for the blob
//       const blobUrl = window.URL.createObjectURL(blob)

//       // Create a temporary anchor element for download
//       const downloadLink = document.createElement("a")
//       downloadLink.href = blobUrl
//       downloadLink.download = file.originalname // This forces the original filename
//       downloadLink.style.display = "none"

//       // Add to DOM, click, and remove
//       document.body.appendChild(downloadLink)
//       downloadLink.click()
//       document.body.removeChild(downloadLink)

//       // Clean up the blob URL after a short delay
//       setTimeout(() => {
//         window.URL.revokeObjectURL(blobUrl)
//       }, 1000)

//       toast({
//         title: "Success",
//         description: `${file.originalname} downloaded successfully`,
//       })
//     } catch (error) {
//       console.error("Error downloading file:", error)
//       toast({
//         title: "Download Failed",
//         description: `Failed to download ${file.originalname}. ${error instanceof Error ? error.message : "Unknown error"}`,
//         variant: "destructive",
//       })
//     }
//   }

//   // Modify the error display to be more user-friendly
//   if (loading)
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
//           <p className="mt-4">Loading RFQ details...</p>
//         </div>
//       </div>
//     )

//   if (error)
//     return (
//       <div className="container mx-auto py-6">
//         <Card className="w-full max-w-4xl mx-auto">
//           <CardContent className="pt-6">
//             <Alert variant="destructive">
//               <AlertCircle className="h-4 w-4" />
//               <AlertTitle>Error Loading RFQ Details</AlertTitle>
//               <AlertDescription>
//                 {error}
//                 <div className="mt-4">
//                   <Button
//                     variant="outline"
//                     onClick={() => router.push("/admin/rfq")}
//                     className="flex items-center gap-2"
//                   >
//                     <ArrowLeft className="h-4 w-4" />
//                     <span>Back to RFQ List</span>
//                   </Button>
//                 </div>
//               </AlertDescription>
//             </Alert>
//           </CardContent>
//         </Card>
//       </div>
//     )
//   if (!rfq) return <div>RFQ not found</div>

//   return (
//     <div className="container mx-auto py-6">
//       {/* Add print styles */}
//       <style>{printStyles}</style>

//       {/* Navigation and action buttons above the card */}
//       <div className="flex justify-between items-center mb-4 no-print">
//         <Button variant="outline" onClick={() => router.back()} className="flex items-center gap-2 ml-4 sm:ml-48">
//           <ArrowLeft className="h-4 w-4" />
//           <span>Back</span>
//         </Button>

//         <div className="flex gap-2 mr-4 sm:mr-48">
//           <Button size="sm" onClick={handlePrint} className="flex items-center gap-2">
//             <Printer className="h-4 w-4" />
//             <span>Print</span>
//           </Button>
//           <Button size="sm" onClick={handleExportPDF} className="flex items-center gap-2">
//             <Download className="h-4 w-4" />
//             <span>Export</span>
//           </Button>
//         </div>
//       </div>

//       <div ref={componentRef}>
//         <Card className="w-full max-w-4xl mx-auto">
//           <CardHeader>
//             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 sm:pb-8 gap-4">
//               {/* Add logo for printing */}
//               <div className="print-only w-full text-center mb-4">
//                 <NextImage src="/npcb_logo.png" alt="Network PCB Logo" width={210} height={64} />
//               </div>

//               <div className="flex flex-col sm:flex-row sm:items-center">
//                 <CardTitle className="text-lg sm:text-xl">RFQ Details</CardTitle>

//                 <Badge variant="outline" className="mt-2 sm:mt-0 sm:mx-8 self-start">
//                   {rfq.status}
//                 </Badge>
//               </div>
//               <div className="flex flex-wrap gap-2 no-print">
//                 <Dialog open={archiveDialogOpen} onOpenChange={setArchiveDialogOpen}>
//                   <DialogTrigger asChild>
//                     <Button size="sm" className="sm:size-default" variant="outline">
//                       <Archive className="h-4 w-4 mr-1 sm:mr-2" />
//                       <span>Archive</span>
//                     </Button>
//                   </DialogTrigger>
//                   <DialogContent>
//                     <DialogHeader>
//                       <DialogTitle>Archive RFQ</DialogTitle>
//                       <DialogDescription>Are you sure you want to archive this RFQ?</DialogDescription>
//                     </DialogHeader>
//                     <DialogFooter>
//                       <Button variant="secondary" onClick={() => setArchiveDialogOpen(false)}>
//                         Cancel
//                       </Button>
//                       <Button variant="destructive" onClick={handleArchiveRFQ} disabled={isProcessing}>
//                         {isProcessing ? "Archiving..." : "Archive"}
//                       </Button>
//                     </DialogFooter>
//                   </DialogContent>
//                 </Dialog>

//                 <Dialog open={trashDialogOpen} onOpenChange={setTrashDialogOpen}>
//                   <DialogTrigger asChild>
//                     <Button size="sm" className="sm:size-default bg-white text-black" variant="outline">
//                       <Trash2 className="h-4 w-4 mr-1 sm:mr-2 " />
//                       <span>Trash</span>
//                     </Button>
//                   </DialogTrigger>
//                   <DialogContent>
//                     <DialogHeader>
//                       <DialogTitle>Move RFQ to Trash</DialogTitle>
//                       <DialogDescription>Are you sure you want to move this RFQ to trash?</DialogDescription>
//                     </DialogHeader>
//                     <DialogFooter>
//                       <Button variant="secondary" onClick={() => setTrashDialogOpen(false)}>
//                         Cancel
//                       </Button>
//                       <Button variant="destructive" onClick={handleTrashRFQ} disabled={isProcessing}>
//                         {isProcessing ? "Move to Trash" : "Move to Trash"}
//                       </Button>
//                     </DialogFooter>
//                   </DialogContent>
//                 </Dialog>
//               </div>
//             </div>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-6">
//               {/* RFQ Information */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//                 <div className="space-y-1 col-span-full">
//                   <Label className="text-sm font-medium">RFQID</Label>
//                   <p className="text-sm break-words">{rfq.id}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Name</Label>
//                   <p className="text-sm break-words">{rfq.name}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Project Name</Label>
//                   <p className="text-sm break-words">{rfq.projectName}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Company</Label>
//                   <p className="text-sm break-words">{rfq.company}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Customer ID</Label>
//                   <p className="text-sm break-words">{rfq.customerId || "N/A"}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Mobile</Label>
//                   <p className="text-sm break-words">{rfq.mobile}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Email</Label>
//                   <p className="text-sm break-words">{rfq.email}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Address</Label>
//                   <p className="text-sm break-words">{rfq.address}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Description</Label>
//                   <p className="text-sm whitespace-pre-wrap break-words">{rfq.description}</p>
//                 </div>

//                 <Separator className="col-span-full" />

//                 {/* Services and Quantity in the same row */}
//                 <div className="col-span-full mt-6">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     {/* Services Section */}
//                     <div>
//                       <h3 className="text-lg font-semibold mb-3">Services</h3>
//                       <div className="">
//                         <p className="text-sm">{rfq.services.map((service) => service.name).join(", ")}</p>
//                       </div>
//                     </div>

//                     {/* Quantity Section */}
//                     <div>
//                       <h3 className="text-lg font-semibold mb-3">Quantity</h3>
//                       <div className="">
//                         <p className="text-sm font-medium">{rfq.quantity}</p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Specifications Section as a table */}
//                 <div className="col-span-full mt-6">
//                   <h3 className="text-lg font-semibold mb-3">Specifications</h3>
//                   {rfq.rfqSpecifications.length > 0 ? (
//                     <div className="overflow-x-auto ">
//                       <table className="w-full border-collapse">
//                         <thead>
//                           <tr className="bg-gray-100">
//                             <th className="text-left py-3 px-4 text-sm font-medium border border-gray-200 rounded-tl-md">
//                               Specification
//                             </th>
//                             <th className="text-left py-3 px-4 text-sm font-medium border border-gray-200 rounded-tr-md">
//                               Value
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {rfq.rfqSpecifications.map((spec, index) => (
//                             <tr key={spec.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
//                               <td className="py-3 px-4 text-sm border border-gray-200">{spec.specification.name}</td>
//                               <td className="py-3 px-4 text-sm border border-gray-200">{spec.value}</td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   ) : (
//                     <p className="text-sm">No specifications available</p>
//                   )}
//                 </div>

//                 {/* Uploaded Files Section */}
//                 <div className="col-span-full mt-6">
//                   <h3 className="text-lg font-semibold mb-3">Uploaded Files</h3>
//                   {rfq.files && rfq.files.length > 0 ? (
//                     <div className="overflow-x-auto bg-gray-50 p-4 rounded-md">
//                       <div className="max-h-[300px] overflow-y-auto">
//                         <table className="w-full">
//                           <thead className="sticky top-0 bg-gray-50 z-10">
//                             <tr>
//                               <th className="text-left py-2 px-4 text-sm font-medium border-b">Filename</th>
//                               <th className="text-left py-2 px-4 text-sm font-medium border-b">Size</th>
//                               <th className="text-left py-2 px-4 text-sm font-medium border-b">Type</th>
//                               <th className="text-left py-2 px-4 text-sm font-medium border-b">Action</th>
//                             </tr>
//                           </thead>
//                           <tbody>
//                             {rfq.files.map((file) => (
//                               <tr key={file.id}>
//                                 <td className="py-2 px-4 text-sm border-b">{file.originalname}</td>
//                                 <td className="py-2 px-4 text-sm border-b">{(file.size / 1024).toFixed(2)} KB</td>
//                                 <td className="py-2 px-4 text-sm border-b">{file.mimetype}</td>
//                                 <td className="py-2 px-4 text-sm border-b">
//                                   <button
//                                     onClick={() => handleFileDownload(file)}
//                                     className="text-blue-600 hover:text-blue-800 hover:underline cursor-pointer"
//                                   >
//                                     Download
//                                   </button>
//                                 </td>
//                               </tr>
//                             ))}
//                           </tbody>
//                         </table>
//                       </div>
//                     </div>
//                   ) : (
//                     <p className="text-sm">No files uploaded</p>
//                   )}
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Created At</Label>
//                   <p className="text-sm break-words">{new Date(rfq.createdAt).toLocaleString()}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Updated At</Label>
//                   <p className="text-sm break-words">{new Date(rfq.updatedAt).toLocaleString()}</p>
//                 </div>
//               </div>

//               <Separator />

//               {/* Uploaded Files */}
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   )
// }













"use client"

import { useState, useEffect, useRef } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Archive, Download, Printer, Trash2 } from "lucide-react"
import NextImage from "next/image"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { useToast } from "@/app/hooks/use-toast"
import { jsPDF } from "jspdf"

// Update the printStyles variable to be more comprehensive and hide more UI elements
const printStyles = `
  @media print {
    .no-print, 
    header, 
    nav, 
    footer, 
    button, 
    .navbar, 
    .header, 
    .footer, 
    .menu-bar,
    [role="navigation"],
    [role="banner"],
    [role="complementary"],
    .notification-icon,
    .profile-icon,
    .user-menu,
    .action-buttons {
      display: none !important;
    }
    .print-only {
      display: block !important;
    }
    @page {
      size: A4;
      margin: 1cm;
    }
    body {
      font-size: 12pt;
      background-color: white !important;
      color: black !important;
    }
    /* Ensure the content takes full width when printing */
    .container {
      width: 100% !important;
      max-width: 100% !important;
      padding: 0 !important;
      margin: 0 !important;
    }
    /* Remove shadows and borders that don't print well */
    .card, .shadow, .border {
      box-shadow: none !important;
      border: 1px solid #ddd !important;
    }
    /* Hide URL, date and time from the printed page */
    @page {
      margin-left: 0.5cm;
      margin-right: 0.5cm;
      margin-top: 0.5cm;
      margin-bottom: 0.5cm;
    }
    @page :first {
      margin-top: 0.5cm;
    }
    @page :left {
      margin-left: 0.5cm;
      margin-right: 0.5cm;
    }
    @page :right {
      margin-left: 0.5cm;
      margin-right: 0.5cm;
    }
    html {
      margin: 0;
      padding: 0;
    }
    /* Hide browser-added headers and footers */
    html {
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
  }
  .print-only {
    display: none;
  }
`

interface File {
  id: string
  filename: string
  path: string
  storageType: string
  modelType: string
  modelId: string
  version: number
  isActive: boolean
  metadata: null | any
  originalname: string
  mimetype: string
  size: number
  createdAt: string
  updatedAt: string
}

interface RFQ {
  services: { id: string; name: string }[]
  id: string
  rfqId: string
  name: string
  customerId: string | null
  createdAt: string
  projectName: string
  company: string
  mobile: string
  email: string
  address: string
  description: string
  partNumber: string
  quantity: string
  newsletter: boolean
  updatedAt: string
  deletedAt: string | null
  createdBy: string | null
  status: string
  files: File[]
  rfqSpecifications: {
    id: string
    value: string
    specificationId: string
    specification: { id: string; name: string }
  }[]
}

export default function RFQDetails() {
  const { id } = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [rfq, setRfq] = useState<RFQ | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const componentRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLImageElement | null>(null)

  const [archiveDialogOpen, setArchiveDialogOpen] = useState(false)
  const [trashDialogOpen, setTrashDialogOpen] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  // Create a ref for the logo image that we'll use for PDF export
  useEffect(() => {
    // Create an image element for the logo that we'll keep in memory
    const img = new window.Image()
    img.crossOrigin = "anonymous" // Handle CORS
    img.src = "/npcb_logo.png"
    img.onload = () => {
      console.log("Logo image loaded successfully")
    }
    img.onerror = (e) => {
      console.error("Error loading logo image:", e)
    }
    logoRef.current = img
  }, [])

  // Modify the useEffect hook to handle missing ID and 404 errors better
  useEffect(() => {
    const fetchRFQDetails = async () => {
      try {
        // Check if ID is available and valid
        if (!id || id === "") {
          setError("No RFQ ID provided. Please select an RFQ to view details.")
          setLoading(false)
          return
        }

        console.log(`Fetching RFQ details for ID: ${id}`)
        const response = await fetch(`https://server.networkpcb.com/rfq/${id}`)

        if (response.status === 404) {
          setError(`RFQ with ID ${id} not found. It may have been deleted or you may not have permission to view it.`)
          setLoading(false)
          return
        }

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const data = await response.json()
        console.log("Received data:", JSON.stringify(data, null, 2))

        if (data?.status === "success" && data.data) {
          setRfq(data.data)
        } else {
          throw new Error("No RFQ data received from the server")
        }
      } catch (error) {
        console.error("Error fetching RFQ details:", error)
        setError(error instanceof Error ? error.message : "An unexpected error occurred")
      } finally {
        setLoading(false)
      }
    }

    fetchRFQDetails()
  }, [id])

  const createFileTable = (
    doc: jsPDF,
    files: any[],
    startY: number,
    margin: number,
    contentWidth: number,
    pageHeight: number,
  ) => {
    let currentY = startY
    const rowHeight = 10
    const colWidths = {
      filename: contentWidth * 0.6,
      size: contentWidth * 0.2,
      type: contentWidth * 0.2,
    }

    // Table header
    doc.setFillColor(240, 240, 240)
    doc.rect(margin, currentY, contentWidth, rowHeight, "F")
    doc.setFont("helvetica", "bold")
    doc.setTextColor(0, 0, 0)
    doc.text("Filename", margin + 2, currentY + 7)
    doc.text("Size", margin + colWidths.filename + 2, currentY + 7)
    doc.text("Type", margin + colWidths.filename + colWidths.size + 2, currentY + 7)
    currentY += rowHeight

    // Table rows
    doc.setFont("helvetica", "normal")
    files.forEach((file: { originalname: any; size: number; mimetype: any }, index: number) => {
      // Check if we need a new page
      if (currentY > pageHeight - 20) {
        doc.addPage()
        currentY = margin

        // Repeat the header on the new page
        doc.setFillColor(240, 240, 240)
        doc.rect(margin, currentY, contentWidth, rowHeight, "F")
        doc.setFont("helvetica", "bold")
        doc.text("Filename", margin + 2, currentY + 7)
        doc.text("Size", margin + colWidths.filename + 2, currentY + 7)
        doc.text("Type", margin + colWidths.filename + colWidths.size + 2, currentY + 7)
        currentY += rowHeight
        doc.setFont("helvetica", "normal")
      }

      // Alternate row colors
      if (index % 2 === 1) {
        doc.setFillColor(248, 248, 248)
        doc.rect(margin, currentY, contentWidth, rowHeight, "F")
      }

      // Row content
      doc.setTextColor(0, 0, 0)

      // Handle long filenames - use originalname instead of filename
      const filenameLines = doc.splitTextToSize(file.originalname, colWidths.filename - 4)
      doc.text(filenameLines, margin + 2, currentY + 7)

      doc.text(`${(file.size / 1024).toFixed(2)} KB`, margin + colWidths.filename + 2, currentY + 7)
      doc.text(file.mimetype, margin + colWidths.filename + colWidths.size + 2, currentY + 7)

      // Adjust row height for multi-line filenames
      const rowHeightAdjusted = Math.max(rowHeight, filenameLines.length * 5)
      currentY += rowHeightAdjusted
    })

    return currentY
  }

  // Replace the entire handleExportPDF function with this improved version:

  const handleExportPDF = async () => {
    if (rfq) {
      try {
        // Create a new PDF document with A4 size
        const doc = new jsPDF({
          orientation: "portrait",
          unit: "mm",
          format: "a4",
        })

        // Define constants for page layout
        const pageWidth = 210 // A4 width in mm
        const pageHeight = 297 // A4 height in mm
        const margin = 15 // Margin for better spacing
        const contentWidth = pageWidth - 2 * margin
        const labelWidth = 30 // Fixed width for labels
        const valueX = margin + labelWidth + 2 // Position for values with some spacing

        // Set default font
        doc.setFont("helvetica")

        // Start building the PDF
        let currentY = margin

        // Add title
        doc.setFontSize(16)
        doc.setTextColor(0, 0, 0)
        doc.text("Request For Quote (RFQ)", pageWidth / 2, currentY, { align: "center" })
        currentY += 10

        // Add RFQ ID and date
        doc.setFontSize(10)
        doc.text(`RFQ Number: ${rfq.rfqId || rfq.id}`, pageWidth - margin, currentY, { align: "right" })
        currentY += 5
        doc.text(`Date: ${new Date(rfq.createdAt).toLocaleDateString()}`, pageWidth - margin, currentY, {
          align: "right",
        })
        currentY += 10

        // Add horizontal line
        doc.setDrawColor(200, 200, 200)
        doc.line(margin, currentY, pageWidth - margin, currentY)
        currentY += 8

        // Basic Information section
        doc.setFontSize(14)
        doc.setFont("helvetica", "bold")
        doc.text("Basic Information", margin, currentY)
        doc.setFont("helvetica", "normal")
        currentY += 8

        // Function to add a field with label and value
        const addField = (label: string | string[], value: string, indent = 0) => {
          doc.setFontSize(10)
          doc.setTextColor(80, 80, 80)
          doc.text(label, margin + indent, currentY)

          doc.setTextColor(0, 0, 0)

          // Calculate available width for the value
          const availableWidth = contentWidth - labelWidth - indent - 5

          // Handle multi-line text
          if (value) {
            const valueLines = doc.splitTextToSize(value.toString(), availableWidth)
            doc.text(valueLines, valueX + indent, currentY)

            // Increase Y position based on number of lines
            currentY += Math.max(valueLines.length * 5, 6)
          } else {
            doc.text("N/A", valueX + indent, currentY)
            currentY += 6
          }
        }

        // Add basic information fields
        addField("Name:", rfq.name)
        addField("Company:", rfq.company)
        addField("Project Name:", rfq.projectName)
        addField("Email:", rfq.email)
        addField("Mobile:", rfq.mobile)
        addField("Customer ID:", rfq.customerId || "N/A")

        // Add address with proper spacing
        currentY += 2 // Add a little extra space before address
        addField("Address:", rfq.address)

        // Add description with proper spacing
        currentY += 2 // Add a little extra space before description
        addField("Description:", rfq.description)

        currentY += 5 // Add space after basic information section

        // Add horizontal line
        doc.setDrawColor(200, 200, 200)
        doc.line(margin, currentY, pageWidth - margin, currentY)
        currentY += 8

        // Services and Quantity section
        doc.setFontSize(14)
        doc.setFont("helvetica", "bold")
        doc.text("Services and Quantity", margin, currentY)
        doc.setFont("helvetica", "normal")
        currentY += 8

        // Add services
        addField("Services:", rfq.services.map((service) => service.name).join(", "))

        // Add quantity
        addField("Quantity:", rfq.quantity)

        currentY += 5 // Add space after services section

        // Add horizontal line
        doc.setDrawColor(200, 200, 200)
        doc.line(margin, currentY, pageWidth - margin, currentY)
        currentY += 8

        // Specifications section
        doc.setFontSize(14)
        doc.setFont("helvetica", "bold")
        doc.text("Specifications", margin, currentY)
        doc.setFont("helvetica", "normal")
        currentY += 8

        if (rfq.rfqSpecifications && rfq.rfqSpecifications.length > 0) {
          rfq.rfqSpecifications.forEach((spec) => {
            addField(`${spec.specification.name}:`, spec.value)
          })
        } else {
          doc.setFontSize(10)
          doc.text("No specifications available", margin, currentY)
          currentY += 6
        }

        currentY += 5 // Add space after specifications section

        // Check if we need to add a new page for files
        if (currentY > pageHeight - 50) {
          doc.addPage()
          currentY = margin
        }

        // Add horizontal line
        doc.setDrawColor(200, 200, 200)
        doc.line(margin, currentY, pageWidth - margin, currentY)
        currentY += 8

        // Files section
        doc.setFontSize(14)
        doc.setFont("helvetica", "bold")
        doc.text("Uploaded Files", margin, currentY)
        doc.setFont("helvetica", "normal")
        currentY += 8

        if (rfq.files && rfq.files.length > 0) {
          // Check if we need to add a new page for files if there are many
          if (rfq.files.length > 5 && currentY > pageHeight - 80) {
            doc.addPage()
            currentY = margin

            // Re-add the section title on the new page
            doc.setFontSize(14)
            doc.setFont("helvetica", "bold")
            doc.text("Uploaded Files", margin, currentY)
            doc.setFont("helvetica", "normal")
            currentY += 8
          }

          // Create a table of files
          currentY = createFileTable(doc, rfq.files, currentY, margin, contentWidth, pageHeight)
        } else {
          doc.setFontSize(10)
          doc.text("No files uploaded", margin, currentY)
          currentY += 6
        }

        currentY += 5

        // Add timestamps at the bottom
        doc.setFontSize(8)
        doc.setTextColor(100, 100, 100)
        doc.text(`Created: ${new Date(rfq.createdAt).toLocaleString()}`, margin, pageHeight - margin)
        doc.text(`Last Updated: ${new Date(rfq.updatedAt).toLocaleString()}`, pageWidth - margin, pageHeight - margin, {
          align: "right",
        })

        // Save the PDF with a meaningful filename
        doc.save(`RFQ_${rfq.id}_${rfq.projectName.replace(/\s+/g, "_")}.pdf`)

        // Show success message
        toast({
          title: "Success",
          description: "PDF exported successfully",
        })
      } catch (error) {
        console.error("Error exporting PDF:", error)
        toast({
          title: "Error",
          description: `Failed to export PDF: ${error instanceof Error ? error.message : "Unknown error"}`,
          variant: "destructive",
        })
      }
    }
  }

  const handlePrint = () => {
    window.print()
  }

  const handleArchiveRFQ = async () => {
    setIsProcessing(true)
    try {
      const response = await fetch(`https://server.networkpcb.com/rfq/${id}/archive`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new Error(`Failed to archive RFQ: ${response.statusText}`)
      }

      toast({
        title: "Success",
        description: "RFQ archived successfully",
      })
      setArchiveDialogOpen(false)
      // Redirect back to RFQ list
      router.push("/admin/rfq")
    } catch (error) {
      console.error("Error archiving RFQ:", error)
      toast({
        title: "Error",
        description: `Failed to archive RFQ: ${error instanceof Error ? error.message : "Unknown error"}`,
        variant: "destructive",
      })
    } finally {
      setIsProcessing(false)
    }
  }

  const handleTrashRFQ = async () => {
    setIsProcessing(true)
    try {
      const response = await fetch(`https://server.networkpcb.com/rfq/${id}/trash`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new Error(`Failed to trash RFQ: ${response.statusText}`)
      }

      toast({
        title: "Success",
        description: "RFQ moved to trash successfully",
      })
      setTrashDialogOpen(false)
      // Redirect back to RFQ list
      router.push("/admin/rfq")
    } catch (error) {
      console.error("Error trashing RFQ:", error)
      toast({
        title: "Error",
        description: `Failed to trash RFQ: ${error instanceof Error ? error.message : "Unknown error"}`,
        variant: "destructive",
      })
    } finally {
      setIsProcessing(false)
    }
  }

  // Function to handle file download with original filename - FIXED VERSION
  const handleFileDownload = (file: File) => {
    try {
      toast({
        title: "Downloading...",
        description: `Starting download of ${file.originalname}`,
      })

      const downloadUrl = `https://server.networkpcb.com/upload/download/${rfq?.id}/${file.filename}`

      // Create a temporary anchor element for direct download
      const downloadLink = document.createElement("a")
      downloadLink.href = downloadUrl
      downloadLink.download = file.originalname // Use original filename
      downloadLink.style.display = "none"
      downloadLink.target = "_blank" // Open in new tab as fallback

      // Add to DOM, click, and remove
      document.body.appendChild(downloadLink)
      downloadLink.click()
      document.body.removeChild(downloadLink)

      toast({
        title: "Success",
        description: `${file.originalname} download started`,
      })
    } catch (error) {
      console.error("Error downloading file:", error)
      toast({
        title: "Download Failed",
        description: `Failed to download ${file.originalname}. ${error instanceof Error ? error.message : "Unknown error"}`,
        variant: "destructive",
      })

      // Fallback to opening in new window
      window.open(`https://server.networkpcb.com/upload/download/${rfq?.id}/${file.filename}`, "_blank")
    }
  }

  // Modify the error display to be more user-friendly
  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4">Loading RFQ details...</p>
        </div>
      </div>
    )

  if (error)
    return (
      <div className="container mx-auto py-6">
        <Card className="w-full max-w-4xl mx-auto">
          <CardContent className="pt-6">
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error Loading RFQ Details</AlertTitle>
              <AlertDescription>
                {error}
                <div className="mt-4">
                  <Button
                    variant="outline"
                    onClick={() => router.push("/admin/rfq")}
                    className="flex items-center gap-2"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back to RFQ List</span>
                  </Button>
                </div>
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>
    )
  if (!rfq) return <div>RFQ not found</div>

  return (
    <div className="container mx-auto py-6">
      {/* Add print styles */}
      <style>{printStyles}</style>

      {/* Navigation and action buttons above the card */}
      <div className="flex justify-between items-center mb-4 no-print">
        <Button variant="outline" onClick={() => router.back()} className="flex items-center gap-2 ml-4 sm:ml-48">
          <ArrowLeft className="h-4 w-4" />
          <span>Back</span>
        </Button>

        <div className="flex gap-2 mr-4 sm:mr-48">
          <Button size="sm" onClick={handlePrint} className="flex items-center gap-2">
            <Printer className="h-4 w-4" />
            <span>Print</span>
          </Button>
          <Button size="sm" onClick={handleExportPDF} className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            <span>Export</span>
          </Button>
        </div>
      </div>

      <div ref={componentRef}>
        <Card className="w-full max-w-4xl mx-auto">
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 sm:pb-8 gap-4">
              {/* Add logo for printing */}
              <div className="print-only w-full text-center mb-4">
                <NextImage src="/npcb_logo.png" alt="Network PCB Logo" width={210} height={64} />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center">
                <CardTitle className="text-lg sm:text-xl">RFQ Details</CardTitle>

                <Badge variant="outline" className="mt-2 sm:mt-0 sm:mx-8 self-start">
                  {rfq.status}
                </Badge>
              </div>
              <div className="flex flex-wrap gap-2 no-print">
                <Dialog open={archiveDialogOpen} onOpenChange={setArchiveDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="sm:size-default" variant="outline">
                      <Archive className="h-4 w-4 mr-1 sm:mr-2" />
                      <span>Archive</span>
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Archive RFQ</DialogTitle>
                      <DialogDescription>Are you sure you want to archive this RFQ?</DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                      <Button variant="secondary" onClick={() => setArchiveDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button variant="destructive" onClick={handleArchiveRFQ} disabled={isProcessing}>
                        {isProcessing ? "Archiving..." : "Archive"}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <Dialog open={trashDialogOpen} onOpenChange={setTrashDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="sm:size-default bg-white text-black" variant="outline">
                      <Trash2 className="h-4 w-4 mr-1 sm:mr-2 " />
                      <span>Trash</span>
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Move RFQ to Trash</DialogTitle>
                      <DialogDescription>Are you sure you want to move this RFQ to trash?</DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                      <Button variant="secondary" onClick={() => setTrashDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button variant="destructive" onClick={handleTrashRFQ} disabled={isProcessing}>
                        {isProcessing ? "Move to Trash" : "Move to Trash"}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* RFQ Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <div className="space-y-1 col-span-full">
                  <Label className="text-sm font-medium">RFQID</Label>
                  <p className="text-sm break-words">{rfq.id}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Name</Label>
                  <p className="text-sm break-words">{rfq.name}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Project Name</Label>
                  <p className="text-sm break-words">{rfq.projectName}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Company</Label>
                  <p className="text-sm break-words">{rfq.company}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Customer ID</Label>
                  <p className="text-sm break-words">{rfq.customerId || "N/A"}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Mobile</Label>
                  <p className="text-sm break-words">{rfq.mobile}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Email</Label>
                  <p className="text-sm break-words">{rfq.email}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Address</Label>
                  <p className="text-sm break-words">{rfq.address}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Description</Label>
                  <p className="text-sm whitespace-pre-wrap break-words">{rfq.description}</p>
                </div>

                <Separator className="col-span-full" />

                {/* Services and Quantity in the same row */}
                <div className="col-span-full mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Services Section */}
                    <div>
                      <h3 className="text-lg font-semibold mb-3">Services</h3>
                      <div className="">
                        <p className="text-sm">{rfq.services.map((service) => service.name).join(", ")}</p>
                      </div>
                    </div>

                    {/* Quantity Section */}
                    <div>
                      <h3 className="text-lg font-semibold mb-3">Quantity</h3>
                      <div className="">
                        <p className="text-sm font-medium">{rfq.quantity}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Specifications Section as a table */}
                <div className="col-span-full mt-6">
                  <h3 className="text-lg font-semibold mb-3">Specifications</h3>
                  {rfq.rfqSpecifications.length > 0 ? (
                    <div className="overflow-x-auto ">
                      <table className="w-full border-collapse">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="text-left py-3 px-4 text-sm font-medium border border-gray-200 rounded-tl-md">
                              Specification
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium border border-gray-200 rounded-tr-md">
                              Value
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {rfq.rfqSpecifications.map((spec, index) => (
                            <tr key={spec.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                              <td className="py-3 px-4 text-sm border border-gray-200">{spec.specification.name}</td>
                              <td className="py-3 px-4 text-sm border border-gray-200">{spec.value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-sm">No specifications available</p>
                  )}
                </div>

                {/* Uploaded Files Section */}
                <div className="col-span-full mt-6">
                  <h3 className="text-lg font-semibold mb-3">Uploaded Files</h3>
                  {rfq.files && rfq.files.length > 0 ? (
                    <div className="overflow-x-auto bg-gray-50 p-4 rounded-md">
                      <div className="max-h-[300px] overflow-y-auto">
                        <table className="w-full">
                          <thead className="sticky top-0 bg-gray-50 z-10">
                            <tr>
                              <th className="text-left py-2 px-4 text-sm font-medium border-b">Filename</th>
                              <th className="text-left py-2 px-4 text-sm font-medium border-b">Size</th>
                              <th className="text-left py-2 px-4 text-sm font-medium border-b">Type</th>
                              <th className="text-left py-2 px-4 text-sm font-medium border-b">Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {rfq.files.map((file) => (
                              <tr key={file.id}>
                                <td className="py-2 px-4 text-sm border-b">{file.originalname}</td>
                                <td className="py-2 px-4 text-sm border-b">{(file.size / 1024).toFixed(2)} KB</td>
                                <td className="py-2 px-4 text-sm border-b">{file.mimetype}</td>
                                <td className="py-2 px-4 text-sm border-b">
                                  <button
                                    onClick={() => handleFileDownload(file)}
                                    className="text-blue-600 hover:text-blue-800 hover:underline cursor-pointer"
                                  >
                                    Download
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm">No files uploaded</p>
                  )}
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Created At</Label>
                  <p className="text-sm break-words">{new Date(rfq.createdAt).toLocaleString()}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Updated At</Label>
                  <p className="text-sm break-words">{new Date(rfq.updatedAt).toLocaleString()}</p>
                </div>
              </div>

              <Separator />

              {/* Uploaded Files */}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
