

// //rfq-table.tsx


// "use client"

// import React from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Button } from "@/components/ui/button"
// import { Eye, Archive } from "lucide-react"
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
// import { useRouter } from "next/navigation"
// import { Trash2 } from "lucide-react"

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
//   rfqId?:any
// }

// // Update the RFQTableProps interface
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
//     if (!rfqSpecs || rfqSpecs.length === 0) return "N/A";
//     return rfqSpecs.map((spec) => `${spec.specification?.name}: ${spec.value}`).join(", ");
//   };
  

//   const renderFiles = (files: RFQ["files"]) => {
//     if (!files || files.length === 0) return "N/A"
//     return (
//       <div className="flex flex-wrap">
//         {files.map((file, index) => (
//           <React.Fragment key={file.id}>
//             <a
//               // href={`https://server.networkpcb.com/upload/download/${file.id}`}
//               href={`https://server.networkpcb.com/upload/download/${rfq.id}/${file.filename}`}

//               className="text-blue-600 hover:text-blue-800 hover:underline text-sm"
//               onClick={(e) => e.stopPropagation()}
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               {truncateText(file.filename, 20)}
//             </a>
//             {index < files.length - 1 && <span className="mx-1">,</span>}
//           </React.Fragment>
//         ))}
//       </div>
//     )
//   }


//   const renderServices = (services: RFQ["services"]) => {
//     if (!services || services.length === 0) return "N/A"
//     return truncateText(services.map((service) => service.name).join(", "), 30)
//   }



//   if (!rfqs || !Array.isArray(rfqs) || rfqs.length === 0) {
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
//             <TableCell>{truncateText(renderSpecifications(rfq.rfqSpecifications), 50)}</TableCell>
//             <TableCell>{truncateText(rfq.description, 50)}</TableCell>
//             <TableCell>{new Date(rfq.createdAt).toLocaleString()}</TableCell>
//             <TableCell>{rfq.files ? renderFiles(rfq.files) : "No Files"}</TableCell>

//             {/* Update the button in the Actions column */}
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
//                         <Archive className="h-4 w-4" />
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
import { Eye, Archive, Trash2 } from "lucide-react"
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

  // const renderFiles = (rfq: RFQ) => {
  //   if (!rfq.files?.length) return "N/A"
  // const renderFiles = (rfq: RFQ) => {
  //   if (!rfq.files || rfq.files.length === 0) return "N/A";
  
  //   return (
  //     <div className="flex flex-wrap">
  //       {rfq.files.map((file, index) => (
  //         <React.Fragment key={file.id}>
  //           <a
  //             href={`https://server.networkpcb.com/upload/download/${rfq.id}/${file.filename}`}
  //             className="text-blue-600 hover:text-blue-800 hover:underline text-sm"
  //             onClick={(e) => e.stopPropagation()}
  //             target="_blank"
  //             rel="noopener noreferrer"
  //           >
  //             {truncateText(file.filename, 20)}
  //           </a>
  //           {index < rfq.files.length - 1 && <span className="mx-1">,</span>}
  //         </React.Fragment>
  //       ))}
  //     </div>
  //   )
  // }




  const renderFiles = (rfq: RFQ) => {
    if (!rfq.files || rfq.files.length === 0) return "N/A"
  
    return (
      <div className="flex flex-wrap">
        {rfq.files.map((file, index) => (
          <React.Fragment key={file.id}>
            <a
              href={`https://server.networkpcb.com/upload/download/${rfq.id}/${file.filename}`}
              className="text-blue-600 hover:text-blue-800 hover:underline text-sm"
              onClick={(e) => e.stopPropagation()}
              target="_blank"
              rel="noopener noreferrer"
            >
              {truncateText(file.filename, 20)}
            </a>
            {rfq.files && index < rfq.files.length - 1 && <span className="mx-1">,</span>}
          </React.Fragment>
        ))}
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
                        <Archive className="h-4 w-4" />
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
