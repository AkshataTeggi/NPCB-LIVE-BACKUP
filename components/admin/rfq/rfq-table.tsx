

// // //rfq-table.tsx



// "use client"

// import React from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Button } from "@/components/ui/button"
// import { Eye, Archive, Trash2, FileArchive } from "lucide-react"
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
  
//     return (
//       <div className="flex flex-wrap">
//         {rfq.files.map((file, index) => (
//           <React.Fragment key={file.id}>
//             <a
//               href={`https://server.networkpcb.com/upload/download/${rfq.id}/${file.filename}`}
//               className="text-blue-600 hover:text-blue-800 hover:underline text-sm"
//               onClick={(e) => e.stopPropagation()}
//               rel="noopener noreferrer"
//             >
//               {truncateText(file.filename, 20)}
//             </a>
//             {rfq.files && index < rfq.files.length - 1 && <span className="mx-1">,</span>}
//           </React.Fragment>
//         ))}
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
//                        <FileArchive />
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
//               >
//                 {truncateText(file.filename, 20)}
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
//         >
//           {truncateText(rfq.files[0].filename, 20)}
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

  const renderFiles = (rfq: RFQ) => {
    if (!rfq.files || rfq.files.length === 0) return "N/A"

    // If there are 2 or fewer files, display them all
    if (rfq.files.length <= 2) {
      return (
        <div className="flex flex-wrap">
          {rfq.files.map((file, index) => (
            <React.Fragment key={file.id}>
              <a
                href={`https://server.networkpcb.com/upload/download/${rfq.id}/${file.filename}`}
                className="text-blue-600 hover:text-blue-800 hover:underline text-sm"
                onClick={(e) => e.stopPropagation()}
                rel="noopener noreferrer"
                title={file.originalname} // Show full original name on hover
              >
                {truncateText(file.originalname, 20)}
              </a>
              {index < (rfq.files?.length ?? 0) - 1 && <span className="mx-1">,</span>}
            </React.Fragment>
          ))}
        </div>
      )
    }

    // If there are more than 2 files, display the first file + count of remaining files
    return (
      <div className="flex flex-wrap">
        <a
          href={`https://server.networkpcb.com/upload/download/${rfq.id}/${rfq.files[0].filename}`}
          className="text-blue-600 hover:text-blue-800 hover:underline text-sm"
          onClick={(e) => e.stopPropagation()}
          rel="noopener noreferrer"
          title={rfq.files[0].originalname} // Show full original name on hover
        >
          {truncateText(rfq.files[0].originalname, 20)}
        </a>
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
