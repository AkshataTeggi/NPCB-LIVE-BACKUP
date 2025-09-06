// import { Label } from "@/components/ui/label"
// import { Input } from "@/components/ui/input"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
// import { Checkbox } from "@/components/ui/checkbox"

// interface RFQSpecification {
//   id: string
//   name: string
//   slug: string
//   type: "TEXT" | "BOOLEAN" | "DROPDOWN"
//   isRequired: boolean
//   isActive: boolean
//   serviceId: string | null
//   createdAt: string
//   updatedAt: string
//   unit: string | null
//   partNumber: string | null
//   layers: string | null
//   options: string | null
//   suggestions?: string[]
//   value: string | number | boolean
// }

// interface RFQSpecificationsProps {
//   specifications: RFQSpecification[]
//   formErrors: { [key: string]: string }
//   onSpecificationChange: (id: string, value: string | number | boolean) => void
// }

// export default function RFQSpecifications({
//   specifications,
//   formErrors,
//   onSpecificationChange,
// }: RFQSpecificationsProps) {
//   return (
//     <div className="space-y-2 rfq-specifications">
//       <style jsx global>{`
//         .rfq-specifications .checkbox {
//           width: 14px !important;
//           height: 14px !important;
//         }
//         .rfq-specifications .checkbox-label {
//           font-size: 12px !important;
//           line-height: 14px !important;
//         }
//       `}</style>
//       <Accordion type="single" collapsible className="w-full">
//         <AccordionItem value="specifications">
//           <AccordionTrigger className="text-lg font-medium">Add Specifications</AccordionTrigger>
//           <AccordionContent>
//             <div className="space-y-4 mt-4 p-4 border border-gray-200 rounded-md bg-gray-50 rfq-specifications">
//               <Label className="text-md font-medium">RFQ Specifications</Label>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rfq-specifications" style={{ fontSize: "12px" }}>
//                 {specifications && specifications.length > 0 ? (
//                   specifications.map((spec) => (
//                     <div key={spec.id} className="space-y-1">
//                       {spec.type === "DROPDOWN" ? (
//                         <>
//                           <Label htmlFor={spec.id} className="font-medium" style={{ fontSize: "12px" }}>
//                             {spec.name}
//                           </Label>
//                           <Select
//                             onValueChange={(value) => onSpecificationChange(spec.id, value)}
//                             defaultValue={spec.value as string}
//                           >
//                             <SelectTrigger className="w-full">
//                               <SelectValue placeholder={`Select ${spec.name}`} />
//                             </SelectTrigger>
//                             <SelectContent>
//                               {spec.suggestions && spec.suggestions.length > 0 ? (
//                                 spec.suggestions.map((option) => (
//                                   <SelectItem key={option} value={option} style={{ fontSize: "12px" }}>
//                                     {option}
//                                   </SelectItem>
//                                 ))
//                               ) : (
//                                 <SelectItem value="default" style={{ fontSize: "12px" }}>
//                                   No options available
//                                 </SelectItem>
//                               )}
//                             </SelectContent>
//                           </Select>
//                         </>
//                       ) : spec.type === "BOOLEAN" ? (
//                         <div className="flex items-center space-x-2">
//                           <Checkbox
//                             id={spec.id}
//                             checked={spec.value as boolean}
//                             onCheckedChange={(checked) => onSpecificationChange(spec.id, checked)}
//                             className="checkbox"
//                           />
//                           <Label htmlFor={spec.id} className="checkbox-label">
//                             {spec.name}
//                           </Label>
//                         </div>
//                       ) : (
//                         <>
//                           <Label htmlFor={spec.id} className="font-medium" style={{ fontSize: "12px" }}>
//                             {spec.name}
//                           </Label>
//                           <Input
//                             id={spec.id}
//                             name={spec.id}
//                             type={spec.type.toLowerCase()}
//                             value={spec.value as string | number}
//                             onChange={(e) => onSpecificationChange(spec.id, e.target.value)}
//                             placeholder={`Enter ${spec.name}`}
//                             className="w-full"
//                             style={{ fontSize: "12px" }}
//                           />
//                         </>
//                       )}
//                       {formErrors[spec.id] && (
//                         <p className="text-red-500 text-xs" style={{ fontSize: "12px" }}>
//                           {formErrors[spec.id]}
//                         </p>
//                       )}
//                     </div>
//                   ))
//                 ) : (
//                   <p style={{ fontSize: "12px" }}>No specifications available</p>
//                 )}
//               </div>
//             </div>
//           </AccordionContent>
//         </AccordionItem>
//       </Accordion>
//     </div>
//   )
// }

