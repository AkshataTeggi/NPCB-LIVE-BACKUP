

// "use client"

// import { Phone, Mail, CheckCircle } from "lucide-react"
// import { useEffect, useState } from "react"
// import { motion, AnimatePresence } from "framer-motion"
// import { useRouter } from "next/navigation"
// import { FaDownload } from "react-icons/fa"

// import { Card, CardContent } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Separator } from "@/components/ui/separator"
// import { Label } from "@/components/ui/label"
// import { API_URL } from "../constants/api"

// interface ServiceType {
//   id: string
//   name: string
//   description: string
//   // Add any other properties as needed
// }

// const serviceTypes: ServiceType[] = []

// interface RFQ {
//   id?: string
//   title?: string
//   name?: string
//   company?: string
//   mobile?: string
//   email?: string
//   address?: string
//   description?: string
//   specification?: string
//   quantity?: string
//   layers?: number
//   leadTime?: string
//   status?: "Pending" | "Approved" | "Rejected"
//   partNumber?: string
//   servicetype?: string[]
//   [key: string]: any
//   projectName?: string
// }

// export default function Component() {
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [isSubmitted, setIsSubmitted] = useState(false)
//   const [error, setError] = useState<string | null>(null)
//   const [formErrors, setFormErrors] = useState<{
//     [key: string]: string
//   }>({})
//   const [rfq, setRfq] = useState<RFQ>({
//     status: "Pending",
//     name: "",
//     email: "",
//     company: "",
//     mobile: "",
//     address: "",
//     description: "",
//     partNumber: "",
//     servicetype: [],
//     quantity: "",
//     projectName: "",
//     // uploadfile: "",
//   })

//   const [serviceTypes, setServiceTypes] = useState<string[]>([]) // For storing fetched service types

//   useEffect(() => {
//     // Fetch service types from the API
//     const fetchServiceTypes = async () => {
//       try {
//         const response = await fetch("https://server.networkpcb.com/services")
//         const data = await response.json()
//         setServiceTypes(data.map((item) => ({ id: item.id, name: item.name })))
//       } catch (error) {
//         console.error("Error fetching service types:", error)
//         setError("Failed to fetch service types.")
//       }
//     }

//     fetchServiceTypes()
//   }, [])

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     const { name, value } = e.target
//     setRfq((prev) => ({ ...prev, [name]: value }))
//   }

//   const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { value, checked } = e.target

//     setRfq((prev) => ({
//       ...prev,
//       servicetype: checked
//         ? [...(prev.servicetype || []), value] // Add the selected service type
//         : (prev.servicetype || []).filter((type) => type !== value), // Remove the unselected service type
//     }))
//   }

//   const validateForm = (): boolean => {
//     let valid = true
//     const newFormErrors: { [key: string]: string } = {}

//     // Check required fields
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
//     if (!rfq.terms) {
//       newFormErrors.terms = "You must accept the Terms & Conditions to submit."
//       valid = false
//     }
//     // if (!rfq.uploadfile) {
//     //   newFormErrors.uploadfile = "Upload file"
//     //   valid = false
//     // }

//     setFormErrors(newFormErrors)
//     return valid
//   }

//   const router = useRouter()

//   const handleSubmit = async () => {
//     if (!validateForm()) return

//     setIsSubmitting(true)
//     setError(null)
//     console.log("Collected Form Data:", rfq)

//     try {
//       // Prepare the form data for file upload
//       const formDataToUpload = new FormData()
//       console.log("Files to upload:", selectedFiles)

//       selectedFiles.forEach((file) => {
//         formDataToUpload.append("file", file) // Use 'file' as the expected field name
//       })

//       for (const [key, value] of Array.from(formDataToUpload.entries())) {
//         console.log(key, value) // Log the FormData content
//       }

//       console.log("Uploading files to API URL:", "https://server.networkpcb.com/upload")

//       // Send the files to the upload API
//       const fileResponse = await fetch("https://server.networkpcb.com/upload", {
//         method: "POST",
//         body: formDataToUpload, // Send the FormData containing the files
//       })

//       if (!fileResponse.ok) {
//         const fileErrorText = await fileResponse.text()
//         console.log("Error response from file upload API:", fileErrorText)
//         setError(`Failed to upload files: ${fileErrorText || "Unknown error"}`)
//         return
//       }

//       const fileUploadData = await fileResponse.json()
//       console.log("Files uploaded successfully:", fileUploadData)

//       // Extract the filename from the upload response
//       const uploadedFileName = fileUploadData.filename
//       console.log("Uploaded file filename:", uploadedFileName)

//       // Prepare the form data to submit along with the uploaded file's filename
//       const requestData = {
//         ...rfq,
//         files: [
//           {
//             filename: uploadedFileName, // Attach the uploaded filename here
//           },
//         ],
//       }

//       // Log the request data before sending it
//       console.log("Submitting form data to API URL:", "https://server.networkpcb.com/rfq/public")
//       console.log("Request Data:", JSON.stringify(requestData))

//       const formResponse = await fetch("https://server.networkpcb.com/rfq/public", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(requestData),
//       })

//       if (!formResponse.ok) {
//         const formErrorText = await formResponse.text()
//         console.log("Error response from RFQ API:", formErrorText)
//         setError(`Failed to submit RFQ form: ${formErrorText || "Unknown error"}`)
//         return
//       }

//       const formData = await formResponse.json()
//       console.log("Form submitted successfully:", formData)
//       setIsSubmitted(true) // Set success state to true

//       router.push("/rfqs")
//     } catch (error) {
//       console.error("Error submitting RFQ:", error)
//       setError("An unexpected error occurred. Please try again.")
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   const downloadFile = (file: File) => {
//     const url = URL.createObjectURL(file)
//     const link = document.createElement("a")
//     link.href = url
//     link.download = file.name
//     link.click()
//     URL.revokeObjectURL(url)
//   }

//   const [selectedFiles, setSelectedFiles] = useState<File[]>([])

//   // Supported file extensions
//   const acceptedFileExtensions = [
//     "zip",
//     "rar",
//     "xls",
//     "doc",
//     "csv",
//     "pdf",
//     "txt",
//     "sch",
//     "schdoc",
//     "cam",
//     "brd",
//     "pcb",
//     "pcbdoc",
//     "dxf",
//     "dwg",
//     "hpgl",
//     "step",
//     "stp",
//     "prjpcb",
//     "dsn",
//     "asc",
//     "job",
//   ]

//   // Handle file validation
//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const files = e.target.files ? Array.from(e.target.files) : []
//     const validFiles: File[] = []
//     const invalidFiles: string[] = []

//     files.forEach((file) => {
//       const fileExtension = file.name.split(".").pop()?.toLowerCase()
//       if (fileExtension && acceptedFileExtensions.includes(fileExtension)) {
//         validFiles.push(file)
//       } else {
//         invalidFiles.push(file.name)
//       }
//     })

//     if (invalidFiles.length > 0) {
//       alert(`The following files are not supported : ${invalidFiles.join(", ")}`)
//     }

//     setSelectedFiles((prevFiles) => [...prevFiles, ...validFiles])
//   }

//   // Remove a file
//   const removeFile = (index: number) => {
//     setSelectedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index))
//   }

//   return (
//     <div className="min-h-screen mt-16 w-full  mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="mt-6">
//         <section className=" mt-[100px] mb-[60px] bg-gradient-to-br from-gray-50 to-gray-100 w-[1100px] ml-[200px]">
//           <div className="flex items-center justify-start">
//             <h1 className="mt-5 ml-14 mb-[-10px] font-bold text-2xl">Request for Quote</h1>
//           </div>

//           <div className="flex items-center justify-end mb-2 md:mb-0 mr-24">
//             <Phone className="h-3 w-3 md:h-4 md:w-4 mr-2 mt-[-80px] text-sm" />
//             <span className="mt-[-80px] text-sm">(408) 943-8760</span>
//             <Mail className="h-3 w-3 md:h-4 md:w-4 mb-[70px] ml-4 mt-[-10px] text-lg" />
//             <a
//               href="mailto:sales@networkpcb.com"
//               className="hover:underline mb-[70px] mr-[-30px] ml-2 mt-[-10px] text-sm"
//             >
//               sales@networkpcb.com
//             </a>
//           </div>

//           <AnimatePresence>
//             {!isSubmitted ? (
//               <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="py-1">
//                 <div className="grid gap-2 mt-[-50px]">
//                   <motion.div
//                     initial={{ opacity: 0, x: 20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ duration: 0.5, delay: 0.4 }}
//                   >
//                     <Card className="w-[1000px] p-4 md:p-6 mx-auto mb-10">
//                       <CardContent>
//                         <div className="grid gap-4 md:gap-6">
//                           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                             <div className="grid gap-2">
//                               <Label htmlFor="name">Name</Label>
//                               <Input id="name" name="name" placeholder="Enter your name" onChange={handleInputChange} />
//                               {formErrors.name && <p className="text-red-500 text-xs">{formErrors.name}</p>}
//                             </div>

//                             <div className="grid gap-2">
//                               <Label htmlFor="email">Email</Label>
//                               <Input
//                                 id="email"
//                                 name="email"
//                                 type="email"
//                                 placeholder="Enter your email"
//                                 onChange={handleInputChange}
//                               />
//                               {formErrors.email && <p className="text-red-500 text-xs">{formErrors.email}</p>}
//                             </div>

//                             <div className="grid gap-2">
//                               <Label htmlFor="company">Company</Label>
//                               <Input
//                                 id="company"
//                                 name="company"
//                                 placeholder="Enter your company name"
//                                 onChange={handleInputChange}
//                               />
//                               {formErrors.company && <p className="text-red-500 text-xs">{formErrors.company}</p>}
//                             </div>

//                             <div className="grid gap-2">
//                               <Label htmlFor="mobile">Mobile</Label>
//                               <Input
//                                 id="mobile"
//                                 name="mobile"
//                                 type="tel"
//                                 placeholder="Enter your mobile number"
//                                 onChange={handleInputChange}
//                               />
//                               {formErrors.mobile && <p className="text-red-500 text-xs">{formErrors.mobile}</p>}
//                             </div>

//                             <div className="grid gap-2">
//                               <Label htmlFor="address">Address</Label>
//                               <Input
//                                 id="address"
//                                 name="address"
//                                 placeholder="Enter your address"
//                                 onChange={handleInputChange}
//                               />
//                               {formErrors.address && <p className="text-red-500 text-xs">{formErrors.address}</p>}
//                             </div>

//                             <div className="grid gap-2">
//                               <Label htmlFor="partNumber">Part Number</Label>
//                               <Input
//                                 id="partNumber"
//                                 name="partNumber"
//                                 placeholder="Enter the part number"
//                                 onChange={handleInputChange}
//                               />
//                               {formErrors.partNumber && <p className="text-red-500 text-xs">{formErrors.partNumber}</p>}
//                             </div>
//                           </div>

//                           <div className="grid gap-2">
//                             <Label htmlFor="projectName">Project Name</Label>
//                             <Input
//                               id="projectName"
//                               name="projectName"
//                               placeholder="Enter the project Name"
//                               onChange={handleInputChange}
//                             />
//                             {formErrors.projectName && <p className="text-red-500 text-xs">{formErrors.projectName}</p>}
//                           </div>

//                           <div className="grid gap-2">
//                             <Label htmlFor="quantity">Quantity</Label>
//                             <Input
//                               id="quantity"
//                               name="quantity"
//                               placeholder="Enter the quantity"
//                               onChange={handleInputChange}
//                             />
//                             {formErrors.quantity && <p className="text-red-500 text-xs">{formErrors.quantity}</p>}
//                           </div>

//                           <div className="grid gap-2">
//                             <Label>Service Type</Label>
//                             <div className="flex flex-wrap gap-4">
//                               {serviceTypes.length > 0 ? (
//                                 serviceTypes.map((type, index) => (
//                                   <div key={index} className="flex items-center gap-2">
//                                     <input
//                                       type="checkbox"
//                                       id={type.id} // Assuming 'type' is an object and has an 'id'
//                                       name="servicetype"
//                                       value={type.id} // Or any other property you need
//                                       checked={rfq.servicetype?.includes(type.id) ?? false}
//                                       onChange={handleCheckboxChange}
//                                       className="accent-gray-600"
//                                     />
//                                     <Label htmlFor={type.id}>{type.name}</Label> {/* Render the 'name' property */}
//                                   </div>
//                                 ))
//                               ) : (
//                                 <p>Loading service types...</p>
//                               )}
//                             </div>
//                             {formErrors.servicetype && <p className="text-red-500 text-xs">{formErrors.servicetype}</p>}
//                           </div>

//                           <div className="grid gap-2 mt-4">
//                             <Label htmlFor="description">Description</Label>
//                             <Textarea
//                               id="description"
//                               name="description"
//                               placeholder="Enter a description of the part or service"
//                               rows={4}
//                               onChange={handleInputChange}
//                             />
//                             {formErrors.description && <p className="text-red-500 text-xs">{formErrors.description}</p>}
//                           </div>

//                           <div className="flex flex-col mt-4 gap-4">
//                             {/* File Upload Input */}
//                             <div className="flex flex-col w-full">
//                               <Label htmlFor="upload-file" className="mb-2">
//                                 Upload Files
//                               </Label>
//                               <input
//                                 type="file"
//                                 id="upload-file"
//                                 name="upload-file"
//                                 multiple
//                                 className="px-2 py-1 border rounded-md text-sm w-full"
//                                 onChange={handleFileChange}
//                               />
//                               {formErrors.uploadfile && (
//                                 <p className="text-red-500 text-xs mt-1">{formErrors.uploadfile}</p>
//                               )}
//                             </div>

//                             <div>
//                               {/* Display list of selected files */}
//                               {selectedFiles.length > 0 && (
//                                 <div className="mt-2 w-full">
//                                   <h4 className="text-sm font-medium mb-2">Selected Files:</h4>
//                                   <ul className="space-y-2">
//                                     {selectedFiles.map((file, index) => (
//                                       <li key={index} className="text-sm flex items-center gap-2 border-b py-2">
//                                         <span className="truncate flex-grow">{file.name}</span>
//                                         <div className="flex items-center gap-4">
//                                           {/* Download File Button */}
//                                           <button
//                                             className="text-blue-500 hover:text-blue-700"
//                                             onClick={() => downloadFile(file)}
//                                           >
//                                             <FaDownload size={12} />
//                                           </button>
//                                           {/* Remove File Button */}
//                                           <button
//                                             className="text-red-500 hover:text-red-700 mr-[650px]"
//                                             onClick={() => removeFile(index)}
//                                           >
//                                             <span className="text-lg font-bold">×</span>
//                                           </button>
//                                         </div>
//                                       </li>
//                                     ))}
//                                   </ul>
//                                 </div>
//                               )}
//                             </div>
//                           </div>
//                         </div>
//                       </CardContent>
//                     </Card>

//                     <div className="flex items-center gap-4 mt-4">
//                       <input
//                         type="checkbox"
//                         id="terms"
//                         name="terms"
//                         checked={rfq.terms || false}
//                         onChange={(e) => setRfq((prev) => ({ ...prev, terms: e.target.checked }))}
//                         className="accent-gray-600 ml-16"
//                       />
//                       <Label htmlFor="terms">
//                         I accept the{" "}
//                         <a href="/terms-conditions" className="text-blue-600 underline">
//                           Terms & Conditions
//                         </a>
//                       </Label>
//                     </div>
//                     {!rfq.terms && formErrors.terms && (
//                       <p className="text-red-500 text-xs">You must accept the Terms & Conditions to submit.</p>
//                     )}

//                     <div className="flex items-center gap-4 mt-2">
//                       <input
//                         type="checkbox"
//                         id="newsletter"
//                         name="newsletter"
//                         checked={rfq.newsletter || false}
//                         onChange={(e) => setRfq((prev) => ({ ...prev, newsletter: e.target.checked }))}
//                         className="accent-gray-600 ml-16"
//                       />
//                       <Label htmlFor="newsletter">Subscribe to NPCB Newsletter</Label>
//                     </div>

//                     <div className="flex justify-end mt-4">
//                       <button
//                         className="py-2 px-4 bg-gray-600 text-white rounded-md h-10 -mt-14 mr-16"
//                         onClick={handleSubmit}
//                         disabled={isSubmitting}
//                       >
//                         {isSubmitting ? "Submitting..." : "Submit RFQ"}
//                       </button>
//                     </div>
//                   </motion.div>
//                 </div>
//               </motion.div>
//             ) : (
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 className="text-center"
//               >
//                 <CheckCircle className="text-green-500 mx-auto h-16 w-16 mb-4" />
//                 <h2 className="text-xl font-bold text-green-600">Your request has been successfully submitted!</h2>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </section>
//       </div>
//     </div>
//   )
// }









// "use client"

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

// interface ServiceType {
//   id: string
//   name: string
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
//   specification?: string
//   quantity?: string
//   layers?: number
//   leadTime?: string
//   status?: "Pending" | "Approved" | "Rejected"
//   partNumber?: string
//   servicetype?: string[]
//   [key: string]: any
//   projectName?: string
//   terms?: boolean
//   newsletter?: boolean
// }

// export default function Component() {
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [isSubmitted, setIsSubmitted] = useState(false)
//   const [error, setError] = useState<string | null>(null)
//   const [formErrors, setFormErrors] = useState<{
//     [key: string]: string
//   }>({})
//   const [rfq, setRfq] = useState<RFQ>({
//     status: "Pending",
//     name: "",
//     email: "",
//     company: "",
//     mobile: "",
//     address: "",
//     description: "",
//     partNumber: "",
//     servicetype: [],
//     quantity: "",
//     projectName: "",
//   })

//   const [serviceTypes, setServiceTypes] = useState<ServiceType[]>([])
//   const [selectedFiles, setSelectedFiles] = useState<File[]>([])

//   const router = useRouter()

//   useEffect(() => {
//     const fetchServiceTypes = async () => {
//       try {
//         const response = await fetch("https://server.networkpcb.com/services")
//         const data = await response.json()
//         setServiceTypes(data.map((item: any) => ({ id: item.id, name: item.name })))
//       } catch (error) {
//         console.error("Error fetching service types:", error)
//         setError("Failed to fetch service types.")
//       }
//     }

//     fetchServiceTypes()
//   }, [])

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     const { name, value } = e.target
//     setRfq((prev) => ({ ...prev, [name]: value }))
//   }

//   const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { value, checked } = e.target
//     setRfq((prev) => ({
//       ...prev,
//       servicetype: checked
//         ? [...(prev.servicetype || []), value]
//         : (prev.servicetype || []).filter((type) => type !== value),
//     }))
//   }

//   const validateForm = (): boolean => {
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
//     if (!rfq.terms) {
//       newFormErrors.terms = "You must accept the Terms & Conditions to submit."
//       valid = false
//     }

//     setFormErrors(newFormErrors)
//     return valid
//   }

//   const handleSubmit = async () => {
//     if (!validateForm()) return

//     setIsSubmitting(true)
//     setError(null)

//     try {
//       const formDataToUpload = new FormData()
//       selectedFiles.forEach((file) => {
//         formDataToUpload.append("file", file)
//       })

//       const fileResponse = await fetch("https://server.networkpcb.com/upload", {
//         method: "POST",
//         body: formDataToUpload,
//          mode: 'no-cors', 
//       })

//       if (!fileResponse.ok) {
//         const fileErrorText = await fileResponse.text()
//         setError(`Failed to upload files: ${fileErrorText || "Unknown error"}`)
//         return
//       }

//       const fileUploadData = await fileResponse.json()
//       const uploadedFileName = fileUploadData.filename

//       const requestData = {
//         ...rfq,
//         files: [
//           {
//             filename: uploadedFileName,
//           },
//         ],
//       }

//       const formResponse = await fetch("https://server.networkpcb.com/rfq/public", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(requestData),
//       })

//       if (!formResponse.ok) {
//         const formErrorText = await formResponse.text()
//         setError(`Failed to submit RFQ form: ${formErrorText || "Unknown error"}`)
//         return
//       }

//       await formResponse.json()
//       setIsSubmitted(true)
//       router.push("/rfqs")
//     } catch (error) {
//       console.error("Error submitting RFQ:", error)
//       setError("An unexpected error occurred. Please try again.")
//     } finally {
//       setIsSubmitting(false)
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
//     <div className="min-h-screen w-full mx-auto px-4 sm:px-2 lg:px-8 py-8 sm:py-16">
//       <div className="mt-16 ">
//         <section className="bg-gradient-to-br from-gray-50 to-gray-100 w-full max-w-[1100px] mx-auto rounded-lg shadow-md overflow-hidden">
//           <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6 border-b border-gray-200">
//             <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0">Request for Quote</h1>
//             <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
//               <div className="flex items-center">
//                 <Phone className="h-4 w-4 mr-2" />
//                 <span className="text-sm">(408) 943-8760</span>
//               </div>
//               <div className="flex items-center">
//                 <Mail className="h-4 w-4 mr-2" />
//                 <a href="mailto:sales@networkpcb.com" className="hover:underline text-sm">
//                   sales@networkpcb.com
//                 </a>
//               </div>
//             </div>
//           </div>

//           <AnimatePresence>
//             {!isSubmitted ? (
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 className="p-4 sm:p-6"
//               >
//                 <Card className="w-full">
//                   <CardContent className="p-4 sm:p-6">
//                     <form
//                       onSubmit={(e) => {
//                         e.preventDefault()
//                         handleSubmit()
//                       }}
//                       className="space-y-6"
//                     >
//                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                         <div className="space-y-2">
//                           <Label htmlFor="name">Name</Label>
//                           <Input
//                             id="name"
//                             name="name"
//                             placeholder="Enter your name"
//                             onChange={handleInputChange}
//                             required
//                           />
//                           {formErrors.name && <p className="text-red-500 text-xs">{formErrors.name}</p>}
//                         </div>
//                         <div className="space-y-2">
//                           <Label htmlFor="email">Email</Label>
//                           <Input
//                             id="email"
//                             name="email"
//                             type="email"
//                             placeholder="Enter your email"
//                             onChange={handleInputChange}
//                             required
//                           />
//                           {formErrors.email && <p className="text-red-500 text-xs">{formErrors.email}</p>}
//                         </div>
//                         <div className="space-y-2">
//                           <Label htmlFor="company">Company</Label>
//                           <Input
//                             id="company"
//                             name="company"
//                             placeholder="Enter your company name"
//                             onChange={handleInputChange}
//                           />
//                         </div>
//                         <div className="space-y-2">
//                           <Label htmlFor="mobile">Mobile</Label>
//                           <Input
//                             id="mobile"
//                             name="mobile"
//                             type="tel"
//                             placeholder="Enter your mobile number"
//                             onChange={handleInputChange}
//                           />
//                         </div>
//                         <div className="space-y-2">
//                           <Label htmlFor="address">Address</Label>
//                           <Input
//                             id="address"
//                             name="address"
//                             placeholder="Enter your address"
//                             onChange={handleInputChange}
//                           />
//                         </div>
//                         <div className="space-y-2">
//                           <Label htmlFor="partNumber">Part Number</Label>
//                           <Input
//                             id="partNumber"
//                             name="partNumber"
//                             placeholder="Enter the part number"
//                             onChange={handleInputChange}
//                           />
//                         </div>
//                       </div>

//                       <div className="space-y-2">
//                         <Label htmlFor="projectName">Project Name</Label>
//                         <Input
//                           id="projectName"
//                           name="projectName"
//                           placeholder="Enter the project name"
//                           onChange={handleInputChange}
//                         />
//                       </div>

//                       <div className="space-y-2">
//                         <Label htmlFor="quantity">Quantity</Label>
//                         <Input
//                           id="quantity"
//                           name="quantity"
//                           placeholder="Enter the quantity"
//                           onChange={handleInputChange}
//                         />
//                       </div>

//                       <div className="space-y-2">
//                         <Label>Service Type</Label>
//                         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
//                           {serviceTypes.length > 0 ? (
//                             serviceTypes.map((type) => (
//                               <div key={type.id} className="flex items-center space-x-2">
//                                 <input
//                                   type="checkbox"
//                                   id={type.id}
//                                   name="servicetype"
//                                   value={type.id}
//                                   checked={rfq.servicetype?.includes(type.id) ?? false}
//                                   onChange={handleCheckboxChange}
//                                   className="form-checkbox h-4 w-4 text-gray-600 transition duration-150 ease-in-out"
//                                 />
//                                 <Label htmlFor={type.id} className="text-sm">
//                                   {type.name}
//                                 </Label>
//                               </div>
//                             ))
//                           ) : (
//                             <p>Loading service types...</p>
//                           )}
//                         </div>
//                       </div>

//                       <div className="space-y-2">
//                         <Label htmlFor="description">Description</Label>
//                         <Textarea
//                           id="description"
//                           name="description"
//                           placeholder="Enter a description of the part or service"
//                           rows={4}
//                           onChange={handleInputChange}
//                         />
//                       </div>

//                       {/* <div className="space-y-2">
//                         <Label htmlFor="upload-file">Upload Files</Label>
//                         <Input
//                           type="file"
//                           id="upload-file"
//                           name="upload-file"
//                           onChange={handleFileChange}
//                           multiple
//                           className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gray-50 file:text-gray-700 hover:file:bg-gray-100"
//                         />
//                       </div> */}


//                       <div className="relative">
//                         {/* Label for Upload Files */}
//                         <Label htmlFor="file-upload" className="block mb-2 text-sm font-medium text-gray-700">
//                           Upload Files
//                         </Label>

//                         {/* Hidden file input */}
//                         <input
//                           type="file"
//                           id="file-upload"
//                           onChange={handleFileChange}
//                           multiple
//                           className="hidden"
//                         />

//                         {/* Flex container for button and text */}
//                         <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4">
//                           {/* Custom label for Choose File */}
//                           <label
//                             htmlFor="file-upload"
//                             className="cursor-pointer items-center px-4 py-2 bg-gray-50 text-gray-700 rounded-md border-2 border-gray-300 text-sm font-semibold hover:bg-gray-100 transition-colors"
//                           >
//                             Choose File
//                           </label>

//                           {/* Display text for selected or no file */}
//                           <span className="text-sm text-gray-600 sm:mt-0 mt-2 break-words">
//                             {selectedFiles.length > 0
//                               ? selectedFiles.map((file) => file.name).join(", ")
//                               : "No file chosen"}
//                           </span>
//                         </div>
//                       </div>






//                       {selectedFiles.length > 0 && (
//                         <div className="mt-4">
//                           <h4 className="text-sm font-medium mb-2">Selected Files:</h4>
//                           <ul className="space-y-2">
//                             {selectedFiles.map((file, index) => (
//                               <li
//                                 key={index}
//                                 className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded"
//                               >
//                                 <span className="truncate flex-grow">{file.name}</span>
//                                 <div className="flex items-center space-x-2">
//                                   <Button
//                                     type="button"
//                                     variant="ghost"
//                                     size="icon"
//                                     onClick={() => downloadFile(file)}
//                                     className="h-8 w-8"
//                                   >
//                                     <FaDownload size={16} />
//                                     <span className="sr-only">Download</span>
//                                   </Button>
//                                   <Button
//                                     type="button"
//                                     variant="ghost"
//                                     size="icon"
//                                     onClick={() => removeFile(index)}
//                                     className="h-8 w-8 text-red-500 hover:text-red-700"
//                                   >
//                                     <span className="sr-only">Remove</span>×
//                                   </Button>
//                                 </div>
//                               </li>
//                             ))}
//                           </ul>
//                         </div>
//                       )}

//                       <div className="flex items-center space-x-2">
//                         <input
//                           type="checkbox"
//                           id="terms"
//                           name="terms"
//                           checked={rfq.terms || false}
//                           onChange={(e) => setRfq((prev) => ({ ...prev, terms: e.target.checked }))}
//                           className="form-checkbox h-4 w-4 text-gray-600 transition duration-150 ease-in-out"
//                         />
//                         <Label htmlFor="terms" className="text-sm">
//                           I accept the{" "}
//                           <a href="/terms-conditions" className="text-blue-600 underline">
//                             Terms & Conditions
//                           </a>
//                         </Label>
//                       </div>
//                       {!rfq.terms && formErrors.terms && <p className="text-red-500 text-xs">{formErrors.terms}</p>}

//                       <div className="flex items-center space-x-2">
//                         <input
//                           type="checkbox"
//                           id="newsletter"
//                           name="newsletter"
//                           checked={rfq.newsletter || false}
//                           onChange={(e) => setRfq((prev) => ({ ...prev, newsletter: e.target.checked }))}
//                           className="form-checkbox h-4 w-4 text-gray-600 transition duration-150 ease-in-out"
//                         />
//                         <Label htmlFor="newsletter" className="text-sm">
//                           Subscribe to NPCB Newsletter
//                         </Label>
//                       </div>

//                       <div className="flex justify-end">
//                         <Button type="submit" className="w-full sm:w-auto" disabled={isSubmitting}>
//                           {isSubmitting ? "Submitting..." : "Submit RFQ"}
//                         </Button>
//                       </div>
//                     </form>
//                   </CardContent>
//                 </Card>
//               </motion.div>
//             ) : (
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 className="text-center p-4"
//               >
//                 <CheckCircle className="text-green-500 mx-auto h-16 w-16 mb-4" />
//                 <h2 className="text-xl font-bold text-green-600">Your request has been successfully submitted!</h2>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </section>
//       </div>
//     </div>
//   )
// }
























// "use client"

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

// interface ServiceType {
//   id: string
//   name: string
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
//   specification?: string
//   quantity?: string
//   layers?: number
//   leadTime?: string
//   status?: "Pending" | "Approved" | "Rejected"
//   partNumber?: string
//   servicetype?: string[]
//   [key: string]: any
//   projectName?: string
//   terms?: boolean
//   newsletter?: boolean
// }

// export default function Component() {
//   console.log("RFQ Component rendered")
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [isSubmitted, setIsSubmitted] = useState(false)
//   const [error, setError] = useState<string | null>(null)
//   const [formErrors, setFormErrors] = useState<{
//     [key: string]: string
//   }>({})
//   const [rfq, setRfq] = useState<RFQ>({
//     status: "Pending",
//     name: "",
//     email: "",
//     company: "",
//     mobile: "",
//     address: "",
//     description: "",
//     partNumber: "",
//     servicetype: [],
//     quantity: "",
//     projectName: "",
//   })

//   const [serviceTypes, setServiceTypes] = useState<ServiceType[]>([])
//   const [selectedFiles, setSelectedFiles] = useState<File[]>([])

//   const router = useRouter()

//   useEffect(() => {
//     console.log("Fetching service types")
//     const fetchServiceTypes = async () => {
//       try {
//         const response = await fetch("https://server.networkpcb.com/service")
//         const data = await response.json()
//         setServiceTypes(data.map((item: any) => ({ id: item.id, name: item.name })))
//       } catch (error) {
//         console.error("Error fetching service types:", error)
//         setError("Failed to fetch service types.")
//       }
//     }

//     fetchServiceTypes()
//   }, [])

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     const { name, value } = e.target
//     setRfq((prev) => ({ ...prev, [name]: value }))
//   }

//   const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { value, checked } = e.target
//     setRfq((prev) => ({
//       ...prev,
//       servicetype: checked
//         ? [...(prev.servicetype || []), value]
//         : (prev.servicetype || []).filter((type) => type !== value),
//     }))
//   }

//   const validateForm = (): boolean => {
//     console.log("Validating form")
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
//     if (!rfq.terms) {
//       newFormErrors.terms = "You must accept the Terms & Conditions to submit."
//       valid = false
//     }

//     setFormErrors(newFormErrors)
//     return valid
//   }

//   const handleSubmit = async () => {
//     console.log("Submitting RFQ form", rfq)
//     if (!validateForm()) return

//     setIsSubmitting(true)
//     setError(null)

//     try {
//       const formDataToUpload = new FormData()
//       selectedFiles.forEach((file) => {
//         formDataToUpload.append("file", file)
//       })

//       const fileResponse = await fetch("https://server.networkpcb.com/upload/rfq", {
//         method: "POST",
//         body: formDataToUpload,
//         mode: "no-cors",
//       })

//       if (!fileResponse.ok) {
//         const fileErrorText = await fileResponse.text()
//         setError(`Failed to upload files: ${fileErrorText || "Unknown error"}`)
//         return
//       }

//       const fileUploadData = await fileResponse.json()
//       const uploadedFileName = fileUploadData.filename

//       const requestData = {
//         ...rfq,
//         files: [
//           {
//             filename: uploadedFileName,
//           },
//         ],
//       }

//       const formResponse = await fetch("https://server.networkpcb.com/rfq", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(requestData),
//       })

//       if (!formResponse.ok) {
//         const formErrorText = await formResponse.text()
//         setError(`Failed to submit RFQ form: ${formErrorText || "Unknown error"}`)
//         return
//       }

//       await formResponse.json()
//       setIsSubmitted(true)
//       router.push("/rfqs")
//     } catch (error) {
//       console.error("Error submitting RFQ:", error)
//       setError("An unexpected error occurred. Please try again.")
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     console.log("File change event triggered")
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
//     <div className="min-h-screen w-full mx-auto px-4 sm:px-2 lg:px-8 py-8 sm:py-16">
//       <div className="mt-16 ">
//         <section className="bg-gradient-to-br from-gray-50 to-gray-100 w-full max-w-[1100px] mx-auto rounded-lg shadow-md overflow-hidden">
//           <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6 border-b border-gray-200">
//             <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0">Request for Quote</h1>
//             <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
//               <div className="flex items-center">
//                 <Phone className="h-4 w-4 mr-2" />
//                 <span className="text-sm">(408) 943-8760</span>
//               </div>
//               <div className="flex items-center">
//                 <Mail className="h-4 w-4 mr-2" />
//                 <a href="mailto:sales@networkpcb.com" className="hover:underline text-sm">
//                   sales@networkpcb.com
//                 </a>
//               </div>
//             </div>
//           </div>

//           <AnimatePresence>
//             {!isSubmitted ? (
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 className="p-4 sm:p-6"
//               >
//                 <Card className="w-full">
//                   <CardContent className="p-4 sm:p-6">
//                     <form
//                       onSubmit={(e) => {
//                         e.preventDefault()
//                         handleSubmit()
//                       }}
//                       className="space-y-6"
//                     >
//                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                         <div className="space-y-2">
//                           <Label htmlFor="name">Name</Label>
//                           <Input
//                             id="name"
//                             name="name"
//                             placeholder="Enter your name"
//                             onChange={handleInputChange}
//                             required
//                           />
//                           {formErrors.name && <p className="text-red-500 text-xs">{formErrors.name}</p>}
//                         </div>
//                         <div className="space-y-2">
//                           <Label htmlFor="email">Email</Label>
//                           <Input
//                             id="email"
//                             name="email"
//                             type="email"
//                             placeholder="Enter your email"
//                             onChange={handleInputChange}
//                             required
//                           />
//                           {formErrors.email && <p className="text-red-500 text-xs">{formErrors.email}</p>}
//                         </div>
//                         <div className="space-y-2">
//                           <Label htmlFor="company">Company</Label>
//                           <Input
//                             id="company"
//                             name="company"
//                             placeholder="Enter your company name"
//                             onChange={handleInputChange}
//                           />
//                         </div>
//                         <div className="space-y-2">
//                           <Label htmlFor="mobile">Mobile</Label>
//                           <Input
//                             id="mobile"
//                             name="mobile"
//                             type="tel"
//                             placeholder="Enter your mobile number"
//                             onChange={handleInputChange}
//                           />
//                         </div>
//                         <div className="space-y-2">
//                           <Label htmlFor="address">Address</Label>
//                           <Input
//                             id="address"
//                             name="address"
//                             placeholder="Enter your address"
//                             onChange={handleInputChange}
//                           />
//                         </div>
//                         <div className="space-y-2">
//                           <Label htmlFor="partNumber">Part Number</Label>
//                           <Input
//                             id="partNumber"
//                             name="partNumber"
//                             placeholder="Enter the part number"
//                             onChange={handleInputChange}
//                           />
//                         </div>
//                       </div>

//                       <div className="space-y-2">
//                         <Label htmlFor="projectName">Project Name</Label>
//                         <Input
//                           id="projectName"
//                           name="projectName"
//                           placeholder="Enter the project name"
//                           onChange={handleInputChange}
//                         />
//                       </div>

//                       <div className="space-y-2">
//                         <Label htmlFor="quantity">Quantity</Label>
//                         <Input
//                           id="quantity"
//                           name="quantity"
//                           placeholder="Enter the quantity"
//                           onChange={handleInputChange}
//                         />
//                       </div>

//                       <div className="space-y-2">
//                         <Label>Service Type</Label>
//                         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
//                           {serviceTypes.length > 0 ? (
//                             serviceTypes.map((type) => (
//                               <div key={type.id} className="flex items-center space-x-2">
//                                 <input
//                                   type="checkbox"
//                                   id={type.id}
//                                   name="servicetype"
//                                   value={type.id}
//                                   checked={rfq.servicetype?.includes(type.id) ?? false}
//                                   onChange={handleCheckboxChange}
//                                   className="form-checkbox h-4 w-4 text-gray-600 transition duration-150 ease-in-out"
//                                 />
//                                 <Label htmlFor={type.id} className="text-sm">
//                                   {type.name}
//                                 </Label>
//                               </div>
//                             ))
//                           ) : (
//                             <p>Loading service types...</p>
//                           )}
//                         </div>
//                       </div>

//                       <div className="space-y-2">
//                         <Label htmlFor="description">Description</Label>
//                         <Textarea
//                           id="description"
//                           name="description"
//                           placeholder="Enter a description of the part or service"
//                           rows={4}
//                           onChange={handleInputChange}
//                         />
//                       </div>

//                       <div className="relative">
//                         <Label htmlFor="file-upload" className="block mb-2 text-sm font-medium text-gray-700">
//                           Upload Files
//                         </Label>
//                         <input type="file" id="file-upload" onChange={handleFileChange} multiple className="hidden" />
//                         <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4">
//                           <label
//                             htmlFor="file-upload"
//                             className="cursor-pointer items-center px-4 py-2 bg-gray-50 text-gray-700 rounded-md border-2 border-gray-300 text-sm font-semibold hover:bg-gray-100 transition-colors"
//                           >
//                             Choose File
//                           </label>
//                           <span className="text-sm text-gray-600 sm:mt-0 mt-2 break-words">
//                             {selectedFiles.length > 0
//                               ? selectedFiles.map((file) => file.name).join(", ")
//                               : "No file chosen"}
//                           </span>
//                         </div>
//                       </div>

//                       {selectedFiles.length > 0 && (
//                         <div className="mt-4">
//                           <h4 className="text-sm font-medium mb-2">Selected Files:</h4>
//                           <ul className="space-y-2">
//                             {selectedFiles.map((file, index) => (
//                               <li
//                                 key={index}
//                                 className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded"
//                               >
//                                 <span className="truncate flex-grow">{file.name}</span>
//                                 <div className="flex items-center space-x-2">
//                                   <Button
//                                     type="button"
//                                     variant="ghost"
//                                     size="icon"
//                                     onClick={() => downloadFile(file)}
//                                     className="h-8 w-8"
//                                   >
//                                     <FaDownload size={16} />
//                                     <span className="sr-only">Download</span>
//                                   </Button>
//                                   <Button
//                                     type="button"
//                                     variant="ghost"
//                                     size="icon"
//                                     onClick={() => removeFile(index)}
//                                     className="h-8 w-8 text-red-500 hover:text-red-700"
//                                   >
//                                     <span className="sr-only">Remove</span>×
//                                   </Button>
//                                 </div>
//                               </li>
//                             ))}
//                           </ul>
//                         </div>
//                       )}

//                       <div className="flex items-center space-x-2">
//                         <input
//                           type="checkbox"
//                           id="terms"
//                           name="terms"
//                           checked={rfq.terms || false}
//                           onChange={(e) => setRfq((prev) => ({ ...prev, terms: e.target.checked }))}
//                           className="form-checkbox h-4 w-4 text-gray-600 transition duration-150 ease-in-out"
//                         />
//                         <Label htmlFor="terms" className="text-sm">
//                           I accept the{" "}
//                           <a href="/terms-conditions" className="text-blue-600 underline">
//                             Terms & Conditions
//                           </a>
//                         </Label>
//                       </div>
//                       {!rfq.terms && formErrors.terms && <p className="text-red-500 text-xs">{formErrors.terms}</p>}

//                       <div className="flex items-center space-x-2">
//                         <input
//                           type="checkbox"
//                           id="newsletter"
//                           name="newsletter"
//                           checked={rfq.newsletter || false}
//                           onChange={(e) => setRfq((prev) => ({ ...prev, newsletter: e.target.checked }))}
//                           className="form-checkbox h-4 w-4 text-gray-600 transition duration-150 ease-in-out"
//                         />
//                         <Label htmlFor="newsletter" className="text-sm">
//                           Subscribe to NPCB Newsletter
//                         </Label>
//                       </div>

//                       <div className="flex justify-end">
//                         <Button type="submit" className="w-full sm:w-auto" disabled={isSubmitting}>
//                           {isSubmitting ? "Submitting..." : "Submit RFQ"}
//                         </Button>
//                       </div>
//                     </form>
//                   </CardContent>
//                 </Card>
//               </motion.div>
//             ) : (
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 className="text-center p-4"
//               >
//                 <CheckCircle className="text-green-500 mx-auto h-16 w-16 mb-4" />
//                 <h2 className="text-xl font-bold text-green-600">Your request has been successfully submitted!</h2>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </section>
//       </div>
//     </div>
//   )
// }













"use client"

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

interface ServiceType {
  id: string
  name: string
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
  specification?: string
  quantity?: string
  layers?: number
  leadTime?: string
  status?: "Pending" | "Approved" | "Rejected"
  partNumber?: string
  servicetype?: string[]
  [key: string]: any
  projectName?: string
  terms?: boolean
  newsletter?: boolean
}

export default function Component() {
  console.log("RFQ Component rendered")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formErrors, setFormErrors] = useState<{
    [key: string]: string
  }>({})
  const [rfq, setRfq] = useState<RFQ>({
    status: "Pending",
    name: "",
    email: "",
    company: "",
    mobile: "",
    address: "",
    description: "",
    partNumber: "",
    servicetype: [],
    quantity: "",
    projectName: "",
  })

  const [serviceTypes, setServiceTypes] = useState<ServiceType[]>([])
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])

  const router = useRouter()

  useEffect(() => {
    console.log("Fetching service types")
    const fetchServiceTypes = async () => {
      try {
        const response = await fetch("https://server.networkpcb.com/service")
        const data = await response.json()
        setServiceTypes(data.map((item: any) => ({ id: item.id, name: item.name })))
      } catch (error) {
        console.error("Error fetching service types:", error)
        setError("Failed to fetch service types.")
      }
    }

    fetchServiceTypes()
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setRfq((prev) => ({ ...prev, [name]: value }))
  }

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target
    setRfq((prev) => ({
      ...prev,
      servicetype: checked
        ? [...(prev.servicetype || []), value]
        : (prev.servicetype || []).filter((type) => type !== value),
    }))
  }

  const validateForm = (): boolean => {
    console.log("Validating form")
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
    if (!rfq.terms) {
      newFormErrors.terms = "You must accept the Terms & Conditions to submit."
      valid = false
    }

    setFormErrors(newFormErrors)
    return valid
  }

  const handleSubmit = async () => {
    console.log("Submitting RFQ form", rfq)
    if (!validateForm()) return
  
    setIsSubmitting(true)
    setError(null)
  
    try {
      const formDataToUpload = new FormData()
      selectedFiles.forEach((file) => {
        formDataToUpload.append("files", file) // Ensure the field name matches the server expectation
      })
  
      const fileResponse = await fetch("https://server.networkpcb.com/upload/rfq", {
        method: "POST",
        body: formDataToUpload,
      })
  
      if (!fileResponse.ok) {
        const fileErrorText = await fileResponse.text()
        console.error("File upload error:", fileErrorText)
        setError(`Failed to upload files: ${fileErrorText || "Unknown error"}`)
        return
      }
  
      const fileUploadData = await fileResponse.json()
      const uploadedFileNames = fileUploadData.map((file: any) => file.filename)
  
      const requestData = {
        ...rfq,
        files: uploadedFileNames.map((filename: string) => ({ filename })),
      }
  
      console.log("Request data being sent to server:", requestData)
  
      const formResponse = await fetch("https://server.networkpcb.com/rfq", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      })
  
      if (!formResponse.ok) {
        const formErrorText = await formResponse.text()
        console.error("Form submission error:", formErrorText)
        setError(`Failed to submit RFQ form: ${formErrorText || "Unknown error"}`)
        return
      }
  
      await formResponse.json()
      setIsSubmitted(true)
      router.push("/rfqs")
    } catch (error) {
      console.error("Error submitting RFQ:", error)
      setError("An unexpected error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log("File change event triggered")
    const files = e.target.files ? Array.from(e.target.files) : []
    const validFiles: File[] = []
    const invalidFiles: string[] = []
    const acceptedFileExtensions = [
      "zip",
      "rar",
      "xls",
      "doc",
      "csv",
      "pdf",
      "txt",
      "sch",
      "schdoc",
      "cam",
      "brd",
      "pcb",
      "pcbdoc",
      "dxf",
      "dwg",
      "hpgl",
      "step",
      "stp",
      "prjpcb",
      "dsn",
      "asc",
      "job",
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
    <div className="min-h-screen w-full mx-auto px-4 sm:px-2 lg:px-8 py-8 sm:py-16">
      <div className="mt-16 ">
        <section className="bg-gradient-to-br from-gray-50 to-gray-100 w-full max-w-[1100px] mx-auto rounded-lg shadow-md overflow-hidden">
          <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6 border-b border-gray-200">
            <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0">Request for Quote</h1>
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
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
                className="p-4 sm:p-6"
              >
                <Card className="w-full">
                  <CardContent className="p-4 sm:p-6">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault()
                        handleSubmit()
                      }}
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Name</Label>
                          <Input
                            id="name"
                            name="name"
                            placeholder="Enter your name"
                            onChange={handleInputChange}
                            required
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
                        <div className="space-y-2">
                          <Label htmlFor="partNumber">Part Number</Label>
                          <Input
                            id="partNumber"
                            name="partNumber"
                            placeholder="Enter the part number"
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
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                          {serviceTypes.length > 0 ? (
                            serviceTypes.map((type) => (
                              <div key={type.id} className="flex items-center space-x-2">
                                <input
                                  type="checkbox"
                                  id={type.id}
                                  name="servicetype"
                                  value={type.id}
                                  checked={rfq.servicetype?.includes(type.id) ?? false}
                                  onChange={handleCheckboxChange}
                                  className="form-checkbox h-4 w-4 text-gray-600 transition duration-150 ease-in-out"
                                />
                                <Label htmlFor={type.id} className="text-sm">
                                  {type.name}
                                </Label>
                              </div>
                            ))
                          ) : (
                            <p>Loading service types...</p>
                          )}
                        </div>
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
                        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4">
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
                        <input
                          type="checkbox"
                          id="terms"
                          name="terms"
                          checked={rfq.terms || false}
                          onChange={(e) => setRfq((prev) => ({ ...prev, terms: e.target.checked }))}
                          className="form-checkbox h-4 w-4 text-gray-600 transition duration-150 ease-in-out"
                        />
                        <Label htmlFor="terms" className="text-sm">
                          I accept the{" "}
                          <a href="/terms-conditions" className="text-blue-600 underline">
                            Terms & Conditions
                          </a>
                        </Label>
                      </div>
                      {!rfq.terms && formErrors.terms && <p className="text-red-500 text-xs">{formErrors.terms}</p>}

                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="newsletter"
                          name="newsletter"
                          checked={rfq.newsletter || false}
                          onChange={(e) => setRfq((prev) => ({ ...prev, newsletter: e.target.checked }))}
                          className="form-checkbox h-4 w-4 text-gray-600 transition duration-150 ease-in-out"
                        />
                        <Label htmlFor="newsletter" className="text-sm">
                          Subscribe to NPCB Newsletter
                        </Label>
                      </div>

                      <div className="flex justify-end">
                        <Button type="submit" className="w-full sm:w-auto" disabled={isSubmitting}>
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
                <h2 className="text-xl font-bold text-green-600">Your request has been successfully submitted!</h2>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </div>
  )
}