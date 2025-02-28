
// "use client"

// import type React from "react"

// import { Phone, Mail, CheckCircle } from "lucide-react"
// import { useEffect, useState } from "react"
// import { motion, AnimatePresence } from "framer-motion"
// import { useRouter } from "next/navigation"
// import { FaDownload } from "react-icons/fa"

// import { Card, CardContent } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Label } from "@/components/ui/label"
// import { Button } from "@/components/ui/button"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
// import PublicLayout from "@/components/layout/PublicLayout"

// interface ServiceType {
//   id: string
//   name: string
// }

// interface RFQSpecification {
//   id: string
//   name: string
//   slug: string
//   type: "TEXT" | "BOOLEAN" | "SELECT"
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

// interface RFQ {
//   id?: string
//   title?: string
//   name?: string
//   company?: string
//   mobile?: string
//   email?: string
//   address?: string
//   description?: string
//   quantity?: string
//   leadTime?: string
//   status?: "PENDING" | "APPROVED" | "REJECTED"
//   services?: string[]
//   rfqSpecifications: RFQSpecification[]
//   [key: string]: any
//   projectName?: string
//   newsletter?: boolean
// }

// export default function RFQForm() {
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [isSubmitted, setIsSubmitted] = useState(false)
//   const [error, setError] = useState<string | null>(null)
//   const [formErrors, setFormErrors] = useState<{
//     [key: string]: string
//   }>({})
//   const [rfq, setRfq] = useState<RFQ>({
//     status: "PENDING",
//     name: "",
//     email: "",
//     company: "",
//     mobile: "",
//     address: "",
//     description: "",
//     services: [],
//     rfqSpecifications: [],
//     quantity: "",
//     projectName: "",
//   })

//   const [terms, setTerms] = useState(false)
//   const [serviceTypes, setServiceTypes] = useState<ServiceType[]>([])
//   const [selectedFiles, setSelectedFiles] = useState<File[]>([])
//   const [showSpecifications, setShowSpecifications] = useState(false)

//   const router = useRouter()

//   useEffect(() => {
//     const fetchServiceTypes = async () => {
//       try {
//         const response = await fetch("https://server.networkpcb.com/service")
//         if (!response.ok) {
//           throw new Error(`HTTP error! Status: ${response.status}`)
//         }
//         const result = await response.json()

//         if (Array.isArray(result.data)) {
//           setServiceTypes(result.data)
//         } else {
//           console.log("Expected an array in 'data' but got:", result.data)
//           setServiceTypes([])
//         }
//       } catch (error) {
//         console.log("Error fetching service types:", error)
//         setServiceTypes([])
//       }
//     }

//     fetchServiceTypes()
//   }, [])

//   useEffect(() => {
//     const fetchSpecifications = async () => {
//       console.log("Fetching specifications...")
//       try {
//         const response = await fetch("https://server.networkpcb.com/specifications")
//         if (!response.ok) {
//           throw new Error(`HTTP error! Status: ${response.status}`)
//         }
//         const result = await response.json()
//         console.log("Fetched specifications:", result)

//         if (Array.isArray(result.data)) {
//           const mappedSpecifications = result.data.map((spec: RFQSpecification) => ({
//             ...spec,
//             value: spec.type === "SELECT" ? "" : spec.type === "BOOLEAN" ? false : "",
//             suggestions: Array.isArray(spec.suggestions) ? spec.suggestions : [],
//           }))
//           setRfq((prev) => ({
//             ...prev,
//             rfqSpecifications: mappedSpecifications,
//           }))
//         } else {
//           console.log("Expected an array in 'data' but got:", result.data)
//           setRfq((prev) => ({ ...prev, rfqSpecifications: [] }))
//         }
//       } catch (error) {
//         console.log("Error fetching specifications:", error)
//         setRfq((prev) => ({ ...prev, rfqSpecifications: [] }))
//       }
//     }

//     fetchSpecifications()
//   }, [])

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     const { name, value, type } = e.target
//     const checked = e.target instanceof HTMLInputElement ? e.target.checked : undefined

//     setRfq((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }))
//   }

//   const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, checked, value } = event.target
//     if (name === "terms") {
//       setTerms(checked)
//     } else if (name === "services") {
//       setRfq((prev) => ({
//         ...prev,
//         services: checked ? [...(prev.services || []), value] : (prev.services || []).filter((id) => id !== value),
//       }))
//     }
//   }

//   const handleRFQSpecificationChange = (id: string, value: string | number | boolean) => {
//     console.log("Changing RFQ specification:", id, "New value:", value)
//     setRfq((prev) => ({
//       ...prev,
//       rfqSpecifications: prev.rfqSpecifications.map((spec) => (spec.id === id ? { ...spec, value } : spec)),
//     }))
//   }

//   const validateForm = (): boolean => {
//     console.log("Validating form...")
//     let valid = true
//     const newFormErrors: { [key: string]: string } = {}

//     if (!rfq.name) {
//       newFormErrors.name = "Name is required."
//       valid = false
//     }
//     if (!rfq.email) {
//       newFormErrors.email = "Email is required."
//       valid = false
//     } else {
//       const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
//       if (!emailRegex.test(rfq.email)) {
//         newFormErrors.email = "Please enter a valid email address."
//         valid = false
//       }
//     }
//     if (!terms) {
//       newFormErrors.terms = "You must accept the Terms & Conditions to submit."
//       valid = false
//     }

//     // Validate required specifications
//     rfq.rfqSpecifications.forEach((spec) => {
//       if (spec.isRequired && (spec.value === "" || spec.value === false)) {
//         newFormErrors[spec.id] = `${spec.name} is required.`
//         valid = false
//       }
//     })

//     setFormErrors(newFormErrors)
//     console.log("Form validation result:", valid, "Errors:", newFormErrors)
//     return valid
//   }

//   const handleSubmit = async () => {
//     console.log("Starting form submission. Current RFQ state:", rfq)
//     if (!validateForm()) {
//       console.log("Form validation failed")
//       return
//     }

//     if (!terms) {
//       setError("You must agree to the terms and conditions.")
//       return
//     }

//     setIsSubmitting(true)
//     setError(null)

//     try {
//       const formDataToUpload = new FormData()
//       selectedFiles.forEach((file) => {
//         formDataToUpload.append("files", file)
//       })

//       // Upload Files
//       const fileResponse = await fetch("https://server.networkpcb.com/upload", {
//         method: "POST",
//         body: formDataToUpload,
//       })

//       if (!fileResponse.ok) {
//         const fileErrorText = await fileResponse.text()
//         console.log("File upload error:", fileErrorText)
//         setError(`Failed to upload files: ${fileErrorText || "Unknown error"}`)
//         return
//       }

//       const fileUploadData = await fileResponse.json()
//       console.log("File upload response:", fileUploadData)

//       if (!fileUploadData.data || !Array.isArray(fileUploadData.data)) {
//         console.log("Expected fileUploadData.data to be an array, but got:", fileUploadData)
//         setError("Unexpected response format from file upload")
//         return
//       }

//       const uploadedFileNames = fileUploadData.data.map((file: any) => file.filename)

//       // Construct request data
//       const requestData = {
//         ...rfq,
//         files: uploadedFileNames.map((filename: string) => ({ filename })),
//       }
//       console.log("Submitting RFQ with data:", requestData)

//       // Submit RFQ Form
//       const formResponse = await fetch("https://server.networkpcb.com/rfq", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(requestData),
//       })

//       if (!formResponse.ok) {
//         const formErrorText = await formResponse.text()
//         console.log("Form submission error:", formErrorText)
//         setError(`Failed to submit RFQ form: ${formErrorText || "Unknown error"}`)
//         return
//       }

//       await formResponse.json()
//       console.log("RFQ submitted successfully")
//       setIsSubmitted(true)
//     } catch (error) {
//       console.log("Error submitting RFQ:", error)
//       setError("An unexpected error occurred. Please try again.")
//     } finally {
//       setIsSubmitting(false)
//       console.log("Form submission process completed")
//     }
//   }

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const files = e.target.files ? Array.from(e.target.files) : []
//     const validFiles: File[] = []
//     const invalidFiles: string[] = []
//     const acceptedFileExtensions = [
//       "zip",
//       "rar",
//       "xls",
//       "doc",
//       "csv",
//       "pdf",
//       "txt",
//       "sch",
//       "schdoc",
//       "cam",
//       "brd",
//       "pcb",
//       "pcbdoc",
//       "dxf",
//       "dwg",
//       "hpgl",
//       "step",
//       "stp",
//       "prjpcb",
//       "dsn",
//       "asc",
//       "job",
//     ]

//     files.forEach((file) => {
//       const fileExtension = file.name.split(".").pop()?.toLowerCase()
//       if (fileExtension && acceptedFileExtensions.includes(fileExtension)) {
//         validFiles.push(file)
//       } else {
//         invalidFiles.push(file.name)
//       }
//     })

//     if (invalidFiles.length > 0) {
//       alert(`The following files are not supported: ${invalidFiles.join(", ")}`)
//     }

//     setSelectedFiles((prevFiles) => [...prevFiles, ...validFiles])
//   }

//   const removeFile = (index: number) => {
//     setSelectedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index))
//   }

//   const downloadFile = (file: File) => {
//     const url = URL.createObjectURL(file)
//     const link = document.createElement("a")
//     link.href = url
//     link.download = file.name
//     link.click()
//     URL.revokeObjectURL(url)
//   }

//   return (
//     <PublicLayout>
//       <div className="min-h-screen w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
//         <div className="mt-32 border-t border-gray-200 ">
//           <section className=" w-full max-w-[1100px] mx-auto rounded-lg shadow-md overflow-hidden mt-10">
//             <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6 border-b border-gray-200">
//               <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0">Request for Quote</h1>
//               <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
//                 <div className="flex items-center">
//                   <Phone className="h-4 w-4 mr-2" />
//                   <span className="text-sm">(408) 943-8760</span>
//                 </div>
//                 <div className="flex items-center">
//                   <Mail className="h-4 w-4 mr-2" />
//                   <a href="mailto:sales@networkpcb.com" className="hover:underline text-sm">
//                     sales@networkpcb.com
//                   </a>
//                 </div>
//               </div>
//             </div>

//             <AnimatePresence>
//               {!isSubmitted ? (
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   exit={{ opacity: 0 }}
//                   className="p-4 sm:p-6 "
//                 >
//                   <Card className="w-full p-2 sm:p-6">
//                     <CardContent className="p-4 sm:p-6 ">
//                       <form
//                         onSubmit={(e) => {
//                           e.preventDefault()
//                           handleSubmit()
//                         }}
//                         className="space-y-6"
//                       >
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
//                           <div className="space-y-2">
//                             <Label htmlFor="name">Name</Label>
//                             <Input
//                               id="name"
//                               name="name"
//                               placeholder="Enter your name"
//                               onChange={handleInputChange}
//                               required
//                               pattern="[A-Za-z ]+"
//                               title="Please enter only alphabetic characters"
//                             />
//                             {formErrors.name && <p className="text-red-500 text-xs">{formErrors.name}</p>}
//                           </div>
//                           <div className="space-y-2">
//                             <Label htmlFor="email">Email</Label>
//                             <Input
//                               id="email"
//                               name="email"
//                               type="email"
//                               placeholder="Enter your email"
//                               onChange={handleInputChange}
//                               required
//                             />
//                             {formErrors.email && <p className="text-red-500 text-xs">{formErrors.email}</p>}
//                           </div>
//                           <div className="space-y-2">
//                             <Label htmlFor="company">Company</Label>
//                             <Input
//                               id="company"
//                               name="company"
//                               placeholder="Enter your company name"
//                               onChange={handleInputChange}
//                             />
//                           </div>
//                           <div className="space-y-2">
//                             <Label htmlFor="mobile">Mobile</Label>
//                             <Input
//                               id="mobile"
//                               name="mobile"
//                               type="tel"
//                               placeholder="Enter your mobile number"
//                               onChange={handleInputChange}
//                               pattern="[0-9]{10}"
//                               maxLength={10}
//                               title="Please enter a 10-digit phone number"
//                             />
//                           </div>
//                           <div className="space-y-2">
//                             <Label htmlFor="address">Address</Label>
//                             <Input
//                               id="address"
//                               name="address"
//                               placeholder="Enter your address"
//                               onChange={handleInputChange}
//                             />
//                           </div>
//                         </div>

//                         <div className="space-y-2">
//                           <Label htmlFor="projectName">Project Name</Label>
//                           <Input
//                             id="projectName"
//                             name="projectName"
//                             placeholder="Enter the project name"
//                             onChange={handleInputChange}
//                           />
//                         </div>

//                         <div className="space-y-2">
//                           <Label htmlFor="quantity">Quantity</Label>
//                           <Input
//                             id="quantity"
//                             name="quantity"
//                             placeholder="Enter the quantity"
//                             onChange={handleInputChange}
//                           />
//                         </div>

//                         <div className="space-y-2">
//                           <Label>Service Type</Label>
//                           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                             {serviceTypes && serviceTypes.length > 0 ? (
//                               [0, 1, 2].map((columnIndex) => (
//                                 <div key={columnIndex} className="space-y-2">
//                                   {serviceTypes.slice(columnIndex * 2, columnIndex * 2 + 2).map((type) => (
//                                     <div key={type.id} className="flex items-center space-x-2">
//                                       <Checkbox
//                                         id={type.id}
//                                         name="services"
//                                         value={type.id}
//                                         checked={rfq.services?.includes(type.id) ?? false}
//                                         onCheckedChange={(checked) => {
//                                           handleCheckboxChange({
//                                             target: { name: "services", checked: checked as boolean, value: type.id },
//                                           } as React.ChangeEvent<HTMLInputElement>)
//                                         }}
//                                       />
//                                       <Label htmlFor={type.id} className="text-sm">
//                                         {type.name}
//                                       </Label>
//                                     </div>
//                                   ))}
//                                 </div>
//                               ))
//                             ) : (
//                               <p>No service types available</p>
//                             )}
//                           </div>
//                         </div>

//                         <div className="space-y-2">
//                           <Accordion type="single" collapsible className="w-full">
//                             <AccordionItem value="specifications">
//                               <AccordionTrigger className="text-lg font-medium">Add Specifications</AccordionTrigger>
//                               <AccordionContent>
//                                 <div className="space-y-4 mt-4 p-4 border border-gray-200 rounded-md bg-gray-50">
//                                   <Label className="text-md font-medium">RFQ Specifications</Label>
//                                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//                                     {rfq.rfqSpecifications && rfq.rfqSpecifications.length > 0 ? (
//                                       rfq.rfqSpecifications.map((spec) => (
//                                         <div key={spec.id} className="space-y-2">
//                                           <Label htmlFor={spec.id} className="font-medium">
//                                             {spec.name}
//                                           </Label>
//                                           {spec.type === "SELECT" ? (
//                                             <Select
//                                               onValueChange={(value) => handleRFQSpecificationChange(spec.id, value)}
//                                               defaultValue={spec.value as string}
//                                             >
//                                               <SelectTrigger className="w-full">
//                                                 <SelectValue placeholder={`Select ${spec.name}`} />
//                                               </SelectTrigger>
//                                               <SelectContent>
//                                                 {spec.suggestions && spec.suggestions.length > 0 ? (
//                                                   spec.suggestions.map((option) => (
//                                                     <SelectItem key={option} value={option}>
//                                                       {option}
//                                                     </SelectItem>
//                                                   ))
//                                                 ) : (
//                                                   <SelectItem value="default">No options available</SelectItem>
//                                                 )}
//                                               </SelectContent>
//                                             </Select>
//                                           ) : spec.type === "BOOLEAN" ? (
//                                             <div className="flex items-center space-x-2">
//                                               <Checkbox
//                                                 id={spec.id}
//                                                 checked={spec.value as boolean}
//                                                 onCheckedChange={(checked) =>
//                                                   handleRFQSpecificationChange(spec.id, checked)
//                                                 }
//                                               />
//                                               <Label htmlFor={spec.id} className="text-sm font-normal">
//                                                 {spec.name}
//                                               </Label>
//                                             </div>
//                                           ) : (
//                                             <Input
//                                               id={spec.id}
//                                               name={spec.id}
//                                               type={spec.type.toLowerCase()}
//                                               value={spec.value as string | number}
//                                               onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
//                                               placeholder={`Enter ${spec.name}`}
//                                               className="w-full"
//                                             />
//                                           )}
//                                           {formErrors[spec.id] && (
//                                             <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>
//                                           )}
//                                         </div>
//                                       ))
//                                     ) : (
//                                       <p>No specifications available</p>
//                                     )}
//                                   </div>
//                                 </div>
//                               </AccordionContent>
//                             </AccordionItem>
//                           </Accordion>
//                         </div>

//                         <div className="space-y-2">
//                           <Label htmlFor="description">Description</Label>
//                           <Textarea
//                             id="description"
//                             name="description"
//                             placeholder="Enter a description of the part or service"
//                             rows={4}
//                             onChange={handleInputChange}
//                           />
//                         </div>

//                         <div className="relative">
//                           <Label htmlFor="file-upload" className="block mb-2 text-sm font-medium text-gray-700">
//                             Upload Files
//                           </Label>
//                           <input type="file" id="file-upload" onChange={handleFileChange} multiple className="hidden" />
//                           <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
//                             <label
//                               htmlFor="file-upload"
//                               className="cursor-pointer items-center px-4 py-2 bg-gray-50 text-gray-700 rounded-md border-2 border-gray-300 text-sm font-semibold hover:bg-gray-100 transition-colors"
//                             >
//                               Choose File
//                             </label>
//                             <span className="text-sm text-gray-600 sm:mt-0 mt-2 break-words">
//                               {selectedFiles.length > 0
//                                 ? selectedFiles.map((file) => file.name).join(", ")
//                                 : "No file chosen"}
//                             </span>
//                           </div>
//                         </div>

//                         {/* New file upload information section with green-yellow color mix */}
//                         <div className=" border border-green-200 rounded-md p-4 mt-4">
//                           <p className="text-sm text-green-800 font-medium mb-2">Accepted files:</p>
//                           <p className="text-sm text-green-700 mb-2">
//                             zip or rar format with BOM/P&P files; XLSX, DOC, CSV, PDF, TXT, CAD/CAM files [SCH, SCHDOC,
//                             CAM, BRD, PCB, PCBDOC, DXF, DWG, HPGL, STEP, STP, PRJPCB, DSN, ASC, JOB]
//                           </p>
//                           <ul className="text-sm text-green-700 list-disc list-inside space-y-1">
//                             <li>Zip files within Zip files are not accepted and will be rejected.</li>
//                             <li>Maximum file size: 50MB per file, 200MB total per upload session.</li>
//                             <li>Nested archives are limited to one level deep.</li>
//                             <li>BOM and P&P files must be included within zip or rar archives.</li>
//                           </ul>
//                         </div>

//                         {selectedFiles.length > 0 && (
//                           <div className="mt-4">
//                             <h4 className="text-sm font-medium mb-2">Selected Files:</h4>
//                             <ul className="space-y-2">
//                               {selectedFiles.map((file, index) => (
//                                 <li
//                                   key={index}
//                                   className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded"
//                                 >
//                                   <span className="truncate flex-grow">{file.name}</span>
//                                   <div className="flex items-center space-x-2">
//                                     <Button
//                                       type="button"
//                                       variant="ghost"
//                                       size="icon"
//                                       onClick={() => downloadFile(file)}
//                                       className="h-8 w-8"
//                                     >
//                                       <FaDownload size={16} />
//                                       <span className="sr-only">Download</span>
//                                     </Button>
//                                     <Button
//                                       type="button"
//                                       variant="ghost"
//                                       size="icon"
//                                       onClick={() => removeFile(index)}
//                                       className="h-8 w-8 text-red-500 hover:text-red-700"
//                                     >
//                                       <span className="sr-only">Remove</span>×
//                                     </Button>
//                                   </div>
//                                 </li>
//                               ))}
//                             </ul>
//                           </div>
//                         )}

//                         <div className="flex items-center space-x-2">
//                           <Checkbox
//                             id="terms"
//                             checked={terms}
//                             onCheckedChange={(checked) => {
//                               handleCheckboxChange({
//                                 target: { name: "terms", checked: checked as boolean },
//                               } as React.ChangeEvent<HTMLInputElement>)
//                             }}
//                           />
//                           <Label htmlFor="terms" className="text-sm">
//                             I accept the{" "}
//                             <a href="/terms-conditions" className="text-blue-600 underline">
//                               Terms & Conditions
//                             </a>
//                           </Label>
//                         </div>
//                         {!terms && formErrors.terms && <p className="text-red-500 text-xs">{formErrors.terms}</p>}

//                         <div className="flex items-center space-x-2">
//                           <Checkbox
//                             id="newsletter"
//                             checked={rfq.newsletter || false}
//                             onCheckedChange={(checked) => {
//                               setRfq((prev) => ({ ...prev, newsletter: checked as boolean }))
//                             }}
//                           />
//                           <Label htmlFor="newsletter" className="text-sm">
//                             Subscribe to NPCB Newsletter
//                           </Label>
//                         </div>

//                         <div className="flex justify-center sm:justify-end">
//                           <Button type="submit" className="w-full sm:w-auto px-8" disabled={isSubmitting}>
//                             {isSubmitting ? "Submitting..." : "Submit RFQ"}
//                           </Button>
//                         </div>
//                       </form>
//                     </CardContent>
//                   </Card>
//                 </motion.div>
//               ) : (
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   exit={{ opacity: 0 }}
//                   className="text-center p-4"
//                 >
//                   <CheckCircle className="text-green-500 mx-auto h-16 w-16 mb-4" />
//                   <h2 className="text-xl font-bold text-green-600">Your request has been successfully submitted!</h2>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </section>
//         </div>
//       </div>
//     </PublicLayout>
//   )
// }









// "use client"

// import type React from "react"

// import { Phone, Mail, CheckCircle } from "lucide-react"
// import { useEffect, useState } from "react"
// import { motion, AnimatePresence } from "framer-motion"
// import { useRouter } from "next/navigation"
// import { FaDownload } from "react-icons/fa"

// import { Card, CardContent } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Label } from "@/components/ui/label"
// import { Button } from "@/components/ui/button"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
// import PublicLayout from "@/components/layout/PublicLayout"

// interface ServiceType {
//   id: string
//   name: string
// }

// interface RFQSpecification {
//   id: string
//   name: string
//   slug: string
//   type: "TEXT" | "BOOLEAN" | "SELECT"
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

// interface RFQ {
//   id?: string
//   title?: string
//   name?: string
//   company?: string
//   mobile?: string
//   email?: string
//   address?: string
//   description?: string
//   quantity?: string
//   leadTime?: string
//   status?: "PENDING" | "APPROVED" | "REJECTED" | "CREATED"
//   services?: ServiceType[]
//   rfqSpecifications: RFQSpecification[]
//   [key: string]: any
//   projectName?: string
//   newsletter?: boolean
//   createdAt?: string
//   files?: {
//     id: string
//     filename: string
//     originalname: string
//     mimetype: string
//     size: number
//   }[]
//   customerId?: string | null
//   updatedAt?: string
//   deletedAt?: string | null
//   createdBy?: string | null
//   isArchived?: boolean
// }

// export default function RFQForm() {
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [isSubmitted, setIsSubmitted] = useState(false)
//   const [error, setError] = useState<string | null>(null)
//   const [formErrors, setFormErrors] = useState<{
//     [key: string]: string
//   }>({})
//   const [rfq, setRfq] = useState<RFQ>({
//     id: "",
//     name: "",
//     customerId: null,
//     createdAt: "",
//     projectName: "",
//     company: "",
//     mobile: "",
//     email: "",
//     address: "",
//     description: "",
//     quantity: "",
//     updatedAt: "",
//     deletedAt: null,
//     createdBy: null,
//     status: "PENDING",
//     isArchived: false,
//     services: [],
//     rfqSpecifications: [],
//     files: [],
//   })
//   const [submissionError, setSubmissionError] = useState<string | null>(null)

//   const [terms, setTerms] = useState(false)
//   const [serviceTypes, setServiceTypes] = useState<ServiceType[]>([])
//   const [selectedFiles, setSelectedFiles] = useState<File[]>([])
//   const [showSpecifications, setShowSpecifications] = useState(false)

//   const router = useRouter()

//   useEffect(() => {
//     const fetchServiceTypes = async () => {
//       try {
//         const response = await fetch("https://server.networkpcb.com/service")
//         if (!response.ok) {
//           throw new Error(`HTTP error! Status: ${response.status}`)
//         }
//         const result = await response.json()

//         if (Array.isArray(result.data)) {
//           setServiceTypes(result.data)
//         } else {
//           console.log("Expected an array in 'data' but got:", result.data)
//           setServiceTypes([])
//         }
//       } catch (error) {
//         console.log("Error fetching service types:", error)
//         setServiceTypes([])
//       }
//     }

//     fetchServiceTypes()
//   }, [])

//   useEffect(() => {
//     const fetchSpecifications = async () => {
//       console.log("Fetching specifications...")
//       try {
//         const response = await fetch("https://server.networkpcb.com/specifications")
//         if (!response.ok) {
//           throw new Error(`HTTP error! Status: ${response.status}`)
//         }
//         const result = await response.json()
//         console.log("Fetched specifications:", result)

//         if (Array.isArray(result.data)) {
//           const mappedSpecifications = result.data.map((spec: RFQSpecification) => ({
//             ...spec,
//             value: spec.type === "SELECT" ? "" : spec.type === "BOOLEAN" ? false : "",
//             suggestions: Array.isArray(spec.suggestions) ? spec.suggestions : [],
//           }))
//           setRfq((prev) => ({
//             ...prev,
//             rfqSpecifications: mappedSpecifications,
//           }))
//         } else {
//           console.log("Expected an array in 'data' but got:", result.data)
//           setRfq((prev) => ({ ...prev, rfqSpecifications: [] }))
//         }
//       } catch (error) {
//         console.log("Error fetching specifications:", error)
//         setRfq((prev) => ({ ...prev, rfqSpecifications: [] }))
//       }
//     }

//     fetchSpecifications()
//   }, [])

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     const { name, value, type } = e.target
//     const checked = e.target instanceof HTMLInputElement ? e.target.checked : undefined

//     setRfq((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }))
//   }

//   const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, checked, value } = event.target
//     if (name === "terms") {
//       setTerms(checked)
//     } else if (name === "services") {
//       setRfq((prev) => {
//         const updatedServices = checked
//           ? [...(prev.services || []), { id: value, name: "" }]
//           : (prev.services || []).filter((service) => service.id !== value)
//         console.log("Updated services:", updatedServices)
//         return {
//           ...prev,
//           services: updatedServices,
//         }
//       })
//     }
//   }

//   const handleRFQSpecificationChange = (id: string, value: string | number | boolean) => {
//     console.log("Changing RFQ specification:", id, "New value:", value)
//     setRfq((prev) => {
//       const updatedRfq = {
//         ...prev,
//         rfqSpecifications: prev.rfqSpecifications.map((spec) => (spec.id === id ? { ...spec, value } : spec)),
//       }
//       console.log("Updated RFQ state:", updatedRfq)
//       return updatedRfq
//     })
//   }

//   const validateForm = (): boolean => {
//     console.log("Validating form...")
//     let valid = true
//     const newFormErrors: { [key: string]: string } = {}

//     if (!rfq.name) {
//       newFormErrors.name = "Name is required."
//       valid = false
//     }
//     if (!rfq.email) {
//       newFormErrors.email = "Email is required."
//       valid = false
//     } else {
//       const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
//       if (!emailRegex.test(rfq.email)) {
//         newFormErrors.email = "Please enter a valid email address."
//         valid = false
//       }
//     }
//     if (!terms) {
//       newFormErrors.terms = "You must accept the Terms & Conditions to submit."
//       valid = false
//     }

//     // Validate required specifications
//     rfq.rfqSpecifications.forEach((spec) => {
//       if (spec.isRequired && (spec.value === "" || spec.value === false)) {
//         newFormErrors[spec.id] = `${spec.name} is required.`
//         valid = false
//       }
//     })

//     setFormErrors(newFormErrors)
//     console.log("Form validation result:", valid, "Errors:", newFormErrors)
//     return valid
//   }

//   const handleSubmit = async () => {
//     setSubmissionError(null)
//     console.log("Starting form submission. Current RFQ state:", rfq)
//     if (!validateForm()) {
//       console.log("Form validation failed")
//       return
//     }

//     if (!terms) {
//       setError("You must agree to the terms and conditions.")
//       return
//     }

//     setIsSubmitting(true)
//     setError(null)

//     try {
//       const formDataToUpload = new FormData()
//       selectedFiles.forEach((file) => {
//         formDataToUpload.append("files", file)
//       })

//       // Upload Files
//       const fileResponse = await fetch("https://server.networkpcb.com/upload", {
//         method: "POST",
//         body: formDataToUpload,
//       })

//       if (!fileResponse.ok) {
//         const fileErrorText = await fileResponse.text()
//         console.log("File upload error:", fileErrorText)
//         setError(`Failed to upload files: ${fileErrorText || "Unknown error"}`)
//         return
//       }

//       const fileUploadData = await fileResponse.json()
//       console.log("File upload response:", fileUploadData)

//       if (!fileUploadData.data || !Array.isArray(fileUploadData.data)) {
//         console.log("Expected fileUploadData.data to be an array, but got:", fileUploadData)
//         setError("Unexpected response format from file upload")
//         return
//       }

//       const uploadedFiles = fileUploadData.data.map((file: any) => ({
//         id: file.id,
//       }))

//       // Construct request data
//       const requestData = {
//         name: rfq.name,
//         projectName: rfq.projectName,
//         company: rfq.company,
//         mobile: rfq.mobile,
//         email: rfq.email,
//         address: rfq.address,
//         description: rfq.description,
//         quantity: rfq.quantity,
//         services: rfq.services?.filter((service) => service && service.id).map((service) => ({ id: service.id })) || [],
//         rfqSpecs: rfq.rfqSpecifications
//           .filter((spec) => spec.value !== "" && spec.value !== false)
//           .map((spec) => ({
//             specId: spec.id,
//             value: spec.value,
//           })),
//         files: uploadedFiles,
//         newsletter: rfq.newsletter,
//       }
//       console.log("Final request data:", JSON.stringify(requestData, null, 2))

//       // Submit RFQ Form
//       const formResponse = await fetch("https://server.networkpcb.com/rfq", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(requestData),
//       })

//       if (!formResponse.ok) {
//         const formErrorText = await formResponse.text()
//         console.log("Form submission error:", formErrorText)
//         setError(`Failed to submit RFQ form: ${formErrorText || "Unknown error"}`)
//         return
//       }

//       const responseData = await formResponse.json()
//       console.log("RFQ submitted successfully:", responseData)
//       if (responseData.data && typeof responseData.data === "object") {
//         setRfq(responseData.data)
//         setIsSubmitted(true)
//       } else {
//         console.error("Unexpected response data structure:", responseData)
//         setError("Unexpected response from the server. Please try again.")
//       }
//     } catch (error) {
//       console.log("Error submitting RFQ:", error)
//       setSubmissionError("An unexpected error occurred. Please try again.")
//     } finally {
//       setIsSubmitting(false)
//       console.log("Form submission process completed")
//     }
//   }

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const files = e.target.files ? Array.from(e.target.files) : []
//     const validFiles: File[] = []
//     const invalidFiles: string[] = []
//     // const acceptedFileExtensions = [
//     //   "zip",
//     //   "rar",
//     //   "xls",
//     //   "doc",
//     //   "csv",
//     //   "pdf",
//     //   "txt",
//     //   "sch",
//     //   "schdoc",
//     //   "cam",
//     //   "brd",
//     //   "pcb",
//     //   "pcbdoc",
//     //   "dxf",
//     //   "dwg",
//     //   "hpgl",
//     //   "step",
//     //   "stp",
//     //   "prjpcb",
//     //   "dsn",
//     //   "asc",
//     //   "job",
//     // ]

//     const acceptedFileExtensions = [
//       "zip", "rar", "xls", "xlsx", "doc", "docx", "csv", "pdf", "txt",
//       "sch", "schdoc", "brd", "pcb", "pcbdoc", "dsn", "prjpcb",
//       "dxf", "dwg", "step", "stp", "iges", "igs",
//       "gbr", "ger", "gbl", "gtl", "gbs", "gts", "gbo", "gto", "gm1", "gko",
//       "drl", "xln", "ncl", "nsv",
//       "pos", "bom",
//       "fab", "asm",
//       "tgz", "tar.gz", "xmlz",
//       "sim", "net", "specctra",
//       "cam", "job",
//       "lbr", "prt",
//       "jpg", "jpeg", "png",
//       "hpgl", "asc"
//     ];

//     files.forEach((file) => {
//       const fileExtension = file.name.split(".").pop()?.toLowerCase()
//       if (fileExtension && acceptedFileExtensions.includes(fileExtension)) {
//         validFiles.push(file)
//       } else {
//         invalidFiles.push(file.name)
//       }
//     })

//     if (invalidFiles.length > 0) {
//       alert(`The following files are not supported: ${invalidFiles.join(", ")}`)
//     }

//     setSelectedFiles((prevFiles) => [...prevFiles, ...validFiles])
//   }

//   const removeFile = (index: number) => {
//     setSelectedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index))
//   }

//   const downloadFile = (file: File) => {
//     const url = URL.createObjectURL(file)
//     const link = document.createElement("a")
//     link.href = url
//     link.download = file.name
//     link.click()
//     URL.revokeObjectURL(url)
//   }

//   return (
//     <PublicLayout>
//       <div className="min-h-screen w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12 ">
//         <div className="mt-32 border-t border-gray-200 ">
//           <section className=" w-full max-w-[1100px] mx-auto rounded-lg shadow-md overflow-hidden mt-10">
//             <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6 border-b border-gray-200">
//               <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0">Request for Quote</h1>
//               <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
//                 <div className="flex items-center">
//                   <Phone className="h-4 w-4 mr-2" />
//                   <span className="text-sm">(408) 943-8760</span>
//                 </div>
//                 <div className="flex items-center">
//                   <Mail className="h-4 w-4 mr-2" />
//                   <a href="mailto:sales@networkpcb.com" className="hover:underline text-sm">
//                     sales@networkpcb.com
//                   </a>
//                 </div>
//               </div>
//             </div>

//             <AnimatePresence>
//               {!isSubmitted ? (
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   exit={{ opacity: 0 }}
//                   className="p-4 sm:p-6 "
//                 >
//                   <Card className="w-full p-2 sm:p-6">
//                     <CardContent className="p-4 sm:p-6 ">
//                       <form
//                         onSubmit={(e) => {
//                           e.preventDefault()
//                           handleSubmit()
//                         }}
//                         className="space-y-6"
//                       >
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
//                           <div className="space-y-2">
//                             <Label htmlFor="name">Name</Label>
//                             <Input
//                               id="name"
//                               name="name"
//                               placeholder="Enter your name"
//                               onChange={handleInputChange}
//                               required
//                               pattern="[A-Za-z ]+"
//                               title="Please enter only alphabetic characters"
//                             />
//                             {formErrors.name && <p className="text-red-500 text-xs">{formErrors.name}</p>}
//                           </div>
//                           <div className="space-y-2">
//                             <Label htmlFor="email">Email</Label>
//                             <Input
//                               id="email"
//                               name="email"
//                               type="email"
//                               placeholder="Enter your email"
//                               onChange={handleInputChange}
//                               required
//                             />
//                             {formErrors.email && <p className="text-red-500 text-xs">{formErrors.email}</p>}
//                           </div>
//                           <div className="space-y-2">
//                             <Label htmlFor="company">Company</Label>
//                             <Input
//                               id="company"
//                               name="company"
//                               placeholder="Enter your company name"
//                               onChange={handleInputChange}
//                             />
//                           </div>
//                           <div className="space-y-2">
//                             <Label htmlFor="mobile">Mobile</Label>
//                             <Input
//                               id="mobile"
//                               name="mobile"
//                               type="tel"
//                               placeholder="Enter your mobile number"
//                               onChange={handleInputChange}
//                               pattern="[0-9]{10}"
//                               maxLength={10}
//                               title="Please enter a 10-digit phone number"
//                             />
//                           </div>
//                           <div className="space-y-2">
//                             <Label htmlFor="address">Address</Label>
//                             <Input
//                               id="address"
//                               name="address"
//                               placeholder="Enter your address"
//                               onChange={handleInputChange}
//                             />
//                           </div>
//                         </div>

//                         <div className="space-y-2">
//                           <Label htmlFor="projectName">Project Name</Label>
//                           <Input
//                             id="projectName"
//                             name="projectName"
//                             placeholder="Enter the project name"
//                             onChange={handleInputChange}
//                           />
//                         </div>

//                         <div className="space-y-2">
//                           <Label htmlFor="quantity">Quantity</Label>
//                           <Input
//                             id="quantity"
//                             name="quantity"
//                             placeholder="Enter the quantity"
//                             onChange={handleInputChange}
//                           />
//                         </div>

//                         <div className="space-y-2">
//                           <Label>Service Type</Label>
//                           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                             {serviceTypes && serviceTypes.length > 0 ? (
//                               [0, 1, 2].map((columnIndex) => (
//                                 <div key={columnIndex} className="space-y-2">
//                                   {serviceTypes.slice(columnIndex * 2, columnIndex * 2 + 2).map((type) => (
//                                     <div key={type.id} className="flex items-center space-x-2">
//                                       <Checkbox
//                                         id={type.id}
//                                         name="services"
//                                         value={type.id}
//                                         checked={rfq.services?.some((service) => service.id === type.id) ?? false}
//                                         onCheckedChange={(checked) => {
//                                           handleCheckboxChange({
//                                             target: { name: "services", checked: checked as boolean, value: type.id },
//                                           } as React.ChangeEvent<HTMLInputElement>)
//                                         }}
//                                       />
//                                       <Label htmlFor={type.id} className="text-sm">
//                                         {type.name}
//                                       </Label>
//                                     </div>
//                                   ))}
//                                 </div>
//                               ))
//                             ) : (
//                               <p>No service types available</p>
//                             )}
//                           </div>
//                         </div>

//                         <div className="space-y-2">
//                           <Accordion type="single" collapsible className="w-full">
//                             <AccordionItem value="specifications">
//                               <AccordionTrigger className="text-lg font-medium">Add Specifications</AccordionTrigger>
//                               <AccordionContent>
//                                 <div className="space-y-4 mt-4 p-4 border border-gray-200 rounded-md bg-gray-50">
//                                   <Label className="text-md font-medium">RFQ Specifications</Label>
//                                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//                                     {rfq.rfqSpecifications && rfq.rfqSpecifications.length > 0 ? (
//                                       rfq.rfqSpecifications.map((spec) => (
//                                         <div key={spec.id} className="space-y-2">
//                                           <Label htmlFor={spec.id} className="font-medium">
//                                             {spec.name}
//                                           </Label>
//                                           {spec.type === "SELECT" ? (
//                                             <Select
//                                               onValueChange={(value) => handleRFQSpecificationChange(spec.id, value)}
//                                               defaultValue={spec.value as string}
//                                             >
//                                               <SelectTrigger className="w-full">
//                                                 <SelectValue placeholder={`Select ${spec.name}`} />
//                                               </SelectTrigger>
//                                               <SelectContent>
//                                                 {spec.suggestions && spec.suggestions.length > 0 ? (
//                                                   spec.suggestions.map((option) => (
//                                                     <SelectItem key={option} value={option}>
//                                                       {option}
//                                                     </SelectItem>
//                                                   ))
//                                                 ) : (
//                                                   <SelectItem value="default">No options available</SelectItem>
//                                                 )}
//                                               </SelectContent>
//                                             </Select>
//                                           ) : spec.type === "BOOLEAN" ? (
//                                             <div className="h-12">
//                                               <Checkbox
//                                                 id={spec.id}
//                                                 className="h-[12px] w-[12px]"
//                                                 checked={spec.value as boolean}
//                                                 onCheckedChange={(checked) =>
//                                                   handleRFQSpecificationChange(spec.id, checked)
//                                                 }
//                                               />
//                                               <Label htmlFor={spec.id} className="text-sm font-normal">
//                                                 {spec.name}
//                                               </Label>
//                                             </div>
//                                           ) : (
//                                             <Input
//                                               id={spec.id}
//                                               name={spec.id}
//                                               type={spec.type.toLowerCase()}
//                                               value={spec.value as string | number}
//                                               onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
//                                               placeholder={`Enter ${spec.name}`}
//                                               className="w-full"
//                                             />
//                                           )}
//                                           {formErrors[spec.id] && (
//                                             <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>
//                                           )}
//                                         </div>
//                                       ))
//                                     ) : (
//                                       <p>No specifications available</p>
//                                     )}
//                                   </div>
//                                 </div>
//                               </AccordionContent>
//                             </AccordionItem>
//                           </Accordion>
//                         </div>

//                         <div className="space-y-2">
//                           <Label htmlFor="description">Description</Label>
//                           <Textarea
//                             id="description"
//                             name="description"
//                             placeholder="Enter a description of the part or service"
//                             rows={4}
//                             onChange={handleInputChange}
//                           />
//                         </div>

//                         <div className="relative">
//                           <Label htmlFor="file-upload" className="block mb-2 text-sm font-medium text-gray-700">
//                             Upload Files
//                           </Label>
//                           <input type="file" id="file-upload" onChange={handleFileChange} multiple className="hidden" />
//                           <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
//                             <label
//                               htmlFor="file-upload"
//                               className="cursor-pointer items-center px-4 py-2 bg-gray-50 text-gray-700 rounded-md border-2 border-gray-300 text-sm font-semibold hover:bg-gray-100 transition-colors"
//                             >
//                               Choose File
//                             </label>
//                             <span className="text-sm text-gray-600 sm:mt-0 mt-2 break-words">
//                               {selectedFiles.length > 0
//                                 ? selectedFiles.map((file) => file.name).join(", ")
//                                 : "No file chosen"}
//                             </span>
//                           </div>
//                         </div>

//                         {/* New file upload information section with green-yellow color mix */}
//                         <div className=" border border-green-200 rounded-md p-4 mt-4">
//                           <p className="text-sm text-green-800 font-medium mb-2">Accepted files:</p>
//                           <p className="text-[12px] text-green-700 mb-2">
//                             {`zip or rar format with BOM/P&P files; XLSX, DOC, CSV, PDF, TXT, CAD/CAM files ["zip", "rar", "xls", "xlsx", "doc", "docx", "csv", "pdf", "txt",
//   "sch", "schdoc", "brd", "pcb", "pcbdoc", "dsn", "prjpcb",
//   "dxf", "dwg", "step", "stp", "iges", "igs",
//   "gbr", "ger", "gbl", "gtl", "gbs", "gts", "gbo", "gto", "gm1", "gko",
//   "drl", "xln", "ncl", "nsv",
//   "pos", "bom",
//   "fab", "asm",
//   "tgz", "tar.gz", "xmlz",
//   "sim", "net", "specctra",
//   "cam", "job",
//   "lbr", "prt",
//   "jpg", "jpeg", "png",
//   "hpgl", "asc"]`}
//                           </p>

//                           <ul className="text-sm text-green-700 list-disc list-inside space-y-1">
//                             <li>Zip files within Zip files are not accepted and will be rejected.</li>
//                             <li>Maximum file size: 50MB per file, 200MB total per upload session.</li>
//                             <li>Nested archives are limited to one level deep.</li>
//                             <li>BOM and P&P files must be included within zip or rar archives.</li>
//                           </ul>
//                         </div>

//                         {selectedFiles.length > 0 && (
//                           <div className="mt-4">
//                             <h4 className="text-sm font-medium mb-2">Selected Files:</h4>
//                             <ul className="space-y-2">
//                               {selectedFiles.map((file, index) => (
//                                 <li
//                                   key={index}
//                                   className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded"
//                                 >
//                                   <span className="truncate flex-grow">{file.name}</span>
//                                   <div className="flex items-center space-x-2">
//                                     <Button
//                                       type="button"
//                                       variant="ghost"
//                                       size="icon"
//                                       onClick={() => downloadFile(file)}
//                                       className="h-8 w-8"
//                                     >
//                                       <FaDownload size={16} />
//                                       <span className="sr-only">Download</span>
//                                     </Button>
//                                     <Button
//                                       type="button"
//                                       variant="ghost"
//                                       size="icon"
//                                       onClick={() => removeFile(index)}
//                                       className="h-8 w-8 text-red-500 hover:text-red-700"
//                                     >
//                                       <span className="sr-only">Remove</span>×
//                                     </Button>
//                                   </div>
//                                 </li>
//                               ))}
//                             </ul>
//                           </div>
//                         )}

//                         <div className="flex items-center space-x-2">
//                           <Checkbox
//                             id="terms"
//                             checked={terms}
//                             onCheckedChange={(checked) => {
//                               handleCheckboxChange({
//                                 target: { name: "terms", checked: checked as boolean },
//                               } as React.ChangeEvent<HTMLInputElement>)
//                             }}
//                           />
//                           <Label htmlFor="terms" className="text-sm">
//                             I accept the{" "}
//                             <a href="/terms-conditions" className="text-blue-600 underline">
//                               Terms & Conditions
//                             </a>
//                           </Label>
//                         </div>
//                         {!terms && formErrors.terms && <p className="text-red-500 text-xs">{formErrors.terms}</p>}

//                         <div className="flex items-center space-x-2">
//                           <Checkbox
//                             id="newsletter"
//                             checked={rfq.newsletter || false}
//                             onCheckedChange={(checked) => {
//                               setRfq((prev) => ({ ...prev, newsletter: checked as boolean }))
//                             }}
//                           />
//                           <Label htmlFor="newsletter" className="text-sm">
//                             Subscribe to NPCB Newsletter
//                           </Label>
//                         </div>

//                         {submissionError && <div className="text-red-500 text-sm mb-4">{submissionError}</div>}

//                         <div className="flex justify-center sm:justify-end">
//                           <Button type="submit" className="w-full sm:w-auto px-8" disabled={isSubmitting}>
//                             {isSubmitting ? "Submitting..." : "Submit RFQ"}
//                           </Button>
//                         </div>
//                       </form>
//                     </CardContent>
//                   </Card>
//                 </motion.div>
//               ) : (
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   exit={{ opacity: 0 }}
//                   className="text-center p-4"
//                 >
//                   <CheckCircle className="text-green-500 mx-auto h-16 w-16 mb-4" />
//                   <h2 className="text-xl font-bold text-green-600 mb-4">
//                     Your request has been successfully submitted!
//                   </h2>

//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </section>
//         </div>
//       </div>

//     </PublicLayout>
//   )
// }










"use client"

import type React from "react"

import { Phone, Mail, CheckCircle } from "lucide-react"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useRouter } from "next/navigation"
import { FaDownload } from "react-icons/fa"

import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import PublicLayout from "@/components/layout/PublicLayout"

interface ServiceType {
  id: string
  name: string
}

interface RFQSpecification {
  id: string
  name: string
  slug: string
  type: "TEXT" | "BOOLEAN" | "SELECT"
  isRequired: boolean
  isActive: boolean
  serviceId: string | null
  createdAt: string
  updatedAt: string
  unit: string | null
  partNumber: string | null
  layers: string | null
  options: string | null
  suggestions?: string[]
  value: string | number | boolean
}

interface RFQ {
  id?: string
  title?: string
  name?: string
  company?: string
  mobile?: string
  email?: string
  address?: string
  description?: string
  quantity?: string
  leadTime?: string
  status?: "PENDING" | "APPROVED" | "REJECTED" | "CREATED"
  services?: ServiceType[]
  rfqSpecifications: RFQSpecification[]
  [key: string]: any
  projectName?: string
  newsletter?: boolean
  createdAt?: string
  files?: {
    id: string
    filename: string
    originalname: string
    mimetype: string
    size: number
  }[]
  customerId?: string | null
  updatedAt?: string
  deletedAt?: string | null
  createdBy?: string | null
  isArchived?: boolean
}

export default function RFQForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formErrors, setFormErrors] = useState<{
    [key: string]: string
  }>({})
  const [rfq, setRfq] = useState<RFQ>({
    id: "",
    name: "",
    customerId: null,
    createdAt: "",
    projectName: "",
    company: "",
    mobile: "",
    email: "",
    address: "",
    description: "",
    quantity: "",
    updatedAt: "",
    deletedAt: null,
    createdBy: null,
    status: "PENDING",
    isArchived: false,
    services: [],
    rfqSpecifications: [],
    files: [],
  })
  const [submissionError, setSubmissionError] = useState<string | null>(null)
  const [userFriendlyError, setUserFriendlyError] = useState<string | null>(null)

  const [terms, setTerms] = useState(false)
  const [serviceTypes, setServiceTypes] = useState<ServiceType[]>([])
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [showSpecifications, setShowSpecifications] = useState(false)

  const router = useRouter()

  useEffect(() => {
    const fetchServiceTypes = async () => {
      try {
        const response = await fetch("https://server.networkpcb.com/service")
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`)
        }
        const result = await response.json()

        if (Array.isArray(result.data)) {
          setServiceTypes(result.data)
        } else {
          console.log("Expected an array in 'data' but got:", result.data)
          setServiceTypes([])
        }
      } catch (error) {
        console.log("Error fetching service types:", error)
        setServiceTypes([])
      }
    }

    fetchServiceTypes()
  }, [])

  useEffect(() => {
    const fetchSpecifications = async () => {
      console.log("Fetching specifications...")
      try {
        const response = await fetch("https://server.networkpcb.com/specifications")
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`)
        }
        const result = await response.json()
        console.log("Fetched specifications:", result)

        if (Array.isArray(result.data)) {
          const mappedSpecifications = result.data.map((spec: RFQSpecification) => ({
            ...spec,
            value: spec.type === "SELECT" ? "" : spec.type === "BOOLEAN" ? false : "",
            suggestions: Array.isArray(spec.suggestions) ? spec.suggestions : [],
          }))
          setRfq((prev) => ({
            ...prev,
            rfqSpecifications: mappedSpecifications,
          }))
        } else {
          console.log("Expected an array in 'data' but got:", result.data)
          setRfq((prev) => ({ ...prev, rfqSpecifications: [] }))
        }
      } catch (error) {
        console.log("Error fetching specifications:", error)
        setRfq((prev) => ({ ...prev, rfqSpecifications: [] }))
      }
    }

    fetchSpecifications()
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const checked = e.target instanceof HTMLInputElement ? e.target.checked : undefined

    setRfq((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
  }

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked, value } = event.target
    if (name === "terms") {
      setTerms(checked)
    } else if (name === "services") {
      setRfq((prev) => {
        const updatedServices = checked
          ? [...(prev.services || []), { id: value, name: "" }]
          : (prev.services || []).filter((service) => service.id !== value)
        console.log("Updated services:", updatedServices)
        return {
          ...prev,
          services: updatedServices,
        }
      })
    }
  }

  const handleRFQSpecificationChange = (id: string, value: string | number | boolean) => {
    console.log("Changing RFQ specification:", id, "New value:", value)
    setRfq((prev) => {
      const updatedRfq = {
        ...prev,
        rfqSpecifications: prev.rfqSpecifications.map((spec) => (spec.id === id ? { ...spec, value } : spec)),
      }
      console.log("Updated RFQ state:", updatedRfq)
      return updatedRfq
    })
  }

  const validateForm = (): boolean => {
    console.log("Validating form...")
    let valid = true
    const newFormErrors: { [key: string]: string } = {}

    if (!rfq.name) {
      newFormErrors.name = "Name is required."
      valid = false
    }
    if (!rfq.email) {
      newFormErrors.email = "Email is required."
      valid = false
    } else {
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
      if (!emailRegex.test(rfq.email)) {
        newFormErrors.email = "Please enter a valid email address."
        valid = false
      }
    }
    if (!terms) {
      newFormErrors.terms = "You must accept the Terms & Conditions to submit."
      valid = false
    }

    // Validate required specifications
    rfq.rfqSpecifications.forEach((spec) => {
      if (spec.isRequired && (spec.value === "" || spec.value === false)) {
        newFormErrors[spec.id] = `${spec.name} is required.`
        valid = false
      }
    })

    setFormErrors(newFormErrors)
    console.log("Form validation result:", valid, "Errors:", newFormErrors)
    return valid
  }

  const handleSubmit = async () => {
    setSubmissionError(null)
    setUserFriendlyError(null) // Clear previous user-friendly error
    console.log("Starting form submission. Current RFQ state:", rfq)
    if (!validateForm()) {
      console.log("Form validation failed")
      return
    }

    if (!terms) {
      setUserFriendlyError("You must agree to the terms and conditions.")
      return
    }

    setIsSubmitting(true)
    setError(null)
    let uploadedFiles: { id: string }[] = []

    try {
      if (selectedFiles.length > 0) {
        const formDataToUpload = new FormData()
        selectedFiles.forEach((file) => {
          formDataToUpload.append("files", file)
        })

        // Upload Files
        const fileResponse = await fetch("https://server.networkpcb.com/upload", {
          method: "POST",
          body: formDataToUpload,
        })

        if (!fileResponse.ok) {
          const fileErrorText = await fileResponse.text()
          console.log("File upload error:", fileErrorText)
          setUserFriendlyError(`Failed to upload files: ${fileErrorText || "Unknown error"}`)
          return
        }

        const fileUploadData = await fileResponse.json()
        console.log("File upload response:", fileUploadData)

        if (!fileUploadData.data || !Array.isArray(fileUploadData.data)) {
          console.log("Expected fileUploadData.data to be an array, but got:", fileUploadData)
          setUserFriendlyError("Unexpected response format from file upload")
          return
        }

        uploadedFiles = fileUploadData.data.map((file: any) => ({
          id: file.id,
        }))
      }

      const requestData = {
        name: rfq.name,
        projectName: rfq.projectName,
        company: rfq.company,
        mobile: rfq.mobile,
        email: rfq.email,
        address: rfq.address,
        description: rfq.description,
        quantity: rfq.quantity,
        services: rfq.services?.filter((service) => service && service.id).map((service) => ({ id: service.id })) || [],
        rfqSpecs: rfq.rfqSpecifications
          .filter((spec) => spec.value !== "" && spec.value !== false)
          .map((spec) => ({
            specId: spec.id,
            value: spec.value,
          })),
        files: uploadedFiles,
        newsletter: rfq.newsletter,
      }
      console.log("Final request data:", JSON.stringify(requestData, null, 2))

      // Submit RFQ Form
      const formResponse = await fetch("https://server.networkpcb.com/rfq", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      })

      if (!formResponse.ok) {
        const formErrorText = await formResponse.text()
        console.log("Form submission error:", formErrorText)
        let errorMessage = "Failed to submit RFQ form. Please try again later."
        try {
          const errorJson = JSON.parse(formErrorText)
          if (errorJson.error && errorJson.error.message.includes("ECONNREFUSED")) {
            errorMessage = "The server is currently unavailable. Please try again later or contact support."
          }
        } catch (parseError) {
          console.error("Error parsing error response:", parseError)
        }
        setUserFriendlyError(errorMessage)
        return
      }

      const responseData = await formResponse.json()
      console.log("RFQ submitted successfully:", responseData)
      if (responseData.data && typeof responseData.data === "object") {
        setRfq(responseData.data)
        setIsSubmitted(true)
      } else {
        console.error("Unexpected response data structure:", responseData)
        setUserFriendlyError("Unexpected response from the server. Please try again.")
      }
    } catch (error) {
      console.log("Error submitting RFQ:", error)
      setSubmissionError("An unexpected error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
      console.log("Form submission process completed")
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : []
    const validFiles: File[] = []
    const invalidFiles: string[] = []
    // const acceptedFileExtensions = [
    //   "zip",
    //   "rar",
    //   "xls",
    //   "doc",
    //   "csv",
    //   "pdf",
    //   "txt",
    //   "sch",
    //   "schdoc",
    //   "cam",
    //   "brd",
    //   "pcb",
    //   "pcbdoc",
    //   "dxf",
    //   "dwg",
    //   "hpgl",
    //   "step",
    //   "stp",
    //   "prjpcb",
    //   "dsn",
    //   "asc",
    //   "job",
    // ]

    const acceptedFileExtensions = [
      "zip",
      "rar",
      "xls",
      "xlsx",
      "doc",
      "docx",
      "csv",
      "pdf",
      "txt",
      "sch",
      "schdoc",
      "brd",
      "pcb",
      "pcbdoc",
      "dsn",
      "prjpcb",
      "dxf",
      "dwg",
      "step",
      "stp",
      "iges",
      "igs",
      "gbr",
      "ger",
      "gbl",
      "gtl",
      "gbs",
      "gts",
      "gbo",
      "gto",
      "gm1",
      "gko",
      "drl",
      "xln",
      "ncl",
      "nsv",
      "pos",
      "bom",
      "fab",
      "asm",
      "tgz",
      "tar.gz",
      "xmlz",
      "sim",
      "net",
      "specctra",
      "cam",
      "job",
      "lbr",
      "prt",
      "jpg",
      "jpeg",
      "png",
      "hpgl",
      "asc",
    ]

    files.forEach((file) => {
      const fileExtension = file.name.split(".").pop()?.toLowerCase()
      if (fileExtension && acceptedFileExtensions.includes(fileExtension)) {
        validFiles.push(file)
      } else {
        invalidFiles.push(file.name)
      }
    })

    if (invalidFiles.length > 0) {
      alert(`The following files are not supported: ${invalidFiles.join(", ")}`)
    }

    setSelectedFiles((prevFiles) => [...prevFiles, ...validFiles])
  }

  const removeFile = (index: number) => {
    setSelectedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index))
  }

  const downloadFile = (file: File) => {
    const url = URL.createObjectURL(file)
    const link = document.createElement("a")
    link.href = url
    link.download = file.name
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <PublicLayout>
      <div className="min-h-screen w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12 ">
        <div className="mt-32 border-t border-gray-200 ">
          <section className=" w-full max-w-[1100px] mx-auto rounded-lg shadow-md overflow-hidden mt-10">
            <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6 border-b border-gray-200">
              <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0">Request for Quote</h1>
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
                <div className="flex items-center">
                  <Phone className="h-4 w-4 mr-2" />
                  <span className="text-sm">(408) 943-8760</span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-4 w-4 mr-2" />
                  <a href="mailto:sales@networkpcb.com" className="hover:underline text-sm">
                    sales@networkpcb.com
                  </a>
                </div>
              </div>
            </div>

            <AnimatePresence>
              {!isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-4 sm:p-6 "
                >
                  <Card className="w-full p-2 sm:p-6">
                    <CardContent className="p-4 sm:p-6 ">
                      <form
                        onSubmit={(e) => {
                          e.preventDefault()
                          handleSubmit()
                        }}
                        className="space-y-6"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
                          <div className="space-y-2">
                            <Label htmlFor="name">Name</Label>
                            <Input
                              id="name"
                              name="name"
                              placeholder="Enter your name"
                              onChange={handleInputChange}
                              required
                              pattern="[A-Za-z ]+"
                              title="Please enter only alphabetic characters"
                            />
                            {formErrors.name && <p className="text-red-500 text-xs">{formErrors.name}</p>}
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                              id="email"
                              name="email"
                              type="email"
                              placeholder="Enter your email"
                              onChange={handleInputChange}
                              required
                            />
                            {formErrors.email && <p className="text-red-500 text-xs">{formErrors.email}</p>}
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="company">Company</Label>
                            <Input
                              id="company"
                              name="company"
                              placeholder="Enter your company name"
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="mobile">Mobile</Label>
                            <Input
                              id="mobile"
                              name="mobile"
                              type="tel"
                              placeholder="Enter your mobile number"
                              onChange={handleInputChange}
                              pattern="[0-9]{10}"
                              maxLength={10}
                              title="Please enter a 10-digit phone number"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="address">Address</Label>
                            <Input
                              id="address"
                              name="address"
                              placeholder="Enter your address"
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="projectName">Project Name</Label>
                          <Input
                            id="projectName"
                            name="projectName"
                            placeholder="Enter the project name"
                            onChange={handleInputChange}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="quantity">Quantity</Label>
                          <Input
                            id="quantity"
                            name="quantity"
                            placeholder="Enter the quantity"
                            onChange={handleInputChange}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label>Service Type</Label>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {serviceTypes && serviceTypes.length > 0 ? (
                              [0, 1, 2].map((columnIndex) => (
                                <div key={columnIndex} className="space-y-2">
                                  {serviceTypes.slice(columnIndex * 2, columnIndex * 2 + 2).map((type) => (
                                    <div key={type.id} className="flex items-center space-x-2">
                                      <Checkbox
                                        id={type.id}
                                        name="services"
                                        value={type.id}
                                        checked={rfq.services?.some((service) => service.id === type.id) ?? false}
                                        onCheckedChange={(checked) => {
                                          handleCheckboxChange({
                                            target: { name: "services", checked: checked as boolean, value: type.id },
                                          } as React.ChangeEvent<HTMLInputElement>)
                                        }}
                                      />
                                      <Label htmlFor={type.id} className="text-sm">
                                        {type.name}
                                      </Label>
                                    </div>
                                  ))}
                                </div>
                              ))
                            ) : (
                              <p>No service types available</p>
                            )}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="specifications">
                              <AccordionTrigger className="text-lg font-medium">Add Specifications</AccordionTrigger>
                              <AccordionContent>
                                <div className="space-y-4 mt-4 p-4 border border-gray-200 rounded-md bg-gray-50">
                                  <Label className="text-md font-medium">RFQ Specifications</Label>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    {rfq.rfqSpecifications && rfq.rfqSpecifications.length > 0 ? (
                                      rfq.rfqSpecifications.map((spec) => (
                                        <div key={spec.id} className="space-y-2">
                                          <Label htmlFor={spec.id} className="font-medium">
                                            {spec.name}
                                          </Label>
                                          {spec.type === "SELECT" ? (
                                            <Select
                                              onValueChange={(value) => handleRFQSpecificationChange(spec.id, value)}
                                              defaultValue={spec.value as string}
                                            >
                                              <SelectTrigger className="w-full">
                                                <SelectValue placeholder={`Select ${spec.name}`} />
                                              </SelectTrigger>
                                              <SelectContent>
                                                {spec.suggestions && spec.suggestions.length > 0 ? (
                                                  spec.suggestions.map((option) => (
                                                    <SelectItem key={option} value={option}>
                                                      {option}
                                                    </SelectItem>
                                                  ))
                                                ) : (
                                                  <SelectItem value="default">No options available</SelectItem>
                                                )}
                                              </SelectContent>
                                            </Select>
                                          ) : spec.type === "BOOLEAN" ? (
                                            <div className="h-5 flex items-center gap-2">
                                              <div className="relative flex items-center">
                                                <input
                                                  type="checkbox"
                                                  id={spec.id}
                                                  className="opacity-0 absolute h-4 w-4"
                                                  checked={spec.value as boolean}
                                                  onChange={(e) =>
                                                    handleRFQSpecificationChange(spec.id, e.target.checked)
                                                  }
                                                />
                                                <div className="bg-white border rounded h-3 w-3 flex flex-shrink-0 justify-center items-center mr-2">
                                                  <svg
                                                    className={`h-2 w-2 text-primary-600 pointer-events-none ${
                                                      spec.value ? "block" : "hidden"
                                                    }`}
                                                    viewBox="0 0 12 12"
                                                    fill="none"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                  >
                                                    <path
                                                      d="M3.5 6.5L5 8L8.5 4.5"
                                                      stroke="currentColor"
                                                      strokeWidth="1.5"
                                                      strokeLinecap="round"
                                                      strokeLinejoin="round"
                                                    />
                                                  </svg>
                                                </div>
                                              </div>
                                              <Label htmlFor={spec.id} className="text-sm font-normal">
                                                {spec.name}
                                              </Label>
                                            </div>
                                          ) : (
                                            <Input
                                              id={spec.id}
                                              name={spec.id}
                                              type={spec.type.toLowerCase()}
                                              value={spec.value as string | number}
                                              onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
                                              placeholder={`Enter ${spec.name}`}
                                              className="w-full"
                                            />
                                          )}
                                          {formErrors[spec.id] && (
                                            <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>
                                          )}
                                        </div>
                                      ))
                                    ) : (
                                      <p>No specifications available</p>
                                    )}
                                  </div>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          </Accordion>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="description">Description</Label>
                          <Textarea
                            id="description"
                            name="description"
                            placeholder="Enter a description of the part or service"
                            rows={4}
                            onChange={handleInputChange}
                          />
                        </div>

                        <div className="relative">
                          <Label htmlFor="file-upload" className="block mb-2 text-sm font-medium text-gray-700">
                            Upload Files
                          </Label>
                          <input type="file" id="file-upload" onChange={handleFileChange} multiple className="hidden" />
                          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
                            <label
                              htmlFor="file-upload"
                              className="cursor-pointer items-center px-4 py-2 bg-gray-50 text-gray-700 rounded-md border-2 border-gray-300 text-sm font-semibold hover:bg-gray-100 transition-colors"
                            >
                              Choose File
                            </label>
                            <span className="text-sm text-gray-600 sm:mt-0 mt-2 break-words">
                              {selectedFiles.length > 0
                                ? selectedFiles.map((file) => file.name).join(", ")
                                : "No file chosen"}
                            </span>
                          </div>
                        </div>

                        {/* New file upload information section with green-yellow color mix */}
                        <div className=" border border-green-200 rounded-md p-4 mt-4">
                          <p className="text-sm text-green-800 font-medium mb-2">Accepted files:</p>
                          <p className="text-[12px] text-green-700 mb-2">
                            {`zip or rar format with BOM/P&P files; XLSX, DOC, CSV, PDF, TXT, CAD/CAM files ["zip", "rar", "xls", "xlsx", "doc", "docx", "csv", "pdf", "txt",
  "sch", "schdoc", "brd", "pcb", "pcbdoc", "dsn", "prjpcb",
  "dxf", "dwg", "step", "stp", "iges", "igs",
  "gbr", "ger", "gbl", "gtl", "gbs", "gts", "gbo", "gto", "gm1", "gko",
  "drl", "xln", "ncl", "nsv",
  "pos", "bom",
  "fab", "asm",
  "tgz", "tar.gz", "xmlz",
  "sim", "net", "specctra",
  "cam", "job",
  "lbr", "prt",
  "jpg", "jpeg", "png",
  "hpgl", "asc"]`}
                          </p>

                          <ul className="text-sm text-green-700 list-disc list-inside space-y-1">
                            <li>Zip files within Zip files are not accepted and will be rejected.</li>
                            <li>Maximum file size: 50MB per file, 200MB total per upload session.</li>
                            <li>Nested archives are limited to one level deep.</li>
                            <li>BOM and P&P files must be included within zip or rar archives.</li>
                          </ul>
                        </div>

                        {selectedFiles.length > 0 && (
                          <div className="mt-4">
                            <h4 className="text-sm font-medium mb-2">Selected Files:</h4>
                            <ul className="space-y-2">
                              {selectedFiles.map((file, index) => (
                                <li
                                  key={index}
                                  className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded"
                                >
                                  <span className="truncate flex-grow">{file.name}</span>
                                  <div className="flex items-center space-x-2">
                                    <Button
                                      type="button"
                                      variant="ghost"
                                      size="icon"
                                      onClick={() => downloadFile(file)}
                                      className="h-8 w-8"
                                    >
                                      <FaDownload size={16} />
                                      <span className="sr-only">Download</span>
                                    </Button>
                                    <Button
                                      type="button"
                                      variant="ghost"
                                      size="icon"
                                      onClick={() => removeFile(index)}
                                      className="h-8 w-8 text-red-500 hover:text-red-700"
                                    >
                                      <span className="sr-only">Remove</span>×
                                    </Button>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="terms"
                            checked={terms}
                            onCheckedChange={(checked) => {
                              handleCheckboxChange({
                                target: { name: "terms", checked: checked as boolean },
                              } as React.ChangeEvent<HTMLInputElement>)
                            }}
                          />
                          <Label htmlFor="terms" className="text-sm">
                            I accept the{" "}
                            <a href="/terms-conditions" className="text-blue-600 underline">
                              Terms & Conditions
                            </a>
                          </Label>
                        </div>
                        {!terms && formErrors.terms && <p className="text-red-500 text-xs">{formErrors.terms}</p>}

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="newsletter"
                            checked={rfq.newsletter || false}
                            onCheckedChange={(checked) => {
                              setRfq((prev) => ({ ...prev, newsletter: checked as boolean }))
                            }}
                          />
                          <Label htmlFor="newsletter" className="text-sm">
                            Subscribe to NPCB Newsletter
                          </Label>
                        </div>

                        {userFriendlyError && (
                          <div
                            className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
                            role="alert"
                          >
                            <strong className="font-bold">Error: </strong>
                            <span className="block sm:inline">{userFriendlyError}</span>
                          </div>
                        )}

                        {submissionError && <div className="text-red-500 text-sm mb-4">{submissionError}</div>}

                        <div className="flex justify-center sm:justify-end">
                          <Button type="submit" className="w-full sm:w-auto px-8" disabled={isSubmitting}>
                            {isSubmitting ? "Submitting..." : "Submit RFQ"}
                          </Button>
                        </div>
                      </form>
                    </CardContent>
                  </Card>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center p-4"
                >
                  <CheckCircle className="text-green-500 mx-auto h-16 w-16 mb-4" />
                  <h2 className="text-xl font-bold text-green-600 mb-4">
                    Your request has been successfully submitted!
                  </h2>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </div>
      </div>
    </PublicLayout>
  )
}















// "use client"

// import type React from "react"

// import { Phone, Mail, CheckCircle } from "lucide-react"
// import { useEffect, useState } from "react"
// import { motion, AnimatePresence } from "framer-motion"
// import { useRouter } from "next/navigation"
// import { FaDownload } from "react-icons/fa"

// import { Card, CardContent } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Label } from "@/components/ui/label"
// import { Button } from "@/components/ui/button"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
// import PublicLayout from "@/components/layout/PublicLayout"

// interface ServiceType {
//   id: string
//   name: string
// }

// interface RFQSpecification {
//   id: string
//   name: string
//   slug: string
//   type: "TEXT" | "BOOLEAN" | "SELECT"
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

// interface RFQ {
//   id?: string
//   title?: string
//   name?: string
//   company?: string
//   mobile?: string
//   email?: string
//   address?: string
//   description?: string
//   quantity?: string
//   leadTime?: string
//   status?: "PENDING" | "APPROVED" | "REJECTED" | "CREATED"
//   services?: ServiceType[]
//   rfqSpecifications: RFQSpecification[]
//   [key: string]: any
//   projectName?: string
//   newsletter?: boolean
//   createdAt?: string
//   files?: {
//     id: string
//     filename: string
//     originalname: string
//     mimetype: string
//     size: number
//   }[]
//   customerId?: string | null
//   updatedAt?: string
//   deletedAt?: string | null
//   createdBy?: string | null
//   isArchived?: boolean
// }

// export default function RFQForm() {
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [isSubmitted, setIsSubmitted] = useState(false)
//   const [error, setError] = useState<string | null>(null)
//   const [formErrors, setFormErrors] = useState<{
//     [key: string]: string
//   }>({})
//   const [rfq, setRfq] = useState<RFQ>({
//     id: "",
//     name: "",
//     customerId: null,
//     createdAt: "",
//     projectName: "",
//     company: "",
//     mobile: "",
//     email: "",
//     address: "",
//     description: "",
//     quantity: "",
//     updatedAt: "",
//     deletedAt: null,
//     createdBy: null,
//     status: "PENDING",
//     isArchived: false,
//     services: [],
//     rfqSpecifications: [],
//     files: [],
//   })
//   const [submissionError, setSubmissionError] = useState<string | null>(null)
//   const [userFriendlyError, setUserFriendlyError] = useState<string | null>(null)

//   const [terms, setTerms] = useState(false)
//   const [serviceTypes, setServiceTypes] = useState<ServiceType[]>([])
//   const [selectedFiles, setSelectedFiles] = useState<File[]>([])
//   const [showSpecifications, setShowSpecifications] = useState(false)

//   const router = useRouter()

//   useEffect(() => {
//     const fetchServiceTypes = async () => {
//       try {
//         const response = await fetch("https://server.networkpcb.com/service")
//         if (!response.ok) {
//           throw new Error(`HTTP error! Status: ${response.status}`)
//         }
//         const result = await response.json()

//         if (Array.isArray(result.data)) {
//           setServiceTypes(result.data)
//         } else {
//           console.log("Expected an array in 'data' but got:", result.data)
//           setServiceTypes([])
//         }
//       } catch (error) {
//         console.log("Error fetching service types:", error)
//         setServiceTypes([])
//       }
//     }

//     fetchServiceTypes()
//   }, [])

//   useEffect(() => {
//     const fetchSpecifications = async () => {
//       console.log("Fetching specifications...")
//       try {
//         const response = await fetch("https://server.networkpcb.com/specifications")
//         if (!response.ok) {
//           throw new Error(`HTTP error! Status: ${response.status}`)
//         }
//         const result = await response.json()
//         console.log("Fetched specifications:", result)

//         if (Array.isArray(result.data)) {
//           const mappedSpecifications = result.data.map((spec: RFQSpecification) => ({
//             ...spec,
//             value: spec.type === "SELECT" ? "" : spec.type === "BOOLEAN" ? false : "",
//             suggestions: Array.isArray(spec.suggestions) ? spec.suggestions : [],
//           }))
//           setRfq((prev) => ({
//             ...prev,
//             rfqSpecifications: mappedSpecifications,
//           }))
//         } else {
//           console.log("Expected an array in 'data' but got:", result.data)
//           setRfq((prev) => ({ ...prev, rfqSpecifications: [] }))
//         }
//       } catch (error) {
//         console.log("Error fetching specifications:", error)
//         setRfq((prev) => ({ ...prev, rfqSpecifications: [] }))
//       }
//     }

//     fetchSpecifications()
//   }, [])

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     const { name, value, type } = e.target
//     const checked = e.target instanceof HTMLInputElement ? e.target.checked : undefined

//     setRfq((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }))
//   }

//   const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, checked, value } = event.target
//     if (name === "terms") {
//       setTerms(checked)
//     } else if (name === "services") {
//       setRfq((prev) => {
//         const updatedServices = checked
//           ? [...(prev.services || []), { id: value, name: "" }]
//           : (prev.services || []).filter((service) => service.id !== value)
//         console.log("Updated services:", updatedServices)
//         return {
//           ...prev,
//           services: updatedServices,
//         }
//       })
//     }
//   }

//   const handleRFQSpecificationChange = (id: string, value: string | number | boolean) => {
//     console.log("Changing RFQ specification:", id, "New value:", value)
//     setRfq((prev) => {
//       const updatedRfq = {
//         ...prev,
//         rfqSpecifications: prev.rfqSpecifications.map((spec) => (spec.id === id ? { ...spec, value } : spec)),
//       }
//       console.log("Updated RFQ state:", updatedRfq)
//       return updatedRfq
//     })
//   }

//   const validateForm = (): boolean => {
//     console.log("Validating form...")
//     let valid = true
//     const newFormErrors: { [key: string]: string } = {}

//     if (!rfq.name) {
//       newFormErrors.name = "Name is required."
//       valid = false
//     }
//     if (!rfq.email) {
//       newFormErrors.email = "Email is required."
//       valid = false
//     } else {
//       const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
//       if (!emailRegex.test(rfq.email)) {
//         newFormErrors.email = "Please enter a valid email address."
//         valid = false
//       }
//     }
//     if (!terms) {
//       newFormErrors.terms = "You must accept the Terms & Conditions to submit."
//       valid = false
//     }

//     // Validate required specifications
//     rfq.rfqSpecifications.forEach((spec) => {
//       if (spec.isRequired && (spec.value === "" || spec.value === false)) {
//         newFormErrors[spec.id] = `${spec.name} is required.`
//         valid = false
//       }
//     })

//     setFormErrors(newFormErrors)
//     console.log("Form validation result:", valid, "Errors:", newFormErrors)
//     return valid
//   }

//   const handleSubmit = async () => {
//     setSubmissionError(null)
//     setUserFriendlyError(null) // Clear previous user-friendly error
//     console.log("Starting form submission. Current RFQ state:", rfq)
//     if (!validateForm()) {
//       console.log("Form validation failed")
//       return
//     }

//     if (!terms) {
//       setUserFriendlyError("You must agree to the terms and conditions.")
//       return
//     }

//     setIsSubmitting(true)
//     setError(null)
//     let uploadedFiles: { id: string }[] = []

//     try {
//       if (selectedFiles.length > 0) {
//         const formDataToUpload = new FormData()
//         selectedFiles.forEach((file) => {
//           formDataToUpload.append("files", file)
//         })

//         // Upload Files
//         const fileResponse = await fetch("https://server.networkpcb.com/upload", {
//           method: "POST",
//           body: formDataToUpload,
//         })

//         if (!fileResponse.ok) {
//           const fileErrorText = await fileResponse.text()
//           console.log("File upload error:", fileErrorText)
//           setUserFriendlyError(`Failed to upload files: ${fileErrorText || "Unknown error"}`)
//           return
//         }

//         const fileUploadData = await fileResponse.json()
//         console.log("File upload response:", fileUploadData)

//         if (!fileUploadData.data || !Array.isArray(fileUploadData.data)) {
//           console.log("Expected fileUploadData.data to be an array, but got:", fileUploadData)
//           setUserFriendlyError("Unexpected response format from file upload")
//           return
//         }

//         uploadedFiles = fileUploadData.data.map((file: any) => ({
//           id: file.id,
//         }))
//       }

//       const requestData = {
//         name: rfq.name,
//         projectName: rfq.projectName,
//         company: rfq.company,
//         mobile: rfq.mobile,
//         email: rfq.email,
//         address: rfq.address,
//         description: rfq.description,
//         quantity: rfq.quantity,
//         services: rfq.services?.filter((service) => service && service.id).map((service) => ({ id: service.id })) || [],
//         rfqSpecs: rfq.rfqSpecifications
//           .filter((spec) => spec.value !== "" && spec.value !== false)
//           .map((spec) => ({
//             specId: spec.id,
//             value: spec.value,
//           })),
//         files: uploadedFiles,
//         newsletter: rfq.newsletter,
//       }
//       console.log("Final request data:", JSON.stringify(requestData, null, 2))

//       // Submit RFQ Form
//       const formResponse = await fetch("https://server.networkpcb.com/rfq", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(requestData),
//       })

//       if (!formResponse.ok) {
//         const formErrorText = await formResponse.text()
//         console.log("Form submission error:", formErrorText)
//         let errorMessage = "Failed to submit RFQ form. Please try again later."
//         try {
//           const errorJson = JSON.parse(formErrorText)
//           if (errorJson.error && errorJson.error.message.includes("ECONNREFUSED")) {
//             errorMessage = "The server is currently unavailable. Please try again later or contact support."
//           }
//         } catch (parseError) {
//           console.error("Error parsing error response:", parseError)
//         }
//         setUserFriendlyError(errorMessage)
//         return
//       }

//       const responseData = await formResponse.json()
//       console.log("RFQ submitted successfully:", responseData)
//       if (responseData.data && typeof responseData.data === "object") {
//         setRfq(responseData.data)
//         setIsSubmitted(true)
//       } else {
//         console.error("Unexpected response data structure:", responseData)
//         setUserFriendlyError("Unexpected response from the server. Please try again.")
//       }
//     } catch (error) {
//       console.log("Error submitting RFQ:", error)
//       setSubmissionError("An unexpected error occurred. Please try again.")
//     } finally {
//       setIsSubmitting(false)
//       console.log("Form submission process completed")
//     }
//   }

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const files = e.target.files ? Array.from(e.target.files) : []
//     const validFiles: File[] = []
//     const invalidFiles: string[] = []
//     // const acceptedFileExtensions = [
//     //   "zip",
//     //   "rar",
//     //   "xls",
//     //   "doc",
//     //   "csv",
//     //   "pdf",
//     //   "txt",
//     //   "sch",
//     //   "schdoc",
//     //   "cam",
//     //   "brd",
//     //   "pcb",
//     //   "pcbdoc",
//     //   "dxf",
//     //   "dwg",
//     //   "hpgl",
//     //   "step",
//     //   "stp",
//     //   "prjpcb",
//     //   "dsn",
//     //   "asc",
//     //   "job",
//     // ]

//     const acceptedFileExtensions = [
//       "zip",
//       "rar",
//       "xls",
//       "xlsx",
//       "doc",
//       "docx",
//       "csv",
//       "pdf",
//       "txt",
//       "sch",
//       "schdoc",
//       "brd",
//       "pcb",
//       "pcbdoc",
//       "dsn",
//       "prjpcb",
//       "dxf",
//       "dwg",
//       "step",
//       "stp",
//       "iges",
//       "igs",
//       "gbr",
//       "ger",
//       "gbl",
//       "gtl",
//       "gbs",
//       "gts",
//       "gbo",
//       "gto",
//       "gm1",
//       "gko",
//       "drl",
//       "xln",
//       "ncl",
//       "nsv",
//       "pos",
//       "bom",
//       "fab",
//       "asm",
//       "tgz",
//       "tar.gz",
//       "xmlz",
//       "sim",
//       "net",
//       "specctra",
//       "cam",
//       "job",
//       "lbr",
//       "prt",
//       "jpg",
//       "jpeg",
//       "png",
//       "hpgl",
//       "asc",
//     ]

//     files.forEach((file) => {
//       const fileExtension = file.name.split(".").pop()?.toLowerCase()
//       if (fileExtension && acceptedFileExtensions.includes(fileExtension)) {
//         validFiles.push(file)
//       } else {
//         invalidFiles.push(file.name)
//       }
//     })

//     if (invalidFiles.length > 0) {
//       alert(`The following files are not supported: ${invalidFiles.join(", ")}`)
//     }

//     setSelectedFiles((prevFiles) => [...prevFiles, ...validFiles])
//   }

//   const removeFile = (index: number) => {
//     setSelectedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index))
//   }

//   const downloadFile = (file: File) => {
//     const url = URL.createObjectURL(file)
//     const link = document.createElement("a")
//     link.href = url
//     link.download = file.name
//     link.click()
//     URL.revokeObjectURL(url)
//   }

//   return (
//     <PublicLayout>
//       <div className="min-h-screen w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12 ">
//         <div className="mt-32 border-t border-gray-200 ">
//           <section className=" w-full max-w-[1100px] mx-auto rounded-lg shadow-md overflow-hidden mt-10">
//             <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6 border-b border-gray-200">
//               <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0">Request for Quote</h1>
//               <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
//                 <div className="flex items-center">
//                   <Phone className="h-4 w-4 mr-2" />
//                   <span className="text-sm">(408) 943-8760</span>
//                 </div>
//                 <div className="flex items-center">
//                   <Mail className="h-4 w-4 mr-2" />
//                   <a href="mailto:sales@networkpcb.com" className="hover:underline text-sm">
//                     sales@networkpcb.com
//                   </a>
//                 </div>
//               </div>
//             </div>

//             <AnimatePresence>
//               {!isSubmitted ? (
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   exit={{ opacity: 0 }}
//                   className="p-4 sm:p-6 "
//                 >
//                   <Card className="w-full p-2 sm:p-6">
//                     <CardContent className="p-4 sm:p-6 ">
//                       <form
//                         onSubmit={(e) => {
//                           e.preventDefault()
//                           handleSubmit()
//                         }}
//                         className="space-y-6"
//                       >
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
//                           <div className="space-y-2">
//                             <Label htmlFor="name">Name</Label>
//                             <Input
//                               id="name"
//                               name="name"
//                               placeholder="Enter your name"
//                               onChange={handleInputChange}
//                               required
//                               pattern="[A-Za-z ]+"
//                               title="Please enter only alphabetic characters"
//                             />
//                             {formErrors.name && <p className="text-red-500 text-xs">{formErrors.name}</p>}
//                           </div>
//                           <div className="space-y-2">
//                             <Label htmlFor="email">Email</Label>
//                             <Input
//                               id="email"
//                               name="email"
//                               type="email"
//                               placeholder="Enter your email"
//                               onChange={handleInputChange}
//                               required
//                             />
//                             {formErrors.email && <p className="text-red-500 text-xs">{formErrors.email}</p>}
//                           </div>
//                           <div className="space-y-2">
//                             <Label htmlFor="company">Company</Label>
//                             <Input
//                               id="company"
//                               name="company"
//                               placeholder="Enter your company name"
//                               onChange={handleInputChange}
//                             />
//                           </div>
//                           <div className="space-y-2">
//                             <Label htmlFor="mobile">Mobile</Label>
//                             <Input
//                               id="mobile"
//                               name="mobile"
//                               type="tel"
//                               placeholder="Enter your mobile number"
//                               onChange={handleInputChange}
//                               pattern="[0-9]{10}"
//                               maxLength={10}
//                               title="Please enter a 10-digit phone number"
//                             />
//                           </div>
//                           <div className="space-y-2">
//                             <Label htmlFor="address">Address</Label>
//                             <Input
//                               id="address"
//                               name="address"
//                               placeholder="Enter your address"
//                               onChange={handleInputChange}
//                             />
//                           </div>
//                         </div>

//                         <div className="space-y-2">
//                           <Label htmlFor="projectName">Project Name</Label>
//                           <Input
//                             id="projectName"
//                             name="projectName"
//                             placeholder="Enter the project name"
//                             onChange={handleInputChange}
//                           />
//                         </div>

//                         <div className="space-y-2">
//                           <Label htmlFor="quantity">Quantity</Label>
//                           <Input
//                             id="quantity"
//                             name="quantity"
//                             placeholder="Enter the quantity"
//                             onChange={handleInputChange}
//                           />
//                         </div>

//                         <div className="space-y-2">
//                           <Label>Service Type</Label>
//                           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                             {serviceTypes && serviceTypes.length > 0 ? (
//                               [0, 1, 2].map((columnIndex) => (
//                                 <div key={columnIndex} className="space-y-2">
//                                   {serviceTypes.slice(columnIndex * 2, columnIndex * 2 + 2).map((type) => (
//                                     <div key={type.id} className="flex items-center space-x-2">
//                                       <Checkbox
//                                         id={type.id}
//                                         name="services"
//                                         value={type.id}
//                                         checked={rfq.services?.some((service) => service.id === type.id) ?? false}
//                                         onCheckedChange={(checked) => {
//                                           handleCheckboxChange({
//                                             target: { name: "services", checked: checked as boolean, value: type.id },
//                                           } as React.ChangeEvent<HTMLInputElement>)
//                                         }}
//                                       />
//                                       <Label htmlFor={type.id} className="text-sm">
//                                         {type.name}
//                                       </Label>
//                                     </div>
//                                   ))}
//                                 </div>
//                               ))
//                             ) : (
//                               <p>No service types available</p>
//                             )}
//                           </div>
//                         </div>

//                         <div className="space-y-2">
//                           <Accordion type="single" collapsible className="w-full">
//                             <AccordionItem value="specifications">
//                               <AccordionTrigger className="text-lg font-medium">Add Specifications</AccordionTrigger>
//                               <AccordionContent>
//                                 <div className="space-y-4 mt-4 p-4 border border-gray-200 rounded-md bg-gray-50">
//                                   <Label className="text-md font-medium">RFQ Specifications</Label>
//                                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//                                     {rfq.rfqSpecifications && rfq.rfqSpecifications.length > 0 ? (
//                                       rfq.rfqSpecifications.map((spec) => (
//                                         <div key={spec.id} className="space-y-2">
//                                           <Label htmlFor={spec.id} className="font-medium">
//                                             {spec.name}
//                                           </Label>
//                                           {spec.type === "SELECT" ? (
//                                             <Select
//                                               onValueChange={(value) => handleRFQSpecificationChange(spec.id, value)}
//                                               defaultValue={spec.value as string}
//                                             >
//                                               <SelectTrigger className="w-full">
//                                                 <SelectValue placeholder={`Select ${spec.name}`} />
//                                               </SelectTrigger>
//                                               <SelectContent>
//                                                 {spec.suggestions && spec.suggestions.length > 0 ? (
//                                                   spec.suggestions.map((option) => (
//                                                     <SelectItem key={option} value={option}>
//                                                       {option}
//                                                     </SelectItem>
//                                                   ))
//                                                 ) : (
//                                                   <SelectItem value="default">No options available</SelectItem>
//                                                 )}
//                                               </SelectContent>
//                                             </Select>
//                                           ) : spec.type === "BOOLEAN" ? (
//                                             <div className="h-5 flex items-center gap-2">
//                                               <div className="relative flex items-center">
//                                                 <input
//                                                   type="checkbox"
//                                                   id={spec.id}
//                                                   className="opacity-0 absolute h-4 w-4"
//                                                   checked={spec.value as boolean}
//                                                   onChange={(e) =>
//                                                     handleRFQSpecificationChange(spec.id, e.target.checked)
//                                                   }
//                                                 />
//                                                 <div className="bg-white border rounded h-3 w-3 flex flex-shrink-0 justify-center items-center mr-2">
//                                                   <svg
//                                                     className={`h-2 w-2 text-primary-600 pointer-events-none ${
//                                                       spec.value ? "block" : "hidden"
//                                                     }`}
//                                                     viewBox="0 0 12 12"
//                                                     fill="none"
//                                                     xmlns="http://www.w3.org/2000/svg"
//                                                   >
//                                                     <path
//                                                       d="M3.5 6.5L5 8L8.5 4.5"
//                                                       stroke="currentColor"
//                                                       strokeWidth="1.5"
//                                                       strokeLinecap="round"
//                                                       strokeLinejoin="round"
//                                                     />
//                                                   </svg>
//                                                 </div>
//                                               </div>
//                                               <Label htmlFor={spec.id} className="text-sm font-normal">
//                                                 {spec.name}
//                                               </Label>
//                                             </div>
//                                           ) : (
//                                             <Input
//                                               id={spec.id}
//                                               name={spec.id}
//                                               type={spec.type.toLowerCase()}
//                                               value={spec.value as string | number}
//                                               onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
//                                               placeholder={`Enter ${spec.name}`}
//                                               className="w-full"
//                                             />
//                                           )}
//                                           {formErrors[spec.id] && (
//                                             <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>
//                                           )}
//                                         </div>
//                                       ))
//                                     ) : (
//                                       <p>No specifications available</p>
//                                     )}
//                                   </div>
//                                 </div>
//                               </AccordionContent>
//                             </AccordionItem>
//                           </Accordion>
//                         </div>

//                         <div className="space-y-2">
//                           <Label htmlFor="description">Description</Label>
//                           <Textarea
//                             id="description"
//                             name="description"
//                             placeholder="Enter a description of the part or service"
//                             rows={4}
//                             onChange={handleInputChange}
//                           />
//                         </div>

//                         <div className="relative">
//                           <Label htmlFor="file-upload" className="block mb-2 text-sm font-medium text-gray-700">
//                             Upload Files
//                           </Label>
//                           <input type="file" id="file-upload" onChange={handleFileChange} multiple className="hidden" />
//                           <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
//                             <label
//                               htmlFor="file-upload"
//                               className="cursor-pointer items-center px-4 py-2 bg-gray-50 text-gray-700 rounded-md border-2 border-gray-300 text-sm font-semibold hover:bg-gray-100 transition-colors"
//                             >
//                               Choose File
//                             </label>
//                             <span className="text-sm text-gray-600 sm:mt-0 mt-2 break-words">
//                               {selectedFiles.length > 0
//                                 ? selectedFiles.map((file) => file.name).join(", ")
//                                 : "No file chosen"}
//                             </span>
//                           </div>
//                         </div>

//                         {/* New file upload information section with green-yellow color mix */}
//                         <div className=" border border-green-200 rounded-md p-4 mt-4">
//                           <p className="text-sm text-green-800 font-medium mb-2">Accepted files:</p>
//                           <p className="text-[12px] text-green-700 mb-2">
//                             {`zip or rar format with BOM/P&P files; XLSX, DOC, CSV, PDF, TXT, CAD/CAM files ["zip", "rar", "xls", "xlsx", "doc", "docx", "csv", "pdf", "txt",
//   "sch", "schdoc", "brd", "pcb", "pcbdoc", "dsn", "prjpcb",
//   "dxf", "dwg", "step", "stp", "iges", "igs",
//   "gbr", "ger", "gbl", "gtl", "gbs", "gts", "gbo", "gto", "gm1", "gko",
//   "drl", "xln", "ncl", "nsv",
//   "pos", "bom",
//   "fab", "asm",
//   "tgz", "tar.gz", "xmlz",
//   "sim", "net", "specctra",
//   "cam", "job",
//   "lbr", "prt",
//   "jpg", "jpeg", "png",
//   "hpgl", "asc"]`}
//                           </p>

//                           <ul className="text-sm text-green-700 list-disc list-inside space-y-1">
//                             <li>Zip files within Zip files are not accepted and will be rejected.</li>
//                             <li>Maximum file size: 50MB per file, 200MB total per upload session.</li>
//                             <li>Nested archives are limited to one level deep.</li>
//                             <li>BOM and P&P files must be included within zip or rar archives.</li>
//                           </ul>
//                         </div>

//                         {selectedFiles.length > 0 && (
//                           <div className="mt-4">
//                             <h4 className="text-sm font-medium mb-2">Selected Files:</h4>
//                             <ul className="space-y-2">
//                               {selectedFiles.map((file, index) => (
//                                 <li
//                                   key={index}
//                                   className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded"
//                                 >
//                                   <span className="truncate flex-grow">{file.name}</span>
//                                   <div className="flex items-center space-x-2">
//                                     <Button
//                                       type="button"
//                                       variant="ghost"
//                                       size="icon"
//                                       onClick={() => downloadFile(file)}
//                                       className="h-8 w-8"
//                                     >
//                                       <FaDownload size={16} />
//                                       <span className="sr-only">Download</span>
//                                     </Button>
//                                     <Button
//                                       type="button"
//                                       variant="ghost"
//                                       size="icon"
//                                       onClick={() => removeFile(index)}
//                                       className="h-8 w-8 text-red-500 hover:text-red-700"
//                                     >
//                                       <span className="sr-only">Remove</span>×
//                                     </Button>
//                                   </div>
//                                 </li>
//                               ))}
//                             </ul>
//                           </div>
//                         )}

//                         <div className="flex items-center space-x-2">
//                           <Checkbox
//                             id="terms"
//                             checked={terms}
//                             onCheckedChange={(checked) => {
//                               handleCheckboxChange({
//                                 target: { name: "terms", checked: checked as boolean },
//                               } as React.ChangeEvent<HTMLInputElement>)
//                             }}
//                           />
//                           <Label htmlFor="terms" className="text-sm">
//                             I accept the{" "}
//                             <a href="/terms-conditions" className="text-blue-600 underline">
//                               Terms & Conditions
//                             </a>
//                           </Label>
//                         </div>
//                         {!terms && formErrors.terms && <p className="text-red-500 text-xs">{formErrors.terms}</p>}

//                         <div className="flex items-center space-x-2">
//                           <Checkbox
//                             id="newsletter"
//                             checked={rfq.newsletter || false}
//                             onCheckedChange={(checked) => {
//                               setRfq((prev) => ({ ...prev, newsletter: checked as boolean }))
//                             }}
//                           />
//                           <Label htmlFor="newsletter" className="text-sm">
//                             Subscribe to NPCB Newsletter
//                           </Label>
//                         </div>

//                         {userFriendlyError && (
//                           <div
//                             className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
//                             role="alert"
//                           >
//                             <strong className="font-bold">Error: </strong>
//                             <span className="block sm:inline">{userFriendlyError}</span>
//                           </div>
//                         )}

//                         {submissionError && <div className="text-red-500 text-sm mb-4">{submissionError}</div>}

//                         <div className="flex justify-center sm:justify-end">
//                           <Button type="submit" className="w-full sm:w-auto px-8" disabled={isSubmitting}>
//                             {isSubmitting ? "Submitting..." : "Submit RFQ"}
//                           </Button>
//                         </div>
//                       </form>
//                     </CardContent>
//                   </Card>
//                 </motion.div>
//               ) : (
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   exit={{ opacity: 0 }}
//                   className="text-center p-4"
//                 >
//                   <CheckCircle className="text-green-500 mx-auto h-16 w-16 mb-4" />
//                   <h2 className="text-xl font-bold text-green-600 mb-4">
//                     Your request has been successfully submitted!
//                   </h2>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </section>
//         </div>
//       </div>
//     </PublicLayout>
//   )
// }

















