// import React from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Button } from "@/components/ui/button"
// import { Eye, Trash, Archive } from "lucide-react"
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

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
// }

// interface RFQTableProps {
//   rfqs: RFQ[]
//   onViewRFQ: (id: string) => void
//   onDeleteRFQ: (id: string) => void
//   onArchiveRFQ: (id: string) => void
// }

// export function RFQTable({ rfqs, onViewRFQ, onDeleteRFQ, onArchiveRFQ }: RFQTableProps) {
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
//           <TableRow key={rfq.id} className="even:bg-muted/50">
//             <TableCell className="font-medium">{rfq.id.slice(0, 8)}...</TableCell>
//             <TableCell>{rfq.name}</TableCell>
//             <TableCell>{rfq.email || ""}</TableCell>
//             <TableCell>{rfq.services?.map((service) => service.name).join(", ") || "N/A"}</TableCell>
//             <TableCell>
//               {(rfq.rfqSpecifications ?? []).length > 0
//                 ? (rfq.rfqSpecifications ?? []).map((spec, index) => (
//                     <React.Fragment key={spec.id}>
//                       {spec.specification.name}: {spec.value}
//                       {index < (rfq.rfqSpecifications ?? []).length - 1 && ", "}
//                     </React.Fragment>
//                   ))
//                 : "N/A"}
//             </TableCell>
//             <TableCell>{rfq.description || "N/A"}</TableCell>
//             <TableCell>{new Date(rfq.createdAt).toLocaleString()}</TableCell>
//             <TableCell>
//               {rfq.files?.length ? (
//                 <div className="flex flex-wrap">
//                   {rfq.files.map((file, index) => (
//                     <React.Fragment key={file.id}>
//                       <a
//                         href={`https://server.networkpcb.com/upload/download/${file.id}/${file.filename}`}
//                         className="text-blue-600 hover:text-blue-800 hover:underline text-sm"
//                         onClick={(e) => e.stopPropagation()}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                       >
//                         {file.filename}
//                       </a>
//                       {index < (rfq.files?.length ?? 0) - 1 && <span className="mx-1">,</span>}
//                     </React.Fragment>
//                   ))}
//                 </div>
//               ) : (
//                 "N/A"
//               )}
//             </TableCell>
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
//                           onDeleteRFQ(rfq.id)
//                         }}
//                         variant="ghost"
//                         size="icon"
//                       >
//                         <Trash className="h-4 w-4" />
//                       </Button>
//                     </TooltipTrigger>
//                     <TooltipContent side="bottom">
//                       <p>Delete</p>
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
import { Eye, Trash, Archive } from "lucide-react"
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
}

interface RFQTableProps {
  rfqs: RFQ[]
  onViewRFQ: (id: string) => void
  onDeleteRFQ: (id: string) => void
  onArchiveRFQ: (id: string) => void
}

export function RFQTable({ rfqs, onViewRFQ, onDeleteRFQ, onArchiveRFQ }: RFQTableProps) {
  const router = useRouter()

  const handleRowClick = (id: string) => {
    router.push(`/admin/rfq/${id}`)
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
            <TableCell className="font-medium">{rfq.id.slice(0, 8)}...</TableCell>
            <TableCell>{rfq.name}</TableCell>
            <TableCell>{rfq.email || ""}</TableCell>
            <TableCell>{rfq.services?.map((service) => service.name).join(", ") || "N/A"}</TableCell>
            <TableCell>
              {(rfq.rfqSpecifications ?? []).length > 0
                ? (rfq.rfqSpecifications ?? []).map((spec, index) => (
                    <React.Fragment key={spec.id}>
                      {spec.specification.name}: {spec.value}
                      {index < (rfq.rfqSpecifications ?? []).length - 1 && ", "}
                    </React.Fragment>
                  ))
                : "N/A"}
            </TableCell>
            <TableCell>{rfq.description || "N/A"}</TableCell>
            <TableCell>{new Date(rfq.createdAt).toLocaleString()}</TableCell>
            <TableCell>
              {rfq.files?.length ? (
                <div className="flex flex-wrap">
                  {rfq.files.map((file, index) => (
                    <React.Fragment key={file.id}>
                      <a
                        href={`https://server.networkpcb.com/upload/download/${file.id}/${file.filename}`}
                        className="text-blue-600 hover:text-blue-800 hover:underline text-sm"
                        onClick={(e) => e.stopPropagation()}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {file.filename}
                      </a>
                      {index < (rfq.files?.length ?? 0) - 1 && <span className="mx-1">,</span>}
                    </React.Fragment>
                  ))}
                </div>
              ) : (
                "N/A"
              )}
            </TableCell>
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
                          onDeleteRFQ(rfq.id)
                        }}
                        variant="ghost"
                        size="icon"
                      >
                        <Trash className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      <p>Delete</p>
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


