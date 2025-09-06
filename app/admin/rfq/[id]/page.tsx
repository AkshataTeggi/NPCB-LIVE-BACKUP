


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
