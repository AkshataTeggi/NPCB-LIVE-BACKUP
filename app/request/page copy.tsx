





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

// // At the top of the file, add the import for the convert-units library
// import convert from "convert-units"

// interface ServiceType {
//   id: string
//   name: string
// }

// interface RFQSpecification {
//   allowedUnits: string[] | undefined
//   units: any
//   id: string
//   name: string
//   slug: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
//   isRequired: boolean
//   isActive: boolean
//   serviceId: string | null
//   createdAt: string
//   updatedAt: string
//   unit: string[] | string | null
//   partNumber: string | null
//   layers: string | null
//   options: string | null
//   suggestions?: string[]
//   value: string | number | boolean
//   allowCustom?: boolean
//   selectedUnits?: string[] // For UI purposes
//   priority?: number // Add priority field
//   specificationGroupId?: string
//   specificationGroupName?: string
//   hasDimension?: boolean
//   parentId?: string
//   hasSubSpecification?: boolean
//   subSpecifications?: RFQSpecification[]
//   level?: number // For tracking nesting level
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
//   const [availableUnits, setAvailableUnits] = useState<string[]>(["MM", "CM", "INCH"]) // Default units

//   // Add these state variables at the component level, near the other useState declarations:
//   const [customInputStates, setCustomInputStates] = useState<
//     Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }>
//   >({})
//   const [fileInfoOpen, setFileInfoOpen] = useState(false)

//   // Add this function at the beginning of the component to ensure state is properly initialized for all specs including subspecifications
//   useEffect(() => {
//     // Initialize state for all specifications and subspecifications
//     const initializeSpecStates = (specs: RFQSpecification[]) => {
//       const newStates: Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }> = {}

//       // Process each specification
//       specs.forEach((spec) => {
//         // Initialize state for this specification
//         newStates[spec.id] = {
//           showCustomInput: false,
//           customValue: "",
//           selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
//         }

//         // Recursively process subspecifications
//         if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//           spec.subSpecifications.forEach((subSpec) => {
//             // Initialize state for this subspecification
//             newStates[subSpec.id] = {
//               showCustomInput: false,
//               customValue: "",
//               selectedUnit: subSpec.selectedUnits && subSpec.selectedUnits.length > 0 ? subSpec.selectedUnits[0] : "MM",
//             }

//             // If this subspecification has its own subspecifications, process them too
//             if (subSpec.subSpecifications && subSpec.subSpecifications.length > 0) {
//               initializeSpecStates(subSpec.subSpecifications)
//             }
//           })
//         }
//       })

//       // Update the state with all initialized values
//       setCustomInputStates((prev) => ({
//         ...prev,
//         ...newStates,
//       }))
//     }

//     // Call the function whenever rfq.rfqSpecifications changes
//     if (rfq.rfqSpecifications.length > 0) {
//       initializeSpecStates(rfq.rfqSpecifications)
//     }
//   }, [rfq.rfqSpecifications])

//   // Replace the parseDimensions function with this improved version that handles all cases consistently
//   const parseDimensions = (value: string) => {
//     if (!value || typeof value !== "string") return { isDimension: false, value: 0 }

//     // Try to parse dimensions in various formats: "width x height", "width*height", "widthxheight"
//     // This regex handles formats with or without spaces around the separator
//     const dimensionMatch = value.match(/^\s*(\d+(?:\.\d+)?)\s*(?:x|×|\*)\s*(\d+(?:\.\d+)?)\s*$/i)

//     if (dimensionMatch) {
//       return {
//         isDimension: true,
//         width: Number.parseFloat(dimensionMatch[1]),
//         height: Number.parseFloat(dimensionMatch[2]),
//       }
//     }

//     return {
//       isDimension: false,
//       value: isNaN(Number(value)) ? 0 : Number(value),
//     }
//   }

//   // Add this utility function for unit conversions using the library
//   const convertUnit = (value: number, fromUnit: string, toUnit: string): string => {
//     try {
//       // Map our unit names to the library's unit names
//       const unitMap: Record<string, string> = {
//         MM: "mm",
//         CM: "cm",
//         INCH: "in",
//       }

//       // Convert using the library
//       const result = convert(value)
//         .from((unitMap[fromUnit] as convert.Unit) || "mm")
//         .to((unitMap[toUnit] as convert.Unit) || "mm")
//       return result.toFixed(2)
//     } catch (error) {
//       console.error("Error converting units:", error)
//       return "0.00" // Return a default value if conversion fails
//     }
//   }

//   // Add this function to generate conversion text for dimensions
//   const generateConversionText = (value: string, selectedUnit: string) => {
//     const dimensions = parseDimensions(value)

//     if (dimensions.isDimension) {
//       const { width, height } = dimensions
//       return (
//         <ul className="space-y-1">
//           {selectedUnit === "MM" && (
//             <>
//               <li>{`${width} × ${height} mm = ${convertUnit(width || 0, "MM", "CM")} × ${convertUnit(height || 0, "MM", "CM")} cm`}</li>
//               <li>{`${width} × ${height} mm = ${convertUnit(width || 0, "MM", "INCH")} × ${convertUnit(height || 0, "MM", "INCH")} inches`}</li>
//             </>
//           )}
//           {selectedUnit === "CM" && (
//             <>
//               <li>{`${width} × ${height} cm = ${convertUnit(width || 0, "CM", "MM")} × ${convertUnit(height || 0, "CM", "MM")} mm`}</li>
//               <li>{`${width} × ${height} cm = ${convertUnit(width || 0, "CM", "INCH")} × ${convertUnit(height || 0, "CM", "INCH")} inches`}</li>
//             </>
//           )}
//           {selectedUnit === "INCH" && (
//             <>
//               <li>{`${width} × ${height} inches = ${convertUnit(width || 0, "INCH", "MM")} × ${convertUnit(height || 0, "INCH", "MM")} mm`}</li>
//               <li>{`${width} × ${height} inches = ${convertUnit(width || 0, "INCH", "CM")} × ${convertUnit(height || 0, "INCH", "CM")} cm`}</li>
//             </>
//           )}
//         </ul>
//       )
//     } else {
//       // If not in width x height format, show regular conversions
//       const numValue = Number(value)
//       return (
//         <ul className="space-y-1">
//           {selectedUnit === "MM" && (
//             <>
//               <li>{`${value} mm = ${convertUnit(numValue, "MM", "CM")} cm`}</li>
//               <li>{`${value} mm = ${convertUnit(numValue, "MM", "INCH")} inches`}</li>
//             </>
//           )}
//           {selectedUnit === "CM" && (
//             <>
//               <li>{`${value} cm = ${convertUnit(numValue, "CM", "MM")} mm`}</li>
//               <li>{`${value} cm = ${convertUnit(numValue, "CM", "INCH")} inches`}</li>
//             </>
//           )}
//           {selectedUnit === "INCH" && (
//             <>
//               <li>{`${value} inches = ${convertUnit(numValue, "INCH", "MM")} mm`}</li>
//               <li>{`${value} inches = ${convertUnit(numValue, "INCH", "CM")} cm`}</li>
//             </>
//           )}
//         </ul>
//       )
//     }
//   }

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

//   // Fetch available units
//   useEffect(() => {
//     const fetchUnits = async () => {
//       try {
//         const response = await fetch("https://server.networkpcb.com/specifications/units")
//         if (response.ok) {
//           const data = await response.json()
//           if (Array.isArray(data.data) && data.data.length > 0) {
//             setAvailableUnits(data.data)
//           }
//         }
//       } catch (error) {
//         console.error("Error fetching units:", error)
//         // Keep default units if fetch fails
//       }
//     }

//     fetchUnits()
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
//           // Filter out inactive specifications
//           const activeSpecifications = result.data.filter((spec: RFQSpecification) => spec.isActive)

//           // Process specifications to handle nested subspecifications
//           const processedSpecs = processSpecifications(activeSpecifications)

//           console.log("Processed specifications:", processedSpecs)

//           setRfq((prev) => ({
//             ...prev,
//             rfqSpecifications: processedSpecs,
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

//   // Function to process specifications and handle nested subspecifications
//   const processSpecifications = (specs: RFQSpecification[]): RFQSpecification[] => {
//     // First, map specifications to add necessary properties
//     const mappedSpecs = specs.map((spec: RFQSpecification) => {
//       // Parse the unit into an array if it exists
//       let selectedUnits: string[] = []
//       if (spec.unit) {
//         if (Array.isArray(spec.unit)) {
//           selectedUnits = [...spec.unit]
//         } else if (typeof spec.unit === "string") {
//           selectedUnits = spec.unit.split(",")
//         } else {
//           selectedUnits = [String(spec.unit)]
//         }
//       }

//       // If units are available from the API response, use them
//       if (Array.isArray(spec.units) && spec.units.length > 0) {
//         selectedUnits = [...spec.units]
//       }

//       // If allowedUnits are available, use them
//       if (spec.allowedUnits && Array.isArray(spec.allowedUnits) && spec.allowedUnits.length > 0) {
//         selectedUnits = [...spec.allowedUnits]
//       }

//       return {
//         ...spec,
//         value: spec.type === "DROPDOWN" || spec.type === "SELECT" ? "" : spec.type === "CHECKBOX" ? false : "",
//         suggestions: Array.isArray(spec.suggestions) ? spec.suggestions : [],
//         selectedUnits,
//         priority: spec.priority || 0,
//         level: 0, // Initialize level to 0 for all specs
//       }
//     })

//     // Create a map for quick lookup
//     const specMap = new Map<string, RFQSpecification>()
//     mappedSpecs.forEach((spec) => {
//       specMap.set(spec.id, spec)
//     })

//     // Process subspecifications and set levels
//     const processSubSpecs = (specs: RFQSpecification[], level: number) => {
//       specs.forEach((spec) => {
//         // Set the level for this specification
//         spec.level = level

//         // Process subspecifications if they exist
//         if (spec.subSpecifications && Array.isArray(spec.subSpecifications) && spec.subSpecifications.length > 0) {
//           // Map each subspecification to ensure it has the necessary properties
//           spec.subSpecifications = spec.subSpecifications.map((subSpec) => {
//             // If subSpec is just an ID string, get the full object from the map
//             if (typeof subSpec === "string") {
//               const fullSubSpec = specMap.get(subSpec)
//               if (fullSubSpec) {
//                 return {
//                   ...fullSubSpec,
//                   level: level + 1,
//                   value:
//                     fullSubSpec.type === "DROPDOWN" || fullSubSpec.type === "SELECT"
//                       ? ""
//                       : fullSubSpec.type === "CHECKBOX"
//                         ? false
//                         : "",
//                 }
//               }
//               // If not found, return a minimal object
//               return {
//                 id: subSpec,
//                 name: subSpec,
//                 type: "TEXT",
//                 isRequired: false,
//                 isActive: true,
//                 value: "",
//                 level: level + 1,
//               } as unknown as RFQSpecification
//             }

//             // If it's already an object, ensure it has the necessary properties
//             return {
//               ...subSpec,
//               level: level + 1,
//               value:
//                 subSpec.type === "DROPDOWN" || subSpec.type === "SELECT"
//                   ? ""
//                   : subSpec.type === "CHECKBOX"
//                     ? false
//                     : "",
//               suggestions: Array.isArray(subSpec.suggestions) ? subSpec.suggestions : [],
//               selectedUnits: subSpec.allowedUnits || subSpec.selectedUnits || [],
//             }
//           })

//           // Recursively process the next level of subspecifications
//           processSubSpecs(spec.subSpecifications, level + 1)
//         }
//       })
//     }

//     // Start processing from the top level (level 0)
//     processSubSpecs(mappedSpecs, 0)

//     // Sort specifications by priority
//     const sortedSpecs = mappedSpecs.sort((a, b) => {
//       const priorityA = a.priority || 0
//       const priorityB = b.priority || 0

//       // If both priorities are between 1-4, sort them in ascending order
//       if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
//         return priorityA - priorityB
//       }
//       // If only A's priority is between 1-4, A comes first
//       else if (priorityA >= 1 && priorityA <= 4) {
//         return -1
//       }
//       // If only B's priority is between 1-4, B comes first
//       else if (priorityB >= 1 && priorityB <= 4) {
//         return 1
//       }
//       // For all other cases, sort by priority as usual
//       else {
//         return priorityA - priorityB
//       }
//     })

//     return sortedSpecs
//   }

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
//         rfqSpecifications: updateSpecificationValue(prev.rfqSpecifications, id, value),
//       }
//       console.log("Updated RFQ state:", updatedRfq)
//       return updatedRfq
//     })
//   }

//   // Helper function to update specification value, including in nested subspecifications
//   const updateSpecificationValue = (
//     specs: RFQSpecification[],
//     id: string,
//     value: string | number | boolean,
//   ): RFQSpecification[] => {
//     return specs.map((spec) => {
//       // If this is the specification we're looking for, update its value
//       if (spec.id === id) {
//         return { ...spec, value }
//       }

//       // If this specification has subspecifications, recursively update them
//       if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//         return {
//           ...spec,
//           subSpecifications: updateSpecificationValue(spec.subSpecifications, id, value),
//         }
//       }

//       // Otherwise, return the specification unchanged
//       return spec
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

//     // Validate required specifications (including nested subspecifications)
//     const validateSpecifications = (specs: RFQSpecification[]) => {
//       specs.forEach((spec) => {
//         if (spec.isRequired && (spec.value === "" || spec.value === false)) {
//           newFormErrors[spec.id] = `${spec.name} is required.`
//           valid = false
//         }

//         // Recursively validate subspecifications
//         if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//           validateSpecifications(spec.subSpecifications)
//         }
//       })
//     }

//     validateSpecifications(rfq.rfqSpecifications)

//     setFormErrors(newFormErrors)
//     console.log("Form validation result:", valid, "Errors:", newFormErrors)
//     return valid
//   }

//   // Update the handleSubmit function to include the selected unit in the form submission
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

//       // Collect all specifications with values (including nested subspecifications)
//       const collectSpecifications = (specs: RFQSpecification[]): any[] => {
//         let result: any[] = []

//         specs.forEach((spec) => {
//           if (spec.value !== "" && spec.value !== false) {
//             const specData: any = {
//               specId: spec.id,
//               value: spec.value,
//             }

//             // If this specification has a unit and a custom unit was selected, include it
//             if (spec.unit && customInputStates[spec.id]?.selectedUnit) {
//               specData.unit = customInputStates[spec.id].selectedUnit
//             }

//             result.push(specData)
//           }

//           // Recursively collect subspecifications
//           if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//             result = [...result, ...collectSpecifications(spec.subSpecifications)]
//           }
//         })

//         return result
//       }

//       const rfqSpecs = collectSpecifications(rfq.rfqSpecifications)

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
//         rfqSpecs: rfqSpecs,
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

//         // Create notification after successful RFQ submission
//         try {
//           const notificationResponse = await fetch("https://server.networkpcb.com/rfq/notifications", {
//             method: "POST",
//             headers: {
//               "Content-Type": "application/json",
//             },
//           })

//           if (notificationResponse.ok) {
//             console.log("Notification created successfully")
//           } else {
//             console.error("Failed to create notification")
//           }
//         } catch (notificationError) {
//           console.error("Error creating notification:", notificationError)
//           // Don't disrupt the user experience if notification creation fails
//         }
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
//       "svg",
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

//   // Update the renderSpecificationInput function to handle unit as an array

//   // Helper function to prioritize common layer options
//   const prioritizeLayerOptions = (options: string[]): string[] => {
//     // Common PCB layer counts that should appear first
//     const commonLayers = ["2", "4", "6", "8", "10", "12"]

//     // Check if this is likely a layers dropdown by looking for these common values
//     const isLayerDropdown = commonLayers.some((layer) => options.includes(layer))

//     if (!isLayerDropdown) {
//       return options // Return original order if not a layer dropdown
//     }

//     // Sort the options to prioritize common layers first
//     return [...options].sort((a, b) => {
//       // If both are common layers, sort them numerically
//       if (commonLayers.includes(a) && commonLayers.includes(b)) {
//         return Number.parseInt(a) - Number.parseInt(b)
//       }
//       // If only a is a common layer, it comes first
//       else if (commonLayers.includes(a)) {
//         return -1
//       }
//       // If only b is a common layer, it comes first
//       else if (commonLayers.includes(b)) {
//         return 1
//       }
//       // For non-common layers, maintain original order
//       else {
//         return options.indexOf(a) - options.indexOf(b)
//       }
//     })
//   }

//   function renderSpecificationInput(spec: RFQSpecification): React.ReactNode {
//     // Get the state for this specification from the component-level state
//     const specState = customInputStates[spec.id] || {
//       showCustomInput: false,
//       customValue: "",
//       selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
//     }

//     // Determine if this specification has dimensions based on the unit property or hasDimension flag
//     const hasDimension = spec.hasDimension || (spec.unit !== null && spec.unit !== undefined)

//     // Handler for custom value changes
//     const handleCustomValueChange = (value: string) => {
//       setCustomInputStates((prev) => ({
//         ...prev,
//         [spec.id]: { ...(prev[spec.id] || specState), customValue: value },
//       }))
//       handleRFQSpecificationChange(spec.id, value)
//     }

//     // Handler for unit changes
//     const handleUnitChange = (unit: string) => {
//       setCustomInputStates((prev) => ({
//         ...prev,
//         [spec.id]: { ...(prev[spec.id] || specState), selectedUnit: unit },
//       }))
//       // You might want to store the selected unit with the specification value
//       // For now, we'll just update the UI
//     }

//     // Handler for toggling custom input visibility
//     const handleToggleCustomInput = (show: boolean, value?: string) => {
//       setCustomInputStates((prev) => ({
//         ...prev,
//         [spec.id]: {
//           ...(prev[spec.id] || {
//             selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
//           }),
//           showCustomInput: show,
//           customValue: show ? prev[spec.id]?.customValue || "" : "",
//         },
//       }))

//       if (!show && value) {
//         handleRFQSpecificationChange(spec.id, value)
//       }
//     }

//     // Get available units for this specification
//     const getSpecUnits = () => {
//       if (spec.selectedUnits && spec.selectedUnits.length > 0) {
//         return spec.selectedUnits
//       } else if (Array.isArray(spec.unit) && spec.unit.length > 0) {
//         return spec.unit
//       } else if (typeof spec.unit === "string" && spec.unit) {
//         return [spec.unit]
//       } else if (Array.isArray(spec.units) && spec.units.length > 0) {
//         return spec.units
//       }
//       return ["MM"] // Default fallback
//     }

//     const specUnits = getSpecUnits()

//     switch (spec.type) {
//       case "TEXT":
//         // If the specification has a unit, display it next to the input with a dropdown
//         if (hasDimension) {
//           // Check if this is likely a dimension specification (like Board Size)
//           const isDimensionSpec =
//             spec.name.toLowerCase().includes("size") ||
//             spec.name.toLowerCase().includes("dimension") ||
//             spec.name.toLowerCase().includes("board")

//           if (isDimensionSpec) {
//             return (
//               <div>
//                 <div className="flex items-center space-x-2">
//                   <Input
//                     id={`spec-${spec.id}`}
//                     value={spec.value as string}
//                     onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
//                     placeholder={`Enter ${spec.name} (e.g., 10 x 10)`}
//                     className="flex-1"
//                   />
//                   <Select
//                     value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
//                     onValueChange={handleUnitChange}
//                   >
//                     <SelectTrigger className="w-[120px]">
//                       <SelectValue placeholder="Unit" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {specUnits.map((unit) => (
//                         <SelectItem key={unit} value={unit}>
//                           {unit}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 {spec.value && spec.value !== "" && (
//                   <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                     <p className="font-medium mb-1">Conversion:</p>
//                     {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
//                   </div>
//                 )}
//                 {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//               </div>
//             )
//           } else {
//             // Regular dimension input (not width x height)
//             return (
//               <div>
//                 <div className="flex items-center space-x-2">
//                   <Input
//                     id={`spec-${spec.id}`}
//                     value={spec.value as string}
//                     onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
//                     placeholder={`Enter ${spec.name}`}
//                     className="flex-1"
//                   />
//                   <Select
//                     value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
//                     onValueChange={handleUnitChange}
//                   >
//                     <SelectTrigger className="w-[120px]">
//                       <SelectValue placeholder="Unit" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {specUnits.map((unit) => (
//                         <SelectItem key={unit} value={unit}>
//                           {unit}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 {spec.value && spec.value !== "" && (
//                   <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                     <p className="font-medium mb-1">Conversion:</p>
//                     {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
//                   </div>
//                 )}
//                 {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//               </div>
//             )
//           }
//         }

//         return (
//           <div>
//             <Input
//               id={`spec-${spec.id}`}
//               value={spec.value as string}
//               onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
//               placeholder={`Enter ${spec.name}`}
//             />
//             {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//           </div>
//         )
//       case "DROPDOWN":
//       case "SELECT":
//         // Parse options if they exist
//         let options: string[] = []
//         try {
//           if (spec.options) {
//             options = JSON.parse(spec.options)
//           } else if (spec.suggestions && Array.isArray(spec.suggestions)) {
//             options = spec.suggestions
//           }
//         } catch (e) {
//           console.error("Error parsing options for specification:", spec.id, e)
//         }

//         // Add this line after parsing options to prioritize layer options
//         options = prioritizeLayerOptions(options)

//         // Check if this specification allows custom input
//         const allowCustom = spec.allowCustom !== undefined ? spec.allowCustom : true

//         // If the specification has a unit, display it next to the dropdown with a unit dropdown
//         if (hasDimension) {
//           return (
//             <div className="space-y-2">
//               <div className="flex items-center space-x-2">
//                 <div className="flex-1">
//                   <Select
//                     value={spec.value as string}
//                     onValueChange={(value) => {
//                       if (value === "custom") {
//                         handleToggleCustomInput(true)
//                         // Don't update the spec value yet, wait for custom input
//                       } else {
//                         handleToggleCustomInput(false, value)
//                       }
//                     }}
//                   >
//                     <SelectTrigger>
//                       <SelectValue placeholder={`Select ${spec.name}`} />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="default">Select an option</SelectItem>
//                       {options.map((option, index) => (
//                         <SelectItem key={index} value={option}>
//                           {option}
//                         </SelectItem>
//                       ))}
//                       {allowCustom && <SelectItem value="custom">Other (specify)</SelectItem>}
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 <Select
//                   value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
//                   onValueChange={handleUnitChange}
//                 >
//                   <SelectTrigger className="w-[120px]">
//                     <SelectValue placeholder="Unit" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {specUnits.map((unit) => (
//                       <SelectItem key={unit} value={unit}>
//                         {unit}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>
//               {spec.value && spec.value !== "" && spec.value !== "default" && spec.value !== "custom" && (
//                 <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                   <p className="font-medium mb-1">Conversion:</p>
//                   {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
//                 </div>
//               )}
//               {allowCustom && specState.showCustomInput && (
//                 <div className="mt-2 flex items-center space-x-2">
//                   <Input
//                     placeholder="Enter custom value"
//                     value={specState.customValue}
//                     onChange={(e) => {
//                       const newValue = e.target.value
//                       handleCustomValueChange(newValue)
//                     }}
//                     className="border-green-300 focus:border-green-500 flex-1"
//                   />
//                   <Select
//                     value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
//                     onValueChange={handleUnitChange}
//                   >
//                     <SelectTrigger className="w-[120px]">
//                       <SelectValue placeholder="Unit" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {specUnits.map((unit) => (
//                         <SelectItem key={unit} value={unit}>
//                           {unit}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>
//               )}
//               {allowCustom && specState.showCustomInput && specState.customValue && (
//                 <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                   <p className="font-medium mb-1">Conversion:</p>
//                   {generateConversionText(specState.customValue, specState.selectedUnit || "MM")}
//                 </div>
//               )}
//               {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//             </div>
//           )
//         }

//         return (
//           <div className="space-y-2">
//             <Select
//               value={spec.value as string}
//               onValueChange={(value) => {
//                 if (value === "custom") {
//                   handleToggleCustomInput(true)
//                   // Don't update the spec value yet, wait for custom input
//                 } else {
//                   handleToggleCustomInput(false, value)
//                 }
//               }}
//             >
//               <SelectTrigger>
//                 <SelectValue placeholder={`Select ${spec.name}`} />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="default">Select an option</SelectItem>
//                 {options.map((option, index) => (
//                   <SelectItem key={index} value={option}>
//                     {option}
//                   </SelectItem>
//                 ))}
//                 {allowCustom && <SelectItem value="custom">Other (specify)</SelectItem>}
//               </SelectContent>
//             </Select>
//             {allowCustom && specState.showCustomInput && (
//               <div className="mt-2">
//                 <Input
//                   placeholder="Enter custom value"
//                   value={specState.customValue}
//                   onChange={(e) => {
//                     const newValue = e.target.value
//                     handleCustomValueChange(newValue)
//                   }}
//                   className="border-green-300 focus:border-green-500"
//                 />
//               </div>
//             )}
//             {allowCustom && specState.showCustomInput && specState.customValue && (
//               <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                 <p className="font-medium mb-1">Conversion:</p>
//                 {generateConversionText(specState.customValue, specState.selectedUnit || "MM")}
//               </div>
//             )}
//             {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//           </div>
//         )
//       case "CHECKBOX":
//         return (
//           <div className="flex items-center space-x-2">
//             <Checkbox
//               id={`spec-${spec.id}`}
//               checked={spec.value as boolean}
//               onCheckedChange={(checked) => handleRFQSpecificationChange(spec.id, checked)}
//             />
//             <Label htmlFor={`spec-${spec.id}`} className="text-sm">
//               {spec.name}
//             </Label>
//             {formErrors[spec.id] && <p className="text-red-500 text-xs ml-2">{formErrors[spec.id]}</p>}
//           </div>
//         )
//       default:
//         return null
//     }
//   }

//   // Replace the renderSpecification function with this updated version
//   const renderSpecification = (spec: RFQSpecification) => {
//     // Check if this specification has subspecifications
//     const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

//     if (!hasSubSpecs) {
//       // For specifications without subspecifications, render normally
//       return (
//         <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
//           <div className="flex flex-wrap gap-4">
//             <div className="flex-1 min-w-[250px]">
//               {spec.type === "CHECKBOX" ? (
//                 renderSpecificationInput(spec)
//               ) : (
//                 <>
//                   <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
//                     {spec.name}
//                     {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                   </Label>
//                   {renderSpecificationInput(spec)}
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       )
//     } else {
//       // For specifications with subspecifications, render the main spec normally
//       return (
//         <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
//           <div className="flex flex-wrap gap-4">
//             <div className="flex-1 min-w-[250px]">
//               {spec.type === "CHECKBOX" ? (
//                 renderSpecificationInput(spec)
//               ) : (
//                 <>
//                   <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
//                     {spec.name}
//                     {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                   </Label>
//                   {renderSpecificationInput(spec)}
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       )
//     }
//   }

//   // Add this function to render all specifications including subspecifications
//   const renderAllSpecifications = (specs: RFQSpecification[]) => {
//     const allSpecs: React.ReactNode[] = []

//     specs.forEach((spec) => {
//       // Add the main specification
//       allSpecs.push(renderSpecification(spec))

//       // If it has subspecifications, add them as separate items
//       if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//         spec.subSpecifications.forEach((subSpec) => {
//           allSpecs.push(renderSpecification(subSpec))
//         })
//       }
//     })

//     return allSpecs
//   }

//   // Function to sort specifications by priority
//   function sortSpecifications(specs: RFQSpecification[]): RFQSpecification[] {
//     return [...specs].sort((a, b) => {
//       const priorityA = a.priority || 0
//       const priorityB = b.priority || 0

//       // Sort by priority (prioritize 1-4, then sort the rest)
//       if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
//         return priorityA - priorityB
//       } else if (priorityA >= 1 && priorityA <= 4) {
//         return -1
//       } else if (priorityB >= 1 && priorityB <= 4) {
//         return 1
//       } else {
//         return priorityA - priorityB
//       }
//     })
//   }

//   // Function to get all checkbox specifications (including those with subspecifications)
//   const getAllCheckboxSpecifications = () => {
//     // Get top-level checkbox specifications
//     const topLevelCheckboxes = rfq.rfqSpecifications.filter((spec) => !spec.parentId && spec.type === "CHECKBOX")

//     // Get specifications with subspecifications that include checkboxes
//     const specsWithCheckboxSubspecs = rfq.rfqSpecifications.filter(
//       (spec) =>
//         !spec.parentId &&
//         spec.type !== "CHECKBOX" &&
//         spec.subSpecifications &&
//         spec.subSpecifications.some((subSpec) => subSpec.type === "CHECKBOX"),
//     )

//     return sortSpecifications([...topLevelCheckboxes, ...specsWithCheckboxSubspecs])
//   }

//   return (
//     <PublicLayout>
//       <div className="min-h-screen ">
//         <div className="min-h-screen w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
//           <div className="mt-32 ">
//             <section className="w-full max-w-[1300px] mx-auto rounded-lg shadow-xl overflow-hidden mt-10  border  border-gray-200b">
//               <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6  text-black">
//                 <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0 mt-5">Request for Quote</h1>
//                 <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left ">
//                   <div className="flex items-center bg-white/20 rounded-full px-3 py-1 ">
//                     <Phone className="h-4 w-4 mr-2 mt-5" />
//                     <span className="text-sm mt-5">(408) 943-8760</span>
//                   </div>
//                   <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
//                     <Mail className="h-4 mt-5 w-4 mr-2" />
//                     <a href="mailto:sales@networkpcb.com" className="hover:underline mt-5 text-sm">
//                       sales@networkpcb.com
//                     </a>
//                   </div>
//                 </div>
//               </div>

//               <AnimatePresence>
//                 {!isSubmitted ? (
//                   <motion.div
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: 1 }}
//                     exit={{ opacity: 0 }}
//                     className="p-4 sm:p-6"
//                   >
//                     <Card className="w-full p-2 sm:p-6 shadow-md  border-t-green-700 border-t-2">
//                       <CardContent className="p-4 sm:p-6">
//                         <form
//                           onSubmit={(e) => {
//                             e.preventDefault()
//                             handleSubmit()
//                           }}
//                           className="space-y-6 "
//                         >
//                           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
//                             <div className="space-y-2">
//                               <Label htmlFor="name">
//                                 Name <span className="text-red-600 ml-1 text-base">*</span>
//                               </Label>
//                               <Input
//                                 id="name"
//                                 name="name"
//                                 placeholder="Enter your name"
//                                 onChange={handleInputChange}
//                                 required
//                                 pattern="[A-Za-z ]+"
//                                 title="Please enter only alphabetic characters"
//                               />
//                               {formErrors.name && <p className="text-red-500 text-xs">{formErrors.name}</p>}
//                             </div>
//                             <div className="space-y-2">
//                               <Label htmlFor="email">
//                                 Email <span className="text-red-600 ml-1 text-base">*</span>
//                               </Label>
//                               <Input
//                                 id="email"
//                                 name="email"
//                                 type="email"
//                                 placeholder="Enter your email"
//                                 onChange={handleInputChange}
//                                 required
//                               />
//                               {formErrors.email && <p className="text-red-500 text-xs">{formErrors.email}</p>}
//                             </div>
//                             <div className="space-y-2">
//                               <Label htmlFor="company">Company</Label>
//                               <Input
//                                 id="company"
//                                 name="company"
//                                 placeholder="Enter your company name"
//                                 onChange={handleInputChange}
//                               />
//                             </div>
//                             <div className="space-y-2">
//                               <Label htmlFor="mobile">Contact Number</Label>
//                               <Input
//                                 id="mobile"
//                                 name="mobile"
//                                 type="tel"
//                                 placeholder="Enter your contact number"
//                                 onChange={handleInputChange}
//                               />
//                             </div>
//                             <div className="space-y-2">
//                               <Label htmlFor="address">Address</Label>
//                               <Input
//                                 id="address"
//                                 name="address"
//                                 placeholder="Enter your address"
//                                 onChange={handleInputChange}
//                               />
//                             </div>
//                           </div>

//                           <div className="space-y-2">
//                             <Label htmlFor="projectName">Project Name</Label>
//                             <Input
//                               id="projectName"
//                               name="projectName"
//                               placeholder="Enter the project name"
//                               onChange={handleInputChange}
//                             />
//                           </div>

//                           <div className="space-y-2">
//                             <Label htmlFor="quantity">Quantity</Label>
//                             <Input
//                               id="quantity"
//                               name="quantity"
//                               placeholder="Enter the quantity"
//                               onChange={handleInputChange}
//                             />
//                           </div>

//                           <div className="space-y-2 ">
//                             <Label className="font-medium">Service Type (Check all that apply)</Label>

//                             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                               {serviceTypes && serviceTypes.length > 0 ? (
//                                 [0, 1, 2].map((columnIndex) => (
//                                   <div key={columnIndex} className="space-y-2">
//                                     {serviceTypes.slice(columnIndex * 2, columnIndex * 2 + 2).map((type) => (
//                                       <div key={type.id} className="flex items-center space-x-2">
//                                         <Checkbox
//                                           id={type.id}
//                                           name="services"
//                                           value={type.id}
//                                           checked={rfq.services?.some((service) => service.id === type.id) ?? false}
//                                           onCheckedChange={(checked) => {
//                                             handleCheckboxChange({
//                                               target: { name: "services", checked: checked as boolean, value: type.id },
//                                             } as React.ChangeEvent<HTMLInputElement>)
//                                           }}
//                                         />
//                                         <Label htmlFor={type.id} className="text-sm">
//                                           {type.name}
//                                         </Label>
//                                       </div>
//                                     ))}
//                                   </div>
//                                 ))
//                               ) : (
//                                 <p>No service types available</p>
//                               )}
//                             </div>
//                           </div>

//                           <div className="space-y-2">
//                             <Accordion type="single" collapsible className="w-full">
//                               <AccordionItem value="specifications">
//                                 <AccordionTrigger className="font-medium">
//                                   Add Board Specifications (optional)
//                                 </AccordionTrigger>
//                                 <AccordionContent>
//                                   {rfq.rfqSpecifications.length > 0 ? (
//                                     <div className="space-y-6">
//                                       {/* Update the JSX in the Accordion content to use the new renderAllSpecifications function
//                                       // Replace the Section 1 div with this: */}
//                                       <div className="">
//                                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                           {renderAllSpecifications(
//                                             sortSpecifications(
//                                               rfq.rfqSpecifications.filter(
//                                                 (spec) => !spec.parentId && spec.type !== "CHECKBOX",
//                                               ),
//                                             ),
//                                           )}
//                                         </div>
//                                       </div>

//                                       {/* Section 2: All Checkbox Specifications */}
//                                       <div className="">
//                                         <h3 className="text-sm font-medium mb-3">Additional Options</h3>
//                                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                           {sortSpecifications(
//                                             rfq.rfqSpecifications.filter(
//                                               (spec) => !spec.parentId && spec.type === "CHECKBOX",
//                                             ),
//                                           ).map((spec) => renderSpecification(spec))}
//                                         </div>
//                                       </div>
//                                     </div>
//                                   ) : (
//                                     <p className="text-gray-500 py-2">No specifications available</p>
//                                   )}
//                                 </AccordionContent>
//                               </AccordionItem>
//                             </Accordion>
//                           </div>

//                           <div className="space-y-2">
//                             <Label htmlFor="description">Description</Label>
//                             <Textarea
//                               id="description"
//                               name="description"
//                               placeholder="Enter description "
//                               rows={4}
//                               onChange={handleInputChange}
//                             />
//                           </div>

//                           <div className="relative">
//                             <Label htmlFor="file-upload" className="block mb-2 text-sm font-medium text-gray-700">
//                               Upload Files
//                             </Label>
//                             <input
//                               type="file"
//                               id="file-upload"
//                               onChange={(e) => {
//                                 handleFileChange(e)
//                                 setFileInfoOpen(true) // Open accordion when files are selected
//                               }}
//                               multiple
//                               className="hidden"
//                             />
//                             <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
//                               <label
//                                 htmlFor="file-upload"
//                                 className="cursor-pointer flex items-center px-4 py-2 bg-white rounded-md border-2 text-sm font-semibold hover:bg-blue-50 transition-colors"
//                                 onClick={() => setFileInfoOpen(true)} // Open accordion when button is clicked
//                               >
//                                 Choose File
//                               </label>
//                               <span className="text-sm text-gray-600 sm:mt-0 mt-2 break-words">
//                                 {selectedFiles.length > 0
//                                   ? selectedFiles.map((file) => file.name).join(", ")
//                                   : "No file chosen"}
//                               </span>
//                             </div>
//                           </div>

//                           <Accordion
//                             type="single"
//                             collapsible
//                             className="w-full mt-4"
//                             value={fileInfoOpen ? "file-info" : ""}
//                             onValueChange={(value) => setFileInfoOpen(value === "file-info")}
//                           >
//                             <AccordionItem value="file-info">
//                               <AccordionTrigger className="text-sm text-green-800 font-medium">
//                                 Accepted files and upload guidelines
//                               </AccordionTrigger>
//                               <AccordionContent>
//                                 <div className="border border-green-200 rounded-md p-4">
//                                   <p className="text-[12px] text-green-700 mb-2">
//                                     {`zip or rar format with BOM/P&P files; XLSX, DOC, CSV, PDF, TXT, CAD/CAM files ["zip", "rar", "xls", "xlsx", "doc", "docx", "csv", "pdf", "txt",
//       "sch", "schdoc", "brd", "pcb", "pcbdoc", "dsn", "prjpcb",
//       "dxf", "dwg", "step", "stp", "iges", "igs",  "schdoc", "brd", "pcb", "pcbdoc", "dsn", "prjpcb",
//       "dxf", "dwg", "step", "stp", "iges", "igs",
//       "gbr", "ger", "gbl", "gtl", "gbs", "gts", "gbo", "gto", "gm1", "gko",
//       "drl", "xln", "ncl", "ncl",
//       "pos", "bom",
//       "fab", "asm",
//       "tgz", "tar.gz", "xmlz",
//       "sim", "net", "specctra",
//       "cam", "job",
//       "lbr", "prt",
//       "jpg", "jpeg", "png",
//       "hpgl", "asc" , "svg"]`}
//                                   </p>

//                                   <ul className="text-sm text-green-700 list-disc list-inside space-y-1">
//                                     <li>Zip files within Zip files are not accepted and will be rejected.</li>
//                                     <li>Maximum file size: 200MB per file, 1000MB total per upload session.</li>
//                                     <li>Nested archives are limited to one level deep.</li>
//                                     <li>BOM and P&P files must be included within zip or rar archives.</li>
//                                   </ul>
//                                 </div>
//                               </AccordionContent>
//                             </AccordionItem>
//                           </Accordion>

//                           {selectedFiles.length > 0 && (
//                             <div className="mt-4">
//                               <h4 className="text-sm font-medium mb-2">Selected Files:</h4>
//                               <ul className="space-y-2">
//                                 {selectedFiles.map((file, index) => (
//                                   <li
//                                     key={index}
//                                     className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded"
//                                   >
//                                     <span className="truncate flex-grow">{file.name}</span>
//                                     <div className="flex items-center space-x-2">
//                                       <Button
//                                         type="button"
//                                         variant="ghost"
//                                         size="icon"
//                                         onClick={() => downloadFile(file)}
//                                         className="h-8 w-8"
//                                       >
//                                         <FaDownload size={16} />
//                                         <span className="sr-only">Download</span>
//                                       </Button>
//                                       <Button
//                                         type="button"
//                                         variant="ghost"
//                                         size="icon"
//                                         onClick={() => removeFile(index)}
//                                         className="h-8 w-8 text-red-500 hover:text-red-700"
//                                       >
//                                         <span className="sr-only">Remove</span>×
//                                       </Button>
//                                     </div>
//                                   </li>
//                                 ))}
//                               </ul>
//                             </div>
//                           )}

//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="terms"
//                               checked={terms}
//                               onCheckedChange={(checked) => {
//                                 handleCheckboxChange({
//                                   target: { name: "terms", checked: checked as boolean },
//                                 } as React.ChangeEvent<HTMLInputElement>)
//                               }}
//                             />
//                             <Label htmlFor="terms" className="text-sm">
//                               I accept the{" "}
//                               <a href="/terms-conditions" className="text-blue-600 underline">
//                                 Terms & Conditions
//                               </a>
//                             </Label>
//                           </div>
//                           {!terms && formErrors.terms && <p className="text-red-500 text-xs">{formErrors.terms}</p>}

//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="newsletter"
//                               checked={rfq.newsletter || false}
//                               onCheckedChange={(checked) => {
//                                 setRfq((prev) => ({ ...prev, newsletter: checked as boolean }))
//                               }}
//                             />
//                             <Label htmlFor="newsletter" className="text-sm">
//                               Subscribe to NPCB Newsletter
//                             </Label>
//                           </div>

//                           {userFriendlyError && (
//                             <div
//                               className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
//                               role="alert"
//                             >
//                               <strong className="font-bold">Error: </strong>
//                               <span className="block sm:inline">{userFriendlyError}</span>
//                             </div>
//                           )}

//                           {submissionError && <div className="text-red-500 text-sm mb-4">{submissionError}</div>}

//                           <div className="flex justify-center sm:justify-end">
//                             <Button
//                               type="submit"
//                               className="w-full sm:w-auto px-8 bg-black  text-white"
//                               disabled={isSubmitting}
//                             >
//                               {isSubmitting ? "Submitting..." : "Submit RFQ"}
//                             </Button>
//                           </div>
//                         </form>
//                       </CardContent>
//                     </Card>
//                   </motion.div>
//                 ) : (
//                   <motion.div
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0 }}
//                     className="p-8 max-w-md mx-auto"
//                   >
//                     <div className="bg-white rounded-lg shadow-xl p-6 border-t-4 border-t-green-500">
//                       <div className="flex flex-col items-center text-center">
//                         <div className="rounded-full bg-green-100 p-3 mb-4">
//                           <CheckCircle className="text-green-500 h-12 w-12" />
//                         </div>
//                         <h2 className="text-2xl font-bold text-green-700 mb-2">Request Submitted Successfully!</h2>
//                         <p className="text-gray-600 mb-6">
//                           Thank you for your RFQ submission. Our team will review your request and get back to you
//                           shortly.
//                         </p>

//                         <div className="bg-gray-50 w-full p-4 rounded-md mb-6 border border-gray-200">
//                           <div className="text-left">
//                             <p className="text-sm text-gray-500 mb-1">Reference Number:</p>
//                             <p className="font-medium">{rfq.id || "RFQ-" + new Date().getTime()}</p>

//                             <p className="text-sm text-gray-500 mt-3 mb-1">Submitted On:</p>
//                             <p className="font-medium">{new Date().toLocaleString()}</p>
//                           </div>
//                         </div>

//                         <div className="flex flex-col sm:flex-row gap-4 w-full">
//                           <Button onClick={() => setIsSubmitted(false)} variant="outline" className="flex-1">
//                             Submit Another Request
//                           </Button>
//                           <Button onClick={() => router.push("/")} className="flex-1 bg-blue-600 hover:bg-blue-700">
//                             Return to Home
//                           </Button>
//                         </div>
//                       </div>
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </section>
//           </div>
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

// // At the top of the file, add the import for the convert-units library
// import convert from "convert-units"

// interface ServiceType {
//   id: string
//   name: string
// }

// interface RFQSpecification {
//   allowedUnits: string[] | undefined
//   units: any
//   id: string
//   name: string
//   slug: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
//   isRequired: boolean
//   isActive: boolean
//   serviceId: string | null
//   createdAt: string
//   updatedAt: string
//   unit: string[] | string | null
//   partNumber: string | null
//   layers: string | null
//   options: string | null
//   suggestions?: string[]
//   value: string | number | boolean
//   allowCustom?: boolean
//   selectedUnits?: string[] // For UI purposes
//   priority?: number // Add priority field
//   specificationGroupId?: string
//   specificationGroupName?: string
//   hasDimension?: boolean
//   parentId?: string
//   hasSubSpecification?: boolean
//   subSpecifications?: RFQSpecification[]
//   level?: number // For tracking nesting level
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
//   const [availableUnits, setAvailableUnits] = useState<string[]>(["MM", "CM", "INCH"]) // Default units

//   // Add these state variables at the component level, near the other useState declarations:
//   const [customInputStates, setCustomInputStates] = useState<
//     Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }>
//   >({})
//   const [fileInfoOpen, setFileInfoOpen] = useState(false)

//   // Add this function at the beginning of the component to ensure state is properly initialized for all specs including subspecifications
//   useEffect(() => {
//     // Initialize state for all specifications and subspecifications
//     const initializeSpecStates = (specs: RFQSpecification[]) => {
//       const newStates: Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }> = {}

//       // Process each specification
//       specs.forEach((spec) => {
//         // Initialize state for this specification
//         newStates[spec.id] = {
//           showCustomInput: false,
//           customValue: "",
//           selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
//         }

//         // Recursively process subspecifications
//         if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//           spec.subSpecifications.forEach((subSpec) => {
//             // Initialize state for this subspecification
//             newStates[subSpec.id] = {
//               showCustomInput: false,
//               customValue: "",
//               selectedUnit: subSpec.selectedUnits && subSpec.selectedUnits.length > 0 ? subSpec.selectedUnits[0] : "MM",
//             }

//             // If this subspecification has its own subspecifications, process them too
//             if (subSpec.subSpecifications && subSpec.subSpecifications.length > 0) {
//               initializeSpecStates(subSpec.subSpecifications)
//             }
//           })
//         }
//       })

//       // Update the state with all initialized values
//       setCustomInputStates((prev) => ({
//         ...prev,
//         ...newStates,
//       }))
//     }

//     // Call the function whenever rfq.rfqSpecifications changes
//     if (rfq.rfqSpecifications.length > 0) {
//       initializeSpecStates(rfq.rfqSpecifications)
//     }
//   }, [rfq.rfqSpecifications])

//   // Replace the parseDimensions function with this improved version that handles all cases consistently
//   const parseDimensions = (value: string) => {
//     if (!value || typeof value !== "string") return { isDimension: false, value: 0 }

//     // Try to parse dimensions in various formats: "width x height", "width*height", "widthxheight"
//     // This regex handles formats with or without spaces around the separator
//     const dimensionMatch = value.match(/^\s*(\d+(?:\.\d+)?)\s*(?:x|×|\*)\s*(\d+(?:\.\d+)?)\s*$/i)

//     if (dimensionMatch) {
//       return {
//         isDimension: true,
//         width: Number.parseFloat(dimensionMatch[1]),
//         height: Number.parseFloat(dimensionMatch[2]),
//       }
//     }

//     return {
//       isDimension: false,
//       value: isNaN(Number(value)) ? 0 : Number(value),
//     }
//   }

//   // Add this utility function for unit conversions using the library
//   const convertUnit = (value: number, fromUnit: string, toUnit: string): string => {
//     try {
//       // Map our unit names to the library's unit names
//       const unitMap: Record<string, string> = {
//         MM: "mm",
//         CM: "cm",
//         INCH: "in",
//       }

//       // Convert using the library
//       const result = convert(value)
//         .from((unitMap[fromUnit] as convert.Unit) || "mm")
//         .to((unitMap[toUnit] as convert.Unit) || "mm")
//       return result.toFixed(2)
//     } catch (error) {
//       console.error("Error converting units:", error)
//       return "0.00" // Return a default value if conversion fails
//     }
//   }

//   // Add this function to generate conversion text for dimensions
//   const generateConversionText = (value: string, selectedUnit: string) => {
//     const dimensions = parseDimensions(value)

//     if (dimensions.isDimension) {
//       const { width, height } = dimensions
//       return (
//         <ul className="space-y-1">
//           {selectedUnit === "MM" && (
//             <>
//               <li>{`${width} × ${height} mm = ${convertUnit(width || 0, "MM", "CM")} × ${convertUnit(height || 0, "MM", "CM")} cm`}</li>
//               <li>{`${width} × ${height} mm = ${convertUnit(width || 0, "MM", "INCH")} × ${convertUnit(height || 0, "MM", "INCH")} inches`}</li>
//             </>
//           )}
//           {selectedUnit === "CM" && (
//             <>
//               <li>{`${width} × ${height} cm = ${convertUnit(width || 0, "CM", "MM")} × ${convertUnit(height || 0, "CM", "MM")} mm`}</li>
//               <li>{`${width} × ${height} cm = ${convertUnit(width || 0, "CM", "INCH")} × ${convertUnit(height || 0, "CM", "INCH")} inches`}</li>
//             </>
//           )}
//           {selectedUnit === "INCH" && (
//             <>
//               <li>{`${width} × ${height} inches = ${convertUnit(width || 0, "INCH", "MM")} × ${convertUnit(height || 0, "INCH", "MM")} mm`}</li>
//               <li>{`${width} × ${height} inches = ${convertUnit(width || 0, "INCH", "CM")} × ${convertUnit(height || 0, "INCH", "CM")} cm`}</li>
//             </>
//           )}
//         </ul>
//       )
//     } else {
//       // If not in width x height format, show regular conversions
//       const numValue = Number(value)
//       return (
//         <ul className="space-y-1">
//           {selectedUnit === "MM" && (
//             <>
//               <li>{`${value} mm = ${convertUnit(numValue, "MM", "CM")} cm`}</li>
//               <li>{`${value} mm = ${convertUnit(numValue, "MM", "INCH")} inches`}</li>
//             </>
//           )}
//           {selectedUnit === "CM" && (
//             <>
//               <li>{`${value} cm = ${convertUnit(numValue, "CM", "MM")} mm`}</li>
//               <li>{`${value} cm = ${convertUnit(numValue, "CM", "INCH")} inches`}</li>
//             </>
//           )}
//           {selectedUnit === "INCH" && (
//             <>
//               <li>{`${value} inches = ${convertUnit(numValue, "INCH", "MM")} mm`}</li>
//               <li>{`${value} inches = ${convertUnit(numValue, "INCH", "CM")} cm`}</li>
//             </>
//           )}
//         </ul>
//       )
//     }
//   }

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

//   // Fetch available units
//   useEffect(() => {
//     const fetchUnits = async () => {
//       try {
//         const response = await fetch("https://server.networkpcb.com/specifications/units")
//         if (response.ok) {
//           const data = await response.json()
//           if (Array.isArray(data.data) && data.data.length > 0) {
//             setAvailableUnits(data.data)
//           }
//         }
//       } catch (error) {
//         console.error("Error fetching units:", error)
//         // Keep default units if fetch fails
//       }
//     }

//     fetchUnits()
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
//           // Filter out inactive specifications
//           const activeSpecifications = result.data.filter((spec: RFQSpecification) => spec.isActive)

//           // Process specifications to handle nested subspecifications
//           const processedSpecs = processSpecifications(activeSpecifications)

//           console.log("Processed specifications:", processedSpecs)

//           setRfq((prev) => ({
//             ...prev,
//             rfqSpecifications: processedSpecs,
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

//   // Function to process specifications and handle nested subspecifications
//   const processSpecifications = (specs: RFQSpecification[]): RFQSpecification[] => {
//     // First, map specifications to add necessary properties
//     const mappedSpecs = specs.map((spec: RFQSpecification) => {
//       // Parse the unit into an array if it exists
//       let selectedUnits: string[] = []
//       if (spec.unit) {
//         if (Array.isArray(spec.unit)) {
//           selectedUnits = [...spec.unit]
//         } else if (typeof spec.unit === "string") {
//           selectedUnits = spec.unit.split(",")
//         } else {
//           selectedUnits = [String(spec.unit)]
//         }
//       }

//       // If units are available from the API response, use them
//       if (Array.isArray(spec.units) && spec.units.length > 0) {
//         selectedUnits = [...spec.units]
//       }

//       // If allowedUnits are available, use them
//       if (spec.allowedUnits && Array.isArray(spec.allowedUnits) && spec.allowedUnits.length > 0) {
//         selectedUnits = [...spec.allowedUnits]
//       }

//       return {
//         ...spec,
//         value: spec.type === "DROPDOWN" || spec.type === "SELECT" ? "" : spec.type === "CHECKBOX" ? false : "",
//         suggestions: Array.isArray(spec.suggestions) ? spec.suggestions : [],
//         selectedUnits,
//         priority: spec.priority || 0,
//         level: 0, // Initialize level to 0 for all specs
//       }
//     })

//     // Create a map for quick lookup
//     const specMap = new Map<string, RFQSpecification>()
//     mappedSpecs.forEach((spec) => {
//       specMap.set(spec.id, spec)
//     })

//     // Process subspecifications and set levels
//     const processSubSpecs = (specs: RFQSpecification[], level: number) => {
//       specs.forEach((spec) => {
//         // Set the level for this specification
//         spec.level = level

//         // Process subspecifications if they exist
//         if (spec.subSpecifications && Array.isArray(spec.subSpecifications) && spec.subSpecifications.length > 0) {
//           // Map each subspecification to ensure it has the necessary properties
//           spec.subSpecifications = spec.subSpecifications.map((subSpec) => {
//             // If subSpec is just an ID string, get the full object from the map
//             if (typeof subSpec === "string") {
//               const fullSubSpec = specMap.get(subSpec)
//               if (fullSubSpec) {
//                 return {
//                   ...fullSubSpec,
//                   level: level + 1,
//                   value:
//                     fullSubSpec.type === "DROPDOWN" || fullSubSpec.type === "SELECT"
//                       ? ""
//                       : fullSubSpec.type === "CHECKBOX"
//                         ? false
//                         : "",
//                 }
//               }
//               // If not found, return a minimal object
//               return {
//                 id: subSpec,
//                 name: subSpec,
//                 type: "TEXT",
//                 isRequired: false,
//                 isActive: true,
//                 value: "",
//                 level: level + 1,
//               } as unknown as RFQSpecification
//             }

//             // If it's already an object, ensure it has the necessary properties
//             return {
//               ...subSpec,
//               level: level + 1,
//               value:
//                 subSpec.type === "DROPDOWN" || subSpec.type === "SELECT"
//                   ? ""
//                   : subSpec.type === "CHECKBOX"
//                     ? false
//                     : "",
//               suggestions: Array.isArray(subSpec.suggestions) ? subSpec.suggestions : [],
//               selectedUnits: subSpec.allowedUnits || subSpec.selectedUnits || [],
//             }
//           })

//           // Recursively process the next level of subspecifications
//           processSubSpecs(spec.subSpecifications, level + 1)
//         }
//       })
//     }

//     // Start processing from the top level (level 0)
//     processSubSpecs(mappedSpecs, 0)

//     // Sort specifications by priority
//     const sortedSpecs = mappedSpecs.sort((a, b) => {
//       const priorityA = a.priority || 0
//       const priorityB = b.priority || 0

//       // If both priorities are between 1-4, sort them in ascending order
//       if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
//         return priorityA - priorityB
//       }
//       // If only A's priority is between 1-4, A comes first
//       else if (priorityA >= 1 && priorityA <= 4) {
//         return -1
//       }
//       // If only B's priority is between 1-4, B comes first
//       else if (priorityB >= 1 && priorityB <= 4) {
//         return 1
//       }
//       // For all other cases, sort by priority as usual
//       else {
//         return priorityA - priorityB
//       }
//     })

//     return sortedSpecs
//   }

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
//         rfqSpecifications: updateSpecificationValue(prev.rfqSpecifications, id, value),
//       }
//       console.log("Updated RFQ state:", updatedRfq)
//       return updatedRfq
//     })
//   }

//   // Helper function to update specification value, including in nested subspecifications
//   const updateSpecificationValue = (
//     specs: RFQSpecification[],
//     id: string,
//     value: string | number | boolean,
//   ): RFQSpecification[] => {
//     return specs.map((spec) => {
//       // If this is the specification we're looking for, update its value
//       if (spec.id === id) {
//         return { ...spec, value }
//       }

//       // If this specification has subspecifications, recursively update them
//       if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//         return {
//           ...spec,
//           subSpecifications: updateSpecificationValue(spec.subSpecifications, id, value),
//         }
//       }

//       // Otherwise, return the specification unchanged
//       return spec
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

//     // Validate required specifications (including nested subspecifications)
//     const validateSpecifications = (specs: RFQSpecification[]) => {
//       specs.forEach((spec) => {
//         if (spec.isRequired && (spec.value === "" || spec.value === false)) {
//           newFormErrors[spec.id] = `${spec.name} is required.`
//           valid = false
//         }

//         // Recursively validate subspecifications
//         if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//           validateSpecifications(spec.subSpecifications)
//         }
//       })
//     }

//     validateSpecifications(rfq.rfqSpecifications)

//     setFormErrors(newFormErrors)
//     console.log("Form validation result:", valid, "Errors:", newFormErrors)
//     return valid
//   }

//   // Update the handleSubmit function to include the selected unit in the form submission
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

//       // Collect all specifications with values (including nested subspecifications)
//       const collectSpecifications = (specs: RFQSpecification[]): any[] => {
//         let result: any[] = []

//         specs.forEach((spec) => {
//           if (spec.value !== "" && spec.value !== false) {
//             const specData: any = {
//               specId: spec.id,
//               value: spec.value,
//             }

//             // If this specification has a unit and a custom unit was selected, include it
//             if (spec.unit && customInputStates[spec.id]?.selectedUnit) {
//               specData.unit = customInputStates[spec.id].selectedUnit
//             }

//             result.push(specData)
//           }

//           // Recursively collect subspecifications
//           if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//             result = [...result, ...collectSpecifications(spec.subSpecifications)]
//           }
//         })

//         return result
//       }

//       const rfqSpecs = collectSpecifications(rfq.rfqSpecifications)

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
//         rfqSpecs: rfqSpecs,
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

//         // Create notification after successful RFQ submission
//         try {
//           const notificationResponse = await fetch("https://server.networkpcb.com/rfq/notifications", {
//             method: "POST",
//             headers: {
//               "Content-Type": "application/json",
//             },
//           })

//           if (notificationResponse.ok) {
//             console.log("Notification created successfully")
//           } else {
//             console.error("Failed to create notification")
//           }
//         } catch (notificationError) {
//           console.error("Error creating notification:", notificationError)
//           // Don't disrupt the user experience if notification creation fails
//         }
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
//       "svg",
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

//   // Update the renderSpecificationInput function to handle unit as an array

//   // Helper function to prioritize common layer options
//   const prioritizeLayerOptions = (options: string[]): string[] => {
//     // Common PCB layer counts that should appear first
//     const commonLayers = ["2", "4", "6", "8", "10", "12"]

//     // Check if this is likely a layers dropdown by looking for these common values
//     const isLayerDropdown = commonLayers.some((layer) => options.includes(layer))

//     if (!isLayerDropdown) {
//       return options // Return original order if not a layer dropdown
//     }

//     // Sort the options to prioritize common layers first
//     return [...options].sort((a, b) => {
//       // If both are common layers, sort them numerically
//       if (commonLayers.includes(a) && commonLayers.includes(b)) {
//         return Number.parseInt(a) - Number.parseInt(b)
//       }
//       // If only a is a common layer, it comes first
//       else if (commonLayers.includes(a)) {
//         return -1
//       }
//       // If only b is a common layer, it comes first
//       else if (commonLayers.includes(b)) {
//         return 1
//       }
//       // For non-common layers, maintain original order
//       else {
//         return options.indexOf(a) - options.indexOf(b)
//       }
//     })
//   }

//   function renderSpecificationInput(spec: RFQSpecification): React.ReactNode {
//     // Get the state for this specification from the component-level state
//     const specState = customInputStates[spec.id] || {
//       showCustomInput: false,
//       customValue: "",
//       selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
//     }

//     // Determine if this specification has dimensions based on the unit property or hasDimension flag
//     const hasDimension = spec.hasDimension || (spec.unit !== null && spec.unit !== undefined)

//     // Handler for custom value changes
//     const handleCustomValueChange = (value: string) => {
//       setCustomInputStates((prev) => ({
//         ...prev,
//         [spec.id]: { ...(prev[spec.id] || specState), customValue: value },
//       }))
//       handleRFQSpecificationChange(spec.id, value)
//     }

//     // Handler for unit changes
//     const handleUnitChange = (unit: string) => {
//       setCustomInputStates((prev) => ({
//         ...prev,
//         [spec.id]: { ...(prev[spec.id] || specState), selectedUnit: unit },
//       }))
//       // You might want to store the selected unit with the specification value
//       // For now, we'll just update the UI
//     }

//     // Handler for toggling custom input visibility
//     const handleToggleCustomInput = (show: boolean, value?: string) => {
//       setCustomInputStates((prev) => ({
//         ...prev,
//         [spec.id]: {
//           ...(prev[spec.id] || {
//             selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
//           }),
//           showCustomInput: show,
//           customValue: show ? prev[spec.id]?.customValue || "" : "",
//         },
//       }))

//       if (!show && value) {
//         handleRFQSpecificationChange(spec.id, value)
//       }
//     }

//     // Get available units for this specification
//     const getSpecUnits = () => {
//       if (spec.selectedUnits && spec.selectedUnits.length > 0) {
//         return spec.selectedUnits
//       } else if (Array.isArray(spec.unit) && spec.unit.length > 0) {
//         return spec.unit
//       } else if (typeof spec.unit === "string" && spec.unit) {
//         return [spec.unit]
//       } else if (Array.isArray(spec.units) && spec.units.length > 0) {
//         return spec.units
//       }
//       return ["MM"] // Default fallback
//     }

//     const specUnits = getSpecUnits()

//     switch (spec.type) {
//       case "TEXT":
//         // If the specification has a unit, display it next to the input with a dropdown
//         if (hasDimension) {
//           // Check if this is likely a dimension specification (like Board Size)
//           const isDimensionSpec =
//             spec.name.toLowerCase().includes("size") ||
//             spec.name.toLowerCase().includes("dimension") ||
//             spec.name.toLowerCase().includes("board")

//           if (isDimensionSpec) {
//             return (
//               <div>
//                 <div className="flex items-center space-x-2">
//                   <Input
//                     id={`spec-${spec.id}`}
//                     value={spec.value as string}
//                     onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
//                     placeholder={`Enter ${spec.name} (e.g., 10 x 10)`}
//                     className="flex-1"
//                   />
//                   <Select
//                     value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
//                     onValueChange={handleUnitChange}
//                   >
//                     <SelectTrigger className="w-[120px]">
//                       <SelectValue placeholder="Unit" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {specUnits.map((unit) => (
//                         <SelectItem key={unit} value={unit}>
//                           {unit}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 {spec.value && spec.value !== "" && (
//                   <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                     <p className="font-medium mb-1">Conversion:</p>
//                     {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
//                   </div>
//                 )}
//                 {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//               </div>
//             )
//           } else {
//             // Regular dimension input (not width x height)
//             return (
//               <div>
//                 <div className="flex items-center space-x-2">
//                   <Input
//                     id={`spec-${spec.id}`}
//                     value={spec.value as string}
//                     onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
//                     placeholder={`Enter ${spec.name}`}
//                     className="flex-1"
//                   />
//                   <Select
//                     value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
//                     onValueChange={handleUnitChange}
//                   >
//                     <SelectTrigger className="w-[120px]">
//                       <SelectValue placeholder="Unit" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {specUnits.map((unit) => (
//                         <SelectItem key={unit} value={unit}>
//                           {unit}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 {spec.value && spec.value !== "" && (
//                   <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                     <p className="font-medium mb-1">Conversion:</p>
//                     {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
//                   </div>
//                 )}
//                 {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//               </div>
//             )
//           }
//         }

//         return (
//           <div>
//             <Input
//               id={`spec-${spec.id}`}
//               value={spec.value as string}
//               onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
//               placeholder={`Enter ${spec.name}`}
//             />
//             {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//           </div>
//         )
//       case "DROPDOWN":
//       case "SELECT":
//         // Parse options if they exist
//         let options: string[] = []
//         try {
//           if (spec.options) {
//             options = JSON.parse(spec.options)
//           } else if (spec.suggestions && Array.isArray(spec.suggestions)) {
//             options = spec.suggestions
//           }
//         } catch (e) {
//           console.error("Error parsing options for specification:", spec.id, e)
//         }

//         // Add this line after parsing options to prioritize layer options
//         options = prioritizeLayerOptions(options)

//         // Check if this specification allows custom input
//         const allowCustom = spec.allowCustom !== undefined ? spec.allowCustom : true

//         // If the specification has a unit, display it next to the dropdown with a unit dropdown
//         if (hasDimension) {
//           return (
//             <div className="space-y-2">
//               <div className="flex items-center space-x-2">
//                 <div className="flex-1">
//                   <Select
//                     value={spec.value as string}
//                     onValueChange={(value) => {
//                       if (value === "custom") {
//                         handleToggleCustomInput(true)
//                         // Don't update the spec value yet, wait for custom input
//                       } else {
//                         handleToggleCustomInput(false, value)
//                       }
//                     }}
//                   >
//                     <SelectTrigger>
//                       <SelectValue placeholder={`Select ${spec.name}`} />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="default">Select an option</SelectItem>
//                       {options.map((option, index) => (
//                         <SelectItem key={index} value={option}>
//                           {option}
//                         </SelectItem>
//                       ))}
//                       {allowCustom && <SelectItem value="custom">Other (specify)</SelectItem>}
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 <Select
//                   value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
//                   onValueChange={handleUnitChange}
//                 >
//                   <SelectTrigger className="w-[120px]">
//                     <SelectValue placeholder="Unit" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {specUnits.map((unit) => (
//                       <SelectItem key={unit} value={unit}>
//                         {unit}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>
//               {spec.value && spec.value !== "" && spec.value !== "default" && spec.value !== "custom" && (
//                 <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                   <p className="font-medium mb-1">Conversion:</p>
//                   {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
//                 </div>
//               )}
//               {allowCustom && specState.showCustomInput && (
//                 <div className="mt-2 flex items-center space-x-2">
//                   <Input
//                     placeholder="Enter custom value"
//                     value={specState.customValue}
//                     onChange={(e) => {
//                       const newValue = e.target.value
//                       handleCustomValueChange(newValue)
//                     }}
//                     className="border-green-300 focus:border-green-500 flex-1"
//                   />
//                   <Select
//                     value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
//                     onValueChange={handleUnitChange}
//                   >
//                     <SelectTrigger className="w-[120px]">
//                       <SelectValue placeholder="Unit" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {specUnits.map((unit) => (
//                         <SelectItem key={unit} value={unit}>
//                           {unit}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>
//               )}
//               {allowCustom && specState.showCustomInput && specState.customValue && (
//                 <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                   <p className="font-medium mb-1">Conversion:</p>
//                   {generateConversionText(specState.customValue, specState.selectedUnit || "MM")}
//                 </div>
//               )}
//               {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//             </div>
//           )
//         }

//         return (
//           <div className="space-y-2">
//             <Select
//               value={spec.value as string}
//               onValueChange={(value) => {
//                 if (value === "custom") {
//                   handleToggleCustomInput(true)
//                   // Don't update the spec value yet, wait for custom input
//                 } else {
//                   handleToggleCustomInput(false, value)
//                 }
//               }}
//             >
//               <SelectTrigger>
//                 <SelectValue placeholder={`Select ${spec.name}`} />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="default">Select an option</SelectItem>
//                 {options.map((option, index) => (
//                   <SelectItem key={index} value={option}>
//                     {option}
//                   </SelectItem>
//                 ))}
//                 {allowCustom && <SelectItem value="custom">Other (specify)</SelectItem>}
//               </SelectContent>
//             </Select>
//             {allowCustom && specState.showCustomInput && (
//               <div className="mt-2">
//                 <Input
//                   placeholder="Enter custom value"
//                   value={specState.customValue}
//                   onChange={(e) => {
//                     const newValue = e.target.value
//                     handleCustomValueChange(newValue)
//                   }}
//                   className="border-green-300 focus:border-green-500"
//                 />
//               </div>
//             )}
//             {allowCustom && specState.showCustomInput && specState.customValue && (
//               <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                 <p className="font-medium mb-1">Conversion:</p>
//                 {generateConversionText(specState.customValue, specState.selectedUnit || "MM")}
//               </div>
//             )}
//             {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//           </div>
//         )
//       case "CHECKBOX":
//         return (
//           <div className="flex items-center space-x-2">
//             <Checkbox
//               id={`spec-${spec.id}`}
//               checked={spec.value as boolean}
//               onCheckedChange={(checked) => handleRFQSpecificationChange(spec.id, checked)}
//             />
//             <Label htmlFor={`spec-${spec.id}`} className="text-sm">
//               {spec.name}
//             </Label>
//             {formErrors[spec.id] && <p className="text-red-500 text-xs ml-2">{formErrors[spec.id]}</p>}
//           </div>
//         )
//       default:
//         return null
//     }
//   }

//   // Replace the renderSpecification function with this updated version
//   const renderSpecification = (spec: RFQSpecification) => {
//     // Check if this specification has subspecifications
//     const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

//     if (!hasSubSpecs) {
//       // For specifications without subspecifications, render normally
//       return (
//         <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
//           <div className="flex flex-wrap gap-4">
//             <div className="flex-1 min-w-[250px]">
//               {spec.type === "CHECKBOX" ? (
//                 renderSpecificationInput(spec)
//               ) : (
//                 <>
//                   <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
//                     {spec.name}
//                     {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                   </Label>
//                   {renderSpecificationInput(spec)}
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       )
//     } else {
//       // For specifications with subspecifications, render the main spec normally
//       return (
//         <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
//           <div className="flex flex-wrap gap-4">
//             <div className="flex-1 min-w-[250px]">
//               {spec.type === "CHECKBOX" ? (
//                 renderSpecificationInput(spec)
//               ) : (
//                 <>
//                   <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
//                     {spec.name}
//                     {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                   </Label>
//                   {renderSpecificationInput(spec)}
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       )
//     }
//   }

//   // Add this function to render all specifications including subspecifications
//   const renderAllSpecifications = (specs: RFQSpecification[]) => {
//     return specs.map((spec) => {
//       // Check if this specification has subspecifications
//       const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

//       if (!hasSubSpecs) {
//         // For specifications without subspecifications, render normally
//         return (
//           <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
//             <div className="flex flex-wrap gap-4">
//               <div className="flex-1 min-w-[250px]">
//                 {spec.type === "CHECKBOX" ? (
//                   renderSpecificationInput(spec)
//                 ) : (
//                   <>
//                     <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
//                       {spec.name}
//                       {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                     </Label>
//                     {renderSpecificationInput(spec)}
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>
//         )
//       } else {
//         // For specifications with subspecifications, use an accordion
//         return (
//           <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
//             <Accordion type="single" collapsible className="w-full">
//               <AccordionItem value={spec.id}>
//                 <AccordionTrigger className="py-2">
//                   <div className="flex items-center text-left">
//                     <span className="font-medium text-sm">
//                       {spec.name}
//                       {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                     </span>
//                   </div>
//                 </AccordionTrigger>
//                 <AccordionContent>
//                   <div className="pt-2 pb-1">
//                     {/* Render the main specification input */}
//                     {renderSpecificationInput(spec)}
//                   </div>

//                   {/* Render subspecifications */}
//                   <div className="mt-4 space-y-3  ">
                   
//                     {spec.subSpecifications.map((subSpec) => (
//                       <div key={subSpec.id} className="bg-gray-50 p-3 rounded-md">
//                         <Label htmlFor={`spec-${subSpec.id}`} className="font-medium text-sm mb-2 block">
//                           {subSpec.name}
//                           {subSpec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                         </Label>
//                         {renderSpecificationInput(subSpec)}
//                       </div>
//                     ))}
//                   </div>
//                 </AccordionContent>
//               </AccordionItem>
//             </Accordion>
//           </div>
//         )
//       }
//     })
//   }

//   // Function to sort specifications by priority
//   function sortSpecifications(specs: RFQSpecification[]): RFQSpecification[] {
//     return [...specs].sort((a, b) => {
//       const priorityA = a.priority || 0
//       const priorityB = b.priority || 0

//       // Sort by priority (prioritize 1-4, then sort the rest)
//       if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
//         return priorityA - priorityB
//       } else if (priorityA >= 1 && priorityA <= 4) {
//         return -1
//       } else if (priorityB >= 1 && priorityB <= 4) {
//         return 1
//       } else {
//         return priorityA - priorityB
//       }
//     })
//   }

//   // Function to get all checkbox specifications (including those with subspecifications)
//   const getAllCheckboxSpecifications = () => {
//     // Get top-level checkbox specifications
//     const topLevelCheckboxes = rfq.rfqSpecifications.filter((spec) => !spec.parentId && spec.type === "CHECKBOX")

//     // Get specifications with subspecifications that include checkboxes
//     const specsWithCheckboxSubspecs = rfq.rfqSpecifications.filter(
//       (spec) =>
//         !spec.parentId &&
//         spec.type !== "CHECKBOX" &&
//         spec.subSpecifications &&
//         spec.subSpecifications.some((subSpec) => subSpec.type === "CHECKBOX"),
//     )

//     return sortSpecifications([...topLevelCheckboxes, ...specsWithCheckboxSubspecs])
//   }

//   return (
//     <PublicLayout>
//       <div className="min-h-screen ">
//         <div className="min-h-screen w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
//           <div className="mt-32 ">
//             <section className="w-full max-w-[1300px] mx-auto rounded-lg shadow-xl overflow-hidden mt-10  border  border-gray-200b">
//               <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6  text-black">
//                 <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0 mt-5">Request for Quote</h1>
//                 <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left ">
//                   <div className="flex items-center bg-white/20 rounded-full px-3 py-1 ">
//                     <Phone className="h-4 w-4 mr-2 mt-5" />
//                     <span className="text-sm mt-5">(408) 943-8760</span>
//                   </div>
//                   <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
//                     <Mail className="h-4 mt-5 w-4 mr-2" />
//                     <a href="mailto:sales@networkpcb.com" className="hover:underline mt-5 text-sm">
//                       sales@networkpcb.com
//                     </a>
//                   </div>
//                 </div>
//               </div>

//               <AnimatePresence>
//                 {!isSubmitted ? (
//                   <motion.div
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: 1 }}
//                     exit={{ opacity: 0 }}
//                     className="p-4 sm:p-6"
//                   >
//                     <Card className="w-full p-2 sm:p-6 shadow-md  border-t-green-700 border-t-2">
//                       <CardContent className="p-4 sm:p-6">
//                         <form
//                           onSubmit={(e) => {
//                             e.preventDefault()
//                             handleSubmit()
//                           }}
//                           className="space-y-6 "
//                         >
//                           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
//                             <div className="space-y-2">
//                               <Label htmlFor="name">
//                                 Name <span className="text-red-600 ml-1 text-base">*</span>
//                               </Label>
//                               <Input
//                                 id="name"
//                                 name="name"
//                                 placeholder="Enter your name"
//                                 onChange={handleInputChange}
//                                 required
//                                 pattern="[A-Za-z ]+"
//                                 title="Please enter only alphabetic characters"
//                               />
//                               {formErrors.name && <p className="text-red-500 text-xs">{formErrors.name}</p>}
//                             </div>
//                             <div className="space-y-2">
//                               <Label htmlFor="email">
//                                 Email <span className="text-red-600 ml-1 text-base">*</span>
//                               </Label>
//                               <Input
//                                 id="email"
//                                 name="email"
//                                 type="email"
//                                 placeholder="Enter your email"
//                                 onChange={handleInputChange}
//                                 required
//                               />
//                               {formErrors.email && <p className="text-red-500 text-xs">{formErrors.email}</p>}
//                             </div>
//                             <div className="space-y-2">
//                               <Label htmlFor="company">Company</Label>
//                               <Input
//                                 id="company"
//                                 name="company"
//                                 placeholder="Enter your company name"
//                                 onChange={handleInputChange}
//                               />
//                             </div>
//                             <div className="space-y-2">
//                               <Label htmlFor="mobile">Contact Number</Label>
//                               <Input
//                                 id="mobile"
//                                 name="mobile"
//                                 type="tel"
//                                 placeholder="Enter your contact number"
//                                 onChange={handleInputChange}
//                               />
//                             </div>
//                             <div className="space-y-2">
//                               <Label htmlFor="address">Address</Label>
//                               <Input
//                                 id="address"
//                                 name="address"
//                                 placeholder="Enter your address"
//                                 onChange={handleInputChange}
//                               />
//                             </div>
//                           </div>

//                           <div className="space-y-2">
//                             <Label htmlFor="projectName">Project Name</Label>
//                             <Input
//                               id="projectName"
//                               name="projectName"
//                               placeholder="Enter the project name"
//                               onChange={handleInputChange}
//                             />
//                           </div>

//                           <div className="space-y-2">
//                             <Label htmlFor="quantity">Quantity</Label>
//                             <Input
//                               id="quantity"
//                               name="quantity"
//                               placeholder="Enter the quantity"
//                               onChange={handleInputChange}
//                             />
//                           </div>

//                           <div className="space-y-2 ">
//                             <Label className="font-medium">Service Type (Check all that apply)</Label>

//                             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                               {serviceTypes && serviceTypes.length > 0 ? (
//                                 [0, 1, 2].map((columnIndex) => (
//                                   <div key={columnIndex} className="space-y-2">
//                                     {serviceTypes.slice(columnIndex * 2, columnIndex * 2 + 2).map((type) => (
//                                       <div key={type.id} className="flex items-center space-x-2">
//                                         <Checkbox
//                                           id={type.id}
//                                           name="services"
//                                           value={type.id}
//                                           checked={rfq.services?.some((service) => service.id === type.id) ?? false}
//                                           onCheckedChange={(checked) => {
//                                             handleCheckboxChange({
//                                               target: { name: "services", checked: checked as boolean, value: type.id },
//                                             } as React.ChangeEvent<HTMLInputElement>)
//                                           }}
//                                         />
//                                         <Label htmlFor={type.id} className="text-sm">
//                                           {type.name}
//                                         </Label>
//                                       </div>
//                                     ))}
//                                   </div>
//                                 ))
//                               ) : (
//                                 <p>No service types available</p>
//                               )}
//                             </div>
//                           </div>

//                           <div className="space-y-2">
//                             <Accordion type="single" collapsible className="w-full">
//                               <AccordionItem value="specifications">
//                                 <AccordionTrigger className="font-medium">
//                                   Add Board Specifications (optional)
//                                 </AccordionTrigger>
//                                 <AccordionContent>
//                                   {rfq.rfqSpecifications.length > 0 ? (
//                                     <div className="space-y-6">
//                                       {/* Section 1: All Non-Checkbox Specifications */}
//                                       <div className="">
//                                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                           {renderAllSpecifications(
//                                             sortSpecifications(
//                                               rfq.rfqSpecifications.filter(
//                                                 (spec) => !spec.parentId && spec.type !== "CHECKBOX",
//                                               ),
//                                             ),
//                                           )}
//                                         </div>
//                                       </div>

//                                       {/* Section 2: All Checkbox Specifications */}
//                                       <div className="">
//                                         <h3 className="text-sm font-medium mb-3">Additional Options</h3>
//                                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                           {sortSpecifications(
//                                             rfq.rfqSpecifications.filter(
//                                               (spec) => !spec.parentId && spec.type === "CHECKBOX",
//                                             ),
//                                           ).map((spec) => renderSpecification(spec))}
//                                         </div>
//                                       </div>
//                                     </div>
//                                   ) : (
//                                     <p className="text-gray-500 py-2">No specifications available</p>
//                                   )}
//                                 </AccordionContent>
//                               </AccordionItem>
//                             </Accordion>
//                           </div>

//                           <div className="space-y-2">
//                             <Label htmlFor="description">Description</Label>
//                             <Textarea
//                               id="description"
//                               name="description"
//                               placeholder="Enter description "
//                               rows={4}
//                               onChange={handleInputChange}
//                             />
//                           </div>

//                           <div className="relative">
//                             <Label htmlFor="file-upload" className="block mb-2 text-sm font-medium text-gray-700">
//                               Upload Files
//                             </Label>
//                             <input
//                               type="file"
//                               id="file-upload"
//                               onChange={(e) => {
//                                 handleFileChange(e)
//                                 setFileInfoOpen(true) // Open accordion when files are selected
//                               }}
//                               multiple
//                               className="hidden"
//                             />
//                             <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
//                               <label
//                                 htmlFor="file-upload"
//                                 className="cursor-pointer flex items-center px-4 py-2 bg-white rounded-md border-2 text-sm font-semibold hover:bg-blue-50 transition-colors"
//                                 onClick={() => setFileInfoOpen(true)} // Open accordion when button is clicked
//                               >
//                                 Choose File
//                               </label>
//                               <span className="text-sm text-gray-600 sm:mt-0 mt-2 break-words">
//                                 {selectedFiles.length > 0
//                                   ? selectedFiles.map((file) => file.name).join(", ")
//                                   : "No file chosen"}
//                               </span>
//                             </div>
//                           </div>

//                           <Accordion
//                             type="single"
//                             collapsible
//                             className="w-full mt-4"
//                             value={fileInfoOpen ? "file-info" : ""}
//                             onValueChange={(value) => setFileInfoOpen(value === "file-info")}
//                           >
//                             <AccordionItem value="file-info">
//                               <AccordionTrigger className="text-sm text-green-800 font-medium">
//                                 Accepted files and upload guidelines
//                               </AccordionTrigger>
//                               <AccordionContent>
//                                 <div className="border border-green-200 rounded-md p-4">
//                                   <p className="text-[12px] text-green-700 mb-2">
//                                     {`zip or rar format with BOM/P&P files; XLSX, DOC, CSV, PDF, TXT, CAD/CAM files ["zip", "rar", "xls", "xlsx", "doc", "docx", "csv", "pdf", "txt",
//       "sch", "schdoc", "brd", "pcb", "pcbdoc", "dsn", "prjpcb",
//       "dxf", "dwg", "step", "stp", "iges", "igs",  "schdoc", "brd", "pcb", "pcbdoc", "dsn", "prjpcb",
//       "dxf", "dwg", "step", "stp", "iges", "igs",
//       "gbr", "ger", "gbl", "gtl", "gbs", "gts", "gbo", "gto", "gm1", "gko",
//       "drl", "xln", "ncl", "ncl",
//       "pos", "bom",
//       "fab", "asm",
//       "tgz", "tar.gz", "xmlz",
//       "sim", "net", "specctra",
//       "cam", "job",
//       "lbr", "prt",
//       "jpg", "jpeg", "png",
//       "hpgl", "asc" , "svg"]`}
//                                   </p>

//                                   <ul className="text-sm text-green-700 list-disc list-inside space-y-1">
//                                     <li>Zip files within Zip files are not accepted and will be rejected.</li>
//                                     <li>Maximum file size: 200MB per file, 1000MB total per upload session.</li>
//                                     <li>Nested archives are limited to one level deep.</li>
//                                     <li>BOM and P&P files must be included within zip or rar archives.</li>
//                                   </ul>
//                                 </div>
//                               </AccordionContent>
//                             </AccordionItem>
//                           </Accordion>

//                           {selectedFiles.length > 0 && (
//                             <div className="mt-4">
//                               <h4 className="text-sm font-medium mb-2">Selected Files:</h4>
//                               <ul className="space-y-2">
//                                 {selectedFiles.map((file, index) => (
//                                   <li
//                                     key={index}
//                                     className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded"
//                                   >
//                                     <span className="truncate flex-grow">{file.name}</span>
//                                     <div className="flex items-center space-x-2">
//                                       <Button
//                                         type="button"
//                                         variant="ghost"
//                                         size="icon"
//                                         onClick={() => downloadFile(file)}
//                                         className="h-8 w-8"
//                                       >
//                                         <FaDownload size={16} />
//                                         <span className="sr-only">Download</span>
//                                       </Button>
//                                       <Button
//                                         type="button"
//                                         variant="ghost"
//                                         size="icon"
//                                         onClick={() => removeFile(index)}
//                                         className="h-8 w-8 text-red-500 hover:text-red-700"
//                                       >
//                                         <span className="sr-only">Remove</span>×
//                                       </Button>
//                                     </div>
//                                   </li>
//                                 ))}
//                               </ul>
//                             </div>
//                           )}

//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="terms"
//                               checked={terms}
//                               onCheckedChange={(checked) => {
//                                 handleCheckboxChange({
//                                   target: { name: "terms", checked: checked as boolean },
//                                 } as React.ChangeEvent<HTMLInputElement>)
//                               }}
//                             />
//                             <Label htmlFor="terms" className="text-sm">
//                               I accept the{" "}
//                               <a href="/terms-conditions" className="text-blue-600 underline">
//                                 Terms & Conditions
//                               </a>
//                             </Label>
//                           </div>
//                           {!terms && formErrors.terms && <p className="text-red-500 text-xs">{formErrors.terms}</p>}

//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="newsletter"
//                               checked={rfq.newsletter || false}
//                               onCheckedChange={(checked) => {
//                                 setRfq((prev) => ({ ...prev, newsletter: checked as boolean }))
//                               }}
//                             />
//                             <Label htmlFor="newsletter" className="text-sm">
//                               Subscribe to NPCB Newsletter
//                             </Label>
//                           </div>

//                           {userFriendlyError && (
//                             <div
//                               className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
//                               role="alert"
//                             >
//                               <strong className="font-bold">Error: </strong>
//                               <span className="block sm:inline">{userFriendlyError}</span>
//                             </div>
//                           )}

//                           {submissionError && <div className="text-red-500 text-sm mb-4">{submissionError}</div>}

//                           <div className="flex justify-center sm:justify-end">
//                             <Button
//                               type="submit"
//                               className="w-full sm:w-auto px-8 bg-black  text-white"
//                               disabled={isSubmitting}
//                             >
//                               {isSubmitting ? "Submitting..." : "Submit RFQ"}
//                             </Button>
//                           </div>
//                         </form>
//                       </CardContent>
//                     </Card>
//                   </motion.div>
//                 ) : (
//                   <motion.div
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0 }}
//                     className="p-8 max-w-md mx-auto"
//                   >
//                     <div className="bg-white rounded-lg shadow-xl p-6 border-t-4 border-t-green-500">
//                       <div className="flex flex-col items-center text-center">
//                         <div className="rounded-full bg-green-100 p-3 mb-4">
//                           <CheckCircle className="text-green-500 h-12 w-12" />
//                         </div>
//                         <h2 className="text-2xl font-bold text-green-700 mb-2">Request Submitted Successfully!</h2>
//                         <p className="text-gray-600 mb-6">
//                           Thank you for your RFQ submission. Our team will review your request and get back to you
//                           shortly.
//                         </p>

//                         <div className="bg-gray-50 w-full p-4 rounded-md mb-6 border border-gray-200">
//                           <div className="text-left">
//                             <p className="text-sm text-gray-500 mb-1">Reference Number:</p>
//                             <p className="font-medium">{rfq.id || "RFQ-" + new Date().getTime()}</p>

//                             <p className="text-sm text-gray-500 mt-3 mb-1">Submitted On:</p>
//                             <p className="font-medium">{new Date().toLocaleString()}</p>
//                           </div>
//                         </div>

//                         <div className="flex flex-col sm:flex-row gap-4 w-full">
//                           <Button onClick={() => setIsSubmitted(false)} variant="outline" className="flex-1">
//                             Submit Another Request
//                           </Button>
//                           <Button onClick={() => router.push("/")} className="flex-1 bg-blue-600 hover:bg-blue-700">
//                             Return to Home
//                           </Button>
//                         </div>
//                       </div>
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </section>
//           </div>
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

// // At the top of the file, add the import for the convert-units library
// import convert from "convert-units"

// interface ServiceType {
//   id: string
//   name: string
// }

// interface RFQSpecification {
//   allowedUnits: string[] | undefined
//   units: any
//   id: string
//   name: string
//   slug: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
//   isRequired: boolean
//   isActive: boolean
//   serviceId: string | null
//   createdAt: string
//   updatedAt: string
//   unit: string[] | string | null
//   partNumber: string | null
//   layers: string | null
//   options: string | null
//   suggestions?: string[]
//   value: string | number | boolean
//   allowCustom?: boolean
//   selectedUnits?: string[] // For UI purposes
//   priority?: number // Add priority field
//   specificationGroupId?: string
//   specificationGroupName?: string
//   hasDimension?: boolean
//   parentId?: string
//   hasSubSpecification?: boolean
//   subSpecifications?: RFQSpecification[]
//   level?: number // For tracking nesting level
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
//   const [availableUnits, setAvailableUnits] = useState<string[]>(["MM", "CM", "INCH"]) // Default units

//   // Add these state variables at the component level, near the other useState declarations:
//   const [customInputStates, setCustomInputStates] = useState<
//     Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }>
//   >({})
//   const [fileInfoOpen, setFileInfoOpen] = useState(false)

//   // Add this function at the beginning of the component to ensure state is properly initialized for all specs including subspecifications
//   useEffect(() => {
//     // Initialize state for all specifications and subspecifications
//     const initializeSpecStates = (specs: RFQSpecification[]) => {
//       const newStates: Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }> = {}

//       // Process each specification
//       specs.forEach((spec) => {
//         // Initialize state for this specification
//         newStates[spec.id] = {
//           showCustomInput: false,
//           customValue: "",
//           selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
//         }

//         // Recursively process subspecifications
//         if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//           spec.subSpecifications.forEach((subSpec) => {
//             // Initialize state for this subspecification
//             newStates[subSpec.id] = {
//               showCustomInput: false,
//               customValue: "",
//               selectedUnit: subSpec.selectedUnits && subSpec.selectedUnits.length > 0 ? subSpec.selectedUnits[0] : "MM",
//             }

//             // If this subspecification has its own subspecifications, process them too
//             if (subSpec.subSpecifications && subSpec.subSpecifications.length > 0) {
//               initializeSpecStates(subSpec.subSpecifications)
//             }
//           })
//         }
//       })

//       // Update the state with all initialized values
//       setCustomInputStates((prev) => ({
//         ...prev,
//         ...newStates,
//       }))
//     }

//     // Call the function whenever rfq.rfqSpecifications changes
//     if (rfq.rfqSpecifications.length > 0) {
//       initializeSpecStates(rfq.rfqSpecifications)
//     }
//   }, [rfq.rfqSpecifications])

//   // Replace the parseDimensions function with this improved version that handles all cases consistently
//   const parseDimensions = (value: string) => {
//     if (!value || typeof value !== "string") return { isDimension: false, value: 0 }

//     // Try to parse dimensions in various formats: "width x height", "width*height", "widthxheight"
//     // This regex handles formats with or without spaces around the separator
//     const dimensionMatch = value.match(/^\s*(\d+(?:\.\d+)?)\s*(?:x|×|\*)\s*(\d+(?:\.\d+)?)\s*$/i)

//     if (dimensionMatch) {
//       return {
//         isDimension: true,
//         width: Number.parseFloat(dimensionMatch[1]),
//         height: Number.parseFloat(dimensionMatch[2]),
//       }
//     }

//     return {
//       isDimension: false,
//       value: isNaN(Number(value)) ? 0 : Number(value),
//     }
//   }

//   // Add this utility function for unit conversions using the library
//   const convertUnit = (value: number, fromUnit: string, toUnit: string): string => {
//     try {
//       // Map our unit names to the library's unit names
//       const unitMap: Record<string, string> = {
//         MM: "mm",
//         CM: "cm",
//         INCH: "in",
//       }

//       // Convert using the library
//       const result = convert(value)
//         .from((unitMap[fromUnit] as convert.Unit) || "mm")
//         .to((unitMap[toUnit] as convert.Unit) || "mm")
//       return result.toFixed(2)
//     } catch (error) {
//       console.error("Error converting units:", error)
//       return "0.00" // Return a default value if conversion fails
//     }
//   }

//   // Add this function to generate conversion text for dimensions
//   const generateConversionText = (value: string, selectedUnit: string) => {
//     const dimensions = parseDimensions(value)

//     if (dimensions.isDimension) {
//       const { width, height } = dimensions
//       return (
//         <ul className="space-y-1">
//           {selectedUnit === "MM" && (
//             <>
//               <li>{`${width} × ${height} mm = ${convertUnit(width || 0, "MM", "CM")} × ${convertUnit(height || 0, "MM", "CM")} cm`}</li>
//               <li>{`${width} × ${height} mm = ${convertUnit(width || 0, "MM", "INCH")} × ${convertUnit(height || 0, "MM", "INCH")} inches`}</li>
//             </>
//           )}
//           {selectedUnit === "CM" && (
//             <>
//               <li>{`${width} × ${height} cm = ${convertUnit(width || 0, "CM", "MM")} × ${convertUnit(height || 0, "CM", "MM")} mm`}</li>
//               <li>{`${width} × ${height} cm = ${convertUnit(width || 0, "CM", "INCH")} × ${convertUnit(height || 0, "CM", "INCH")} inches`}</li>
//             </>
//           )}
//           {selectedUnit === "INCH" && (
//             <>
//               <li>{`${width} × ${height} inches = ${convertUnit(width || 0, "INCH", "MM")} × ${convertUnit(height || 0, "INCH", "MM")} mm`}</li>
//               <li>{`${width} × ${height} inches = ${convertUnit(width || 0, "INCH", "CM")} × ${convertUnit(height || 0, "INCH", "CM")} cm`}</li>
//             </>
//           )}
//         </ul>
//       )
//     } else {
//       // If not in width x height format, show regular conversions
//       const numValue = Number(value)
//       return (
//         <ul className="space-y-1">
//           {selectedUnit === "MM" && (
//             <>
//               <li>{`${value} mm = ${convertUnit(numValue, "MM", "CM")} cm`}</li>
//               <li>{`${value} mm = ${convertUnit(numValue, "MM", "INCH")} inches`}</li>
//             </>
//           )}
//           {selectedUnit === "CM" && (
//             <>
//               <li>{`${value} cm = ${convertUnit(numValue, "CM", "MM")} mm`}</li>
//               <li>{`${value} cm = ${convertUnit(numValue, "CM", "INCH")} inches`}</li>
//             </>
//           )}
//           {selectedUnit === "INCH" && (
//             <>
//               <li>{`${value} inches = ${convertUnit(numValue, "INCH", "MM")} mm`}</li>
//               <li>{`${value} inches = ${convertUnit(numValue, "INCH", "CM")} cm`}</li>
//             </>
//           )}
//         </ul>
//       )
//     }
//   }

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

//   // Fetch available units
//   useEffect(() => {
//     const fetchUnits = async () => {
//       try {
//         const response = await fetch("https://server.networkpcb.com/specifications/units")
//         if (response.ok) {
//           const data = await response.json()
//           if (Array.isArray(data.data) && data.data.length > 0) {
//             setAvailableUnits(data.data)
//           }
//         }
//       } catch (error) {
//         console.error("Error fetching units:", error)
//         // Keep default units if fetch fails
//       }
//     }

//     fetchUnits()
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
//           // Filter out inactive specifications
//           const activeSpecifications = result.data.filter((spec: RFQSpecification) => spec.isActive)

//           // Process specifications to handle nested subspecifications
//           const processedSpecs = processSpecifications(activeSpecifications)

//           console.log("Processed specifications:", processedSpecs)

//           setRfq((prev) => ({
//             ...prev,
//             rfqSpecifications: processedSpecs,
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

//   // Function to process specifications and handle nested subspecifications
//   const processSpecifications = (specs: RFQSpecification[]): RFQSpecification[] => {
//     // First, map specifications to add necessary properties
//     const mappedSpecs = specs.map((spec: RFQSpecification) => {
//       // Parse the unit into an array if it exists
//       let selectedUnits: string[] = []
//       if (spec.unit) {
//         if (Array.isArray(spec.unit)) {
//           selectedUnits = [...spec.unit]
//         } else if (typeof spec.unit === "string") {
//           selectedUnits = spec.unit.split(",")
//         } else {
//           selectedUnits = [String(spec.unit)]
//         }
//       }

//       // If units are available from the API response, use them
//       if (Array.isArray(spec.units) && spec.units.length > 0) {
//         selectedUnits = [...spec.units]
//       }

//       // If allowedUnits are available, use them
//       if (spec.allowedUnits && Array.isArray(spec.allowedUnits) && spec.allowedUnits.length > 0) {
//         selectedUnits = [...spec.allowedUnits]
//       }

//       return {
//         ...spec,
//         value: spec.type === "DROPDOWN" || spec.type === "SELECT" ? "" : spec.type === "CHECKBOX" ? false : "",
//         suggestions: Array.isArray(spec.suggestions) ? spec.suggestions : [],
//         selectedUnits,
//         priority: spec.priority || 0,
//         level: 0, // Initialize level to 0 for all specs
//       }
//     })

//     // Create a map for quick lookup
//     const specMap = new Map<string, RFQSpecification>()
//     mappedSpecs.forEach((spec) => {
//       specMap.set(spec.id, spec)
//     })

//     // Process subspecifications and set levels
//     const processSubSpecs = (specs: RFQSpecification[], level: number) => {
//       specs.forEach((spec) => {
//         // Set the level for this specification
//         spec.level = level

//         // Process subspecifications if they exist
//         if (spec.subSpecifications && Array.isArray(spec.subSpecifications) && spec.subSpecifications.length > 0) {
//           // Map each subspecification to ensure it has the necessary properties
//           spec.subSpecifications = spec.subSpecifications.map((subSpec) => {
//             // If subSpec is just an ID string, get the full object from the map
//             if (typeof subSpec === "string") {
//               const fullSubSpec = specMap.get(subSpec)
//               if (fullSubSpec) {
//                 return {
//                   ...fullSubSpec,
//                   level: level + 1,
//                   value:
//                     fullSubSpec.type === "DROPDOWN" || fullSubSpec.type === "SELECT"
//                       ? ""
//                       : fullSubSpec.type === "CHECKBOX"
//                         ? false
//                         : "",
//                 }
//               }
//               // If not found, return a minimal object
//               return {
//                 id: subSpec,
//                 name: subSpec,
//                 type: "TEXT",
//                 isRequired: false,
//                 isActive: true,
//                 value: "",
//                 level: level + 1,
//               } as unknown as RFQSpecification
//             }

//             // If it's already an object, ensure it has the necessary properties
//             return {
//               ...subSpec,
//               level: level + 1,
//               value:
//                 subSpec.type === "DROPDOWN" || subSpec.type === "SELECT"
//                   ? ""
//                   : subSpec.type === "CHECKBOX"
//                     ? false
//                     : "",
//               suggestions: Array.isArray(subSpec.suggestions) ? subSpec.suggestions : [],
//               selectedUnits: subSpec.allowedUnits || subSpec.selectedUnits || [],
//             }
//           })

//           // Recursively process the next level of subspecifications
//           processSubSpecs(spec.subSpecifications, level + 1)
//         }
//       })
//     }

//     // Start processing from the top level (level 0)
//     processSubSpecs(mappedSpecs, 0)

//     // Sort specifications by priority
//     const sortedSpecs = mappedSpecs.sort((a, b) => {
//       const priorityA = a.priority || 0
//       const priorityB = b.priority || 0

//       // If both priorities are between 1-4, sort them in ascending order
//       if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
//         return priorityA - priorityB
//       }
//       // If only A's priority is between 1-4, A comes first
//       else if (priorityA >= 1 && priorityA <= 4) {
//         return -1
//       }
//       // If only B's priority is between 1-4, B comes first
//       else if (priorityB >= 1 && priorityB <= 4) {
//         return 1
//       }
//       // For all other cases, sort by priority as usual
//       else {
//         return priorityA - priorityB
//       }
//     })

//     return sortedSpecs
//   }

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
//         rfqSpecifications: updateSpecificationValue(prev.rfqSpecifications, id, value),
//       }
//       console.log("Updated RFQ state:", updatedRfq)
//       return updatedRfq
//     })
//   }

//   // Helper function to update specification value, including in nested subspecifications
//   const updateSpecificationValue = (
//     specs: RFQSpecification[],
//     id: string,
//     value: string | number | boolean,
//   ): RFQSpecification[] => {
//     return specs.map((spec) => {
//       // If this is the specification we're looking for, update its value
//       if (spec.id === id) {
//         return { ...spec, value }
//       }

//       // If this specification has subspecifications, recursively update them
//       if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//         return {
//           ...spec,
//           subSpecifications: updateSpecificationValue(spec.subSpecifications, id, value),
//         }
//       }

//       // Otherwise, return the specification unchanged
//       return spec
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

//     // Validate required specifications (including nested subspecifications)
//     const validateSpecifications = (specs: RFQSpecification[]) => {
//       specs.forEach((spec) => {
//         if (spec.isRequired && (spec.value === "" || spec.value === false)) {
//           newFormErrors[spec.id] = `${spec.name} is required.`
//           valid = false
//         }

//         // Recursively validate subspecifications
//         if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//           validateSpecifications(spec.subSpecifications)
//         }
//       })
//     }

//     validateSpecifications(rfq.rfqSpecifications)

//     setFormErrors(newFormErrors)
//     console.log("Form validation result:", valid, "Errors:", newFormErrors)
//     return valid
//   }

//   // Update the handleSubmit function to include the selected unit in the form submission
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

//       // Collect all specifications with values (including nested subspecifications)
//       const collectSpecifications = (specs: RFQSpecification[]): any[] => {
//         let result: any[] = []

//         specs.forEach((spec) => {
//           if (spec.value !== "" && spec.value !== false) {
//             const specData: any = {
//               specId: spec.id,
//               value: spec.value,
//             }

//             // If this specification has a unit and a custom unit was selected, include it
//             if (spec.unit && customInputStates[spec.id]?.selectedUnit) {
//               specData.unit = customInputStates[spec.id].selectedUnit
//             }

//             result.push(specData)
//           }

//           // Recursively collect subspecifications
//           if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//             result = [...result, ...collectSpecifications(spec.subSpecifications)]
//           }
//         })

//         return result
//       }

//       const rfqSpecs = collectSpecifications(rfq.rfqSpecifications)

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
//         rfqSpecs: rfqSpecs,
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

//         // Create notification after successful RFQ submission
//         try {
//           const notificationResponse = await fetch("https://server.networkpcb.com/rfq/notifications", {
//             method: "POST",
//             headers: {
//               "Content-Type": "application/json",
//             },
//           })

//           if (notificationResponse.ok) {
//             console.log("Notification created successfully")
//           } else {
//             console.error("Failed to create notification")
//           }
//         } catch (notificationError) {
//           console.error("Error creating notification:", notificationError)
//           // Don't disrupt the user experience if notification creation fails
//         }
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
//       "svg",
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

//   // Update the renderSpecificationInput function to handle unit as an array

//   // Helper function to prioritize common layer options
//   const prioritizeLayerOptions = (options: string[]): string[] => {
//     // Common PCB layer counts that should appear first
//     const commonLayers = ["2", "4", "6", "8", "10", "12"]

//     // Check if this is likely a layers dropdown by looking for these common values
//     const isLayerDropdown = commonLayers.some((layer) => options.includes(layer))

//     if (!isLayerDropdown) {
//       return options // Return original order if not a layer dropdown
//     }

//     // Sort the options to prioritize common layers first
//     return [...options].sort((a, b) => {
//       // If both are common layers, sort them numerically
//       if (commonLayers.includes(a) && commonLayers.includes(b)) {
//         return Number.parseInt(a) - Number.parseInt(b)
//       }
//       // If only a is a common layer, it comes first
//       else if (commonLayers.includes(a)) {
//         return -1
//       }
//       // If only b is a common layer, it comes first
//       else if (commonLayers.includes(b)) {
//         return 1
//       }
//       // For non-common layers, maintain original order
//       else {
//         return options.indexOf(a) - options.indexOf(b)
//       }
//     })
//   }

//   function renderSpecificationInput(spec: RFQSpecification): React.ReactNode {
//     // Get the state for this specification from the component-level state
//     const specState = customInputStates[spec.id] || {
//       showCustomInput: false,
//       customValue: "",
//       selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
//     }

//     // Determine if this specification has dimensions based on the unit property or hasDimension flag
//     const hasDimension = spec.hasDimension || (spec.unit !== null && spec.unit !== undefined)

//     // Handler for custom value changes
//     const handleCustomValueChange = (value: string) => {
//       setCustomInputStates((prev) => ({
//         ...prev,
//         [spec.id]: { ...(prev[spec.id] || specState), customValue: value },
//       }))
//       handleRFQSpecificationChange(spec.id, value)
//     }

//     // Handler for unit changes
//     const handleUnitChange = (unit: string) => {
//       setCustomInputStates((prev) => ({
//         ...prev,
//         [spec.id]: { ...(prev[spec.id] || specState), selectedUnit: unit },
//       }))
//       // You might want to store the selected unit with the specification value
//       // For now, we'll just update the UI
//     }

//     // Handler for toggling custom input visibility
//     const handleToggleCustomInput = (show: boolean, value?: string) => {
//       setCustomInputStates((prev) => ({
//         ...prev,
//         [spec.id]: {
//           ...(prev[spec.id] || {
//             selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
//           }),
//           showCustomInput: show,
//           customValue: show ? prev[spec.id]?.customValue || "" : "",
//         },
//       }))

//       if (!show && value) {
//         handleRFQSpecificationChange(spec.id, value)
//       }
//     }

//     // Get available units for this specification
//     const getSpecUnits = () => {
//       if (spec.selectedUnits && spec.selectedUnits.length > 0) {
//         return spec.selectedUnits
//       } else if (Array.isArray(spec.unit) && spec.unit.length > 0) {
//         return spec.unit
//       } else if (typeof spec.unit === "string" && spec.unit) {
//         return [spec.unit]
//       } else if (Array.isArray(spec.units) && spec.units.length > 0) {
//         return spec.units
//       }
//       return ["MM"] // Default fallback
//     }

//     const specUnits = getSpecUnits()

//     switch (spec.type) {
//       case "TEXT":
//         // If the specification has a unit, display it next to the input with a dropdown
//         if (hasDimension) {
//           // Check if this is likely a dimension specification (like Board Size)
//           const isDimensionSpec =
//             spec.name.toLowerCase().includes("size") ||
//             spec.name.toLowerCase().includes("dimension") ||
//             spec.name.toLowerCase().includes("board")

//           if (isDimensionSpec) {
//             return (
//               <div>
//                 <div className="flex items-center space-x-2">
//                   <Input
//                     id={`spec-${spec.id}`}
//                     value={spec.value as string}
//                     onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
//                     placeholder={`Enter ${spec.name} (e.g., 10 x 10)`}
//                     className="flex-1"
//                   />
//                   <Select
//                     value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
//                     onValueChange={handleUnitChange}
//                   >
//                     <SelectTrigger className="w-[120px]">
//                       <SelectValue placeholder="Unit" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {specUnits.map((unit) => (
//                         <SelectItem key={unit} value={unit}>
//                           {unit}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 {spec.value && spec.value !== "" && (
//                   <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                     <p className="font-medium mb-1">Conversion:</p>
//                     {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
//                   </div>
//                 )}
//                 {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//               </div>
//             )
//           } else {
//             // Regular dimension input (not width x height)
//             return (
//               <div>
//                 <div className="flex items-center space-x-2">
//                   <Input
//                     id={`spec-${spec.id}`}
//                     value={spec.value as string}
//                     onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
//                     placeholder={`Enter ${spec.name}`}
//                     className="flex-1"
//                   />
//                   <Select
//                     value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
//                     onValueChange={handleUnitChange}
//                   >
//                     <SelectTrigger className="w-[120px]">
//                       <SelectValue placeholder="Unit" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {specUnits.map((unit) => (
//                         <SelectItem key={unit} value={unit}>
//                           {unit}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 {spec.value && spec.value !== "" && (
//                   <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                     <p className="font-medium mb-1">Conversion:</p>
//                     {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
//                   </div>
//                 )}
//                 {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//               </div>
//             )
//           }
//         }

//         return (
//           <div>
//             <Input
//               id={`spec-${spec.id}`}
//               value={spec.value as string}
//               onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
//               placeholder={`Enter ${spec.name}`}
//             />
//             {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//           </div>
//         )
//       case "DROPDOWN":
//       case "SELECT":
//         // Parse options if they exist
//         let options: string[] = []
//         try {
//           if (spec.options) {
//             options = JSON.parse(spec.options)
//           } else if (spec.suggestions && Array.isArray(spec.suggestions)) {
//             options = spec.suggestions
//           }
//         } catch (e) {
//           console.error("Error parsing options for specification:", spec.id, e)
//         }

//         // Add this line after parsing options to prioritize layer options
//         options = prioritizeLayerOptions(options)

//         // Check if this specification allows custom input
//         const allowCustom = spec.allowCustom !== undefined ? spec.allowCustom : true

//         // If the specification has a unit, display it next to the dropdown with a unit dropdown
//         if (hasDimension) {
//           return (
//             <div className="space-y-2">
//               <div className="flex items-center space-x-2">
//                 <div className="flex-1">
//                   <Select
//                     value={spec.value as string}
//                     onValueChange={(value) => {
//                       if (value === "custom") {
//                         handleToggleCustomInput(true)
//                         // Don't update the spec value yet, wait for custom input
//                       } else {
//                         handleToggleCustomInput(false, value)
//                       }
//                     }}
//                   >
//                     <SelectTrigger>
//                       <SelectValue placeholder={`Select ${spec.name}`} />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="default">Select an option</SelectItem>
//                       {options.map((option, index) => (
//                         <SelectItem key={index} value={option}>
//                           {option}
//                         </SelectItem>
//                       ))}
//                       {allowCustom && <SelectItem value="custom">Other (specify)</SelectItem>}
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 <Select
//                   value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
//                   onValueChange={handleUnitChange}
//                 >
//                   <SelectTrigger className="w-[120px]">
//                     <SelectValue placeholder="Unit" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {specUnits.map((unit) => (
//                       <SelectItem key={unit} value={unit}>
//                         {unit}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>
//               {spec.value && spec.value !== "" && spec.value !== "default" && spec.value !== "custom" && (
//                 <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                   <p className="font-medium mb-1">Conversion:</p>
//                   {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
//                 </div>
//               )}
//               {allowCustom && specState.showCustomInput && (
//                 <div className="mt-2 flex items-center space-x-2">
//                   <Input
//                     placeholder="Enter custom value"
//                     value={specState.customValue}
//                     onChange={(e) => {
//                       const newValue = e.target.value
//                       handleCustomValueChange(newValue)
//                     }}
//                     className="border-green-300 focus:border-green-500 flex-1"
//                   />
//                   <Select
//                     value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
//                     onValueChange={handleUnitChange}
//                   >
//                     <SelectTrigger className="w-[120px]">
//                       <SelectValue placeholder="Unit" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {specUnits.map((unit) => (
//                         <SelectItem key={unit} value={unit}>
//                           {unit}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>
//               )}
//               {allowCustom && specState.showCustomInput && specState.customValue && (
//                 <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                   <p className="font-medium mb-1">Conversion:</p>
//                   {generateConversionText(specState.customValue, specState.selectedUnit || "MM")}
//                 </div>
//               )}
//               {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//             </div>
//           )
//         }

//         return (
//           <div className="space-y-2">
//             <Select
//               value={spec.value as string}
//               onValueChange={(value) => {
//                 if (value === "custom") {
//                   handleToggleCustomInput(true)
//                   // Don't update the spec value yet, wait for custom input
//                 } else {
//                   handleToggleCustomInput(false, value)
//                 }
//               }}
//             >
//               <SelectTrigger>
//                 <SelectValue placeholder={`Select ${spec.name}`} />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="default">Select an option</SelectItem>
//                 {options.map((option, index) => (
//                   <SelectItem key={index} value={option}>
//                     {option}
//                   </SelectItem>
//                 ))}
//                 {allowCustom && <SelectItem value="custom">Other (specify)</SelectItem>}
//               </SelectContent>
//             </Select>
//             {allowCustom && specState.showCustomInput && (
//               <div className="mt-2">
//                 <Input
//                   placeholder="Enter custom value"
//                   value={specState.customValue}
//                   onChange={(e) => {
//                     const newValue = e.target.value
//                     handleCustomValueChange(newValue)
//                   }}
//                   className="border-green-300 focus:border-green-500"
//                 />
//               </div>
//             )}
//             {allowCustom && specState.showCustomInput && specState.customValue && (
//               <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                 <p className="font-medium mb-1">Conversion:</p>
//                 {generateConversionText(specState.customValue, specState.selectedUnit || "MM")}
//               </div>
//             )}
//             {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//           </div>
//         )
//       case "CHECKBOX":
//         return (
//           <div className="flex items-center space-x-2">
//             <Checkbox
//               id={`spec-${spec.id}`}
//               checked={spec.value as boolean}
//               onCheckedChange={(checked) => handleRFQSpecificationChange(spec.id, checked)}
//             />
//             <Label htmlFor={`spec-${spec.id}`} className="text-sm">
//               {spec.name}
//             </Label>
//             {formErrors[spec.id] && <p className="text-red-500 text-xs ml-2">{formErrors[spec.id]}</p>}
//           </div>
//         )
//       default:
//         return null
//     }
//   }

//   // Replace the renderSpecification function with this updated version
//   const renderSpecification = (spec: RFQSpecification) => {
//     // Check if this specification has subspecifications
//     const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

//     if (!hasSubSpecs) {
//       // For specifications without subspecifications, render normally
//       return (
//         <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
//           <div className="flex flex-wrap gap-4">
//             <div className="flex-1 min-w-[250px]">
//               {spec.type === "CHECKBOX" ? (
//                 renderSpecificationInput(spec)
//               ) : (
//                 <>
//                   <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
//                     {spec.name}
//                     {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                   </Label>
//                   {renderSpecificationInput(spec)}
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       )
//     } else {
//       // For specifications with subspecifications, render the main spec normally
//       return (
//         <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
//           <div className="flex flex-wrap gap-4">
//             <div className="flex-1 min-w-[250px]">
//               {spec.type === "CHECKBOX" ? (
//                 renderSpecificationInput(spec)
//               ) : (
//                 <>
//                   <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
//                     {spec.name}
//                     {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                   </Label>
//                   {renderSpecificationInput(spec)}
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       )
//     }
//   }

//   // Add this function to render all specifications including subspecifications
//   const renderAllSpecifications = (specs: RFQSpecification[]) => {
//     return specs.map((spec) => {
//       // Check if this specification has subspecifications
//       const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

//       if (!hasSubSpecs) {
//         // For specifications without subspecifications, render normally
//         return (
//           <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
//             <div className="flex flex-wrap gap-4">
//               <div className="flex-1 min-w-[250px]">
//                 {spec.type === "CHECKBOX" ? (
//                   renderSpecificationInput(spec)
//                 ) : (
//                   <>
//                     <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
//                       {spec.name}
//                       {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                     </Label>
//                     {renderSpecificationInput(spec)}
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>
//         )
//       } else {
//         // For specifications with subspecifications, display them directly without accordion
//         return (
//           <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
//             <div className="flex flex-wrap gap-4">
//               <div className="flex-1 min-w-[250px]">
//                 {spec.type === "CHECKBOX" ? (
//                   renderSpecificationInput(spec)
//                 ) : (
//                   <>
//                     <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
//                       {spec.name}
//                       {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                     </Label>
//                     {renderSpecificationInput(spec)}
//                   </>
//                 )}
//               </div>
//             </div>

//             {/* Render subspecifications directly without accordion */}
//             <div className=" mt-3">
//               {spec.subSpecifications.map((subSpec) => (
//                 <div key={subSpec.id} className="bg-gray-50 p-3 rounded-md mb-2">
//                   <Label htmlFor={`spec-${subSpec.id}`} className="font-medium text-sm mb-2 block">
//                     {subSpec.name}
//                     {subSpec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                   </Label>
//                   {renderSpecificationInput(subSpec)}
//                 </div>
//               ))}
//             </div>
//           </div>
//         )
//       }
//     })
//   }

//   // Function to sort specifications by priority
//   function sortSpecifications(specs: RFQSpecification[]): RFQSpecification[] {
//     return [...specs].sort((a, b) => {
//       const priorityA = a.priority || 0
//       const priorityB = b.priority || 0

//       // Sort by priority (prioritize 1-4, then sort the rest)
//       if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
//         return priorityA - priorityB
//       } else if (priorityA >= 1 && priorityA <= 4) {
//         return -1
//       } else if (priorityB >= 1 && priorityB <= 4) {
//         return 1
//       } else {
//         return priorityA - priorityB
//       }
//     })
//   }

//   // Function to get all checkbox specifications (including those with subspecifications)
//   const getAllCheckboxSpecifications = () => {
//     // Get top-level checkbox specifications
//     const topLevelCheckboxes = rfq.rfqSpecifications.filter((spec) => !spec.parentId && spec.type === "CHECKBOX")

//     // Get specifications with subspecifications that include checkboxes
//     const specsWithCheckboxSubspecs = rfq.rfqSpecifications.filter(
//       (spec) =>
//         !spec.parentId &&
//         spec.type !== "CHECKBOX" &&
//         spec.subSpecifications &&
//         spec.subSpecifications.some((subSpec) => subSpec.type === "CHECKBOX"),
//     )

//     return sortSpecifications([...topLevelCheckboxes, ...specsWithCheckboxSubspecs])
//   }

//   return (
//     <PublicLayout>
//       <div className="min-h-screen ">
//         <div className="min-h-screen w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
//           <div className="mt-32 ">
//             <section className="w-full max-w-[1300px] mx-auto rounded-lg shadow-xl overflow-hidden mt-10  border  border-gray-200b">
//               <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6  text-black">
//                 <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0 mt-5">Request for Quote</h1>
//                 <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left ">
//                   <div className="flex items-center bg-white/20 rounded-full px-3 py-1 ">
//                     <Phone className="h-4 w-4 mr-2 mt-5" />
//                     <span className="text-sm mt-5">(408) 943-8760</span>
//                   </div>
//                   <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
//                     <Mail className="h-4 mt-5 w-4 mr-2" />
//                     <a href="mailto:sales@networkpcb.com" className="hover:underline mt-5 text-sm">
//                       sales@networkpcb.com
//                     </a>
//                   </div>
//                 </div>
//               </div>

//               <AnimatePresence>
//                 {!isSubmitted ? (
//                   <motion.div
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: 1 }}
//                     exit={{ opacity: 0 }}
//                     className="p-4 sm:p-6"
//                   >
//                     <Card className="w-full p-2 sm:p-6 shadow-md  border-t-green-700 border-t-2">
//                       <CardContent className="p-4 sm:p-6">
//                         <form
//                           onSubmit={(e) => {
//                             e.preventDefault()
//                             handleSubmit()
//                           }}
//                           className="space-y-6 "
//                         >
//                           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
//                             <div className="space-y-2">
//                               <Label htmlFor="name">
//                                 Name <span className="text-red-600 ml-1 text-base">*</span>
//                               </Label>
//                               <Input
//                                 id="name"
//                                 name="name"
//                                 placeholder="Enter your name"
//                                 onChange={handleInputChange}
//                                 required
//                                 pattern="[A-Za-z ]+"
//                                 title="Please enter only alphabetic characters"
//                               />
//                               {formErrors.name && <p className="text-red-500 text-xs">{formErrors.name}</p>}
//                             </div>
//                             <div className="space-y-2">
//                               <Label htmlFor="email">
//                                 Email <span className="text-red-600 ml-1 text-base">*</span>
//                               </Label>
//                               <Input
//                                 id="email"
//                                 name="email"
//                                 type="email"
//                                 placeholder="Enter your email"
//                                 onChange={handleInputChange}
//                                 required
//                               />
//                               {formErrors.email && <p className="text-red-500 text-xs">{formErrors.email}</p>}
//                             </div>
//                             <div className="space-y-2">
//                               <Label htmlFor="company">Company</Label>
//                               <Input
//                                 id="company"
//                                 name="company"
//                                 placeholder="Enter your company name"
//                                 onChange={handleInputChange}
//                               />
//                             </div>
//                             <div className="space-y-2">
//                               <Label htmlFor="mobile">Contact Number</Label>
//                               <Input
//                                 id="mobile"
//                                 name="mobile"
//                                 type="tel"
//                                 placeholder="Enter your contact number"
//                                 onChange={handleInputChange}
//                               />
//                             </div>
//                             <div className="space-y-2">
//                               <Label htmlFor="address">Address</Label>
//                               <Input
//                                 id="address"
//                                 name="address"
//                                 placeholder="Enter your address"
//                                 onChange={handleInputChange}
//                               />
//                             </div>
//                           </div>

//                           <div className="space-y-2">
//                             <Label htmlFor="projectName">Project Name</Label>
//                             <Input
//                               id="projectName"
//                               name="projectName"
//                               placeholder="Enter the project name"
//                               onChange={handleInputChange}
//                             />
//                           </div>

//                           <div className="space-y-2">
//                             <Label htmlFor="quantity">Quantity</Label>
//                             <Input
//                               id="quantity"
//                               name="quantity"
//                               placeholder="Enter the quantity"
//                               onChange={handleInputChange}
//                             />
//                           </div>

//                           <div className="space-y-2 ">
//                             <Label className="font-medium">Service Type (Check all that apply)</Label>

//                             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                               {serviceTypes && serviceTypes.length > 0 ? (
//                                 [0, 1, 2].map((columnIndex) => (
//                                   <div key={columnIndex} className="space-y-2">
//                                     {serviceTypes.slice(columnIndex * 2, columnIndex * 2 + 2).map((type) => (
//                                       <div key={type.id} className="flex items-center space-x-2">
//                                         <Checkbox
//                                           id={type.id}
//                                           name="services"
//                                           value={type.id}
//                                           checked={rfq.services?.some((service) => service.id === type.id) ?? false}
//                                           onCheckedChange={(checked) => {
//                                             handleCheckboxChange({
//                                               target: { name: "services", checked: checked as boolean, value: type.id },
//                                             } as React.ChangeEvent<HTMLInputElement>)
//                                           }}
//                                         />
//                                         <Label htmlFor={type.id} className="text-sm">
//                                           {type.name}
//                                         </Label>
//                                       </div>
//                                     ))}
//                                   </div>
//                                 ))
//                               ) : (
//                                 <p>No service types available</p>
//                               )}
//                             </div>
//                           </div>

//                           <div className="space-y-2">
//                             <Accordion type="single" collapsible className="w-full">
//                               <AccordionItem value="specifications">
//                                 <AccordionTrigger className="font-medium">
//                                   Add Board Specifications (optional)
//                                 </AccordionTrigger>
//                                 <AccordionContent>
//                                   {rfq.rfqSpecifications.length > 0 ? (
//                                     <div className="space-y-6">
//                                       {/* Section 1: All Non-Checkbox Specifications */}
//                                       <div className="">
//                                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                           {renderAllSpecifications(
//                                             sortSpecifications(
//                                               rfq.rfqSpecifications.filter(
//                                                 (spec) => !spec.parentId && spec.type !== "CHECKBOX",
//                                               ),
//                                             ),
//                                           )}
//                                         </div>
//                                       </div>

//                                       {/* Section 2: All Checkbox Specifications */}
//                                       <div className="">
//                                         <h3 className="text-sm font-medium mb-3">Additional Options</h3>
//                                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                           {sortSpecifications(
//                                             rfq.rfqSpecifications.filter(
//                                               (spec) => !spec.parentId && spec.type === "CHECKBOX",
//                                             ),
//                                           ).map((spec) => renderSpecification(spec))}
//                                         </div>
//                                       </div>
//                                     </div>
//                                   ) : (
//                                     <p className="text-gray-500 py-2">No specifications available</p>
//                                   )}
//                                 </AccordionContent>
//                               </AccordionItem>
//                             </Accordion>
//                           </div>

//                           <div className="space-y-2">
//                             <Label htmlFor="description">Description</Label>
//                             <Textarea
//                               id="description"
//                               name="description"
//                               placeholder="Enter description "
//                               rows={4}
//                               onChange={handleInputChange}
//                             />
//                           </div>

//                           <div className="relative">
//                             <Label htmlFor="file-upload" className="block mb-2 text-sm font-medium text-gray-700">
//                               Upload Files
//                             </Label>
//                             <input
//                               type="file"
//                               id="file-upload"
//                               onChange={(e) => {
//                                 handleFileChange(e)
//                                 setFileInfoOpen(true) // Open accordion when files are selected
//                               }}
//                               multiple
//                               className="hidden"
//                             />
//                             <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
//                               <label
//                                 htmlFor="file-upload"
//                                 className="cursor-pointer flex items-center px-4 py-2 bg-white rounded-md border-2 text-sm font-semibold hover:bg-blue-50 transition-colors"
//                                 onClick={() => setFileInfoOpen(true)} // Open accordion when button is clicked
//                               >
//                                 Choose File
//                               </label>
//                               <span className="text-sm text-gray-600 sm:mt-0 mt-2 break-words">
//                                 {selectedFiles.length > 0
//                                   ? selectedFiles.map((file) => file.name).join(", ")
//                                   : "No file chosen"}
//                               </span>
//                             </div>
//                           </div>

//                           <Accordion
//                             type="single"
//                             collapsible
//                             className="w-full mt-4"
//                             value={fileInfoOpen ? "file-info" : ""}
//                             onValueChange={(value) => setFileInfoOpen(value === "file-info")}
//                           >
//                             <AccordionItem value="file-info">
//                               <AccordionTrigger className="text-sm text-green-800 font-medium">
//                                 Accepted files and upload guidelines
//                               </AccordionTrigger>
//                               <AccordionContent>
//                                 <div className="border border-green-200 rounded-md p-4">
//                                   <p className="text-[12px] text-green-700 mb-2">
//                                     {`zip or rar format with BOM/P&P files; XLSX, DOC, CSV, PDF, TXT, CAD/CAM files ["zip", "rar", "xls", "xlsx", "doc", "docx", "csv", "pdf", "txt",
//       "sch", "schdoc", "brd", "pcb", "pcbdoc", "dsn", "prjpcb",
//       "dxf", "dwg", "step", "stp", "iges", "igs",  "schdoc", "brd", "pcb", "pcbdoc", "dsn", "prjpcb",
//       "dxf", "dwg", "step", "stp", "iges", "igs",
//       "gbr", "ger", "gbl", "gtl", "gbs", "gts", "gbo", "gto", "gm1", "gko",
//       "drl", "xln", "ncl", "ncl",
//       "pos", "bom",
//       "fab", "asm",
//       "tgz", "tar.gz", "xmlz",
//       "sim", "net", "specctra",
//       "cam", "job",
//       "lbr", "prt",
//       "jpg", "jpeg", "png",
//       "hpgl", "asc" , "svg"]`}
//                                   </p>

//                                   <ul className="text-sm text-green-700 list-disc list-inside space-y-1">
//                                     <li>Zip files within Zip files are not accepted and will be rejected.</li>
//                                     <li>Maximum file size: 200MB per file, 1000MB total per upload session.</li>
//                                     <li>Nested archives are limited to one level deep.</li>
//                                     <li>BOM and P&P files must be included within zip or rar archives.</li>
//                                   </ul>
//                                 </div>
//                               </AccordionContent>
//                             </AccordionItem>
//                           </Accordion>

//                           {selectedFiles.length > 0 && (
//                             <div className="mt-4">
//                               <h4 className="text-sm font-medium mb-2">Selected Files:</h4>
//                               <ul className="space-y-2">
//                                 {selectedFiles.map((file, index) => (
//                                   <li
//                                     key={index}
//                                     className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded"
//                                   >
//                                     <span className="truncate flex-grow">{file.name}</span>
//                                     <div className="flex items-center space-x-2">
//                                       <Button
//                                         type="button"
//                                         variant="ghost"
//                                         size="icon"
//                                         onClick={() => downloadFile(file)}
//                                         className="h-8 w-8"
//                                       >
//                                         <FaDownload size={16} />
//                                         <span className="sr-only">Download</span>
//                                       </Button>
//                                       <Button
//                                         type="button"
//                                         variant="ghost"
//                                         size="icon"
//                                         onClick={() => removeFile(index)}
//                                         className="h-8 w-8 text-red-500 hover:text-red-700"
//                                       >
//                                         <span className="sr-only">Remove</span>×
//                                       </Button>
//                                     </div>
//                                   </li>
//                                 ))}
//                               </ul>
//                             </div>
//                           )}

//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="terms"
//                               checked={terms}
//                               onCheckedChange={(checked) => {
//                                 handleCheckboxChange({
//                                   target: { name: "terms", checked: checked as boolean },
//                                 } as React.ChangeEvent<HTMLInputElement>)
//                               }}
//                             />
//                             <Label htmlFor="terms" className="text-sm">
//                               I accept the{" "}
//                               <a href="/terms-conditions" className="text-blue-600 underline">
//                                 Terms & Conditions
//                               </a>
//                             </Label>
//                           </div>
//                           {!terms && formErrors.terms && <p className="text-red-500 text-xs">{formErrors.terms}</p>}

//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="newsletter"
//                               checked={rfq.newsletter || false}
//                               onCheckedChange={(checked) => {
//                                 setRfq((prev) => ({ ...prev, newsletter: checked as boolean }))
//                               }}
//                             />
//                             <Label htmlFor="newsletter" className="text-sm">
//                               Subscribe to NPCB Newsletter
//                             </Label>
//                           </div>

//                           {userFriendlyError && (
//                             <div
//                               className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
//                               role="alert"
//                             >
//                               <strong className="font-bold">Error: </strong>
//                               <span className="block sm:inline">{userFriendlyError}</span>
//                             </div>
//                           )}

//                           {submissionError && <div className="text-red-500 text-sm mb-4">{submissionError}</div>}

//                           <div className="flex justify-center sm:justify-end">
//                             <Button
//                               type="submit"
//                               className="w-full sm:w-auto px-8 bg-black  text-white"
//                               disabled={isSubmitting}
//                             >
//                               {isSubmitting ? "Submitting..." : "Submit RFQ"}
//                             </Button>
//                           </div>
//                         </form>
//                       </CardContent>
//                     </Card>
//                   </motion.div>
//                 ) : (
//                   <motion.div
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0 }}
//                     className="p-8 max-w-md mx-auto"
//                   >
//                     <div className="bg-white rounded-lg shadow-xl p-6 border-t-4 border-t-green-500">
//                       <div className="flex flex-col items-center text-center">
//                         <div className="rounded-full bg-green-100 p-3 mb-4">
//                           <CheckCircle className="text-green-500 h-12 w-12" />
//                         </div>
//                         <h2 className="text-2xl font-bold text-green-700 mb-2">Request Submitted Successfully!</h2>
//                         <p className="text-gray-600 mb-6">
//                           Thank you for your RFQ submission. Our team will review your request and get back to you
//                           shortly.
//                         </p>

//                         <div className="bg-gray-50 w-full p-4 rounded-md mb-6 border border-gray-200">
//                           <div className="text-left">
//                             <p className="text-sm text-gray-500 mb-1">Reference Number:</p>
//                             <p className="font-medium">{rfq.id || "RFQ-" + new Date().getTime()}</p>

//                             <p className="text-sm text-gray-500 mt-3 mb-1">Submitted On:</p>
//                             <p className="font-medium">{new Date().toLocaleString()}</p>
//                           </div>
//                         </div>

//                         <div className="flex flex-col sm:flex-row gap-4 w-full">
//                           <Button onClick={() => setIsSubmitted(false)} variant="outline" className="flex-1">
//                             Submit Another Request
//                           </Button>
//                           <Button onClick={() => router.push("/")} className="flex-1 bg-blue-600 hover:bg-blue-700">
//                             Return to Home
//                           </Button>
//                         </div>
//                       </div>
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </section>
//           </div>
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

// // At the top of the file, add the import for the convert-units library
// import convert from "convert-units"

// interface ServiceType {
//   id: string
//   name: string
// }

// interface RFQSpecification {
//   allowedUnits: string[] | undefined
//   units: any
//   id: string
//   name: string
//   slug: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
//   isRequired: boolean
//   isActive: boolean
//   serviceId: string | null
//   createdAt: string
//   updatedAt: string
//   unit: string[] | string | null
//   partNumber: string | null
//   layers: string | null
//   options: string | null
//   suggestions?: string[]
//   value: string | number | boolean
//   allowCustom?: boolean
//   selectedUnits?: string[] // For UI purposes
//   priority?: number // Add priority field
//   specificationGroupId?: string
//   specificationGroupName?: string
//   hasDimension?: boolean
//   parentId?: string
//   hasSubSpecification?: boolean
//   subSpecifications?: RFQSpecification[]
//   level?: number // For tracking nesting level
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
//     newsletter: false,
//   })
//   const [submissionError, setSubmissionError] = useState<string | null>(null)
//   const [userFriendlyError, setUserFriendlyError] = useState<string | null>(null)

//   const [terms, setTerms] = useState(false)
//   const [serviceTypes, setServiceTypes] = useState<ServiceType[]>([])
//   const [selectedFiles, setSelectedFiles] = useState<File[]>([])
//   const [showSpecifications, setShowSpecifications] = useState(false)
//   const [availableUnits, setAvailableUnits] = useState<string[]>(["MM", "CM", "INCH"]) // Default units

//   // Add these state variables at the component level, near the other useState declarations:
//   const [customInputStates, setCustomInputStates] = useState<
//     Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }>
//   >({})
//   const [fileInfoOpen, setFileInfoOpen] = useState(false)

//   // Store the initial specifications to use when resetting the form
//   const [initialSpecifications, setInitialSpecifications] = useState<RFQSpecification[]>([])

//   // Function to reset the form to its initial state
//   const resetForm = () => {
//     setRfq({
//       id: "",
//       name: "",
//       customerId: null,
//       createdAt: "",
//       projectName: "",
//       company: "",
//       mobile: "",
//       email: "",
//       address: "",
//       description: "",
//       quantity: "",
//       updatedAt: "",
//       deletedAt: null,
//       createdBy: null,
//       status: "PENDING",
//       isArchived: false,
//       services: [],
//       rfqSpecifications:
//         initialSpecifications.length > 0
//           ? JSON.parse(JSON.stringify(initialSpecifications)) // Deep clone to avoid reference issues
//           : [],
//       files: [],
//       newsletter: false,
//     })
//     setTerms(false)
//     setSelectedFiles([])
//     setCustomInputStates({})
//     setFormErrors({})
//     setSubmissionError(null)
//     setUserFriendlyError(null)
//     setIsSubmitted(false)
//     setIsSubmitting(false) // Make sure submission state is reset
//     setError(null) // Reset any error state
//   }

//   // Add this function at the beginning of the component to ensure state is properly initialized for all specs including subspecifications
//   useEffect(() => {
//     // Initialize state for all specifications and subspecifications
//     const initializeSpecStates = (specs: RFQSpecification[]) => {
//       const newStates: Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }> = {}

//       // Process each specification
//       specs.forEach((spec) => {
//         // Initialize state for this specification
//         newStates[spec.id] = {
//           showCustomInput: false,
//           customValue: "",
//           selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
//         }

//         // Recursively process subspecifications
//         if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//           spec.subSpecifications.forEach((subSpec) => {
//             // Initialize state for this subspecification
//             newStates[subSpec.id] = {
//               showCustomInput: false,
//               customValue: "",
//               selectedUnit: subSpec.selectedUnits && subSpec.selectedUnits.length > 0 ? subSpec.selectedUnits[0] : "MM",
//             }

//             // If this subspecification has its own subspecifications, process them too
//             if (subSpec.subSpecifications && subSpec.subSpecifications.length > 0) {
//               initializeSpecStates(subSpec.subSpecifications)
//             }
//           })
//         }
//       })

//       // Update the state with all initialized values
//       setCustomInputStates((prev) => ({
//         ...prev,
//         ...newStates,
//       }))
//     }

//     // Call the function whenever rfq.rfqSpecifications changes
//     if (rfq.rfqSpecifications.length > 0) {
//       initializeSpecStates(rfq.rfqSpecifications)
//     }
//   }, [rfq.rfqSpecifications])

//   // Replace the parseDimensions function with this improved version that handles all cases consistently
//   const parseDimensions = (value: string) => {
//     if (!value || typeof value !== "string") return { isDimension: false, value: 0 }

//     // Try to parse dimensions in various formats: "width x height", "width*height", "widthxheight"
//     // This regex handles formats with or without spaces around the separator
//     const dimensionMatch = value.match(/^\s*(\d+(?:\.\d+)?)\s*(?:x|×|\*)\s*(\d+(?:\.\d+)?)\s*$/i)

//     if (dimensionMatch) {
//       return {
//         isDimension: true,
//         width: Number.parseFloat(dimensionMatch[1]),
//         height: Number.parseFloat(dimensionMatch[2]),
//       }
//     }

//     return {
//       isDimension: false,
//       value: isNaN(Number(value)) ? 0 : Number(value),
//     }
//   }

//   // Add this utility function for unit conversions using the library
//   const convertUnit = (value: number, fromUnit: string, toUnit: string): string => {
//     try {
//       // Map our unit names to the library's unit names
//       const unitMap: Record<string, string> = {
//         MM: "mm",
//         CM: "cm",
//         INCH: "in",
//       }

//       // Convert using the library
//       const result = convert(value)
//         .from((unitMap[fromUnit] as convert.Unit) || "mm")
//         .to((unitMap[toUnit] as convert.Unit) || "mm")
//       return result.toFixed(2)
//     } catch (error) {
//       console.error("Error converting units:", error)
//       return "0.00" // Return a default value if conversion fails
//     }
//   }

//   // Add this function to generate conversion text for dimensions
//   const generateConversionText = (value: string, selectedUnit: string) => {
//     const dimensions = parseDimensions(value)

//     if (dimensions.isDimension) {
//       const { width, height } = dimensions
//       return (
//         <ul className="space-y-1">
//           {selectedUnit === "MM" && (
//             <>
//               <li>{`${width} × ${height} mm = ${convertUnit(width || 0, "MM", "CM")} × ${convertUnit(height || 0, "MM", "CM")} cm`}</li>
//               <li>{`${width} × ${height} mm = ${convertUnit(width || 0, "MM", "INCH")} × ${convertUnit(height || 0, "MM", "INCH")} inches`}</li>
//             </>
//           )}
//           {selectedUnit === "CM" && (
//             <>
//               <li>{`${width} × ${height} cm = ${convertUnit(width || 0, "CM", "MM")} × ${convertUnit(height || 0, "CM", "MM")} mm`}</li>
//               <li>{`${width} × ${height} cm = ${convertUnit(width || 0, "CM", "INCH")} × ${convertUnit(height || 0, "CM", "INCH")} inches`}</li>
//             </>
//           )}
//           {selectedUnit === "INCH" && (
//             <>
//               <li>{`${width} × ${height} inches = ${convertUnit(width || 0, "INCH", "MM")} × ${convertUnit(height || 0, "INCH", "MM")} mm`}</li>
//               <li>{`${width} × ${height} inches = ${convertUnit(width || 0, "INCH", "CM")} × ${convertUnit(height || 0, "INCH", "CM")} cm`}</li>
//             </>
//           )}
//         </ul>
//       )
//     } else {
//       // If not in width x height format, show regular conversions
//       const numValue = Number(value)
//       return (
//         <ul className="space-y-1">
//           {selectedUnit === "MM" && (
//             <>
//               <li>{`${value} mm = ${convertUnit(numValue, "MM", "CM")} cm`}</li>
//               <li>{`${value} mm = ${convertUnit(numValue, "MM", "INCH")} inches`}</li>
//             </>
//           )}
//           {selectedUnit === "CM" && (
//             <>
//               <li>{`${value} cm = ${convertUnit(numValue, "CM", "MM")} mm`}</li>
//               <li>{`${value} cm = ${convertUnit(numValue, "CM", "INCH")} inches`}</li>
//             </>
//           )}
//           {selectedUnit === "INCH" && (
//             <>
//               <li>{`${value} inches = ${convertUnit(numValue, "INCH", "MM")} mm`}</li>
//               <li>{`${value} inches = ${convertUnit(numValue, "INCH", "CM")} cm`}</li>
//             </>
//           )}
//         </ul>
//       )
//     }
//   }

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

//   // Fetch available units
//   useEffect(() => {
//     const fetchUnits = async () => {
//       try {
//         const response = await fetch("https://server.networkpcb.com/specifications/units")
//         if (response.ok) {
//           const data = await response.json()
//           if (Array.isArray(data.data) && data.data.length > 0) {
//             setAvailableUnits(data.data)
//           }
//         }
//       } catch (error) {
//         console.error("Error fetching units:", error)
//         // Keep default units if fetch fails
//       }
//     }

//     fetchUnits()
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
//           // Filter out inactive specifications
//           const activeSpecifications = result.data.filter((spec: RFQSpecification) => spec.isActive)

//           // Process specifications to handle nested subspecifications
//           const processedSpecs = processSpecifications(activeSpecifications)

//           console.log("Processed specifications:", processedSpecs)

//           // Store the initial specifications for form reset
//           setInitialSpecifications(JSON.parse(JSON.stringify(processedSpecs)))

//           setRfq((prev) => ({
//             ...prev,
//             rfqSpecifications: processedSpecs,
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

//   // Function to process specifications and handle nested subspecifications
//   const processSpecifications = (specs: RFQSpecification[]): RFQSpecification[] => {
//     // First, map specifications to add necessary properties
//     const mappedSpecs = specs.map((spec: RFQSpecification) => {
//       // Parse the unit into an array if it exists
//       let selectedUnits: string[] = []
//       if (spec.unit) {
//         if (Array.isArray(spec.unit)) {
//           selectedUnits = [...spec.unit]
//         } else if (typeof spec.unit === "string") {
//           selectedUnits = spec.unit.split(",")
//         } else {
//           selectedUnits = [String(spec.unit)]
//         }
//       }

//       // If units are available from the API response, use them
//       if (Array.isArray(spec.units) && spec.units.length > 0) {
//         selectedUnits = [...spec.units]
//       }

//       // If allowedUnits are available, use them
//       if (spec.allowedUnits && Array.isArray(spec.allowedUnits) && spec.allowedUnits.length > 0) {
//         selectedUnits = [...spec.allowedUnits]
//       }

//       return {
//         ...spec,
//         value: spec.type === "DROPDOWN" || spec.type === "SELECT" ? "" : spec.type === "CHECKBOX" ? false : "",
//         suggestions: Array.isArray(spec.suggestions) ? spec.suggestions : [],
//         selectedUnits,
//         priority: spec.priority || 0,
//         level: 0, // Initialize level to 0 for all specs
//       }
//     })

//     // Create a map for quick lookup
//     const specMap = new Map<string, RFQSpecification>()
//     mappedSpecs.forEach((spec) => {
//       specMap.set(spec.id, spec)
//     })

//     // Process subspecifications and set levels
//     const processSubSpecs = (specs: RFQSpecification[], level: number) => {
//       specs.forEach((spec) => {
//         // Set the level for this specification
//         spec.level = level

//         // Process subspecifications if they exist
//         if (spec.subSpecifications && Array.isArray(spec.subSpecifications) && spec.subSpecifications.length > 0) {
//           // Map each subspecification to ensure it has the necessary properties
//           spec.subSpecifications = spec.subSpecifications.map((subSpec) => {
//             // If subSpec is just an ID string, get the full object from the map
//             if (typeof subSpec === "string") {
//               const fullSubSpec = specMap.get(subSpec)
//               if (fullSubSpec) {
//                 return {
//                   ...fullSubSpec,
//                   level: level + 1,
//                   value:
//                     fullSubSpec.type === "DROPDOWN" || fullSubSpec.type === "SELECT"
//                       ? ""
//                       : fullSubSpec.type === "CHECKBOX"
//                         ? false
//                         : "",
//                 }
//               }
//               // If not found, return a minimal object
//               return {
//                 id: subSpec,
//                 name: subSpec,
//                 type: "TEXT",
//                 isRequired: false,
//                 isActive: true,
//                 value: "",
//                 level: level + 1,
//               } as unknown as RFQSpecification
//             }

//             // If it's already an object, ensure it has the necessary properties
//             return {
//               ...subSpec,
//               level: level + 1,
//               value:
//                 subSpec.type === "DROPDOWN" || subSpec.type === "SELECT"
//                   ? ""
//                   : subSpec.type === "CHECKBOX"
//                     ? false
//                     : "",
//               suggestions: Array.isArray(subSpec.suggestions) ? subSpec.suggestions : [],
//               selectedUnits: subSpec.allowedUnits || subSpec.selectedUnits || [],
//             }
//           })

//           // Recursively process the next level of subspecifications
//           processSubSpecs(spec.subSpecifications, level + 1)
//         }
//       })
//     }

//     // Start processing from the top level (level 0)
//     processSubSpecs(mappedSpecs, 0)

//     // Sort specifications by priority
//     const sortedSpecs = mappedSpecs.sort((a, b) => {
//       const priorityA = a.priority || 0
//       const priorityB = b.priority || 0

//       // If both priorities are between 1-4, sort them in ascending order
//       if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
//         return priorityA - priorityB
//       }
//       // If only A's priority is between 1-4, A comes first
//       else if (priorityA >= 1 && priorityA <= 4) {
//         return -1
//       }
//       // If only B's priority is between 1-4, B comes first
//       else if (priorityB >= 1 && priorityB <= 4) {
//         return 1
//       }
//       // For all other cases, sort by priority as usual
//       else {
//         return priorityA - priorityB
//       }
//     })

//     return sortedSpecs
//   }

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
//         rfqSpecifications: updateSpecificationValue(prev.rfqSpecifications, id, value),
//       }
//       console.log("Updated RFQ state:", updatedRfq)
//       return updatedRfq
//     })
//   }

//   // Helper function to update specification value, including in nested subspecifications
//   const updateSpecificationValue = (
//     specs: RFQSpecification[],
//     id: string,
//     value: string | number | boolean,
//   ): RFQSpecification[] => {
//     return specs.map((spec) => {
//       // If this is the specification we're looking for, update its value
//       if (spec.id === id) {
//         return { ...spec, value }
//       }

//       // If this specification has subspecifications, recursively update them
//       if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//         return {
//           ...spec,
//           subSpecifications: updateSpecificationValue(spec.subSpecifications, id, value),
//         }
//       }

//       // Otherwise, return the specification unchanged
//       return spec
//     })
//   }

//   // Helper function to update specification units
//   const updateSpecificationUnits = (specs: RFQSpecification[], id: string, unit: string): RFQSpecification[] => {
//     return specs.map((spec) => {
//       // If this is the specification we're looking for, update its selectedUnits
//       if (spec.id === id) {
//         return {
//           ...spec,
//           selectedUnits: [unit], // Set the selected unit as the first (and only) item in the array
//         }
//       }

//       // If this specification has subspecifications, recursively update them
//       if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//         return {
//           ...spec,
//           subSpecifications: updateSpecificationUnits(spec.subSpecifications, id, unit),
//         }
//       }

//       // Otherwise, return the specification unchanged
//       return spec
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

//     // Validate required specifications (including nested subspecifications)
//     const validateSpecifications = (specs: RFQSpecification[]) => {
//       specs.forEach((spec) => {
//         if (spec.isRequired && (spec.value === "" || spec.value === false)) {
//           newFormErrors[spec.id] = `${spec.name} is required.`
//           valid = false
//         }

//         // Recursively validate subspecifications
//         if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//           validateSpecifications(spec.subSpecifications)
//         }
//       })
//     }

//     validateSpecifications(rfq.rfqSpecifications)

//     setFormErrors(newFormErrors)
//     console.log("Form validation result:", valid, "Errors:", newFormErrors)
//     return valid
//   }

//   // Update the handleSubmit function to include the selected unit in the form submission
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
//           setIsSubmitting(false) // Reset submission state on error
//           return
//         }

//         const fileUploadData = await fileResponse.json()
//         console.log("File upload response:", fileUploadData)

//         if (!fileUploadData.data || !Array.isArray(fileUploadData.data)) {
//           console.log("Expected fileUploadData.data to be an array, but got:", fileUploadData)
//           setUserFriendlyError("Unexpected response format from file upload")
//           setIsSubmitting(false) // Reset submission state on error
//           return
//         }

//         uploadedFiles = fileUploadData.data.map((file: any) => ({
//           id: file.id,
//         }))
//       }

//       // Collect all specifications with values (including nested subspecifications)
//       const collectSpecifications = (specs: RFQSpecification[]): any[] => {
//         let result: any[] = []

//         specs.forEach((spec) => {
//           if (spec.value !== "" && spec.value !== false) {
//             const specData: any = {
//               specId: spec.id,
//               value: spec.value,
//             }

//             // If this specification has a unit and a custom unit was selected, include it
//             if (spec.unit && customInputStates[spec.id]?.selectedUnit) {
//               specData.unit = customInputStates[spec.id].selectedUnit
//             }

//             result.push(specData)
//           }

//           // Recursively collect subspecifications
//           if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//             result = [...result, ...collectSpecifications(spec.subSpecifications)]
//           }
//         })

//         return result
//       }

//       const rfqSpecs = collectSpecifications(rfq.rfqSpecifications)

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
//         rfqSpecs: rfqSpecs,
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
//         setIsSubmitting(false) // Reset submission state on error
//         return
//       }

//       const responseData = await formResponse.json()
//       console.log("RFQ submitted successfully:", responseData)
//       if (responseData.data && typeof responseData.data === "object") {
//         // Store the response data temporarily for display
//         const submittedRfq = responseData.data

//         // Set the form as submitted
//         setIsSubmitted(true)

//         // Create notification after successful RFQ submission
//         try {
//           const notificationResponse = await fetch("https://server.networkpcb.com/rfq/notifications", {
//             method: "POST",
//             headers: {
//               "Content-Type": "application/json",
//             },
//           })

//           if (notificationResponse.ok) {
//             console.log("Notification created successfully")
//           } else {
//             console.error("Failed to create notification")
//           }
//         } catch (notificationError) {
//           console.error("Error creating notification:", notificationError)
//           // Don't disrupt the user experience if notification creation fails
//         }

//         // Set the submitted RFQ data for display in the success screen
//         setRfq(submittedRfq)
//       } else {
//         console.error("Unexpected response data structure:", responseData)
//         setUserFriendlyError("Unexpected response from the server. Please try again.")
//         setIsSubmitting(false) // Reset submission state on error
//       }
//     } catch (error) {
//       console.log("Error submitting RFQ:", error)
//       setSubmissionError("An unexpected error occurred. Please try again.")
//       setIsSubmitting(false) // Reset submission state on error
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
//       "svg",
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

//   // Update the renderSpecificationInput function to handle unit as an array

//   // Helper function to prioritize common layer options
//   const prioritizeLayerOptions = (options: string[]): string[] => {
//     // Common PCB layer counts that should appear first
//     const commonLayers = ["2", "4", "6", "8", "10", "12"]

//     // Check if this is likely a layers dropdown by looking for these common values
//     const isLayerDropdown = commonLayers.some((layer) => options.includes(layer))

//     if (!isLayerDropdown) {
//       return options // Return original order if not a layer dropdown
//     }

//     // Sort the options to prioritize common layers first
//     return [...options].sort((a, b) => {
//       // If both are common layers, sort them numerically
//       if (commonLayers.includes(a) && commonLayers.includes(b)) {
//         return Number.parseInt(a) - Number.parseInt(b)
//       }
//       // If only a is a common layer, it comes first
//       else if (commonLayers.includes(a)) {
//         return -1
//       }
//       // If only b is a common layer, it comes first
//       else if (commonLayers.includes(b)) {
//         return 1
//       }
//       // For non-common layers, maintain original order
//       else {
//         return options.indexOf(a) - options.indexOf(b)
//       }
//     })
//   }

//   function renderSpecificationInput(spec: RFQSpecification): React.ReactNode {
//     // Get the state for this specification from the component-level state
//     const specState = customInputStates[spec.id] || {
//       showCustomInput: false,
//       customValue: "",
//       selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
//     }

//     // Determine if this specification has dimensions based on the unit property or hasDimension flag
//     const hasDimension = spec.hasDimension || (spec.unit !== null && spec.unit !== undefined)

//     // Handler for custom value changes
//     const handleCustomValueChange = (value: string) => {
//       setCustomInputStates((prev) => ({
//         ...prev,
//         [spec.id]: { ...(prev[spec.id] || specState), customValue: value },
//       }))
//       handleRFQSpecificationChange(spec.id, value)
//     }

//     // Handler for unit changes
//     const handleUnitChange = (unit: string) => {
//       // Update the local state for this specification
//       setCustomInputStates((prev) => ({
//         ...prev,
//         [spec.id]: { ...(prev[spec.id] || specState), selectedUnit: unit },
//       }))

//       // Update the specification's selectedUnits array to reflect the new unit
//       setRfq((prev) => {
//         const updatedSpecs = updateSpecificationUnits(prev.rfqSpecifications, spec.id, unit)
//         return {
//           ...prev,
//           rfqSpecifications: updatedSpecs,
//         }
//       })

//       // Ensure this unit is in the global available units
//       if (!availableUnits.includes(unit)) {
//         setAvailableUnits((prev) => [...prev, unit])
//       }

//       // Synchronize this unit across all specifications
//       syncUnitsAcrossSpecifications(unit)
//     }

//     // Add this function after the handleUnitChange function
//     const syncUnitsAcrossSpecifications = (selectedUnit: string) => {
//       // Update all specifications to have this unit available
//       setRfq((prev) => {
//         const updatedSpecs = prev.rfqSpecifications.map((spec) => {
//           if (spec.hasDimension || (spec.unit !== null && spec.unit !== undefined)) {
//             // Make sure this unit is in the selectedUnits array
//             const currentUnits = spec.selectedUnits || []
//             if (!currentUnits.includes(selectedUnit)) {
//               return {
//                 ...spec,
//                 selectedUnits: [...currentUnits, selectedUnit],
//               }
//             }
//           }
//           return spec
//         })
//         return {
//           ...prev,
//           rfqSpecifications: updatedSpecs,
//         }
//       })
//     }

//     // Handler for toggling custom input visibility
//     const handleToggleCustomInput = (show: boolean, value?: string) => {
//       setCustomInputStates((prev) => ({
//         ...prev,
//         [spec.id]: {
//           ...(prev[spec.id] || {
//             selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
//           }),
//           showCustomInput: show,
//           customValue: show ? prev[spec.id]?.customValue || "" : "",
//         },
//       }))

//       if (!show && value) {
//         handleRFQSpecificationChange(spec.id, value)
//       }
//     }

//     // Get available units for this specification
//     const getSpecUnits = () => {
//       // Always return all available units from the global state
//       return availableUnits.length > 0 ? availableUnits : ["MM", "CM", "INCH"]
//     }

//     const specUnits = getSpecUnits()

//     switch (spec.type) {
//       case "TEXT":
//         // If the specification has a unit, display it next to the input with a dropdown
//         if (hasDimension) {
//           // Check if this is likely a dimension specification (like Board Size)
//           const isDimensionSpec =
//             spec.name.toLowerCase().includes("size") ||
//             spec.name.toLowerCase().includes("dimension") ||
//             spec.name.toLowerCase().includes("board")

//           if (isDimensionSpec) {
//             return (
//               <div>
//                 <div className="flex items-center space-x-2">
//                   <Input
//                     id={`spec-${spec.id}`}
//                     value={spec.value as string}
//                     onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
//                     placeholder={`Enter ${spec.name} (e.g., 10 x 10)`}
//                     className="flex-1"
//                   />
//                   <Select
//                     value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
//                     onValueChange={handleUnitChange}
//                   >
//                     <SelectTrigger className="w-[120px]">
//                       <SelectValue placeholder="Unit" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {specUnits.map((unit) => (
//                         <SelectItem key={unit} value={unit}>
//                           {unit}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 {spec.value && spec.value !== "" && (
//                   <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                     <p className="font-medium mb-1">Conversion:</p>
//                     {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
//                   </div>
//                 )}
//                 {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//               </div>
//             )
//           } else {
//             // Regular dimension input (not width x height)
//             return (
//               <div>
//                 <div className="flex items-center space-x-2">
//                   <Input
//                     id={`spec-${spec.id}`}
//                     value={spec.value as string}
//                     onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
//                     placeholder={`Enter ${spec.name}`}
//                     className="flex-1"
//                   />
//                   <Select
//                     value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
//                     onValueChange={handleUnitChange}
//                   >
//                     <SelectTrigger className="w-[120px]">
//                       <SelectValue placeholder="Unit" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {specUnits.map((unit) => (
//                         <SelectItem key={unit} value={unit}>
//                           {unit}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 {spec.value && spec.value !== "" && (
//                   <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                     <p className="font-medium mb-1">Conversion:</p>
//                     {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
//                   </div>
//                 )}
//                 {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//               </div>
//             )
//           }
//         }

//         return (
//           <div>
//             <Input
//               id={`spec-${spec.id}`}
//               value={spec.value as string}
//               onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
//               placeholder={`Enter ${spec.name}`}
//             />
//             {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//           </div>
//         )
//       case "DROPDOWN":
//       case "SELECT":
//         // Parse options if they exist
//         let options: string[] = []
//         try {
//           if (spec.options) {
//             options = JSON.parse(spec.options)
//           } else if (spec.suggestions && Array.isArray(spec.suggestions)) {
//             options = spec.suggestions
//           }
//         } catch (e) {
//           console.error("Error parsing options for specification:", spec.id, e)
//         }

//         // Add this line after parsing options to prioritize layer options
//         options = prioritizeLayerOptions(options)

//         // Check if this specification allows custom input
//         const allowCustom = spec.allowCustom !== undefined ? spec.allowCustom : true

//         // If the specification has a unit, display it next to the dropdown with a unit dropdown
//         if (hasDimension) {
//           return (
//             <div className="space-y-2">
//               <div className="flex items-center space-x-2">
//                 <div className="flex-1">
//                   <Select
//                     value={spec.value as string}
//                     onValueChange={(value) => {
//                       if (value === "custom") {
//                         handleToggleCustomInput(true)
//                         // Don't update the spec value yet, wait for custom input
//                       } else {
//                         handleToggleCustomInput(false, value)
//                       }
//                     }}
//                   >
//                     <SelectTrigger>
//                       <SelectValue placeholder={`Select ${spec.name}`} />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="default">Select an option</SelectItem>
//                       {options.map((option, index) => (
//                         <SelectItem key={index} value={option}>
//                           {option}
//                         </SelectItem>
//                       ))}
//                       {allowCustom && <SelectItem value="custom">Other (specify)</SelectItem>}
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 <Select
//                   value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
//                   onValueChange={handleUnitChange}
//                 >
//                   <SelectTrigger className="w-[120px]">
//                     <SelectValue placeholder="Unit" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {specUnits.map((unit) => (
//                       <SelectItem key={unit} value={unit}>
//                         {unit}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>
//               {spec.value && spec.value !== "" && spec.value !== "default" && spec.value !== "custom" && (
//                 <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                   <p className="font-medium mb-1">Conversion:</p>
//                   {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
//                 </div>
//               )}
//               {allowCustom && specState.showCustomInput && (
//                 <div className="mt-2 flex items-center space-x-2">
//                   <Input
//                     placeholder="Enter custom value"
//                     value={specState.customValue}
//                     onChange={(e) => {
//                       const newValue = e.target.value
//                       handleCustomValueChange(newValue)
//                     }}
//                     className="border-green-300 focus:border-green-500 flex-1"
//                   />
//                   <Select
//                     value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
//                     onValueChange={handleUnitChange}
//                   >
//                     <SelectTrigger className="w-[120px]">
//                       <SelectValue placeholder="Unit" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {specUnits.map((unit) => (
//                         <SelectItem key={unit} value={unit}>
//                           {unit}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>
//               )}
//               {allowCustom && specState.showCustomInput && specState.customValue && (
//                 <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                   <p className="font-medium mb-1">Conversion:</p>
//                   {generateConversionText(specState.customValue, specState.selectedUnit || "MM")}
//                 </div>
//               )}
//               {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//             </div>
//           )
//         }

//         return (
//           <div className="space-y-2">
//             <Select
//               value={spec.value as string}
//               onValueChange={(value) => {
//                 if (value === "custom") {
//                   handleToggleCustomInput(true)
//                   // Don't update the spec value yet, wait for custom input
//                 } else {
//                   handleToggleCustomInput(false, value)
//                 }
//               }}
//             >
//               <SelectTrigger>
//                 <SelectValue placeholder={`Select ${spec.name}`} />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="default">Select an option</SelectItem>
//                 {options.map((option, index) => (
//                   <SelectItem key={index} value={option}>
//                     {option}
//                   </SelectItem>
//                 ))}
//                 {allowCustom && <SelectItem value="custom">Other (specify)</SelectItem>}
//               </SelectContent>
//             </Select>
//             {allowCustom && specState.showCustomInput && (
//               <div className="mt-2">
//                 <Input
//                   placeholder="Enter custom value"
//                   value={specState.customValue}
//                   onChange={(e) => {
//                     const newValue = e.target.value
//                     handleCustomValueChange(newValue)
//                   }}
//                   className="border-green-300 focus:border-green-500"
//                 />
//               </div>
//             )}
//             {allowCustom && specState.showCustomInput && specState.customValue && (
//               <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                 <p className="font-medium mb-1">Conversion:</p>
//                 {generateConversionText(specState.customValue, specState.selectedUnit || "MM")}
//               </div>
//             )}
//             {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//           </div>
//         )
//       case "CHECKBOX":
//         return (
//           <div className="flex items-center space-x-2">
//             <Checkbox
//               id={`spec-${spec.id}`}
//               checked={spec.value as boolean}
//               onCheckedChange={(checked) => handleRFQSpecificationChange(spec.id, checked)}
//             />
//             <Label htmlFor={`spec-${spec.id}`} className="text-sm">
//               {spec.name}
//             </Label>
//             {formErrors[spec.id] && <p className="text-red-500 text-xs ml-2">{formErrors[spec.id]}</p>}
//           </div>
//         )
//       default:
//         return null
//     }
//   }

//   // Replace the renderSpecification function with this updated version
//   const renderSpecification = (spec: RFQSpecification) => {
//     // Check if this specification has subspecifications
//     const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

//     if (!hasSubSpecs) {
//       // For specifications without subspecifications, render normally
//       return (
//         <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
//           <div className="flex flex-wrap gap-4">
//             <div className="flex-1 min-w-[250px]">
//               {spec.type === "CHECKBOX" ? (
//                 renderSpecificationInput(spec)
//               ) : (
//                 <>
//                   <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
//                     {spec.name}
//                     {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                   </Label>
//                   {renderSpecificationInput(spec)}
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       )
//     } else {
//       // For specifications with subspecifications, render the main spec normally
//       return (
//         <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
//           <div className="flex flex-wrap gap-4">
//             <div className="flex-1 min-w-[250px]">
//               {spec.type === "CHECKBOX" ? (
//                 renderSpecificationInput(spec)
//               ) : (
//                 <>
//                   <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
//                     {spec.name}
//                     {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                   </Label>
//                   {renderSpecificationInput(spec)}
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       )
//     }
//   }

//   // Add this function to render all specifications including subspecifications
//   const renderAllSpecifications = (specs: RFQSpecification[]) => {
//     return specs.map((spec) => {
//       // Check if this specification has subspecifications
//       const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

//       if (!hasSubSpecs) {
//         // For specifications without subspecifications, render normally
//         return (
//           <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
//             <div className="flex flex-wrap gap-4">
//               <div className="flex-1 min-w-[250px]">
//                 {spec.type === "CHECKBOX" ? (
//                   renderSpecificationInput(spec)
//                 ) : (
//                   <>
//                     <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
//                       {spec.name}
//                       {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                     </Label>
//                     {renderSpecificationInput(spec)}
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>
//         )
//       } else {
//         // For specifications with subspecifications, display them directly without accordion
//         return (
//           <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
//             <div className="flex flex-wrap gap-4">
//               <div className="flex-1 min-w-[250px]">
//                 {spec.type === "CHECKBOX" ? (
//                   renderSpecificationInput(spec)
//                 ) : (
//                   <>
//                     <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
//                       {spec.name}
//                       {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                     </Label>
//                     {renderSpecificationInput(spec)}
//                   </>
//                 )}
//               </div>
//             </div>

//             {/* Render subspecifications directly without accordion */}
//             <div className=" mt-3">
//               {spec.subSpecifications.map((subSpec) => (
//                 <div key={subSpec.id} className="bg-gray-50 p-3 rounded-md mb-2">
//                   <Label htmlFor={`spec-${subSpec.id}`} className="font-medium text-sm mb-2 block">
//                     {subSpec.name}
//                     {subSpec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                   </Label>
//                   {renderSpecificationInput(subSpec)}
//                 </div>
//               ))}
//             </div>
//           </div>
//         )
//       }
//     })
//   }

//   // Function to sort specifications by priority
//   function sortSpecifications(specs: RFQSpecification[]): RFQSpecification[] {
//     return [...specs].sort((a, b) => {
//       const priorityA = a.priority || 0
//       const priorityB = b.priority || 0

//       // Sort by priority (prioritize 1-4, then sort the rest)
//       if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
//         return priorityA - priorityB
//       } else if (priorityA >= 1 && priorityA <= 4) {
//         return -1
//       } else if (priorityB >= 1 && priorityB <= 4) {
//         return 1
//       } else {
//         return priorityA - priorityB
//       }
//     })
//   }

//   // Function to get all checkbox specifications (including those with subspecifications)
//   const getAllCheckboxSpecifications = () => {
//     // Get top-level checkbox specifications
//     const topLevelCheckboxes = rfq.rfqSpecifications.filter((spec) => !spec.parentId && spec.type === "CHECKBOX")

//     // Get specifications with subspecifications that include checkboxes
//     const specsWithCheckboxSubspecs = rfq.rfqSpecifications.filter(
//       (spec) =>
//         !spec.parentId &&
//         spec.type !== "CHECKBOX" &&
//         spec.subSpecifications &&
//         spec.subSpecifications.some((subSpec) => subSpec.type === "CHECKBOX"),
//     )

//     return sortSpecifications([...topLevelCheckboxes, ...specsWithCheckboxSubspecs])
//   }

//   return (
//     <PublicLayout>
//       <div className="min-h-screen ">
//         <div className="min-h-screen w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
//           <div className="mt-32 ">
//             <section className="w-full max-w-[1300px] mx-auto rounded-lg shadow-xl overflow-hidden mt-10  border  border-gray-200b">
//               <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6  text-black">
//                 <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0 mt-5">Request for Quote</h1>
//                 <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left ">
//                   <div className="flex items-center bg-white/20 rounded-full px-3 py-1 ">
//                     <Phone className="h-4 w-4 mr-2 mt-5" />
//                     <span className="text-sm mt-5">(408) 943-8760</span>
//                   </div>
//                   <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
//                     <Mail className="h-4 mt-5 w-4 mr-2" />
//                     <a href="mailto:sales@networkpcb.com" className="hover:underline mt-5 text-sm">
//                       sales@networkpcb.com
//                     </a>
//                   </div>
//                 </div>
//               </div>

//               <AnimatePresence>
//                 {!isSubmitted ? (
//                   <motion.div
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: 1 }}
//                     exit={{ opacity: 0 }}
//                     className="p-4 sm:p-6"
//                   >
//                     <Card className="w-full p-2 sm:p-6 shadow-md  border-t-green-700 border-t-2">
//                       <CardContent className="p-4 sm:p-6">
//                         <form
//                           onSubmit={(e) => {
//                             e.preventDefault()
//                             handleSubmit()
//                           }}
//                           className="space-y-6 "
//                         >
//                           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
//                             <div className="space-y-2">
//                               <Label htmlFor="name">
//                                 Name <span className="text-red-600 ml-1 text-base">*</span>
//                               </Label>
//                               <Input
//                                 id="name"
//                                 name="name"
//                                 placeholder="Enter your name"
//                                 onChange={handleInputChange}
//                                 required
//                                 pattern="[A-Za-z ]+"
//                                 title="Please enter only alphabetic characters"
//                               />
//                               {formErrors.name && <p className="text-red-500 text-xs">{formErrors.name}</p>}
//                             </div>
//                             <div className="space-y-2">
//                               <Label htmlFor="email">
//                                 Email <span className="text-red-600 ml-1 text-base">*</span>
//                               </Label>
//                               <Input
//                                 id="email"
//                                 name="email"
//                                 type="email"
//                                 placeholder="Enter your email"
//                                 onChange={handleInputChange}
//                                 required
//                               />
//                               {formErrors.email && <p className="text-red-500 text-xs">{formErrors.email}</p>}
//                             </div>
//                             <div className="space-y-2">
//                               <Label htmlFor="company">Company</Label>
//                               <Input
//                                 id="company"
//                                 name="company"
//                                 placeholder="Enter your company name"
//                                 onChange={handleInputChange}
//                               />
//                             </div>
//                             <div className="space-y-2">
//                               <Label htmlFor="mobile">Contact Number</Label>
//                               <Input
//                                 id="mobile"
//                                 name="mobile"
//                                 type="tel"
//                                 placeholder="Enter your contact number"
//                                 onChange={handleInputChange}
//                               />
//                             </div>
//                             <div className="space-y-2">
//                               <Label htmlFor="address">Address</Label>
//                               <Input
//                                 id="address"
//                                 name="address"
//                                 placeholder="Enter your address"
//                                 onChange={handleInputChange}
//                               />
//                             </div>
//                           </div>

//                           <div className="space-y-2">
//                             <Label htmlFor="projectName">Project Name</Label>
//                             <Input
//                               id="projectName"
//                               name="projectName"
//                               placeholder="Enter the project name"
//                               onChange={handleInputChange}
//                             />
//                           </div>

//                           <div className="space-y-2">
//                             <Label htmlFor="quantity">Quantity</Label>
//                             <Input
//                               id="quantity"
//                               name="quantity"
//                               placeholder="Enter the quantity"
//                               onChange={handleInputChange}
//                             />
//                           </div>

//                           <div className="space-y-2 ">
//                             <Label className="font-medium">Service Type (Check all that apply)</Label>

//                             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                               {serviceTypes && serviceTypes.length > 0 ? (
//                                 [0, 1, 2].map((columnIndex) => (
//                                   <div key={columnIndex} className="space-y-2">
//                                     {serviceTypes.slice(columnIndex * 2, columnIndex * 2 + 2).map((type) => (
//                                       <div key={type.id} className="flex items-center space-x-2">
//                                         <Checkbox
//                                           id={type.id}
//                                           name="services"
//                                           value={type.id}
//                                           checked={rfq.services?.some((service) => service.id === type.id) ?? false}
//                                           onCheckedChange={(checked) => {
//                                             handleCheckboxChange({
//                                               target: { name: "services", checked: checked as boolean, value: type.id },
//                                             } as React.ChangeEvent<HTMLInputElement>)
//                                           }}
//                                         />
//                                         <Label htmlFor={type.id} className="text-sm">
//                                           {type.name}
//                                         </Label>
//                                       </div>
//                                     ))}
//                                   </div>
//                                 ))
//                               ) : (
//                                 <p>No service types available</p>
//                               )}
//                             </div>
//                           </div>

//                           <div className="space-y-2">
//                             <Accordion type="single" collapsible className="w-full">
//                               <AccordionItem value="specifications">
//                                 <AccordionTrigger className="font-medium">
//                                   Add Board Specifications (optional)
//                                 </AccordionTrigger>
//                                 <AccordionContent>
//                                   {rfq.rfqSpecifications.length > 0 ? (
//                                     <div className="space-y-6">
//                                       {/* Section 1: All Non-Checkbox Specifications */}
//                                       <div className="">
//                                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                           {renderAllSpecifications(
//                                             sortSpecifications(
//                                               rfq.rfqSpecifications.filter(
//                                                 (spec) => !spec.parentId && spec.type !== "CHECKBOX",
//                                               ),
//                                             ),
//                                           )}
//                                         </div>
//                                       </div>

//                                       {/* Section 2: All Checkbox Specifications */}
//                                       <div className="">
//                                         <h3 className="text-sm font-medium mb-3">Additional Options</h3>
//                                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                           {sortSpecifications(
//                                             rfq.rfqSpecifications.filter(
//                                               (spec) => !spec.parentId && spec.type === "CHECKBOX",
//                                             ),
//                                           ).map((spec) => renderSpecification(spec))}
//                                         </div>
//                                       </div>
//                                     </div>
//                                   ) : (
//                                     <p className="text-gray-500 py-2">No specifications available</p>
//                                   )}
//                                 </AccordionContent>
//                               </AccordionItem>
//                             </Accordion>
//                           </div>

//                           <div className="space-y-2">
//                             <Label htmlFor="description">Description</Label>
//                             <Textarea
//                               id="description"
//                               name="description"
//                               placeholder="Enter description "
//                               rows={4}
//                               onChange={handleInputChange}
//                             />
//                           </div>

//                           <div className="relative">
//                             <Label htmlFor="file-upload" className="block mb-2 text-sm font-medium text-gray-700">
//                               Upload Files
//                             </Label>
//                             <input
//                               type="file"
//                               id="file-upload"
//                               onChange={(e) => {
//                                 handleFileChange(e)
//                                 setFileInfoOpen(true) // Open accordion when files are selected
//                               }}
//                               multiple
//                               className="hidden"
//                             />
//                             <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
//                               <label
//                                 htmlFor="file-upload"
//                                 className="cursor-pointer flex items-center px-4 py-2 bg-white rounded-md border-2 text-sm font-semibold hover:bg-blue-50 transition-colors"
//                                 onClick={() => setFileInfoOpen(true)} // Open accordion when button is clicked
//                               >
//                                 Choose File
//                               </label>
//                               <span className="text-sm text-gray-600 sm:mt-0 mt-2 break-words">
//                                 {selectedFiles.length > 0
//                                   ? selectedFiles.map((file) => file.name).join(", ")
//                                   : "No file chosen"}
//                               </span>
//                             </div>
//                           </div>

//                           <Accordion
//                             type="single"
//                             collapsible
//                             className="w-full mt-4"
//                             value={fileInfoOpen ? "file-info" : ""}
//                             onValueChange={(value) => setFileInfoOpen(value === "file-info")}
//                           >
//                             <AccordionItem value="file-info">
//                               <AccordionTrigger className="text-sm text-green-800 font-medium">
//                                 Accepted files and upload guidelines
//                               </AccordionTrigger>
//                               <AccordionContent>
//                                 <div className="border border-green-200 rounded-md p-4">
//                                   <p className="text-[12px] text-green-700 mb-2">
//                                     {`zip or rar format with BOM/P&P files; XLSX, DOC, CSV, PDF, TXT, CAD/CAM files ["zip", "rar", "xls", "xlsx", "doc", "docx", "csv", "pdf", "txt",
//       "sch", "schdoc", "brd", "pcb", "pcbdoc", "dsn", "prjpcb",
//       "dxf", "dwg", "step", "stp", "iges", "igs",  "schdoc", "brd", "pcb", "pcbdoc", "dsn", "prjpcb",
//       "dxf", "dwg", "step", "stp", "iges", "igs",
//       "gbr", "ger", "gbl", "gtl", "gbs", "gts", "gbo", "gto", "gm1", "gko",
//       "drl", "xln", "ncl", "ncl",
//       "pos", "bom",
//       "fab", "asm",
//       "tgz", "tar.gz", "xmlz",
//       "sim", "net", "specctra",
//       "cam", "job",
//       "lbr", "prt",
//       "jpg", "jpeg", "png",
//       "hpgl", "asc" , "svg"]`}
//                                   </p>

//                                   <ul className="text-sm text-green-700 list-disc list-inside space-y-1">
//                                     <li>Zip files within Zip files are not accepted and will be rejected.</li>
//                                     <li>Maximum file size: 200MB per file, 1000MB total per upload session.</li>
//                                     <li>Nested archives are limited to one level deep.</li>
//                                     <li>BOM and P&P files must be included within zip or rar archives.</li>
//                                   </ul>
//                                 </div>
//                               </AccordionContent>
//                             </AccordionItem>
//                           </Accordion>

//                           {selectedFiles.length > 0 && (
//                             <div className="mt-4">
//                               <h4 className="text-sm font-medium mb-2">Selected Files:</h4>
//                               <ul className="space-y-2">
//                                 {selectedFiles.map((file, index) => (
//                                   <li
//                                     key={index}
//                                     className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded"
//                                   >
//                                     <span className="truncate flex-grow">{file.name}</span>
//                                     <div className="flex items-center space-x-2">
//                                       <Button
//                                         type="button"
//                                         variant="ghost"
//                                         size="icon"
//                                         onClick={() => downloadFile(file)}
//                                         className="h-8 w-8"
//                                       >
//                                         <FaDownload size={16} />
//                                         <span className="sr-only">Download</span>
//                                       </Button>
//                                       <Button
//                                         type="button"
//                                         variant="ghost"
//                                         size="icon"
//                                         onClick={() => removeFile(index)}
//                                         className="h-8 w-8 text-red-500 hover:text-red-700"
//                                       >
//                                         <span className="sr-only">Remove</span>×
//                                       </Button>
//                                     </div>
//                                   </li>
//                                 ))}
//                               </ul>
//                             </div>
//                           )}

//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="terms"
//                               checked={terms}
//                               onCheckedChange={(checked) => {
//                                 handleCheckboxChange({
//                                   target: { name: "terms", checked: checked as boolean },
//                                 } as React.ChangeEvent<HTMLInputElement>)
//                               }}
//                             />
//                             <Label htmlFor="terms" className="text-sm">
//                               I accept the{" "}
//                               <a href="/terms-conditions" className="text-blue-600 underline">
//                                 Terms & Conditions
//                               </a>
//                             </Label>
//                           </div>
//                           {!terms && formErrors.terms && <p className="text-red-500 text-xs">{formErrors.terms}</p>}

//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="newsletter"
//                               checked={rfq.newsletter || false}
//                               onCheckedChange={(checked) => {
//                                 setRfq((prev) => ({ ...prev, newsletter: checked as boolean }))
//                               }}
//                             />
//                             <Label htmlFor="newsletter" className="text-sm">
//                               Subscribe to NPCB Newsletter
//                             </Label>
//                           </div>

//                           {userFriendlyError && (
//                             <div
//                               className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
//                               role="alert"
//                             >
//                               <strong className="font-bold">Error: </strong>
//                               <span className="block sm:inline">{userFriendlyError}</span>
//                             </div>
//                           )}

//                           {submissionError && <div className="text-red-500 text-sm mb-4">{submissionError}</div>}

//                           <div className="flex justify-center sm:justify-end">
//                             <Button
//                               type="submit"
//                               className="w-full sm:w-auto px-8 bg-black  text-white"
//                               disabled={isSubmitting}
//                             >
//                               {isSubmitting ? "Submitting..." : "Submit RFQ"}
//                             </Button>
//                           </div>
//                         </form>
//                       </CardContent>
//                     </Card>
//                   </motion.div>
//                 ) : (
//                   <motion.div
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0 }}
//                     className="p-8 max-w-md mx-auto"
//                   >
//                     <div className="bg-white rounded-lg shadow-xl p-6 border-t-4 border-t-green-500">
//                       <div className="flex flex-col items-center text-center">
//                         <div className="rounded-full bg-green-100 p-3 mb-4">
//                           <CheckCircle className="text-green-500 h-12 w-12" />
//                         </div>
//                         <h2 className="text-2xl font-bold text-green-700 mb-2">Request Submitted Successfully!</h2>
//                         <p className="text-gray-600 mb-6">
//                           Thank you for your RFQ submission. Our team will review your request and get back to you
//                           shortly.
//                         </p>

//                         <div className="bg-gray-50 w-full p-4 rounded-md mb-6 border border-gray-200">
//                           <div className="text-left">
//                             <p className="text-sm text-gray-500 mb-1">Reference Number:</p>
//                             <p className="font-medium">{rfq.id || "RFQ-" + new Date().getTime()}</p>

//                             <p className="text-sm text-gray-500 mt-3 mb-1">Submitted On:</p>
//                             <p className="font-medium">{new Date().toLocaleString()}</p>
//                           </div>
//                         </div>

//                         <div className="flex flex-col sm:flex-row gap-4 w-full">
//                           <Button onClick={() => resetForm()} variant="outline" className="flex-1">
//                             Submit Another Request
//                           </Button>
//                           <Button onClick={() => router.push("/")} className="flex-1 bg-blue-600 hover:bg-blue-700">
//                             Return to Home
//                           </Button>
//                         </div>
//                       </div>
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </section>
//           </div>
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

// At the top of the file, add the import for the convert-units library
import convert from "convert-units"

interface ServiceType {
  id: string
  name: string
}

interface RFQSpecification {
  allowedUnits: string[] | undefined
  units: any
  id: string
  name: string
  slug: string
  type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
  isRequired: boolean
  isActive: boolean
  serviceId: string | null
  createdAt: string
  updatedAt: string
  unit: string[] | string | null
  partNumber: string | null
  layers: string | null
  options: string | null
  suggestions?: string[]
  value: string | number | boolean
  allowCustom?: boolean
  selectedUnits?: string[] // For UI purposes
  priority?: number // Add priority field
  specificationGroupId?: string
  specificationGroupName?: string
  hasDimension?: boolean
  parentId?: string
  hasSubSpecification?: boolean
  subSpecifications?: RFQSpecification[]
  level?: number // For tracking nesting level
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
    newsletter: false,
  })
  const [submissionError, setSubmissionError] = useState<string | null>(null)
  const [userFriendlyError, setUserFriendlyError] = useState<string | null>(null)

  const [terms, setTerms] = useState(false)
  const [serviceTypes, setServiceTypes] = useState<ServiceType[]>([])
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [showSpecifications, setShowSpecifications] = useState(false)
  const [availableUnits, setAvailableUnits] = useState<string[]>(["MM", "CM", "INCH"]) // Default units

  // Add these state variables at the component level, near the other useState declarations:
  const [customInputStates, setCustomInputStates] = useState<
    Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }>
  >({})
  const [fileInfoOpen, setFileInfoOpen] = useState(false)

  // Store the initial specifications to use when resetting the form
  const [initialSpecifications, setInitialSpecifications] = useState<RFQSpecification[]>([])

  // Function to reset the form to its initial state
  const resetForm = () => {
    setRfq({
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
      rfqSpecifications:
        initialSpecifications.length > 0
          ? JSON.parse(JSON.stringify(initialSpecifications)) // Deep clone to avoid reference issues
          : [],
      files: [],
      newsletter: false,
    })
    setTerms(false)
    setSelectedFiles([])
    setCustomInputStates({})
    setFormErrors({})
    setSubmissionError(null)
    setUserFriendlyError(null)
    setIsSubmitted(false)
    setIsSubmitting(false) // Make sure submission state is reset
    setError(null) // Reset any error state
  }

  // Add this function at the beginning of the component to ensure state is properly initialized for all specs including subspecifications
  useEffect(() => {
    // Initialize state for all specifications and subspecifications
    const initializeSpecStates = (specs: RFQSpecification[]) => {
      const newStates: Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }> = {}

      // Process each specification
      specs.forEach((spec) => {
        // Initialize state for this specification
        newStates[spec.id] = {
          showCustomInput: false,
          customValue: "",
          selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
        }

        // Recursively process subspecifications
        if (spec.subSpecifications && spec.subSpecifications.length > 0) {
          spec.subSpecifications.forEach((subSpec) => {
            // Initialize state for this subspecification
            newStates[subSpec.id] = {
              showCustomInput: false,
              customValue: "",
              selectedUnit: subSpec.selectedUnits && subSpec.selectedUnits.length > 0 ? subSpec.selectedUnits[0] : "MM",
            }

            // If this subspecification has its own subspecifications, process them too
            if (subSpec.subSpecifications && subSpec.subSpecifications.length > 0) {
              initializeSpecStates(subSpec.subSpecifications)
            }
          })
        }
      })

      // Update the state with all initialized values
      setCustomInputStates((prev) => ({
        ...prev,
        ...newStates,
      }))
    }

    // Call the function whenever rfq.rfqSpecifications changes
    if (rfq.rfqSpecifications.length > 0) {
      initializeSpecStates(rfq.rfqSpecifications)
    }
  }, [rfq.rfqSpecifications])

  // Replace the parseDimensions function with this improved version that handles all cases consistently
  const parseDimensions = (value: string) => {
    if (!value || typeof value !== "string") return { isDimension: false, value: 0 }

    // Try to parse dimensions in various formats: "width x height", "width*height", "widthxheight"
    // This regex handles formats with or without spaces around the separator
    const dimensionMatch = value.match(/^\s*(\d+(?:\.\d+)?)\s*(?:x|×|\*)\s*(\d+(?:\.\d+)?)\s*$/i)

    if (dimensionMatch) {
      return {
        isDimension: true,
        width: Number.parseFloat(dimensionMatch[1]),
        height: Number.parseFloat(dimensionMatch[2]),
      }
    }

    return {
      isDimension: false,
      value: isNaN(Number(value)) ? 0 : Number(value),
    }
  }

  // Add this utility function for unit conversions using the library
  const convertUnit = (value: number, fromUnit: string, toUnit: string): string => {
    try {
      // Map our unit names to the library's unit names
      const unitMap: Record<string, string> = {
        MM: "mm",
        CM: "cm",
        INCH: "in",
      }

      // Convert using the library
      const result = convert(value)
        .from((unitMap[fromUnit] as convert.Unit) || "mm")
        .to((unitMap[toUnit] as convert.Unit) || "mm")
      return result.toFixed(2)
    } catch (error) {
      console.error("Error converting units:", error)
      return "0.00" // Return a default value if conversion fails
    }
  }

  // Add this function to generate conversion text for dimensions
  const generateConversionText = (value: string, selectedUnit: string) => {
    const dimensions = parseDimensions(value)

    if (dimensions.isDimension) {
      const { width, height } = dimensions
      return (
        <ul className="space-y-1">
          {selectedUnit === "MM" && (
            <>
              <li>{`${width} × ${height} mm = ${convertUnit(width || 0, "MM", "CM")} × ${convertUnit(height || 0, "MM", "CM")} cm`}</li>
              <li>{`${width} × ${height} mm = ${convertUnit(width || 0, "MM", "INCH")} × ${convertUnit(height || 0, "MM", "INCH")} inches`}</li>
            </>
          )}
          {selectedUnit === "CM" && (
            <>
              <li>{`${width} × ${height} cm = ${convertUnit(width || 0, "CM", "MM")} × ${convertUnit(height || 0, "CM", "MM")} mm`}</li>
              <li>{`${width} × ${height} cm = ${convertUnit(width || 0, "CM", "INCH")} × ${convertUnit(height || 0, "CM", "INCH")} inches`}</li>
            </>
          )}
          {selectedUnit === "INCH" && (
            <>
              <li>{`${width} × ${height} inches = ${convertUnit(width || 0, "INCH", "MM")} × ${convertUnit(height || 0, "INCH", "MM")} mm`}</li>
              <li>{`${width} × ${height} inches = ${convertUnit(width || 0, "INCH", "CM")} × ${convertUnit(height || 0, "INCH", "CM")} cm`}</li>
            </>
          )}
        </ul>
      )
    } else {
      // If not in width x height format, show regular conversions
      const numValue = Number(value)
      return (
        <ul className="space-y-1">
          {selectedUnit === "MM" && (
            <>
              <li>{`${value} mm = ${convertUnit(numValue, "MM", "CM")} cm`}</li>
              <li>{`${value} mm = ${convertUnit(numValue, "MM", "INCH")} inches`}</li>
            </>
          )}
          {selectedUnit === "CM" && (
            <>
              <li>{`${value} cm = ${convertUnit(numValue, "CM", "MM")} mm`}</li>
              <li>{`${value} cm = ${convertUnit(numValue, "CM", "INCH")} inches`}</li>
            </>
          )}
          {selectedUnit === "INCH" && (
            <>
              <li>{`${value} inches = ${convertUnit(numValue, "INCH", "MM")} mm`}</li>
              <li>{`${value} inches = ${convertUnit(numValue, "INCH", "CM")} cm`}</li>
            </>
          )}
        </ul>
      )
    }
  }

  // Add this function to validate if a value is a valid number or dimension
  const isValidNumberOrDimension = (value: string): boolean => {
    if (!value || value.trim() === "") return false

    // Check if it's a valid dimension (e.g., "10 x 10")
    const dimensionMatch = value.match(/^\s*(\d+(?:\.\d+)?)\s*(?:x|×|\*)\s*(\d+(?:\.\d+)?)\s*$/i)
    if (dimensionMatch) return true

    // Check if it's a valid number
    const numValue = Number(value)
    return !isNaN(numValue)
  }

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

  // Fetch available units
  useEffect(() => {
    const fetchUnits = async () => {
      try {
        const response = await fetch("https://server.networkpcb.com/specifications/units")
        if (response.ok) {
          const data = await response.json()
          if (Array.isArray(data.data) && data.data.length > 0) {
            setAvailableUnits(data.data)
          }
        }
      } catch (error) {
        console.error("Error fetching units:", error)
        // Keep default units if fetch fails
      }
    }

    fetchUnits()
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
          // Filter out inactive specifications
          const activeSpecifications = result.data.filter((spec: RFQSpecification) => spec.isActive)

          // Process specifications to handle nested subspecifications
          const processedSpecs = processSpecifications(activeSpecifications)

          console.log("Processed specifications:", processedSpecs)

          // Store the initial specifications for form reset
          setInitialSpecifications(JSON.parse(JSON.stringify(processedSpecs)))

          setRfq((prev) => ({
            ...prev,
            rfqSpecifications: processedSpecs,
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

  // Function to process specifications and handle nested subspecifications
  const processSpecifications = (specs: RFQSpecification[]): RFQSpecification[] => {
    // First, map specifications to add necessary properties
    const mappedSpecs = specs.map((spec: RFQSpecification) => {
      // Parse the unit into an array if it exists
      let selectedUnits: string[] = []
      if (spec.unit) {
        if (Array.isArray(spec.unit)) {
          selectedUnits = [...spec.unit]
        } else if (typeof spec.unit === "string") {
          selectedUnits = spec.unit.split(",")
        } else {
          selectedUnits = [String(spec.unit)]
        }
      }

      // If units are available from the API response, use them
      if (Array.isArray(spec.units) && spec.units.length > 0) {
        selectedUnits = [...spec.units]
      }

      // If allowedUnits are available, use them
      if (spec.allowedUnits && Array.isArray(spec.allowedUnits) && spec.allowedUnits.length > 0) {
        selectedUnits = [...spec.allowedUnits]
      }

      return {
        ...spec,
        value: spec.type === "DROPDOWN" || spec.type === "SELECT" ? "" : spec.type === "CHECKBOX" ? false : "",
        suggestions: Array.isArray(spec.suggestions) ? spec.suggestions : [],
        selectedUnits,
        priority: spec.priority || 0,
        level: 0, // Initialize level to 0 for all specs
      }
    })

    // Create a map for quick lookup
    const specMap = new Map<string, RFQSpecification>()
    mappedSpecs.forEach((spec) => {
      specMap.set(spec.id, spec)
    })

    // Process subspecifications and set levels
    const processSubSpecs = (specs: RFQSpecification[], level: number) => {
      specs.forEach((spec) => {
        // Set the level for this specification
        spec.level = level

        // Process subspecifications if they exist
        if (spec.subSpecifications && Array.isArray(spec.subSpecifications) && spec.subSpecifications.length > 0) {
          // Map each subspecification to ensure it has the necessary properties
          spec.subSpecifications = spec.subSpecifications.map((subSpec) => {
            // If subSpec is just an ID string, get the full object from the map
            if (typeof subSpec === "string") {
              const fullSubSpec = specMap.get(subSpec)
              if (fullSubSpec) {
                return {
                  ...fullSubSpec,
                  level: level + 1,
                  value:
                    fullSubSpec.type === "DROPDOWN" || fullSubSpec.type === "SELECT"
                      ? ""
                      : fullSubSpec.type === "CHECKBOX"
                        ? false
                        : "",
                }
              }
              // If not found, return a minimal object
              return {
                id: subSpec,
                name: subSpec,
                type: "TEXT",
                isRequired: false,
                isActive: true,
                value: "",
                level: level + 1,
              } as unknown as RFQSpecification
            }

            // If it's already an object, ensure it has the necessary properties
            return {
              ...subSpec,
              level: level + 1,
              value:
                subSpec.type === "DROPDOWN" || subSpec.type === "SELECT"
                  ? ""
                  : subSpec.type === "CHECKBOX"
                    ? false
                    : "",
              suggestions: Array.isArray(subSpec.suggestions) ? subSpec.suggestions : [],
              selectedUnits: subSpec.allowedUnits || subSpec.selectedUnits || [],
            }
          })

          // Recursively process the next level of subspecifications
          processSubSpecs(spec.subSpecifications, level + 1)
        }
      })
    }

    // Start processing from the top level (level 0)
    processSubSpecs(mappedSpecs, 0)

    // Sort specifications by priority
    const sortedSpecs = mappedSpecs.sort((a, b) => {
      const priorityA = a.priority || 0
      const priorityB = b.priority || 0

      // If both priorities are between 1-4, sort them in ascending order
      if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
        return priorityA - priorityB
      }
      // If only A's priority is between 1-4, A comes first
      else if (priorityA >= 1 && priorityA <= 4) {
        return -1
      }
      // If only B's priority is between 1-4, B comes first
      else if (priorityB >= 1 && priorityB <= 4) {
        return 1
      }
      // For all other cases, sort by priority as usual
      else {
        return priorityA - priorityB
      }
    })

    return sortedSpecs
  }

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
        rfqSpecifications: updateSpecificationValue(prev.rfqSpecifications, id, value),
      }
      console.log("Updated RFQ state:", updatedRfq)
      return updatedRfq
    })
  }

  // Helper function to update specification value, including in nested subspecifications
  const updateSpecificationValue = (
    specs: RFQSpecification[],
    id: string,
    value: string | number | boolean,
  ): RFQSpecification[] => {
    return specs.map((spec) => {
      // If this is the specification we're looking for, update its value
      if (spec.id === id) {
        return { ...spec, value }
      }

      // If this specification has subspecifications, recursively update them
      if (spec.subSpecifications && spec.subSpecifications.length > 0) {
        return {
          ...spec,
          subSpecifications: updateSpecificationValue(spec.subSpecifications, id, value),
        }
      }

      // Otherwise, return the specification unchanged
      return spec
    })
  }

  // Helper function to update specification units
  const updateSpecificationUnits = (specs: RFQSpecification[], id: string, unit: string): RFQSpecification[] => {
    return specs.map((spec) => {
      // If this is the specification we're looking for, update its selectedUnits
      if (spec.id === id) {
        return {
          ...spec,
          selectedUnits: [unit], // Set the selected unit as the first (and only) item in the array
        }
      }

      // If this specification has subspecifications, recursively update them
      if (spec.subSpecifications && spec.subSpecifications.length > 0) {
        return {
          ...spec,
          subSpecifications: updateSpecificationUnits(spec.subSpecifications, id, unit),
        }
      }

      // Otherwise, return the specification unchanged
      return spec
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

    // Validate required specifications (including nested subspecifications)
    const validateSpecifications = (specs: RFQSpecification[]) => {
      specs.forEach((spec) => {
        if (spec.isRequired && (spec.value === "" || spec.value === false)) {
          newFormErrors[spec.id] = `${spec.name} is required.`
          valid = false
        }

        // Recursively validate subspecifications
        if (spec.subSpecifications && spec.subSpecifications.length > 0) {
          validateSpecifications(spec.subSpecifications)
        }
      })
    }

    validateSpecifications(rfq.rfqSpecifications)

    setFormErrors(newFormErrors)
    console.log("Form validation result:", valid, "Errors:", newFormErrors)
    return valid
  }

  // Update the handleSubmit function to include the selected unit in the form submission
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
          setIsSubmitting(false) // Reset submission state on error
          return
        }

        const fileUploadData = await fileResponse.json()
        console.log("File upload response:", fileUploadData)

        if (!fileUploadData.data || !Array.isArray(fileUploadData.data)) {
          console.log("Expected fileUploadData.data to be an array, but got:", fileUploadData)
          setUserFriendlyError("Unexpected response format from file upload")
          setIsSubmitting(false) // Reset submission state on error
          return
        }

        uploadedFiles = fileUploadData.data.map((file: any) => ({
          id: file.id,
        }))
      }

      // Collect all specifications with values (including nested subspecifications)
      const collectSpecifications = (specs: RFQSpecification[]): any[] => {
        let result: any[] = []

        specs.forEach((spec) => {
          // Skip empty values and unchecked checkboxes
          if (spec.value === "" || spec.value === false) {
            return
          }

          // For custom values, use the custom input value instead
          let finalValue = spec.value
          if (spec.value === "custom" && customInputStates[spec.id]?.customValue) {
            finalValue = customInputStates[spec.id].customValue
          }

          const specData: any = {
            specId: spec.id,
            value: finalValue,
          }

          // If this specification has a unit and a custom unit was selected, include it
          if (spec.unit && customInputStates[spec.id]?.selectedUnit) {
            specData.unit = customInputStates[spec.id].selectedUnit
          }

          result.push(specData)

          // Recursively collect subspecifications
          if (spec.subSpecifications && spec.subSpecifications.length > 0) {
            result = [...result, ...collectSpecifications(spec.subSpecifications)]
          }
        })

        return result
      }

      const rfqSpecs = collectSpecifications(rfq.rfqSpecifications)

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
        rfqSpecs: rfqSpecs,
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
        setIsSubmitting(false) // Reset submission state on error
        return
      }

      const responseData = await formResponse.json()
      console.log("RFQ submitted successfully:", responseData)
      if (responseData.data && typeof responseData.data === "object") {
        // Store the response data temporarily for display
        const submittedRfq = responseData.data

        // Set the form as submitted
        setIsSubmitted(true)

        // Create notification after successful RFQ submission
        try {
          const notificationResponse = await fetch("https://server.networkpcb.com/rfq/notifications", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
          })

          if (notificationResponse.ok) {
            console.log("Notification created successfully")
          } else {
            console.error("Failed to create notification")
          }
        } catch (notificationError) {
          console.error("Error creating notification:", notificationError)
          // Don't disrupt the user experience if notification creation fails
        }

        // Set the submitted RFQ data for display in the success screen
        setRfq(submittedRfq)
      } else {
        console.error("Unexpected response data structure:", responseData)
        setUserFriendlyError("Unexpected response from the server. Please try again.")
        setIsSubmitting(false) // Reset submission state on error
      }
    } catch (error) {
      console.log("Error submitting RFQ:", error)
      setSubmissionError("An unexpected error occurred. Please try again.")
      setIsSubmitting(false) // Reset submission state on error
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : []
    const validFiles: File[] = []
    const invalidFiles: string[] = []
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
      "svg",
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

  // Update the renderSpecificationInput function to handle unit as an array

  // Helper function to prioritize common layer options
  const prioritizeLayerOptions = (options: string[]): string[] => {
    // Common PCB layer counts that should appear first
    const commonLayers = ["2", "4", "6", "8", "10", "12"]

    // Check if this is likely a layers dropdown by looking for these common values
    const isLayerDropdown = commonLayers.some((layer) => options.includes(layer))

    if (!isLayerDropdown) {
      return options // Return original order if not a layer dropdown
    }

    // Sort the options to prioritize common layers first
    return [...options].sort((a, b) => {
      // If both are common layers, sort them numerically
      if (commonLayers.includes(a) && commonLayers.includes(b)) {
        return Number.parseInt(a) - Number.parseInt(b)
      }
      // If only a is a common layer, it comes first
      else if (commonLayers.includes(a)) {
        return -1
      }
      // If only b is a common layer, it comes first
      else if (commonLayers.includes(b)) {
        return 1
      }
      // For non-common layers, maintain original order
      else {
        return options.indexOf(a) - options.indexOf(b)
      }
    })
  }

  // Replace the entire renderSpecificationInput function with this updated version that fixes the "other specify" issue
  function renderSpecificationInput(spec: RFQSpecification): React.ReactNode {
    // Get the state for this specification from the component-level state
    const specState = customInputStates[spec.id] || {
      showCustomInput: false,
      customValue: "",
      selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
    }

    // Determine if this specification has dimensions based on the unit property or hasDimension flag
    const hasDimension = spec.hasDimension || (spec.unit !== null && spec.unit !== undefined)

    // Handler for custom value changes
    const handleCustomValueChange = (value: string) => {
      setCustomInputStates((prev) => ({
        ...prev,
        [spec.id]: { ...(prev[spec.id] || specState), customValue: value },
      }))
      handleRFQSpecificationChange(spec.id, value)
    }

    // Handler for unit changes
    const handleUnitChange = (unit: string) => {
      // Update the local state for this specification
      setCustomInputStates((prev) => ({
        ...prev,
        [spec.id]: { ...(prev[spec.id] || specState), selectedUnit: unit },
      }))

      // Update the specification's selectedUnits array to reflect the new unit
      setRfq((prev) => {
        const updatedSpecs = updateSpecificationUnits(prev.rfqSpecifications, spec.id, unit)
        return {
          ...prev,
          rfqSpecifications: updatedSpecs,
        }
      })

      // Ensure this unit is in the global available units
      if (!availableUnits.includes(unit)) {
        setAvailableUnits((prev) => [...prev, unit])
      }

      // Synchronize this unit across all specifications
      syncUnitsAcrossSpecifications(unit)
    }

    // Add this function after the handleUnitChange function
    const syncUnitsAcrossSpecifications = (selectedUnit: string) => {
      // Update all specifications to have this unit available
      setRfq((prev) => {
        const updatedSpecs = prev.rfqSpecifications.map((spec) => {
          if (spec.hasDimension || (spec.unit !== null && spec.unit !== undefined)) {
            // Make sure this unit is in the selectedUnits array
            const currentUnits = spec.selectedUnits || []
            if (!currentUnits.includes(selectedUnit)) {
              return {
                ...spec,
                selectedUnits: [...currentUnits, selectedUnit],
              }
            }
          }
          return spec
        })
        return {
          ...prev,
          rfqSpecifications: updatedSpecs,
        }
      })
    }

    // Get available units for this specification
    const getSpecUnits = () => {
      // Always return all available units from the global state
      return availableUnits.length > 0 ? availableUnits : ["MM", "CM", "INCH"]
    }

    const specUnits = getSpecUnits()

    switch (spec.type) {
      case "TEXT":
        // If the specification has a unit, display it next to the input with a dropdown
        if (hasDimension) {
          // Check if this is likely a dimension specification (like Board Size)
          const isDimensionSpec =
            spec.name.toLowerCase().includes("size") ||
            spec.name.toLowerCase().includes("dimension") ||
            spec.name.toLowerCase().includes("board")

          if (isDimensionSpec) {
            return (
              <div>
                <div className="flex items-center space-x-2">
                  <Input
                    id={`spec-${spec.id}`}
                    value={spec.value as string}
                    onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
                    placeholder={`Enter ${spec.name} (e.g., 10 x 10)`}
                    className="flex-1"
                  />
                  <Select
                    value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
                    onValueChange={handleUnitChange}
                  >
                    <SelectTrigger className="w-[120px]">
                      <SelectValue placeholder="Unit" />
                    </SelectTrigger>
                    <SelectContent>
                      {specUnits.map((unit) => (
                        <SelectItem key={unit} value={unit}>
                          {unit}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                {spec.value && spec.value !== "" && isValidNumberOrDimension(String(spec.value)) && (
                  <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
                    <p className="font-medium mb-1">Conversion:</p>
                    {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
                  </div>
                )}
                {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
              </div>
            )
          } else {
            // Regular dimension input (not width x height)
            return (
              <div>
                <div className="flex items-center space-x-2">
                  <Input
                    id={`spec-${spec.id}`}
                    value={spec.value as string}
                    onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
                    placeholder={`Enter ${spec.name}`}
                    className="flex-1"
                  />
                  <Select
                    value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
                    onValueChange={handleUnitChange}
                  >
                    <SelectTrigger className="w-[120px]">
                      <SelectValue placeholder="Unit" />
                    </SelectTrigger>
                    <SelectContent>
                      {specUnits.map((unit) => (
                        <SelectItem key={unit} value={unit}>
                          {unit}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                {spec.value && spec.value !== "" && isValidNumberOrDimension(String(spec.value)) && (
                  <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
                    <p className="font-medium mb-1">Conversion:</p>
                    {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
                  </div>
                )}
                {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
              </div>
            )
          }
        }

        return (
          <div>
            <Input
              id={`spec-${spec.id}`}
              value={spec.value as string}
              onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
              placeholder={`Enter ${spec.name}`}
            />
            {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
          </div>
        )
      case "DROPDOWN":
      case "SELECT":
        // Parse options if they exist
        let options: string[] = []
        try {
          if (spec.options) {
            options = JSON.parse(spec.options)
          } else if (spec.suggestions && Array.isArray(spec.suggestions)) {
            options = spec.suggestions
          }
        } catch (e) {
          console.error("Error parsing options for specification:", spec.id, e)
        }

        // Add this line after parsing options to prioritize layer options
        options = prioritizeLayerOptions(options)

        // Check if this specification allows custom input
        const allowCustom = spec.allowCustom !== undefined ? spec.allowCustom : true

        // Determine if we should show the custom input field - simplified logic
        const isCustomSelected = spec.value === "custom"

        // Debug logging
        console.log(`Rendering dropdown for spec ${spec.id}:`, {
          value: spec.value,
          isCustomSelected,
          showCustomInput: customInputStates[spec.id]?.showCustomInput,
          customValue: customInputStates[spec.id]?.customValue,
        })

        // If the specification has a unit, display it next to the dropdown with a unit dropdown
        if (hasDimension) {
          return (
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="flex-1">
                  <Select
                    value={isCustomSelected ? "custom" : (spec.value as string) || "default"}
                    onValueChange={(value) => {
                      console.log(`Dropdown value changed to: ${value} for spec ${spec.id}`)

                      if (value === "custom") {
                        // For custom option
                        console.log("Custom option selected")
                        setCustomInputStates((prev) => ({
                          ...prev,
                          [spec.id]: {
                            ...(prev[spec.id] || {}),
                            showCustomInput: true,
                            customValue: "",
                          },
                        }))
                        handleRFQSpecificationChange(spec.id, "custom")
                      } else {
                        // For regular options
                        console.log("Regular option selected:", value)
                        setCustomInputStates((prev) => ({
                          ...prev,
                          [spec.id]: {
                            ...(prev[spec.id] || {}),
                            showCustomInput: false,
                            customValue: "",
                          },
                        }))
                        handleRFQSpecificationChange(spec.id, value)
                      }
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={`Select ${spec.name}`} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">Select an option</SelectItem>
                      {options.map((option, index) => (
                        <SelectItem key={index} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                      {allowCustom && <SelectItem value="custom">Other (specify)</SelectItem>}
                    </SelectContent>
                  </Select>
                </div>
                <Select
                  value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
                  onValueChange={handleUnitChange}
                >
                  <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="Unit" />
                  </SelectTrigger>
                  <SelectContent>
                    {specUnits.map((unit) => (
                      <SelectItem key={unit} value={unit}>
                        {unit}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {spec.value && spec.value !== "" && spec.value !== "default" && spec.value !== "custom" && (
                <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
                  <p className="font-medium mb-1">Conversion:</p>
                  {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
                </div>
              )}

              {isCustomSelected && (
                <div className="mt-2 flex items-center space-x-2">
                  <Input
                    placeholder="Enter custom value"
                    value={specState.customValue || ""}
                    onChange={(e) => {
                      const newValue = e.target.value
                      console.log(`Custom input changed to: ${newValue} for spec ${spec.id}`)
                      setCustomInputStates((prev) => ({
                        ...prev,
                        [spec.id]: { ...(prev[spec.id] || specState), customValue: newValue },
                      }))
                      // Keep the spec.value as "custom" but store the actual value in customValue
                      // This ensures the dropdown continues to show "Other (specify)"
                    }}
                    className="border-green-300 focus:border-green-500 flex-1"
                  />
                  <Select
                    value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
                    onValueChange={handleUnitChange}
                  >
                    <SelectTrigger className="w-[120px]">
                      <SelectValue placeholder="Unit" />
                    </SelectTrigger>
                    <SelectContent>
                      {specUnits.map((unit) => (
                        <SelectItem key={unit} value={unit}>
                          {unit}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {isCustomSelected && specState.customValue && isValidNumberOrDimension(specState.customValue) && (
                <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
                  <p className="font-medium mb-1">Conversion:</p>
                  {generateConversionText(specState.customValue, specState.selectedUnit || "MM")}
                </div>
              )}

              {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
            </div>
          )
        }

        return (
          <div className="space-y-2">
            <Select
              value={isCustomSelected ? "custom" : (spec.value as string) || "default"}
              onValueChange={(value) => {
                console.log(`Dropdown value changed to: ${value} for spec ${spec.id}`)

                if (value === "custom") {
                  // For custom option
                  console.log("Custom option selected")
                  setCustomInputStates((prev) => ({
                    ...prev,
                    [spec.id]: {
                      ...(prev[spec.id] || {}),
                      showCustomInput: true,
                      customValue: "",
                    },
                  }))
                  handleRFQSpecificationChange(spec.id, "custom")
                } else {
                  // For regular options
                  console.log("Regular option selected:", value)
                  setCustomInputStates((prev) => ({
                    ...prev,
                    [spec.id]: {
                      ...(prev[spec.id] || {}),
                      showCustomInput: false,
                      customValue: "",
                    },
                  }))
                  handleRFQSpecificationChange(spec.id, value)
                }
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder={`Select ${spec.name}`} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">Select an option</SelectItem>
                {options.map((option, index) => (
                  <SelectItem key={index} value={option}>
                    {option}
                  </SelectItem>
                ))}
                {allowCustom && <SelectItem value="custom">Other (specify)</SelectItem>}
              </SelectContent>
            </Select>
            {isCustomSelected && (
              <div className="mt-2">
                <Input
                  placeholder="Enter custom value"
                  value={specState.customValue || ""}
                  onChange={(e) => {
                    const newValue = e.target.value
                    console.log(`Custom input changed to: ${newValue} for spec ${spec.id}`)
                    setCustomInputStates((prev) => ({
                      ...prev,
                      [spec.id]: { ...(prev[spec.id] || specState), customValue: newValue },
                    }))
                    // Keep the spec.value as "custom" but store the actual value in customValue
                    // This ensures the dropdown continues to show "Other (specify)"
                  }}
                  className="border-green-300 focus:border-green-500"
                />
              </div>
            )}
            {isCustomSelected && specState.customValue && isValidNumberOrDimension(specState.customValue) && (
              <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
                <p className="font-medium mb-1">Conversion:</p>
                {generateConversionText(specState.customValue, specState.selectedUnit || "MM")}
              </div>
            )}
            {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
          </div>
        )
      case "CHECKBOX":
        return (
          <div className="flex items-center space-x-2">
            <Checkbox
              id={`spec-${spec.id}`}
              checked={spec.value as boolean}
              onCheckedChange={(checked) => handleRFQSpecificationChange(spec.id, checked)}
            />
            <Label htmlFor={`spec-${spec.id}`} className="text-sm">
              {spec.name}
            </Label>
            {formErrors[spec.id] && <p className="text-red-500 text-xs ml-2">{formErrors[spec.id]}</p>}
          </div>
        )
      default:
        return null
    }
  }

  // Replace the renderSpecification function with this updated version
  const renderSpecification = (spec: RFQSpecification) => {
    // Check if this specification has subspecifications
    const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

    if (!hasSubSpecs) {
      // For specifications without subspecifications, render normally
      return (
        <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[250px]">
              {spec.type === "CHECKBOX" ? (
                renderSpecificationInput(spec)
              ) : (
                <>
                  <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
                    {spec.name}
                    {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  {renderSpecificationInput(spec)}
                </>
              )}
            </div>
          </div>
        </div>
      )
    } else {
      // For specifications with subspecifications, render the main spec normally
      return (
        <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[250px]">
              {spec.type === "CHECKBOX" ? (
                renderSpecificationInput(spec)
              ) : (
                <>
                  <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
                    {spec.name}
                    {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  {renderSpecificationInput(spec)}
                </>
              )}
            </div>
          </div>
        </div>
      )
    }
  }

  // Add this function to render all specifications including subspecifications
  const renderAllSpecifications = (specs: RFQSpecification[]) => {
    return specs.map((spec) => {
      // Check if this specification has subspecifications
      const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

      if (!hasSubSpecs) {
        // For specifications without subspecifications, render normally
        return (
          <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[250px]">
                {spec.type === "CHECKBOX" ? (
                  renderSpecificationInput(spec)
                ) : (
                  <>
                    <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
                      {spec.name}
                      {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
                    </Label>
                    {renderSpecificationInput(spec)}
                  </>
                )}
              </div>
            </div>
          </div>
        )
      } else {
        // For specifications with subspecifications, display them directly without accordion
        return (
          <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[250px]">
                {spec.type === "CHECKBOX" ? (
                  renderSpecificationInput(spec)
                ) : (
                  <>
                    <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
                      {spec.name}
                      {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
                    </Label>
                    {renderSpecificationInput(spec)}
                  </>
                )}
              </div>
            </div>

            {/* Render subspecifications directly without accordion */}
            <div className=" mt-3">
              {spec.subSpecifications?.map((subSpec) => (
                <div key={subSpec.id} className="bg-gray-50 p-3 rounded-md mb-2">
                  <Label htmlFor={`spec-${subSpec.id}`} className="font-medium text-sm mb-2 block">
                    {subSpec.name}
                    {subSpec.isRequired && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  {renderSpecificationInput(subSpec)}
                </div>
              ))}
            </div>
          </div>
        )
      }
    })
  }

  // Function to sort specifications by priority
  function sortSpecifications(specs: RFQSpecification[]): RFQSpecification[] {
    return [...specs].sort((a, b) => {
      const priorityA = a.priority || 0
      const priorityB = b.priority || 0

      // Sort by priority (prioritize 1-4, then sort the rest)
      if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
        return priorityA - priorityB
      } else if (priorityA >= 1 && priorityA <= 4) {
        return -1
      } else if (priorityB >= 1 && priorityB <= 4) {
        return 1
      } else {
        return priorityA - priorityB
      }
    })
  }

  // Function to get all checkbox specifications (including those with subspecifications)
  const getAllCheckboxSpecifications = () => {
    // Get top-level checkbox specifications
    const topLevelCheckboxes = rfq.rfqSpecifications.filter((spec) => !spec.parentId && spec.type === "CHECKBOX")

    // Get specifications with subspecifications that include checkboxes
    const specsWithCheckboxSubspecs = rfq.rfqSpecifications.filter(
      (spec) =>
        !spec.parentId &&
        spec.type !== "CHECKBOX" &&
        spec.subSpecifications &&
        spec.subSpecifications.some((subSpec) => subSpec.type === "CHECKBOX"),
    )

    return sortSpecifications([...topLevelCheckboxes, ...specsWithCheckboxSubspecs])
  }

  return (
    <PublicLayout>
      <div className="min-h-screen ">
        <div className="min-h-screen w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
          <div className="mt-32 ">
            <section className="w-full max-w-[1300px] mx-auto rounded-lg shadow-xl overflow-hidden mt-10  border  border-gray-200b">
              <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6  text-black">
                <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0 mt-5">Request for Quote</h1>
                <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left ">
                  <div className="flex items-center bg-white/20 rounded-full px-3 py-1 ">
                    <Phone className="h-4 w-4 mr-2 mt-5" />
                    <span className="text-sm mt-5">(408) 943-8760</span>
                  </div>
                  <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
                    <Mail className="h-4 mt-5 w-4 mr-2" />
                    <a href="mailto:sales@networkpcb.com" className="hover:underline mt-5 text-sm">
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
                    <Card className="w-full p-2 sm:p-6 shadow-md  border-t-green-700 border-t-2">
                      <CardContent className="p-4 sm:p-6">
                        <form
                          onSubmit={(e) => {
                            e.preventDefault()
                            handleSubmit()
                          }}
                          className="space-y-6 "
                        >
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
                            <div className="space-y-2">
                              <Label htmlFor="name">
                                Name <span className="text-red-600 ml-1 text-base">*</span>
                              </Label>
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
                              <Label htmlFor="email">
                                Email <span className="text-red-600 ml-1 text-base">*</span>
                              </Label>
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
                              <Label htmlFor="mobile">Contact Number</Label>
                              <Input
                                id="mobile"
                                name="mobile"
                                type="tel"
                                placeholder="Enter your contact number"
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

                          <div className="space-y-2 ">
                            <Label className="font-medium">Service Type (Check all that apply)</Label>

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
                                <AccordionTrigger className="font-medium">
                                  Add Board Specifications (optional)
                                </AccordionTrigger>
                                <AccordionContent>
                                  {rfq.rfqSpecifications.length > 0 ? (
                                    <div className="space-y-6">
                                      {/* Section 1: All Non-Checkbox Specifications */}
                                      <div className="">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                          {renderAllSpecifications(
                                            sortSpecifications(
                                              rfq.rfqSpecifications.filter(
                                                (spec) => !spec.parentId && spec.type !== "CHECKBOX",
                                              ),
                                            ),
                                          )}
                                        </div>
                                      </div>

                                      {/* Section 2: All Checkbox Specifications */}
                                      <div className="">
                                        <h3 className="text-sm font-medium mb-3">Additional Options</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                          {sortSpecifications(
                                            rfq.rfqSpecifications.filter(
                                              (spec) => !spec.parentId && spec.type === "CHECKBOX",
                                            ),
                                          ).map((spec) => renderSpecification(spec))}
                                        </div>
                                      </div>
                                    </div>
                                  ) : (
                                    <p className="text-gray-500 py-2">No specifications available</p>
                                  )}
                                </AccordionContent>
                              </AccordionItem>
                            </Accordion>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                              id="description"
                              name="description"
                              placeholder="Enter description "
                              rows={4}
                              onChange={handleInputChange}
                            />
                          </div>

                          <div className="relative">
                            <Label htmlFor="file-upload" className="block mb-2 text-sm font-medium text-gray-700">
                              Upload Files
                            </Label>
                            <input
                              type="file"
                              id="file-upload"
                              onChange={(e) => {
                                handleFileChange(e)
                                setFileInfoOpen(true) // Open accordion when files are selected
                              }}
                              multiple
                              className="hidden"
                            />
                            <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
                              <label
                                htmlFor="file-upload"
                                className="cursor-pointer flex items-center px-4 py-2 bg-white rounded-md border-2 text-sm font-semibold hover:bg-blue-50 transition-colors"
                                onClick={() => setFileInfoOpen(true)} // Open accordion when button is clicked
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

                          <Accordion
                            type="single"
                            collapsible
                            className="w-full mt-4"
                            value={fileInfoOpen ? "file-info" : ""}
                            onValueChange={(value) => setFileInfoOpen(value === "file-info")}
                          >
                            <AccordionItem value="file-info">
                              <AccordionTrigger className="text-sm text-green-800 font-medium">
                                Accepted files and upload guidelines
                              </AccordionTrigger>
                              <AccordionContent>
                                <div className="border border-green-200 rounded-md p-4">
                                  <p className="text-[12px] text-green-700 mb-2">
                                    {`zip or rar format with BOM/P&P files; XLSX, DOC, CSV, PDF, TXT, CAD/CAM files ["zip", "rar", "xls", "xlsx", "doc", "docx", "csv", "pdf", "txt",
      "sch", "schdoc", "brd", "pcb", "pcbdoc", "dsn", "prjpcb",
      "dxf", "dwg", "step", "stp", "iges", "igs",  "schdoc", "brd", "pcb", "pcbdoc", "dsn", "prjpcb",
      "dxf", "dwg", "step", "stp", "iges", "igs",
      "gbr", "ger", "gbl", "gtl", "gbs", "gts", "gbo", "gto", "gm1", "gko",
      "drl", "xln", "ncl", "ncl",
      "pos", "bom",
      "fab", "asm",
      "tgz", "tar.gz", "xmlz",
      "sim", "net", "specctra",
      "cam", "job",
      "lbr", "prt",
      "jpg", "jpeg", "png",
      "hpgl", "asc" , "svg"]`}
                                  </p>

                                  <ul className="text-sm text-green-700 list-disc list-inside space-y-1">
                                    <li>Zip files within Zip files are not accepted and will be rejected.</li>
                                    <li>Maximum file size: 200MB per file, 1000MB total per upload session.</li>
                                    <li>Nested archives are limited to one level deep.</li>
                                    <li>BOM and P&P files must be included within zip or rar archives.</li>
                                  </ul>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          </Accordion>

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
                            <Button
                              type="submit"
                              className="w-full sm:w-auto px-8 bg-black  text-white"
                              disabled={isSubmitting}
                            >
                              {isSubmitting ? "Submitting..." : "Submit RFQ"}
                            </Button>
                          </div>
                        </form>
                      </CardContent>
                    </Card>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-8 max-w-md mx-auto"
                  >
                    <div className="bg-white rounded-lg shadow-xl p-6 border-t-4 border-t-green-500">
                      <div className="flex flex-col items-center text-center">
                        <div className="rounded-full bg-green-100 p-3 mb-4">
                          <CheckCircle className="text-green-500 h-12 w-12" />
                        </div>
                        <h2 className="text-2xl font-bold text-green-700 mb-2">Request Submitted Successfully!</h2>
                        <p className="text-gray-600 mb-6">
                          Thank you for your RFQ submission. Our team will review your request and get back to you
                          shortly.
                        </p>

                        <div className="bg-gray-50 w-full p-4 rounded-md mb-6 border border-gray-200">
                          <div className="text-left">
                            <p className="text-sm text-gray-500 mb-1">Reference Number:</p>
                            <p className="font-medium">{rfq.id || "RFQ-" + new Date().getTime()}</p>

                            <p className="text-sm text-gray-500 mt-3 mb-1">Submitted On:</p>
                            <p className="font-medium">{new Date().toLocaleString()}</p>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 w-full">
                          <Button onClick={() => resetForm()} variant="outline" className="flex-1">
                            Submit Another Request
                          </Button>
                          <Button onClick={() => router.push("/")} className="flex-1 bg-blue-600 hover:bg-blue-700">
                            Return to Home
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>
          </div>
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

// // At the top of the file, add the import for the convert-units library
// import convert from "convert-units"

// interface ServiceType {
//   id: string
//   name: string
// }

// interface RFQSpecification {
//   allowedUnits: string[] | undefined
//   units: any
//   id: string
//   name: string
//   slug: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
//   isRequired: boolean
//   isActive: boolean
//   serviceId: string | null
//   createdAt: string
//   updatedAt: string
//   unit: string[] | string | null
//   partNumber: string | null
//   layers: string | null
//   options: string | null
//   suggestions?: string[]
//   value: string | number | boolean
//   allowCustom?: boolean
//   selectedUnits?: string[] // For UI purposes
//   priority?: number // Add priority field
//   specificationGroupId?: string
//   specificationGroupName?: string
//   hasDimension?: boolean
//   parentId?: string
//   hasSubSpecification?: boolean
//   subSpecifications?: RFQSpecification[]
//   level?: number // For tracking nesting level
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
//     newsletter: false,
//   })
//   const [submissionError, setSubmissionError] = useState<string | null>(null)
//   const [userFriendlyError, setUserFriendlyError] = useState<string | null>(null)

//   const [terms, setTerms] = useState(false)
//   const [serviceTypes, setServiceTypes] = useState<ServiceType[]>([])
//   const [selectedFiles, setSelectedFiles] = useState<File[]>([])
//   const [showSpecifications, setShowSpecifications] = useState(false)
//   const [availableUnits, setAvailableUnits] = useState<string[]>(["MM", "CM", "INCH"]) // Default units

//   // Add these state variables at the component level, near the other useState declarations:
//   const [customInputStates, setCustomInputStates] = useState<
//     Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }>
//   >({})
//   const [fileInfoOpen, setFileInfoOpen] = useState(false)

//   // Store the initial specifications to use when resetting the form
//   const [initialSpecifications, setInitialSpecifications] = useState<RFQSpecification[]>([])

//   // Function to reset the form to its initial state
//   const resetForm = () => {
//     setRfq({
//       id: "",
//       name: "",
//       customerId: null,
//       createdAt: "",
//       projectName: "",
//       company: "",
//       mobile: "",
//       email: "",
//       address: "",
//       description: "",
//       quantity: "",
//       updatedAt: "",
//       deletedAt: null,
//       createdBy: null,
//       status: "PENDING",
//       isArchived: false,
//       services: [],
//       rfqSpecifications:
//         initialSpecifications.length > 0
//           ? JSON.parse(JSON.stringify(initialSpecifications)) // Deep clone to avoid reference issues
//           : [],
//       files: [],
//       newsletter: false,
//     })
//     setTerms(false)
//     setSelectedFiles([])
//     setCustomInputStates({})
//     setFormErrors({})
//     setSubmissionError(null)
//     setUserFriendlyError(null)
//     setIsSubmitted(false)
//     setIsSubmitting(false) // Make sure submission state is reset
//     setError(null) // Reset any error state
//   }

//   // Add this function at the beginning of the component to ensure state is properly initialized for all specs including subspecifications
//   useEffect(() => {
//     // Initialize state for all specifications and subspecifications
//     const initializeSpecStates = (specs: RFQSpecification[]) => {
//       const newStates: Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }> = {}

//       // Process each specification
//       specs.forEach((spec) => {
//         // Initialize state for this specification
//         newStates[spec.id] = {
//           showCustomInput: false,
//           customValue: "",
//           selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
//         }

//         // Recursively process subspecifications
//         if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//           spec.subSpecifications.forEach((subSpec) => {
//             // Initialize state for this subspecification
//             newStates[subSpec.id] = {
//               showCustomInput: false,
//               customValue: "",
//               selectedUnit: subSpec.selectedUnits && subSpec.selectedUnits.length > 0 ? subSpec.selectedUnits[0] : "MM",
//             }

//             // If this subspecification has its own subspecifications, process them too
//             if (subSpec.subSpecifications && subSpec.subSpecifications.length > 0) {
//               initializeSpecStates(subSpec.subSpecifications)
//             }
//           })
//         }
//       })

//       // Update the state with all initialized values
//       setCustomInputStates((prev) => ({
//         ...prev,
//         ...newStates,
//       }))
//     }

//     // Call the function whenever rfq.rfqSpecifications changes
//     if (rfq.rfqSpecifications.length > 0) {
//       initializeSpecStates(rfq.rfqSpecifications)
//     }
//   }, [rfq.rfqSpecifications])

//   // Replace the parseDimensions function with this improved version that handles all cases consistently
//   const parseDimensions = (value: string) => {
//     if (!value || typeof value !== "string") return { isDimension: false, value: 0 }

//     // Try to parse dimensions in various formats: "width x height", "width*height", "widthxheight"
//     // This regex handles formats with or without spaces around the separator
//     const dimensionMatch = value.match(/^\s*(\d+(?:\.\d+)?)\s*(?:x|×|\*)\s*(\d+(?:\.\d+)?)\s*$/i)

//     if (dimensionMatch) {
//       return {
//         isDimension: true,
//         width: Number.parseFloat(dimensionMatch[1]),
//         height: Number.parseFloat(dimensionMatch[2]),
//       }
//     }

//     return {
//       isDimension: false,
//       value: isNaN(Number(value)) ? 0 : Number(value),
//     }
//   }

//   // Add this utility function for unit conversions using the library
//   const convertUnit = (value: number, fromUnit: string, toUnit: string): string => {
//     try {
//       // Map our unit names to the library's unit names
//       const unitMap: Record<string, string> = {
//         MM: "mm",
//         CM: "cm",
//         INCH: "in",
//       }

//       // Convert using the library
//       const result = convert(value)
//         .from((unitMap[fromUnit] as convert.Unit) || "mm")
//         .to((unitMap[toUnit] as convert.Unit) || "mm")
//       return result.toFixed(2)
//     } catch (error) {
//       console.error("Error converting units:", error)
//       return "0.00" // Return a default value if conversion fails
//     }
//   }

//   // Add this function to generate conversion text for dimensions
//   const generateConversionText = (value: string, selectedUnit: string) => {
//     const dimensions = parseDimensions(value)

//     if (dimensions.isDimension) {
//       const { width, height } = dimensions
//       return (
//         <ul className="space-y-1">
//           {selectedUnit === "MM" && (
//             <>
//               <li>{`${width} × ${height} mm = ${convertUnit(width || 0, "MM", "CM")} × ${convertUnit(height || 0, "MM", "CM")} cm`}</li>
//               <li>{`${width} × ${height} mm = ${convertUnit(width || 0, "MM", "INCH")} × ${convertUnit(height || 0, "MM", "INCH")} inches`}</li>
//             </>
//           )}
//           {selectedUnit === "CM" && (
//             <>
//               <li>{`${width} × ${height} cm = ${convertUnit(width || 0, "CM", "MM")} × ${convertUnit(height || 0, "CM", "MM")} mm`}</li>
//               <li>{`${width} × ${height} cm = ${convertUnit(width || 0, "CM", "INCH")} × ${convertUnit(height || 0, "CM", "INCH")} inches`}</li>
//             </>
//           )}
//           {selectedUnit === "INCH" && (
//             <>
//               <li>{`${width} × ${height} inches = ${convertUnit(width || 0, "INCH", "MM")} × ${convertUnit(height || 0, "INCH", "MM")} mm`}</li>
//               <li>{`${width} × ${height} inches = ${convertUnit(width || 0, "INCH", "CM")} × ${convertUnit(height || 0, "INCH", "CM")} cm`}</li>
//             </>
//           )}
//         </ul>
//       )
//     } else {
//       // If not in width x height format, show regular conversions
//       const numValue = Number(value)
//       return (
//         <ul className="space-y-1">
//           {selectedUnit === "MM" && (
//             <>
//               <li>{`${value} mm = ${convertUnit(numValue, "MM", "CM")} cm`}</li>
//               <li>{`${value} mm = ${convertUnit(numValue, "MM", "INCH")} inches`}</li>
//             </>
//           )}
//           {selectedUnit === "CM" && (
//             <>
//               <li>{`${value} cm = ${convertUnit(numValue, "CM", "MM")} mm`}</li>
//               <li>{`${value} cm = ${convertUnit(numValue, "CM", "INCH")} inches`}</li>
//             </>
//           )}
//           {selectedUnit === "INCH" && (
//             <>
//               <li>{`${value} inches = ${convertUnit(numValue, "INCH", "MM")} mm`}</li>
//               <li>{`${value} inches = ${convertUnit(numValue, "INCH", "CM")} cm`}</li>
//             </>
//           )}
//         </ul>
//       )
//     }
//   }

//   // Add this function to validate if a value is a valid number or dimension
//   const isValidNumberOrDimension = (value: string): boolean => {
//     if (!value || value.trim() === "") return false

//     // Check if it's a valid dimension (e.g., "10 x 10")
//     const dimensionMatch = value.match(/^\s*(\d+(?:\.\d+)?)\s*(?:x|×|\*)\s*(\d+(?:\.\d+)?)\s*$/i)
//     if (dimensionMatch) return true

//     // Check if it's a valid number
//     const numValue = Number(value)
//     return !isNaN(numValue)
//   }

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

//   // Fetch available units
//   useEffect(() => {
//     const fetchUnits = async () => {
//       try {
//         const response = await fetch("https://server.networkpcb.com/specifications/units")
//         if (response.ok) {
//           const data = await response.json()
//           if (Array.isArray(data.data) && data.data.length > 0) {
//             setAvailableUnits(data.data)
//           }
//         }
//       } catch (error) {
//         console.error("Error fetching units:", error)
//         // Keep default units if fetch fails
//       }
//     }

//     fetchUnits()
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
//           // Filter out inactive specifications
//           const activeSpecifications = result.data.filter((spec: RFQSpecification) => spec.isActive)

//           // Process specifications to handle nested subspecifications
//           const processedSpecs = processSpecifications(activeSpecifications)

//           console.log("Processed specifications:", processedSpecs)

//           // Store the initial specifications for form reset
//           setInitialSpecifications(JSON.parse(JSON.stringify(processedSpecs)))

//           setRfq((prev) => ({
//             ...prev,
//             rfqSpecifications: processedSpecs,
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

//   // Function to process specifications and handle nested subspecifications
//   const processSpecifications = (specs: RFQSpecification[]): RFQSpecification[] => {
//     // First, map specifications to add necessary properties
//     const mappedSpecs = specs.map((spec: RFQSpecification) => {
//       // Parse the unit into an array if it exists
//       let selectedUnits: string[] = []
//       if (spec.unit) {
//         if (Array.isArray(spec.unit)) {
//           selectedUnits = [...spec.unit]
//         } else if (typeof spec.unit === "string") {
//           selectedUnits = spec.unit.split(",")
//         } else {
//           selectedUnits = [String(spec.unit)]
//         }
//       }

//       // If units are available from the API response, use them
//       if (Array.isArray(spec.units) && spec.units.length > 0) {
//         selectedUnits = [...spec.units]
//       }

//       // If allowedUnits are available, use them
//       if (spec.allowedUnits && Array.isArray(spec.allowedUnits) && spec.allowedUnits.length > 0) {
//         selectedUnits = [...spec.allowedUnits]
//       }

//       return {
//         ...spec,
//         value: spec.type === "DROPDOWN" || spec.type === "SELECT" ? "" : spec.type === "CHECKBOX" ? false : "",
//         suggestions: Array.isArray(spec.suggestions) ? spec.suggestions : [],
//         selectedUnits,
//         priority: spec.priority || 0,
//         level: 0, // Initialize level to 0 for all specs
//       }
//     })

//     // Create a map for quick lookup
//     const specMap = new Map<string, RFQSpecification>()
//     mappedSpecs.forEach((spec) => {
//       specMap.set(spec.id, spec)
//     })

//     // Process subspecifications and set levels
//     const processSubSpecs = (specs: RFQSpecification[], level: number) => {
//       specs.forEach((spec) => {
//         // Set the level for this specification
//         spec.level = level

//         // Process subspecifications if they exist
//         if (spec.subSpecifications && Array.isArray(spec.subSpecifications) && spec.subSpecifications.length > 0) {
//           // Map each subspecification to ensure it has the necessary properties
//           spec.subSpecifications = spec.subSpecifications.map((subSpec) => {
//             // If subSpec is just an ID string, get the full object from the map
//             if (typeof subSpec === "string") {
//               const fullSubSpec = specMap.get(subSpec)
//               if (fullSubSpec) {
//                 return {
//                   ...fullSubSpec,
//                   level: level + 1,
//                   value:
//                     fullSubSpec.type === "DROPDOWN" || fullSubSpec.type === "SELECT"
//                       ? ""
//                       : fullSubSpec.type === "CHECKBOX"
//                         ? false
//                         : "",
//                 }
//               }
//               // If not found, return a minimal object
//               return {
//                 id: subSpec,
//                 name: subSpec,
//                 type: "TEXT",
//                 isRequired: false,
//                 isActive: true,
//                 value: "",
//                 level: level + 1,
//               } as unknown as RFQSpecification
//             }

//             // If it's already an object, ensure it has the necessary properties
//             return {
//               ...subSpec,
//               level: level + 1,
//               value:
//                 subSpec.type === "DROPDOWN" || subSpec.type === "SELECT"
//                   ? ""
//                   : subSpec.type === "CHECKBOX"
//                     ? false
//                     : "",
//               suggestions: Array.isArray(subSpec.suggestions) ? subSpec.suggestions : [],
//               selectedUnits: subSpec.allowedUnits || subSpec.selectedUnits || [],
//             }
//           })

//           // Recursively process the next level of subspecifications
//           processSubSpecs(spec.subSpecifications, level + 1)
//         }
//       })
//     }

//     // Start processing from the top level (level 0)
//     processSubSpecs(mappedSpecs, 0)

//     // Sort specifications by priority
//     const sortedSpecs = mappedSpecs.sort((a, b) => {
//       const priorityA = a.priority || 0
//       const priorityB = b.priority || 0

//       // If both priorities are between 1-4, sort them in ascending order
//       if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
//         return priorityA - priorityB
//       }
//       // If only A's priority is between 1-4, A comes first
//       else if (priorityA >= 1 && priorityA <= 4) {
//         return -1
//       }
//       // If only B's priority is between 1-4, B comes first
//       else if (priorityB >= 1 && priorityB <= 4) {
//         return 1
//       }
//       // For all other cases, sort by priority as usual
//       else {
//         return priorityA - priorityB
//       }
//     })

//     return sortedSpecs
//   }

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
//         rfqSpecifications: updateSpecificationValue(prev.rfqSpecifications, id, value),
//       }
//       console.log("Updated RFQ state:", updatedRfq)
//       return updatedRfq
//     })
//   }

//   // Helper function to update specification value, including in nested subspecifications
//   const updateSpecificationValue = (
//     specs: RFQSpecification[],
//     id: string,
//     value: string | number | boolean,
//   ): RFQSpecification[] => {
//     return specs.map((spec) => {
//       // If this is the specification we're looking for, update its value
//       if (spec.id === id) {
//         return { ...spec, value }
//       }

//       // If this specification has subspecifications, recursively update them
//       if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//         return {
//           ...spec,
//           subSpecifications: updateSpecificationValue(spec.subSpecifications, id, value),
//         }
//       }

//       // Otherwise, return the specification unchanged
//       return spec
//     })
//   }

//   // Helper function to update specification units
//   const updateSpecificationUnits = (specs: RFQSpecification[], id: string, unit: string): RFQSpecification[] => {
//     return specs.map((spec) => {
//       // If this is the specification we're looking for, update its selectedUnits
//       if (spec.id === id) {
//         return {
//           ...spec,
//           selectedUnits: [unit], // Set the selected unit as the first (and only) item in the array
//         }
//       }

//       // If this specification has subspecifications, recursively update them
//       if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//         return {
//           ...spec,
//           subSpecifications: updateSpecificationUnits(spec.subSpecifications, id, unit),
//         }
//       }

//       // Otherwise, return the specification unchanged
//       return spec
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

//     // Validate required specifications (including nested subspecifications)
//     const validateSpecifications = (specs: RFQSpecification[]) => {
//       specs.forEach((spec) => {
//         if (spec.isRequired && (spec.value === "" || spec.value === false)) {
//           newFormErrors[spec.id] = `${spec.name} is required.`
//           valid = false
//         }

//         // Recursively validate subspecifications
//         if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//           validateSpecifications(spec.subSpecifications)
//         }
//       })
//     }

//     validateSpecifications(rfq.rfqSpecifications)

//     setFormErrors(newFormErrors)
//     console.log("Form validation result:", valid, "Errors:", newFormErrors)
//     return valid
//   }

//   // Update the handleSubmit function to include the selected unit in the form submission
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
//           setIsSubmitting(false) // Reset submission state on error
//           return
//         }

//         const fileUploadData = await fileResponse.json()
//         console.log("File upload response:", fileUploadData)

//         if (!fileUploadData.data || !Array.isArray(fileUploadData.data)) {
//           console.log("Expected fileUploadData.data to be an array, but got:", fileUploadData)
//           setUserFriendlyError("Unexpected response format from file upload")
//           setIsSubmitting(false) // Reset submission state on error
//           return
//         }

//         uploadedFiles = fileUploadData.data.map((file: any) => ({
//           id: file.id,
//         }))
//       }

//       // Collect all specifications with values (including nested subspecifications)
//       const collectSpecifications = (specs: RFQSpecification[]): any[] => {
//         let result: any[] = []

//         specs.forEach((spec) => {
//           // Skip empty values and unchecked checkboxes
//           if (spec.value === "" || spec.value === false) {
//             return
//           }

//           // For custom values, use the custom input value instead
//           let finalValue = spec.value
//           if (spec.value === "custom" && customInputStates[spec.id]?.customValue) {
//             finalValue = customInputStates[spec.id].customValue
//           }

//           const specData: any = {
//             specId: spec.id,
//             value: finalValue,
//           }

//           // If this specification has a unit and a custom unit was selected, include it
//           if (spec.unit && customInputStates[spec.id]?.selectedUnit) {
//             specData.unit = customInputStates[spec.id].selectedUnit
//           }

//           result.push(specData)

//           // Recursively collect subspecifications
//           if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//             result = [...result, ...collectSpecifications(spec.subSpecifications)]
//           }
//         })

//         return result
//       }

//       const rfqSpecs = collectSpecifications(rfq.rfqSpecifications)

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
//         rfqSpecs: rfqSpecs,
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
//         setIsSubmitting(false) // Reset submission state on error
//         return
//       }

//       const responseData = await formResponse.json()
//       console.log("RFQ submitted successfully:", responseData)
//       if (responseData.data && typeof responseData.data === "object") {
//         // Store the response data temporarily for display
//         const submittedRfq = responseData.data

//         // Set the form as submitted
//         setIsSubmitted(true)

//         // Create notification after successful RFQ submission
//         try {
//           const notificationResponse = await fetch("https://server.networkpcb.com/rfq/notifications", {
//             method: "POST",
//             headers: {
//               "Content-Type": "application/json",
//             },
//           })

//           if (notificationResponse.ok) {
//             console.log("Notification created successfully")
//           } else {
//             console.error("Failed to create notification")
//           }
//         } catch (notificationError) {
//           console.error("Error creating notification:", notificationError)
//           // Don't disrupt the user experience if notification creation fails
//         }

//         // Set the submitted RFQ data for display in the success screen
//         setRfq(submittedRfq)
//       } else {
//         console.error("Unexpected response data structure:", responseData)
//         setUserFriendlyError("Unexpected response from the server. Please try again.")
//         setIsSubmitting(false) // Reset submission state on error
//       }
//     } catch (error) {
//       console.log("Error submitting RFQ:", error)
//       setSubmissionError("An unexpected error occurred. Please try again.")
//       setIsSubmitting(false) // Reset submission state on error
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
//       "svg",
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

//   // Update the renderSpecificationInput function to handle unit as an array

//   // Helper function to prioritize common layer options
//   const prioritizeLayerOptions = (options: string[]): string[] => {
//     // Common PCB layer counts that should appear first
//     const commonLayers = ["2", "4", "6", "8", "10", "12"]

//     // Check if this is likely a layers dropdown by looking for these common values
//     const isLayerDropdown = commonLayers.some((layer) => options.includes(layer))

//     if (!isLayerDropdown) {
//       return options // Return original order if not a layer dropdown
//     }

//     // Sort the options to prioritize common layers first
//     return [...options].sort((a, b) => {
//       // If both are common layers, sort them numerically
//       if (commonLayers.includes(a) && commonLayers.includes(b)) {
//         return Number.parseInt(a) - Number.parseInt(b)
//       }
//       // If only a is a common layer, it comes first
//       else if (commonLayers.includes(a)) {
//         return -1
//       }
//       // If only b is a common layer, it comes first
//       else if (commonLayers.includes(b)) {
//         return 1
//       }
//       // For non-common layers, maintain original order
//       else {
//         return options.indexOf(a) - options.indexOf(b)
//       }
//     })
//   }

//   // Replace the entire renderSpecificationInput function with this updated version that fixes the "other specify" issue
//   function renderSpecificationInput(spec: RFQSpecification): React.ReactNode {
//     // Get the state for this specification from the component-level state
//     const specState = customInputStates[spec.id] || {
//       showCustomInput: false,
//       customValue: "",
//       selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
//     }

//     // Determine if this specification has dimensions based on the unit property or hasDimension flag
//     const hasDimension = spec.hasDimension || (spec.unit !== null && spec.unit !== undefined)

//     // Handler for custom value changes
//     const handleCustomValueChange = (value: string) => {
//       setCustomInputStates((prev) => ({
//         ...prev,
//         [spec.id]: { ...(prev[spec.id] || specState), customValue: value },
//       }))
//       handleRFQSpecificationChange(spec.id, value)
//     }

//     // Handler for unit changes
//     const handleUnitChange = (unit: string) => {
//       // Update the local state for this specification
//       setCustomInputStates((prev) => ({
//         ...prev,
//         [spec.id]: { ...(prev[spec.id] || specState), selectedUnit: unit },
//       }))

//       // Update the specification's selectedUnits array to reflect the new unit
//       setRfq((prev) => {
//         const updatedSpecs = updateSpecificationUnits(prev.rfqSpecifications, spec.id, unit)
//         return {
//           ...prev,
//           rfqSpecifications: updatedSpecs,
//         }
//       })

//       // Ensure this unit is in the global available units
//       if (!availableUnits.includes(unit)) {
//         setAvailableUnits((prev) => [...prev, unit])
//       }

//       // Synchronize this unit across all specifications
//       syncUnitsAcrossSpecifications(unit)
//     }

//     // Add this function after the handleUnitChange function
//     const syncUnitsAcrossSpecifications = (selectedUnit: string) => {
//       // Update all specifications to have this unit available
//       setRfq((prev) => {
//         const updatedSpecs = prev.rfqSpecifications.map((spec) => {
//           if (spec.hasDimension || (spec.unit !== null && spec.unit !== undefined)) {
//             // Make sure this unit is in the selectedUnits array
//             const currentUnits = spec.selectedUnits || []
//             if (!currentUnits.includes(selectedUnit)) {
//               return {
//                 ...spec,
//                 selectedUnits: [...currentUnits, selectedUnit],
//               }
//             }
//           }
//           return spec
//         })
//         return {
//           ...prev,
//           rfqSpecifications: updatedSpecs,
//         }
//       })
//     }

//     // Get available units for this specification
//     const getSpecUnits = () => {
//       // Always return all available units from the global state
//       return availableUnits.length > 0 ? availableUnits : ["MM", "CM", "INCH"]
//     }

//     const specUnits = getSpecUnits()

//     switch (spec.type) {
//       case "TEXT":
//         // If the specification has a unit, display it next to the input with a dropdown
//         if (hasDimension) {
//           // Check if this is likely a dimension specification (like Board Size)
//           const isDimensionSpec =
//             spec.name.toLowerCase().includes("size") ||
//             spec.name.toLowerCase().includes("dimension") ||
//             spec.name.toLowerCase().includes("board")

//           if (isDimensionSpec) {
//             return (
//               <div>
//                 <div className="flex items-center space-x-2">
//                   <Input
//                     id={`spec-${spec.id}`}
//                     value={spec.value as string}
//                     onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
//                     placeholder={`Enter ${spec.name} (e.g., 10 x 10)`}
//                     className="flex-1"
//                   />
//                   <Select
//                     value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
//                     onValueChange={handleUnitChange}
//                   >
//                     <SelectTrigger className="w-[120px]">
//                       <SelectValue placeholder="Unit" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {specUnits.map((unit) => (
//                         <SelectItem key={unit} value={unit}>
//                           {unit}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 {spec.value && spec.value !== "" && isValidNumberOrDimension(String(spec.value)) && (
//                   <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                     <p className="font-medium mb-1">Conversion:</p>
//                     {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
//                   </div>
//                 )}
//                 {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//               </div>
//             )
//           } else {
//             // Regular dimension input (not width x height)
//             return (
//               <div>
//                 <div className="flex items-center space-x-2">
//                   <Input
//                     id={`spec-${spec.id}`}
//                     value={spec.value as string}
//                     onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
//                     placeholder={`Enter ${spec.name}`}
//                     className="flex-1"
//                   />
//                   <Select
//                     value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
//                     onValueChange={handleUnitChange}
//                   >
//                     <SelectTrigger className="w-[120px]">
//                       <SelectValue placeholder="Unit" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {specUnits.map((unit) => (
//                         <SelectItem key={unit} value={unit}>
//                           {unit}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 {spec.value && spec.value !== "" && isValidNumberOrDimension(String(spec.value)) && (
//                   <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                     <p className="font-medium mb-1">Conversion:</p>
//                     {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
//                   </div>
//                 )}
//                 {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//               </div>
//             )
//           }
//         }

//         return (
//           <div>
//             <Input
//               id={`spec-${spec.id}`}
//               value={spec.value as string}
//               onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
//               placeholder={`Enter ${spec.name}`}
//             />
//             {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//           </div>
//         )
//       case "DROPDOWN":
//       case "SELECT":
//         // Parse options if they exist
//         let options: string[] = []
//         try {
//           if (spec.options) {
//             options = JSON.parse(spec.options)
//           } else if (spec.suggestions && Array.isArray(spec.suggestions)) {
//             options = spec.suggestions
//           }
//         } catch (e) {
//           console.error("Error parsing options for specification:", spec.id, e)
//         }

//         // Add this line after parsing options to prioritize layer options
//         options = prioritizeLayerOptions(options)

//         // Check if this specification allows custom input
//         const allowCustom = spec.allowCustom !== undefined ? spec.allowCustom : true

//         // Determine if we should show the custom input field - simplified logic
//         const isCustomSelected = spec.value === "custom"

//         // Debug logging
//         console.log(`Rendering dropdown for spec ${spec.id}:`, {
//           value: spec.value,
//           isCustomSelected,
//           showCustomInput: customInputStates[spec.id]?.showCustomInput,
//           customValue: customInputStates[spec.id]?.customValue,
//         })

//         // If the specification has a unit, display it next to the dropdown with a unit dropdown
//         if (hasDimension) {
//           return (
//             <div className="space-y-2">
//               <div className="flex items-center space-x-2">
//                 <div className="flex-1">
//                   <Select
//                     value={isCustomSelected ? "custom" : (spec.value as string) || "default"}
//                     onValueChange={(value) => {
//                       console.log(`Dropdown value changed to: ${value} for spec ${spec.id}`)

//                       if (value === "custom") {
//                         // For custom option
//                         console.log("Custom option selected")
//                         setCustomInputStates((prev) => ({
//                           ...prev,
//                           [spec.id]: {
//                             ...(prev[spec.id] || {}),
//                             showCustomInput: true,
//                             customValue: "",
//                           },
//                         }))
//                         handleRFQSpecificationChange(spec.id, "custom")
//                       } else {
//                         // For regular options
//                         console.log("Regular option selected:", value)
//                         setCustomInputStates((prev) => ({
//                           ...prev,
//                           [spec.id]: {
//                             ...(prev[spec.id] || {}),
//                             showCustomInput: false,
//                             customValue: "",
//                           },
//                         }))
//                         handleRFQSpecificationChange(spec.id, value)
//                       }
//                     }}
//                   >
//                     <SelectTrigger>
//                       <SelectValue placeholder={`Select ${spec.name}`} />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="default">Select an option</SelectItem>
//                       {options.map((option, index) => (
//                         <SelectItem key={index} value={option}>
//                           {option}
//                         </SelectItem>
//                       ))}
//                       {allowCustom && <SelectItem value="custom">Other (specify)</SelectItem>}
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 <Select
//                   value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
//                   onValueChange={handleUnitChange}
//                 >
//                   <SelectTrigger className="w-[120px]">
//                     <SelectValue placeholder="Unit" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {specUnits.map((unit) => (
//                       <SelectItem key={unit} value={unit}>
//                         {unit}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>

//               {spec.value && spec.value !== "" && spec.value !== "default" && spec.value !== "custom" && (
//                 <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                   <p className="font-medium mb-1">Conversion:</p>
//                   {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
//                 </div>
//               )}

//               {isCustomSelected && (
//                 <div className="mt-2 flex items-center space-x-2">
//                   <Input
//                     placeholder="Enter custom value"
//                     value={specState.customValue || ""}
//                     onChange={(e) => {
//                       const newValue = e.target.value
//                       console.log(`Custom input changed to: ${newValue} for spec ${spec.id}`)
//                       setCustomInputStates((prev) => ({
//                         ...prev,
//                         [spec.id]: { ...(prev[spec.id] || specState), customValue: newValue },
//                       }))
//                       // Keep the spec.value as "custom" but store the actual value in customValue
//                       // This ensures the dropdown continues to show "Other (specify)"
//                     }}
//                     className="border-green-300 focus:border-green-500 flex-1"
//                   />
//                   <Select
//                     value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
//                     onValueChange={handleUnitChange}
//                   >
//                     <SelectTrigger className="w-[120px]">
//                       <SelectValue placeholder="Unit" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {specUnits.map((unit) => (
//                         <SelectItem key={unit} value={unit}>
//                           {unit}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>
//               )}

//               {isCustomSelected && specState.customValue && isValidNumberOrDimension(specState.customValue) && (
//                 <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                   <p className="font-medium mb-1">Conversion:</p>
//                   {generateConversionText(specState.customValue, specState.selectedUnit || "MM")}
//                 </div>
//               )}

//               {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//             </div>
//           )
//         }

//         return (
//           <div className="space-y-2">
//             <Select
//               value={isCustomSelected ? "custom" : (spec.value as string) || "default"}
//               onValueChange={(value) => {
//                 console.log(`Dropdown value changed to: ${value} for spec ${spec.id}`)

//                 if (value === "custom") {
//                   // For custom option
//                   console.log("Custom option selected")
//                   setCustomInputStates((prev) => ({
//                     ...prev,
//                     [spec.id]: {
//                       ...(prev[spec.id] || {}),
//                       showCustomInput: true,
//                       customValue: "",
//                     },
//                   }))
//                   handleRFQSpecificationChange(spec.id, "custom")
//                 } else {
//                   // For regular options
//                   console.log("Regular option selected:", value)
//                   setCustomInputStates((prev) => ({
//                     ...prev,
//                     [spec.id]: {
//                       ...(prev[spec.id] || {}),
//                       showCustomInput: false,
//                       customValue: "",
//                     },
//                   }))
//                   handleRFQSpecificationChange(spec.id, value)
//                 }
//               }}
//             >
//               <SelectTrigger>
//                 <SelectValue placeholder={`Select ${spec.name}`} />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="default">Select an option</SelectItem>
//                 {options.map((option, index) => (
//                   <SelectItem key={index} value={option}>
//                     {option}
//                   </SelectItem>
//                 ))}
//                 {allowCustom && <SelectItem value="custom">Other (specify)</SelectItem>}
//               </SelectContent>
//             </Select>
//             {isCustomSelected && (
//               <div className="mt-2">
//                 <Input
//                   placeholder="Enter custom value"
//                   value={specState.customValue || ""}
//                   onChange={(e) => {
//                     const newValue = e.target.value
//                     console.log(`Custom input changed to: ${newValue} for spec ${spec.id}`)
//                     setCustomInputStates((prev) => ({
//                       ...prev,
//                       [spec.id]: { ...(prev[spec.id] || specState), customValue: newValue },
//                     }))
//                     // Keep the spec.value as "custom" but store the actual value in customValue
//                     // This ensures the dropdown continues to show "Other (specify)"
//                   }}
//                   className="border-green-300 focus:border-green-500"
//                 />
//               </div>
//             )}
//             {isCustomSelected && specState.customValue && isValidNumberOrDimension(specState.customValue) && (
//               <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
//                 <p className="font-medium mb-1">Conversion:</p>
//                 {generateConversionText(specState.customValue, specState.selectedUnit || "MM")}
//               </div>
//             )}
//             {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
//           </div>
//         )
//       case "CHECKBOX":
//         return (
//           <div className="flex items-center space-x-2">
//             <Checkbox
//               id={`spec-${spec.id}`}
//               checked={spec.value as boolean}
//               onCheckedChange={(checked) => handleRFQSpecificationChange(spec.id, checked)}
//             />
//             <Label htmlFor={`spec-${spec.id}`} className="text-sm">
//               {spec.name}
//             </Label>
//             {formErrors[spec.id] && <p className="text-red-500 text-xs ml-2">{formErrors[spec.id]}</p>}
//           </div>
//         )
//       default:
//         return null
//     }
//   }

//   // Replace the renderSpecification function with this updated version
//   const renderSpecification = (spec: RFQSpecification) => {
//     // Check if this specification has subspecifications
//     const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

//     if (!hasSubSpecs) {
//       // For specifications without subspecifications, render normally
//       return (
//         <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
//           <div className="flex flex-wrap gap-4">
//             <div className="flex-1 min-w-[250px]">
//               {spec.type === "CHECKBOX" ? (
//                 renderSpecificationInput(spec)
//               ) : (
//                 <>
//                   <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
//                     {spec.name}
//                     {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                   </Label>
//                   {renderSpecificationInput(spec)}
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       )
//     } else {
//       // For specifications with subspecifications, render the main spec normally
//       return (
//         <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
//           <div className="flex flex-wrap gap-4">
//             <div className="flex-1 min-w-[250px]">
//               {spec.type === "CHECKBOX" ? (
//                 renderSpecificationInput(spec)
//               ) : (
//                 <>
//                   <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
//                     {spec.name}
//                     {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                   </Label>
//                   {renderSpecificationInput(spec)}
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       )
//     }
//   }

//   // Add this function to render all specifications including subspecifications
//   const renderAllSpecifications = (specs: RFQSpecification[]) => {
//     return specs.map((spec) => {
//       // Check if this specification has subspecifications
//       const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

//       if (!hasSubSpecs) {
//         // For specifications without subspecifications, render normally
//         return (
//           <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
//             <div className="flex flex-wrap gap-4">
//               <div className="flex-1 min-w-[250px]">
//                 {spec.type === "CHECKBOX" ? (
//                   renderSpecificationInput(spec)
//                 ) : (
//                   <>
//                     <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
//                       {spec.name}
//                       {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                     </Label>
//                     {renderSpecificationInput(spec)}
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>
//         )
//       } else {
//         // For specifications with subspecifications, display them directly without accordion
//         return (
//           <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
//             <div className="flex flex-wrap gap-4">
//               <div className="flex-1 min-w-[250px]">
//                 {spec.type === "CHECKBOX" ? (
//                   renderSpecificationInput(spec)
//                 ) : (
//                   <>
//                     <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
//                       {spec.name}
//                       {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                     </Label>
//                     {renderSpecificationInput(spec)}
//                   </>
//                 )}
//               </div>
//             </div>

//             {/* Render subspecifications directly without accordion */}
//             <div className=" mt-3">
//               {spec.subSpecifications?.map((subSpec) => (
//                 <div key={subSpec.id} className="bg-gray-50 p-3 rounded-md mb-2">
//                   <Label htmlFor={`spec-${subSpec.id}`} className="font-medium text-sm mb-2 block">
//                     {subSpec.name}
//                     {subSpec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                   </Label>
//                   {renderSpecificationInput(subSpec)}
//                 </div>
//               ))}
//             </div>
//           </div>
//         )
//       }
//     })
//   }

//   // Function to sort specifications by priority
//   function sortSpecifications(specs: RFQSpecification[]): RFQSpecification[] {
//     return [...specs].sort((a, b) => {
//       const priorityA = a.priority || 0
//       const priorityB = b.priority || 0

//       // Sort by priority (prioritize 1-4, then sort the rest)
//       if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
//         return priorityA - priorityB
//       } else if (priorityA >= 1 && priorityA <= 4) {
//         return -1
//       } else if (priorityB >= 1 && priorityB <= 4) {
//         return 1
//       } else {
//         return priorityA - priorityB
//       }
//     })
//   }

//   // Function to get all checkbox specifications (including those with subspecifications)
//   const getAllCheckboxSpecifications = () => {
//     // Get top-level checkbox specifications
//     const topLevelCheckboxes = rfq.rfqSpecifications.filter((spec) => !spec.parentId && spec.type === "CHECKBOX")

//     // Get specifications with subspecifications that include checkboxes
//     const specsWithCheckboxSubspecs = rfq.rfqSpecifications.filter(
//       (spec) =>
//         !spec.parentId &&
//         spec.type !== "CHECKBOX" &&
//         spec.subSpecifications &&
//         spec.subSpecifications.some((subSpec) => subSpec.type === "CHECKBOX"),
//     )

//     return sortSpecifications([...topLevelCheckboxes, ...specsWithCheckboxSubspecs])
//   }

//   return (
//     <PublicLayout>
//       <div className="min-h-screen ">
//         <div className="min-h-screen w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
//           <div className="mt-32 ">
//             <section className="w-full max-w-[1300px] mx-auto rounded-lg shadow-xl overflow-hidden mt-10  border  border-gray-200b">
//               <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6  text-black">
//                 <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0 mt-5">Request for Quote</h1>
//                 <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left ">
//                   <div className="flex items-center bg-white/20 rounded-full px-3 py-1 ">
//                     <Phone className="h-4 w-4 mr-2 mt-5" />
//                     <span className="text-sm mt-5">(408) 943-8760</span>
//                   </div>
//                   <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
//                     <Mail className="h-4 mt-5 w-4 mr-2" />
//                     <a href="mailto:sales@networkpcb.com" className="hover:underline mt-5 text-sm">
//                       sales@networkpcb.com
//                     </a>
//                   </div>
//                 </div>
//               </div>

//               <AnimatePresence>
//                 {!isSubmitted ? (
//                   <motion.div
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: 1 }}
//                     exit={{ opacity: 0 }}
//                     className="p-4 sm:p-6"
//                   >
//                     <Card className="w-full p-2 sm:p-6 shadow-md  border-t-green-700 border-t-2">
//                       <CardContent className="p-4 sm:p-6">
//                         <form
//                           onSubmit={(e) => {
//                             e.preventDefault()
//                             handleSubmit()
//                           }}
//                           className="space-y-6 "
//                         >
//                           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
//                             <div className="space-y-2">
//                               <Label htmlFor="name">
//                                 Name <span className="text-red-600 ml-1 text-base">*</span>
//                               </Label>
//                               <Input
//                                 id="name"
//                                 name="name"
//                                 placeholder="Enter your name"
//                                 onChange={handleInputChange}
//                                 required
//                                 pattern="[A-Za-z ]+"
//                                 title="Please enter only alphabetic characters"
//                               />
//                               {formErrors.name && <p className="text-red-500 text-xs">{formErrors.name}</p>}
//                             </div>
//                             <div className="space-y-2">
//                               <Label htmlFor="email">
//                                 Email <span className="text-red-600 ml-1 text-base">*</span>
//                               </Label>
//                               <Input
//                                 id="email"
//                                 name="email"
//                                 type="email"
//                                 placeholder="Enter your email"
//                                 onChange={handleInputChange}
//                                 required
//                               />
//                               {formErrors.email && <p className="text-red-500 text-xs">{formErrors.email}</p>}
//                             </div>
//                             <div className="space-y-2">
//                               <Label htmlFor="company">Company</Label>
//                               <Input
//                                 id="company"
//                                 name="company"
//                                 placeholder="Enter your company name"
//                                 onChange={handleInputChange}
//                               />
//                             </div>
//                             <div className="space-y-2">
//                               <Label htmlFor="mobile">Contact Number</Label>
//                               <Input
//                                 id="mobile"
//                                 name="mobile"
//                                 type="tel"
//                                 placeholder="Enter your contact number"
//                                 onChange={handleInputChange}
//                               />
//                             </div>
//                             <div className="space-y-2">
//                               <Label htmlFor="address">Address</Label>
//                               <Input
//                                 id="address"
//                                 name="address"
//                                 placeholder="Enter your address"
//                                 onChange={handleInputChange}
//                               />
//                             </div>
//                           </div>

//                           <div className="space-y-2">
//                             <Label htmlFor="projectName">Project Name</Label>
//                             <Input
//                               id="projectName"
//                               name="projectName"
//                               placeholder="Enter the project name"
//                               onChange={handleInputChange}
//                             />
//                           </div>

//                           <div className="space-y-2">
//                             <Label htmlFor="quantity">Quantity</Label>
//                             <Input
//                               id="quantity"
//                               name="quantity"
//                               placeholder="Enter the quantity"
//                               onChange={handleInputChange}
//                             />
//                           </div>

//                           <div className="space-y-2 ">
//                             <Label className="font-medium">Service Type (Check all that apply)</Label>

//                             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                               {serviceTypes && serviceTypes.length > 0 ? (
//                                 [0, 1, 2].map((columnIndex) => (
//                                   <div key={columnIndex} className="space-y-2">
//                                     {serviceTypes.slice(columnIndex * 2, columnIndex * 2 + 2).map((type) => (
//                                       <div key={type.id} className="flex items-center space-x-2">
//                                         <Checkbox
//                                           id={type.id}
//                                           name="services"
//                                           value={type.id}
//                                           checked={rfq.services?.some((service) => service.id === type.id) ?? false}
//                                           onCheckedChange={(checked) => {
//                                             handleCheckboxChange({
//                                               target: { name: "services", checked: checked as boolean, value: type.id },
//                                             } as React.ChangeEvent<HTMLInputElement>)
//                                           }}
//                                         />
//                                         <Label htmlFor={type.id} className="text-sm">
//                                           {type.name}
//                                         </Label>
//                                       </div>
//                                     ))}
//                                   </div>
//                                 ))
//                               ) : (
//                                 <p>No service types available</p>
//                               )}
//                             </div>
//                           </div>

//                           <div className="space-y-2">
//                             <Accordion type="single" collapsible className="w-full">
//                               <AccordionItem value="specifications">
//                                 <AccordionTrigger className="font-medium">
//                                   Add Board Specifications (optional)
//                                 </AccordionTrigger>
//                                 <AccordionContent>
//                                   {rfq.rfqSpecifications.length > 0 ? (
//                                     <div className="space-y-6">
//                                       {/* Section 1: All Non-Checkbox Specifications */}
//                                       <div className="">
//                                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                           {renderAllSpecifications(
//                                             sortSpecifications(
//                                               rfq.rfqSpecifications.filter(
//                                                 (spec) => !spec.parentId && spec.type !== "CHECKBOX",
//                                               ),
//                                             ),
//                                           )}
//                                         </div>
//                                       </div>

//                                       {/* Section 2: All Checkbox Specifications */}
//                                       <div className="">
//                                         <h3 className="text-sm font-medium mb-3">Additional Options</h3>
//                                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                           {sortSpecifications(
//                                             rfq.rfqSpecifications.filter(
//                                               (spec) => !spec.parentId && spec.type === "CHECKBOX",
//                                             ),
//                                           ).map((spec) => renderSpecification(spec))}
//                                         </div>
//                                       </div>
//                                     </div>
//                                   ) : (
//                                     <p className="text-gray-500 py-2">No specifications available</p>
//                                   )}
//                                 </AccordionContent>
//                               </AccordionItem>
//                             </Accordion>
//                           </div>

//                           <div className="space-y-2">
//                             <Label htmlFor="description">Description</Label>
//                             <Textarea
//                               id="description"
//                               name="description"
//                               placeholder="Enter description "
//                               rows={4}
//                               onChange={handleInputChange}
//                             />
//                           </div>

//                           <div className="relative">
//                             <Label htmlFor="file-upload" className="block mb-2 text-sm font-medium text-gray-700">
//                               Upload Files
//                             </Label>
//                             <input
//                               type="file"
//                               id="file-upload"
//                               onChange={(e) => {
//                                 handleFileChange(e)
//                                 setFileInfoOpen(true) // Open accordion when files are selected
//                               }}
//                               multiple
//                               className="hidden"
//                             />
//                             <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
//                               <label
//                                 htmlFor="file-upload"
//                                 className="cursor-pointer flex items-center px-4 py-2 bg-white rounded-md border-2 text-sm font-semibold hover:bg-blue-50 transition-colors"
//                                 onClick={() => setFileInfoOpen(true)} // Open accordion when button is clicked
//                               >
//                                 Choose File
//                               </label>
//                               <span className="text-sm text-gray-600 sm:mt-0 mt-2 break-words">
//                                 {selectedFiles.length > 0
//                                   ? selectedFiles.map((file) => file.name).join(", ")
//                                   : "No file chosen"}
//                               </span>
//                             </div>
//                           </div>

//                           <Accordion
//                             type="single"
//                             collapsible
//                             className="w-full mt-4"
//                             value={fileInfoOpen ? "file-info" : ""}
//                             onValueChange={(value) => setFileInfoOpen(value === "file-info")}
//                           >
//                             <AccordionItem value="file-info">
//                               <AccordionTrigger className="text-sm text-green-800 font-medium">
//                                 Accepted files and upload guidelines
//                               </AccordionTrigger>
//                               <AccordionContent>
//                                 <div className="border border-green-200 rounded-md p-4">
//                                   <p className="text-[12px] text-green-700 mb-2">
//                                     {`zip or rar format with BOM/P&P files; XLSX, DOC, CSV, PDF, TXT, CAD/CAM files ["zip", "rar", "xls", "xlsx", "doc", "docx", "csv", "pdf", "txt",
//       "sch", "schdoc", "brd", "pcb", "pcbdoc", "dsn", "prjpcb",
//       "dxf", "dwg", "step", "stp", "iges", "igs",  "schdoc", "brd", "pcb", "pcbdoc", "dsn", "prjpcb",
//       "dxf", "dwg", "step", "stp", "iges", "igs",
//       "gbr", "ger", "gbl", "gtl", "gbs", "gts", "gbo", "gto", "gm1", "gko",
//       "drl", "xln", "ncl", "ncl",
//       "pos", "bom",
//       "fab", "asm",
//       "tgz", "tar.gz", "xmlz",
//       "sim", "net", "specctra",
//       "cam", "job",
//       "lbr", "prt",
//       "jpg", "jpeg", "png",
//       "hpgl", "asc" , "svg"]`}
//                                   </p>

//                                   <ul className="text-sm text-green-700 list-disc list-inside space-y-1">
//                                     <li>Zip files within Zip files are not accepted and will be rejected.</li>
//                                     <li>Maximum file size: 200MB per file, 1000MB total per upload session.</li>
//                                     <li>Nested archives are limited to one level deep.</li>
//                                     <li>BOM and P&P files must be included within zip or rar archives.</li>
//                                   </ul>
//                                 </div>
//                               </AccordionContent>
//                             </AccordionItem>
//                           </Accordion>

//                           {selectedFiles.length > 0 && (
//                             <div className="mt-4">
//                               <h4 className="text-sm font-medium mb-2">Selected Files:</h4>
//                               <ul className="space-y-2">
//                                 {selectedFiles.map((file, index) => (
//                                   <li
//                                     key={index}
//                                     className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded"
//                                   >
//                                     <span className="truncate flex-grow">{file.name}</span>
//                                     <div className="flex items-center space-x-2">
//                                       <Button
//                                         type="button"
//                                         variant="ghost"
//                                         size="icon"
//                                         onClick={() => downloadFile(file)}
//                                         className="h-8 w-8"
//                                       >
//                                         <FaDownload size={16} />
//                                         <span className="sr-only">Download</span>
//                                       </Button>
//                                       <Button
//                                         type="button"
//                                         variant="ghost"
//                                         size="icon"
//                                         onClick={() => removeFile(index)}
//                                         className="h-8 w-8 text-red-500 hover:text-red-700"
//                                       >
//                                         <span className="sr-only">Remove</span>×
//                                       </Button>
//                                     </div>
//                                   </li>
//                                 ))}
//                               </ul>
//                             </div>
//                           )}

//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="terms"
//                               checked={terms}
//                               onCheckedChange={(checked) => {
//                                 handleCheckboxChange({
//                                   target: { name: "terms", checked: checked as boolean },
//                                 } as React.ChangeEvent<HTMLInputElement>)
//                               }}
//                             />
//                             <Label htmlFor="terms" className="text-sm">
//                               I accept the{" "}
//                               <a href="/terms-conditions" className="text-blue-600 underline">
//                                 Terms & Conditions
//                               </a>
//                             </Label>
//                           </div>
//                           {!terms && formErrors.terms && <p className="text-red-500 text-xs">{formErrors.terms}</p>}

//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="newsletter"
//                               checked={rfq.newsletter || false}
//                               onCheckedChange={(checked) => {
//                                 setRfq((prev) => ({ ...prev, newsletter: checked as boolean }))
//                               }}
//                             />
//                             <Label htmlFor="newsletter" className="text-sm">
//                               Subscribe to NPCB Newsletter
//                             </Label>
//                           </div>

//                           {userFriendlyError && (
//                             <div
//                               className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
//                               role="alert"
//                             >
//                               <strong className="font-bold">Error: </strong>
//                               <span className="block sm:inline">{userFriendlyError}</span>
//                             </div>
//                           )}

//                           {submissionError && <div className="text-red-500 text-sm mb-4">{submissionError}</div>}

//                           <div className="flex justify-center sm:justify-end">
//                             <Button
//                               type="submit"
//                               className="w-full sm:w-auto px-8 bg-black  text-white"
//                               disabled={isSubmitting}
//                             >
//                               {isSubmitting ? "Submitting..." : "Submit RFQ"}
//                             </Button>
//                           </div>
//                         </form>
//                       </CardContent>
//                     </Card>
//                   </motion.div>
//                 ) : (
//                   <motion.div
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0 }}
//                     className="p-8 max-w-md mx-auto"
//                   >
//                     <div className="bg-white rounded-lg shadow-xl p-6 border-t-4 border-t-green-500">
//                       <div className="flex flex-col items-center text-center">
//                         <div className="rounded-full bg-green-100 p-3 mb-4">
//                           <CheckCircle className="text-green-500 h-12 w-12" />
//                         </div>
//                         <h2 className="text-2xl font-bold text-green-700 mb-2">Request Submitted Successfully!</h2>
//                         <p className="text-gray-600 mb-6">
//                           Thank you for your RFQ submission. Our team will review your request and get back to you
//                           shortly.
//                         </p>

//                         <div className="bg-gray-50 w-full p-4 rounded-md mb-6 border border-gray-200">
//                           <div className="text-left">
//                             <p className="text-sm text-gray-500 mb-1">Reference Number:</p>
//                             <p className="font-medium">{rfq.id || "RFQ-" + new Date().getTime()}</p>

//                             <p className="text-sm text-gray-500 mt-3 mb-1">Submitted On:</p>
//                             <p className="font-medium">{new Date().toLocaleString()}</p>
//                           </div>
//                         </div>

//                         <div className="flex flex-col sm:flex-row gap-4 w-full">
//                           <Button onClick={() => resetForm()} variant="outline" className="flex-1">
//                             Submit Another Request
//                           </Button>
//                           <Button onClick={() => router.push("/")} className="flex-1 bg-blue-600 hover:bg-blue-700">
//                             Return to Home
//                           </Button>
//                         </div>
//                       </div>
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </section>
//           </div>
//         </div>
//       </div>
//     </PublicLayout>
//   )
// }




















