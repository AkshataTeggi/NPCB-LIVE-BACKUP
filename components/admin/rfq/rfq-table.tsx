

// "use client"

// import React from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Button } from "@/components/ui/button"
// import { Eye, Trash2, FileArchive } from "lucide-react"
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
// import { useRouter } from "next/navigation"

// interface RFQ {
//   id: string
//   name: string
//   email?: string
//   company?: string
//   status?: string
//   createdAt: string
//   rfqAttachment?: string
//   files?: { id: string; originalname: string; filename: string }[]
//   services?: { name: string }[]
//   specification?: string
//   description?: string
//   rfqSpecifications?: { id: string; specification: { name: string }; value: string }[]
//   rfqId?: any
// }

// interface RFQTableProps {
//   rfqs: RFQ[] | null | undefined
//   onViewRFQ: (id: string) => void
//   onMoveToTrash: (id: string) => void
//   onArchiveRFQ: (id: string) => void
// }

// export function RFQTable({ rfqs, onViewRFQ, onMoveToTrash, onArchiveRFQ }: RFQTableProps) {
//   const router = useRouter()

//   const handleRowClick = (id: string) => {
//     router.push(`/admin/rfq/${id}`)
//   }

//   const truncateText = (text: string | undefined, maxLength: number) => {
//     if (!text) return "N/A"
//     return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text
//   }

//   const renderSpecifications = (rfqSpecs: RFQ["rfqSpecifications"]) => {
//     if (!rfqSpecs?.length) return "N/A"
//     return truncateText(rfqSpecs.map((spec) => `${spec.specification?.name}: ${spec.value}`).join(", "), 50)
//   }

//   // Function to handle file download with original filename
//   const handleFileDownload = async (
//     e: React.MouseEvent,
//     rfqId: string,
//     file: { id: string; originalname: string; filename: string },
//   ) => {
//     e.stopPropagation()

//     try {
//       const downloadUrl = `https://server.networkpcb.com/upload/download/${rfqId}/${file.filename}`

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
//       downloadLink.download = file.originalname // Use original filename
//       downloadLink.style.display = "none"

//       // Add to DOM, click, and remove
//       document.body.appendChild(downloadLink)
//       downloadLink.click()
//       document.body.removeChild(downloadLink)

//       // Clean up the blob URL after a short delay
//       setTimeout(() => {
//         window.URL.revokeObjectURL(blobUrl)
//       }, 1000)
//     } catch (error) {
//       console.error("Error downloading file:", error)
//       // Fallback to direct link if fetch fails
//       window.open(`https://server.networkpcb.com/upload/download/${rfqId}/${file.filename}`, "_blank")
//     }
//   }

//   const renderFiles = (rfq: RFQ) => {
//     if (!rfq.files || rfq.files.length === 0) return "N/A"

//     // If there are 2 or fewer files, display them all
//     if (rfq.files.length <= 2) {
//       return (
//         <div className="flex flex-wrap">
//           {rfq.files.map((file, index) => (
//             <React.Fragment key={file.id}>
//               <button
//                 onClick={(e) => handleFileDownload(e, rfq.id, file)}
//                 className="text-blue-600 hover:text-blue-800 hover:underline text-sm cursor-pointer bg-transparent border-none p-0"
//                 title={file.originalname} // Show full original name on hover
//               >
//                 {truncateText(file.originalname, 20)}
//               </button>
//               {index < (rfq.files?.length ?? 0) - 1 && <span className="mx-1">,</span>}
//             </React.Fragment>
//           ))}
//         </div>
//       )
//     }

//     // If there are more than 2 files, display the first file + count of remaining files
//     return (
//       <div className="flex flex-wrap">
//         <button
//           onClick={(e) => handleFileDownload(e, rfq.id, rfq.files[0])}
//           className="text-blue-600 hover:text-blue-800 hover:underline text-sm cursor-pointer bg-transparent border-none p-0"
//           title={rfq.files[0].originalname} // Show full original name on hover
//         >
//           {truncateText(rfq.files[0].originalname, 20)}
//         </button>
//         <span className="ml-1 text-sm text-gray-600">+ {rfq.files.length - 1} more</span>
//       </div>
//     )
//   }

//   const renderServices = (services: RFQ["services"]) => {
//     if (!services?.length) return "N/A"
//     return truncateText(services.map((service) => service.name).join(", "), 30)
//   }

//   if (!rfqs?.length) {
//     return <div className="text-center py-4">No RFQs available.</div>
//   }

//   return (
//     <Table>
//       <TableHeader>
//         <TableRow>
//           <TableHead>ID</TableHead>
//           <TableHead>Name</TableHead>
//           <TableHead>Email</TableHead>
//           <TableHead>Services</TableHead>
//           <TableHead>Specification</TableHead>
//           <TableHead>Description</TableHead>
//           <TableHead>Created At</TableHead>
//           <TableHead>Files</TableHead>
//           <TableHead>Actions</TableHead>
//         </TableRow>
//       </TableHeader>
//       <TableBody>
//         {rfqs.map((rfq) => (
//           <TableRow
//             key={rfq.id}
//             className="even:bg-muted/50 cursor-pointer hover:bg-muted/70 transition-colors"
//             onClick={() => handleRowClick(rfq.id)}
//           >
//             <TableCell className="font-medium">{truncateText(rfq.id, 8)}</TableCell>
//             <TableCell>{truncateText(rfq.name, 20)}</TableCell>
//             <TableCell>{truncateText(rfq.email, 20)}</TableCell>
//             <TableCell>{renderServices(rfq.services)}</TableCell>
//             <TableCell>{renderSpecifications(rfq.rfqSpecifications)}</TableCell>
//             <TableCell>{truncateText(rfq.description, 50)}</TableCell>
//             <TableCell>{new Date(rfq.createdAt).toLocaleString()}</TableCell>
//             <TableCell>{renderFiles(rfq)}</TableCell>

//             <TableCell>
//               <TooltipProvider>
//                 <div className="flex space-x-2">
//                   <Tooltip>
//                     <TooltipTrigger asChild>
//                       <Button
//                         onClick={(e) => {
//                           e.stopPropagation()
//                           onViewRFQ(rfq.id)
//                         }}
//                         variant="ghost"
//                         size="icon"
//                       >
//                         <Eye className="h-4 w-4" />
//                       </Button>
//                     </TooltipTrigger>
//                     <TooltipContent side="bottom">
//                       <p>View</p>
//                     </TooltipContent>
//                   </Tooltip>
//                   <Tooltip>
//                     <TooltipTrigger asChild>
//                       <Button
//                         onClick={(e) => {
//                           e.stopPropagation()
//                           onMoveToTrash(rfq.id)
//                         }}
//                         variant="ghost"
//                         size="icon"
//                       >
//                         <Trash2 className="h-4 w-4" />
//                       </Button>
//                     </TooltipTrigger>
//                     <TooltipContent side="bottom">
//                       <p>Move to Trash</p>
//                     </TooltipContent>
//                   </Tooltip>
//                   <Tooltip>
//                     <TooltipTrigger asChild>
//                       <Button
//                         onClick={(e) => {
//                           e.stopPropagation()
//                           onMoveToTrash(rfq.id)
//                         }}
//                         variant="ghost"
//                         size="icon"
//                       >
//                         <FileArchive />
//                       </Button>
//                     </TooltipTrigger>
//                     <TooltipContent side="bottom">
//                       <p>Archive</p>
//                     </TooltipContent>
//                   </Tooltip>
//                 </div>
//               </TooltipProvider>
//             </TableCell>
//           </TableRow>
//         ))}
//       </TableBody>
//     </Table>
//   )
// }










"use client"

import React from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Eye, Trash2, FileArchive } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useRouter } from "next/navigation"

interface RFQ {
  id: string
  name: string
  email?: string
  company?: string
  status?: string
  createdAt: string
  rfqAttachment?: string
  files?: { id: string; originalname: string; filename: string }[]
  services?: { name: string }[]
  specification?: string
  description?: string
  rfqSpecifications?: { id: string; specification: { name: string }; value: string }[]
  rfqId?: any
}

interface RFQTableProps {
  rfqs: RFQ[] | null | undefined
  onViewRFQ: (id: string) => void
  onMoveToTrash: (id: string) => void
  onArchiveRFQ: (id: string) => void
}

export function RFQTable({ rfqs, onViewRFQ, onMoveToTrash, onArchiveRFQ }: RFQTableProps) {
  const router = useRouter()

  const handleRowClick = (id: string) => {
    router.push(`/admin/rfq/${id}`)
  }

  const truncateText = (text: string | undefined, maxLength: number) => {
    if (!text) return "N/A"
    return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text
  }

  const renderSpecifications = (rfqSpecs: RFQ["rfqSpecifications"]) => {
    if (!rfqSpecs?.length) return "N/A"
    return truncateText(rfqSpecs.map((spec) => `${spec.specification?.name}: ${spec.value}`).join(", "), 50)
  }

  // Function to handle file download - Simplified approach that works for all file types including zip
  const handleFileDownload = (
    e: React.MouseEvent,
    rfqId: string,
    file: { id: string; originalname: string; filename: string },
  ) => {
    e.stopPropagation()

    try {
      const downloadUrl = `https://server.networkpcb.com/upload/download/${rfqId}/${file.filename}`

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
    } catch (error) {
      console.error("Error downloading file:", error)
      // Fallback to opening in new window
      window.open(`https://server.networkpcb.com/upload/download/${rfqId}/${file.filename}`, "_blank")
    }
  }

  const renderFiles = (rfq: RFQ) => {
    if (!rfq.files || rfq.files.length === 0) return "N/A"

    // If there are 2 or fewer files, display them all
    if (rfq.files.length <= 2) {
      return (
        <div className="flex flex-wrap">
          {rfq.files.map((file, index) => (
            <React.Fragment key={file.id}>
              <button
                onClick={(e) => handleFileDownload(e, rfq.id, file)}
                className="text-blue-600 hover:text-blue-800 hover:underline text-sm cursor-pointer bg-transparent border-none p-0"
                title={file.originalname} // Show full original name on hover
              >
                {truncateText(file.originalname, 20)}
              </button>
              {index < (rfq.files?.length ?? 0) - 1 && <span className="mx-1">,</span>}
            </React.Fragment>
          ))}
        </div>
      )
    }

    // If there are more than 2 files, display the first file + count of remaining files
    return (
      <div className="flex flex-wrap">
        <button
          onClick={(e) => handleFileDownload(e, rfq.id, rfq.files[0])}
          className="text-blue-600 hover:text-blue-800 hover:underline text-sm cursor-pointer bg-transparent border-none p-0"
          title={rfq.files[0].originalname} // Show full original name on hover
        >
          {truncateText(rfq.files[0].originalname, 20)}
        </button>
        <span className="ml-1 text-sm text-gray-600">+ {rfq.files.length - 1} more</span>
      </div>
    )
  }

  const renderServices = (services: RFQ["services"]) => {
    if (!services?.length) return "N/A"
    return truncateText(services.map((service) => service.name).join(", "), 30)
  }

  if (!rfqs?.length) {
    return <div className="text-center py-4">No RFQs available.</div>
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Services</TableHead>
          <TableHead>Specification</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Created At</TableHead>
          <TableHead>Files</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rfqs.map((rfq) => (
          <TableRow
            key={rfq.id}
            className="even:bg-muted/50 cursor-pointer hover:bg-muted/70 transition-colors"
            onClick={() => handleRowClick(rfq.id)}
          >
            <TableCell className="font-medium">{truncateText(rfq.id, 8)}</TableCell>
            <TableCell>{truncateText(rfq.name, 20)}</TableCell>
            <TableCell>{truncateText(rfq.email, 20)}</TableCell>
            <TableCell>{renderServices(rfq.services)}</TableCell>
            <TableCell>{renderSpecifications(rfq.rfqSpecifications)}</TableCell>
            <TableCell>{truncateText(rfq.description, 50)}</TableCell>
            <TableCell>{new Date(rfq.createdAt).toLocaleString()}</TableCell>
            <TableCell>{renderFiles(rfq)}</TableCell>

            <TableCell>
              <TooltipProvider>
                <div className="flex space-x-2">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        onClick={(e) => {
                          e.stopPropagation()
                          onViewRFQ(rfq.id)
                        }}
                        variant="ghost"
                        size="icon"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      <p>View</p>
                    </TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        onClick={(e) => {
                          e.stopPropagation()
                          onMoveToTrash(rfq.id)
                        }}
                        variant="ghost"
                        size="icon"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      <p>Move to Trash</p>
                    </TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        onClick={(e) => {
                          e.stopPropagation()
                          onMoveToTrash(rfq.id)
                        }}
                        variant="ghost"
                        size="icon"
                      >
                        <FileArchive />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      <p>Archive</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
              </TooltipProvider>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
