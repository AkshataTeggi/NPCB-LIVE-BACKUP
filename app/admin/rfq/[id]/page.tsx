
"use client"

import { useState, useEffect, useRef } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle, Download, Printer, ArrowLeft, Archive, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { jsPDF } from "jspdf"
import { toast } from "@/components/ui/toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import autoTable from "jspdf-autotable"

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
  const [rfq, setRfq] = useState<RFQ | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const componentRef = useRef<HTMLDivElement>(null)

  // Add state variables for dialog visibility
  const [archiveDialogOpen, setArchiveDialogOpen] = useState(false)
  const [trashDialogOpen, setTrashDialogOpen] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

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

  // Modify the addField function to ensure field labels and values stay together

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
        const margin = 10 // Margin on each side
        const footerMargin = 15 // Margin for footer
        const contentWidth = pageWidth - 2 * margin
        const leftColumnX = margin
        const rightColumnX = pageWidth / 2 + 5
        const columnWidth = contentWidth / 2 - 5

        // Set default font
        doc.setFont("helvetica")

        // Function to check if we need a new page
        const checkForNewPage = (currentY: number, requiredSpace: number) => {
          // Reserve space for footer
          if (currentY + requiredSpace > pageHeight - footerMargin) {
            doc.addPage()
            return margin + 10 // Reset Y position on new page with some padding
          }
          return currentY
        }

        // Function to add a section header
        const addSectionHeader = (text: string, y: number) => {
          y = checkForNewPage(y, 15)
          doc.setFontSize(14)
          doc.setTextColor(0, 0, 0)
          doc.text(text, leftColumnX, y)
          return y + 8 // Return new Y position after header
        }

        // Function to add a field with label and value
        const addField = (x: number, y: number, label: string, value: string, maxWidth = columnWidth) => {
          // First, calculate the height needed for this field
          doc.setFontSize(11)
          const splitValue = doc.splitTextToSize(value || "N/A", maxWidth)
          const fieldHeight = 5 + splitValue.length * 5 + 5 // Label + value + spacing

          // Check if we need a new page for the ENTIRE field (not just part of it)
          if (y + fieldHeight > pageHeight - footerMargin) {
            doc.addPage()
            y = margin + 10 // Reset Y position on new page with some padding
          }

          // Now add the label
          doc.setFontSize(10)
          doc.setTextColor(100, 100, 100)
          doc.text(label, x, y)

          // Add the value
          doc.setFontSize(11)
          doc.setTextColor(0, 0, 0)
          doc.text(splitValue, x, y + 5)

          // Return the new Y position after this field
          return y + fieldHeight
        }

        // Start building the PDF
        let currentY = margin

        // Add company logo or header
        const logoUrl = "/npcb_logo.png"
        try {
          // Create an image element to load the logo
          const img = new Image()
          img.crossOrigin = "anonymous" // Handle CORS

          // Wait for the image to load
          await new Promise((resolve, reject) => {
            img.onload = resolve
            img.onerror = reject
            img.src = logoUrl
          })

          // Add the logo to the PDF
          const canvas = document.createElement("canvas")
          const ctx = canvas.getContext("2d")
          canvas.width = img.width
          canvas.height = img.height
          ctx?.drawImage(img, 0, 0)
          const imgData = canvas.toDataURL("image/png")

          // Calculate dimensions to maintain aspect ratio
          const maxHeight = 15 // mm
          const aspectRatio = img.width / img.height
          const height = Math.min(maxHeight, 15) // mm
          const width = height * aspectRatio

          // Center the logo horizontally
          const xPosition = (pageWidth - width) / 2

          doc.addImage(imgData, "PNG", xPosition, currentY, width, height)
          currentY += height + 10 // Update Y position after logo
        } catch (error) {
          console.error("Error loading logo:", error)
          // Fallback: just add text if logo fails to load
          doc.setFontSize(20)
          doc.setTextColor(0, 0, 0)
          doc.text("Network PCB", pageWidth / 2, currentY + 10, { align: "center" })
          currentY += 20
        }

        // Add RFQ title and ID
        doc.setFontSize(16)
        doc.text("Request For Quote (RFQ)", pageWidth / 2, currentY, { align: "center" })
        currentY += 7

        // Add status badge
        doc.setFontSize(12)
        doc.setTextColor(100, 100, 100)
        doc.text(`Status: ${rfq.status}`, pageWidth / 2, currentY, { align: "center" })
        currentY += 7

        // Add horizontal line
        doc.setDrawColor(200, 200, 200)
        doc.line(margin, currentY, pageWidth - margin, currentY)
        currentY += 10

        // Basic information section
        currentY = addSectionHeader("Basic Information", currentY)

        // Create a two-column layout for basic info
        let leftColumnY = currentY
        let rightColumnY = currentY

        // Left column fields
        leftColumnY = addField(leftColumnX, leftColumnY, "RFQ ID:", rfq.id)
        leftColumnY = addField(leftColumnX, leftColumnY + 5, "Name:", rfq.name)
        leftColumnY = addField(leftColumnX, leftColumnY + 5, "Project Name:", rfq.projectName)
        leftColumnY = addField(leftColumnX, leftColumnY + 5, "Company:", rfq.company)

        // Right column fields
        rightColumnY = addField(rightColumnX, rightColumnY, "Customer ID:", rfq.customerId || "N/A")
        rightColumnY = addField(rightColumnX, rightColumnY + 5, "Mobile:", rfq.mobile)
        rightColumnY = addField(rightColumnX, rightColumnY + 5, "Email:", rfq.email)

        // Use the higher of the two columns as the current Y
        currentY = Math.max(leftColumnY, rightColumnY) + 5

        // Check for new page before address and description
        currentY = checkForNewPage(currentY, 30)

        // Address and Description (full width)
        currentY = addField(leftColumnX, currentY, "Address:", rfq.address, contentWidth)
        currentY = addField(leftColumnX, currentY + 5, "Description:", rfq.description, contentWidth)
        currentY += 5

        // Check for new page before services and quantity
        currentY = checkForNewPage(currentY, 30)

        // Services and Quantity section
        currentY = addSectionHeader("Services and Quantity", currentY)

        // Calculate approximate height needed for the services table
        const estimatedRowHeight = 10 // mm per row
        const servicesText = rfq.services.map((service) => service.name).join(", ")
        const wrappedServicesText = doc.splitTextToSize(servicesText, contentWidth * 0.7)
        const estimatedServicesRows = Math.max(1, wrappedServicesText.length)
        const estimatedServicesTableHeight = (estimatedServicesRows + 1) * estimatedRowHeight // +1 for header

        // Check if we need a new page for the entire table
        if (currentY + estimatedServicesTableHeight > pageHeight - footerMargin) {
          doc.addPage()
          currentY = margin + 10
        }

        autoTable(doc, {
          startY: currentY,
          head: [["Services", "Quantity"]],
          body: [[rfq.services.map((service) => service.name).join(", "), rfq.quantity]],
          theme: "grid",
          headStyles: {
            fillColor: [240, 240, 240],
            textColor: [0, 0, 0],
            fontStyle: "bold",
          },
          styles: {
            fontSize: 10,
            cellPadding: 5,
            overflow: "linebreak",
            lineWidth: 0.1,
          },
          columnStyles: {
            0: { cellWidth: contentWidth * 0.7 }, // 70% for services
            1: { cellWidth: contentWidth * 0.3 }, // 30% for quantity
          },
          tableLineWidth: 0.5,
          tableLineColor: [200, 200, 200],
          willDrawCell: (data) => {
            // Keep header and content together
            return true
          },
          // Ensure the table is not split across pages
          margin: { bottom: 10 },
        })

        // Update currentY to after the table
        currentY = (doc as any).lastAutoTable.finalY + 10

        // Check for new page before specifications
        currentY = checkForNewPage(currentY, 30)

        // Specifications section
        currentY = addSectionHeader("Specifications", currentY)

        // Also update the table handling for specifications to ensure they stay together
        // Find the autoTable call for specifications and modify it:
        if (rfq.rfqSpecifications && rfq.rfqSpecifications.length > 0) {
          // Create a table for specifications
          const specTableData = rfq.rfqSpecifications.map((spec) => [spec.specification.name, spec.value])

          // Calculate approximate height needed for the specifications table
          const estimatedRowHeight = 10 // mm per row
          const estimatedSpecTableHeight = (specTableData.length + 1) * estimatedRowHeight + 5 // +1 for header, +5 for margin

          // Check if we need a new page for the entire table
          if (currentY + estimatedSpecTableHeight > pageHeight - footerMargin) {
            doc.addPage()
            currentY = margin + 10
          }

          autoTable(doc, {
            startY: currentY,
            head: [["Specification", "Value"]],
            body: specTableData,
            theme: "grid",
            headStyles: {
              fillColor: [240, 240, 240],
              textColor: [0, 0, 0],
              fontStyle: "bold",
            },
            styles: {
              fontSize: 10,
              cellPadding: 5,
              overflow: "linebreak",
              lineWidth: 0.1,
            },
            columnStyles: {
              0: { cellWidth: contentWidth * 0.4 }, // 40% for specification name
              1: { cellWidth: contentWidth * 0.6 }, // 60% for value
            },
            tableLineWidth: 0.5,
            tableLineColor: [200, 200, 200],
            // Ensure the table is not split across pages
            tableWidth: "wrap",
            showHead: "firstPage",
            didDrawPage: (data) => {
              // Add header on new pages
              data.settings.margin.top = margin
            },
            margin: { bottom: 10 },
          })

          // Update currentY to after the table
          currentY = (doc as any).lastAutoTable.finalY + 10
        } else {
          doc.setFontSize(10)
          doc.text("No specifications available", leftColumnX, currentY + 5)
          currentY += 15
        }

        // Check for new page before files
        currentY = checkForNewPage(currentY, 30)

        // Files section
        currentY = addSectionHeader("Uploaded Files", currentY)

        // Similarly update the files table to ensure it stays together
        if (rfq.files && rfq.files.length > 0) {
          // Create a table for files
          const filesTableData = rfq.files.map((file) => [
            file.filename,
            `${(file.size / 1024).toFixed(2)} KB`,
            file.mimetype,
          ])

          // Calculate approximate height needed for the files table
          const estimatedRowHeight = 10 // mm per row
          const estimatedTableHeight = (filesTableData.length + 1) * estimatedRowHeight + 5 // +1 for header, +5 for margin

          // Check if we need a new page for the entire table
          if (currentY + estimatedTableHeight > pageHeight - footerMargin) {
            doc.addPage()
            currentY = margin + 10
          }

          autoTable(doc, {
            startY: currentY,
            head: [["Filename", "Size", "Type"]],
            body: filesTableData,
            theme: "grid",
            headStyles: {
              fillColor: [240, 240, 240],
              textColor: [0, 0, 0],
              fontStyle: "bold",
            },
            styles: {
              fontSize: 10,
              cellPadding: 5,
              overflow: "linebreak",
              lineWidth: 0.1,
            },
            columnStyles: {
              0: { cellWidth: contentWidth * 0.6 }, // 60% for filename
              1: { cellWidth: contentWidth * 0.2 }, // 20% for size
              2: { cellWidth: contentWidth * 0.2 }, // 20% for type
            },
            tableLineWidth: 0.5,
            tableLineColor: [200, 200, 200],
            // Ensure the table is not split across pages
            tableWidth: "wrap",
            showHead: "firstPage",
            didDrawPage: (data) => {
              // Add header on new pages
              data.settings.margin.top = margin
            },
            margin: { bottom: 10 },
          })

          // Update currentY to after the table
          currentY = (doc as any).lastAutoTable.finalY + 10
        } else {
          doc.setFontSize(10)
          doc.text("No files uploaded", leftColumnX, currentY + 5)
          currentY += 15
        }

        // Check for new page before timestamps
        currentY = checkForNewPage(currentY, 20)

        // Add timestamps at the bottom
        doc.setFontSize(9)
        doc.setTextColor(100, 100, 100)
        doc.text(`Created: ${new Date(rfq.createdAt).toLocaleString()}`, leftColumnX, currentY)
        currentY += 5
        doc.text(`Last Updated: ${new Date(rfq.updatedAt).toLocaleString()}`, leftColumnX, currentY)

        // Add page number at the bottom of each page with a footer line
        const pageCount = doc.getNumberOfPages()
        for (let i = 1; i <= pageCount; i++) {
          doc.setPage(i)

          // Add a footer separator line
          doc.setDrawColor(200, 200, 200)
          doc.line(margin, pageHeight - footerMargin + 5, pageWidth - margin, pageHeight - footerMargin + 5)

          // Add page number below the line
          doc.setFontSize(8)
          doc.setTextColor(100, 100, 100)
          doc.text(`Page ${i} of ${pageCount}`, pageWidth / 2, pageHeight - 5, { align: "center" })
        }

        // Save the PDF with a meaningful filename
        doc.save(`RFQ_${rfq.id}_${rfq.projectName.replace(/\s+/g, "_")}.pdf`)

        // Show success message
        toast.success("PDF exported successfully")
      } catch (error) {
        console.error("Error exporting PDF:", error)
        toast.error(`Failed to export PDF: ${error instanceof Error ? error.message : "Unknown error"}`)
      }
    }
  }

  const handlePrint = () => {
    window.print()
  }

  // Add functions to handle archive and trash operations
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

      toast.success("RFQ archived successfully")
      setArchiveDialogOpen(false)
      // Redirect back to RFQ list
      router.push("/admin/rfq")
    } catch (error) {
      console.error("Error archiving RFQ:", error)
      toast.error(`Failed to archive RFQ: ${error instanceof Error ? error.message : "Unknown error"}`)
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

      toast.success("RFQ moved to trash successfully")
      setTrashDialogOpen(false)
      // Redirect back to RFQ list
      router.push("/admin/rfq")
    } catch (error) {
      console.error("Error trashing RFQ:", error)
      toast.error(`Failed to trash RFQ: ${error instanceof Error ? error.message : "Unknown error"}`)
    } finally {
      setIsProcessing(false)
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
      {/* Navigation and action buttons above the card */}
      <div className="flex justify-between items-center mb-4">
        <Button variant="outline" onClick={() => router.back()} className="flex items-center gap-2 ml-48">
          <ArrowLeft className="h-4 w-4" />
          <span>Back</span>
        </Button>

        <div className="flex gap-2 mr-48">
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
              <div className="flex flex-col sm:flex-row sm:items-center">
                <CardTitle className="text-lg sm:text-xl">RFQ Details</CardTitle>
                <Badge variant="outline" className="mt-2 sm:mt-0 sm:mx-8 self-start">
                  {rfq.status}
                </Badge>
              </div>
              <div className="flex flex-wrap gap-2">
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
                      <DialogDescription>
                        Are you sure you want to archive this RFQ? Archived RFQs can be accessed from the archive
                        section.
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setArchiveDialogOpen(false)} disabled={isProcessing}>
                        Cancel
                      </Button>
                      <Button onClick={handleArchiveRFQ} disabled={isProcessing}>
                        {isProcessing ? "Archiving..." : "Archive RFQ"}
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
                      <DialogTitle>Move to Trash</DialogTitle>
                      <DialogDescription>
                        Are you sure you want to move this RFQ to trash? You can restore it later from the trash
                        section.
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setTrashDialogOpen(false)} disabled={isProcessing}>
                        Cancel
                      </Button>
                      <Button variant="destructive" onClick={handleTrashRFQ} disabled={isProcessing}>
                        {isProcessing ? "Moving to trash..." : "Move to Trash"}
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
                <div className="space-y-1 col-span-full">
                  <Label className="text-xs">Address</Label>
                  <p className="text-sm break-words">{rfq.address}</p>
                </div>
                <div className="space-y-1 col-span-full">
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
                      <table className="w-full">
                        <thead>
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
                              <td className="py-2 px-4 text-sm border-b">{file.filename}</td>
                              <td className="py-2 px-4 text-sm border-b">{(file.size / 1024).toFixed(2)} KB</td>
                              <td className="py-2 px-4 text-sm border-b">{file.mimetype}</td>
                              <td className="py-2 px-4 text-sm border-b">
                                <a
                                  href={`https://server.networkpcb.com/upload/download/${rfq.id}/${file.filename}`}
                                  className="text-blue-600 hover:text-blue-800 hover:underline"
                                  onClick={(e) => e.stopPropagation()}
                                  rel="noopener noreferrer"
                                >
                                  Download
                                </a>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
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
