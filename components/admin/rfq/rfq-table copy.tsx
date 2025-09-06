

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

//   const renderFiles = (rfq: RFQ) => {
//     if (!rfq.files || rfq.files.length === 0) return "N/A"

//     // If there are 2 or fewer files, display them all
//     if (rfq.files.length <= 2) {
//       return (
//         <div className="flex flex-wrap">
//           {rfq.files.map((file, index) => (
//             <React.Fragment key={file.id}>
//               <a
//                 href={`https://server.networkpcb.com/upload/download/${rfq.id}/${file.filename}`}
//                 className="text-blue-600 hover:text-blue-800 hover:underline text-sm"
//                 onClick={(e) => e.stopPropagation()}
//                 rel="noopener noreferrer"
//                 title={file.originalname} // Show full original name on hover
//               >
//                 {truncateText(file.originalname, 20)}
//               </a>
//               {index < (rfq.files?.length ?? 0) - 1 && <span className="mx-1">,</span>}
//             </React.Fragment>
//           ))}
//         </div>
//       )
//     }

//     // If there are more than 2 files, display the first file + count of remaining files
//     return (
//       <div className="flex flex-wrap">
//         <a
//           href={`https://server.networkpcb.com/upload/download/${rfq.id}/${rfq.files[0].filename}`}
//           className="text-blue-600 hover:text-blue-800 hover:underline text-sm"
//           onClick={(e) => e.stopPropagation()}
//           rel="noopener noreferrer"
//           title={rfq.files[0].originalname} // Show full original name on hover
//         >
//           {truncateText(rfq.files[0].originalname, 20)}
//         </a>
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
//                           onArchiveRFQ(rfq.id)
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

  // Function to handle file download with original filename
  // const handleFileDownload = async (
  //   e: React.MouseEvent,
  //   rfqId: string,
  //   file: { id: string; originalname: string; filename: string },
  // ) => {
  //   e.stopPropagation()

  //   const downloadUrl = `https://server.networkpcb.com/upload/download/${rfqId}/${file.filename}`

  //   try {
  //     // Set longer timeout for large files
  //     const controller = new AbortController()
  //     const timeoutId = setTimeout(() => controller.abort(), 120000) // 2 minutes timeout for large files

  //     console.log(`Starting download: ${file.originalname}`)

  //     const response = await fetch(downloadUrl, {
  //       method: "GET",
  //       headers: {
  //         Accept: "*/*",
  //       },
  //       signal: controller.signal,
  //     })

  //     clearTimeout(timeoutId)

  //     if (!response.ok) {
  //       throw new Error(`Failed to download file: ${response.status} ${response.statusText}`)
  //     }

  //     console.log(`Fetched successfully, creating blob for: ${file.originalname}`)

  //     // Get the file as blob
  //     const blob = await response.blob()

  //     console.log(`Blob created, size: ${blob.size} bytes`)

  //     // Create object URL for the blob
  //     const blobUrl = window.URL.createObjectURL(blob)

  //     // Create a temporary anchor element for download
  //     const downloadLink = document.createElement("a")
  //     downloadLink.href = blobUrl
  //     downloadLink.download = file.originalname // Use original filename
  //     downloadLink.style.display = "none"

  //     // Add to DOM, click, and remove
  //     document.body.appendChild(downloadLink)
  //     downloadLink.click()
  //     document.body.removeChild(downloadLink)

  //     console.log(`Download initiated for: ${file.originalname}`)

  //     // Clean up the blob URL after download
  //     setTimeout(() => {
  //       window.URL.revokeObjectURL(blobUrl)
  //       console.log(`Cleaned up blob URL for: ${file.originalname}`)
  //     }, 5000)
  //   } catch (error) {
  //     console.error("Download failed:", error)

  //     // If fetch fails, try alternative approach
  //     try {
  //       console.log(`Trying alternative download method for: ${file.originalname}`)

  //       // Create a temporary iframe to trigger download
  //       const iframe = document.createElement("iframe")
  //       iframe.style.display = "none"
  //       iframe.src = downloadUrl

  //       document.body.appendChild(iframe)

  //       // Remove iframe after some time
  //       setTimeout(() => {
  //         if (document.body.contains(iframe)) {
  //           document.body.removeChild(iframe)
  //         }
  //       }, 10000)

  //       console.log(`Alternative download initiated for: ${file.originalname}`)

  //       // Also try direct link as backup
  //       setTimeout(() => {
  //         const link = document.createElement("a")
  //         link.href = downloadUrl
  //         link.download = file.originalname
  //         link.target = "_blank"
  //         link.style.display = "none"
  //         document.body.appendChild(link)
  //         link.click()
  //         document.body.removeChild(link)
  //       }, 1000)
  //     } catch (fallbackError) {
  //       console.error("All download methods failed:", fallbackError)

  //       // Final fallback - open in new tab
  //       window.open(downloadUrl, "_blank")
  //     }
  //   }
  // }



  const handleFileDownload = async (
  e: React.MouseEvent,
  rfqId: string,
  file: { id: string; originalname: string; filename: string },
) => {
  e.stopPropagation()

  const downloadUrl = `https://server.networkpcb.com/upload/download/${rfqId}/${file.filename}`

  try {
    console.log(`Starting download: ${file.originalname}`)

    const response = await fetch(downloadUrl, {
      method: "GET",
      headers: {
        Accept: "*/*",
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to download file: ${response.status} ${response.statusText}`)
    }

    const blob = await response.blob()
    const blobUrl = window.URL.createObjectURL(blob)

    const downloadLink = document.createElement("a")
    downloadLink.href = blobUrl
    downloadLink.download = file.originalname
    downloadLink.style.display = "none"

    document.body.appendChild(downloadLink)
    downloadLink.click()
    document.body.removeChild(downloadLink)

    setTimeout(() => {
      window.URL.revokeObjectURL(blobUrl)
    }, 5000)
  } catch (error) {
    console.error("Download failed:", error)

    try {
      const iframe = document.createElement("iframe")
      iframe.style.display = "none"
      iframe.src = downloadUrl
      document.body.appendChild(iframe)
      setTimeout(() => {
        if (document.body.contains(iframe)) {
          document.body.removeChild(iframe)
        }
      }, 10000)

      setTimeout(() => {
        const link = document.createElement("a")
        link.href = downloadUrl
        link.download = file.originalname
        link.target = "_blank"
        link.style.display = "none"
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
      }, 1000)
    } catch (fallbackError) {
      console.error("All download methods failed:", fallbackError)
      window.open(downloadUrl, "_blank")
    }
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
                title={`Download: ${file.originalname}`}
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
          title={`Download: ${rfq.files[0].originalname}`}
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
                          onArchiveRFQ(rfq.id)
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
