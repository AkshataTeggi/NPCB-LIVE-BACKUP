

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
//         formDataToUpload.append("files", file) // Ensure the field name matches the server expectation
//       })
  
//       const fileResponse = await fetch("https://server.networkpcb.com/upload/rfq", {
//         method: "POST",
//         body: formDataToUpload,
//       })
  
//       if (!fileResponse.ok) {
//         const fileErrorText = await fileResponse.text()
//         console.error("File upload error:", fileErrorText)
//         setError(`Failed to upload files: ${fileErrorText || "Unknown error"}`)
//         return
//       }
  
//       const fileUploadData = await fileResponse.json()
//       const uploadedFileNames = fileUploadData.map((file: any) => file.filename)
  
//       const requestData = {
//         ...rfq,
//         files: uploadedFileNames.map((filename: string) => ({ filename })),
//       }
  
//       console.log("Request data being sent to server:", requestData)
  
//       const formResponse = await fetch("https://server.networkpcb.com/rfq", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(requestData),
//       })
  
//       if (!formResponse.ok) {
//         const formErrorText = await formResponse.text()
//         console.error("Form submission error:", formErrorText)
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
import PublicLayout from "@/components/layout/PublicLayout"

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
    <div className="min-h-screen w-full mx-auto px-4 sm:px-2 lg:px-8 py-8 sm:py-16 bg-gradient-to-r from-green-100 to-yellow-100">
  return (<PublicLayout>
    <div className="min-h-screen w-full mx-auto px-4 sm:px-2 lg:px-8 py-8 sm:py-16">
      <div className="mt-16 ">
        <section className="bg-gradient-to-r from-green-50 to-yellow-50 w-full max-w-[1100px] mx-auto rounded-lg shadow-md overflow-hidden">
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
                className="p-4 sm:p-6 "
              >
                <Card className="w-full bg-gradient-to-r from-green-50 to-yellow-50">
                  <CardContent className="p-4 sm:p-6 ">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault()
                        handleSubmit()
                      }}
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 ">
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

                      {/* New file upload information section with green-yellow color mix */}
                      <div className="bg-gradient-to-r from-green-50 to-yellow-50 border border-green-200 rounded-md p-4 mt-4">
                        <p className="text-sm text-green-800 font-medium mb-2">Accepted files:</p>
                        <p className="text-sm text-green-700 mb-2">
                          zip or rar format with BOM/P&P files; XLSX, DOC, CSV, PDF, TXT, CAD/CAM files [SCH, SCHDOC,
                          CAM, BRD, PCB, PCBDOC, DXF, DWG, HPGL, STEP, STP, PRJPCB, DSN, ASC, JOB]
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
    </div></PublicLayout>
    </div>
  )
}

