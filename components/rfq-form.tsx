// "use client"

// import type React from "react"

// import { useState, useEffect } from "react"
// import { useRouter } from "next/navigation"
// import { Phone, Mail, CheckCircle } from "lucide-react"
// import { FaDownload } from "react-icons/fa"
// import convert from "convert-units"

// import { Card, CardContent } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Label } from "@/components/ui/label"
// import { Button } from "@/components/ui/button"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

// // Add environment configuration
// const API_BASE_URL =  "https://server.networkpcb.com"


// interface ServiceType {
//   id: string
//   name: string
// }

// interface RFQSpecification {
//   allowedUnits?: string[]
//   units?: any
//   id: string
//   name: string
//   slug?: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
//   isRequired: boolean
//   isActive: boolean
//   serviceId?: string | null
//   createdAt?: string
//   updatedAt?: string
//   unit?: string[] | string | null
//   partNumber?: string | null
//   layers?: string | null
//   options?: string | null
//   suggestions?: string[]
//   value: string | number | boolean
//   allowCustom?: boolean
//   selectedUnits?: string[]
//   priority?: number
//   specificationGroupId?: string
//   specificationGroupName?: string
//   hasDimension?: boolean
//   parentId?: string
//   hasSubSpecification?: boolean
//   subSpecifications?: RFQSpecification[]
//   level?: number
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
//   const [uploadProgress, setUploadProgress] = useState<number>(0)
//   const [isUploading, setIsUploading] = useState<boolean>(false)

//   const [terms, setTerms] = useState(false)
//   const [serviceTypes, setServiceTypes] = useState<ServiceType[]>([])
//   const [selectedFiles, setSelectedFiles] = useState<File[]>([])
//   const [showSpecifications, setShowSpecifications] = useState(false)
//   const [availableUnits, setAvailableUnits] = useState<string[]>(["MM", "CM", "INCH"])

//   const [customInputStates, setCustomInputStates] = useState<
//     Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }>
//   >({})
//   const [fileInfoOpen, setFileInfoOpen] = useState(false)
//   const [initialSpecifications, setInitialSpecifications] = useState<RFQSpecification[]>([])

//   const router = useRouter()

//   // Reset form function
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
//       rfqSpecifications: initialSpecifications.length > 0 ? JSON.parse(JSON.stringify(initialSpecifications)) : [],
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
//     setIsSubmitting(false)
//     setError(null)
//     setUploadProgress(0)
//     setIsUploading(false)
//   }

//   // Initialize state for specifications
//   useEffect(() => {
//     const initializeSpecStates = (specs: RFQSpecification[]) => {
//       const newStates: Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }> = {}

//       specs.forEach((spec) => {
//         newStates[spec.id] = {
//           showCustomInput: false,
//           customValue: "",
//           selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
//         }

//         if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//           spec.subSpecifications.forEach((subSpec) => {
//             newStates[subSpec.id] = {
//               showCustomInput: false,
//               customValue: "",
//               selectedUnit: subSpec.selectedUnits && subSpec.selectedUnits.length > 0 ? subSpec.selectedUnits[0] : "MM",
//             }

//             if (subSpec.subSpecifications && subSpec.subSpecifications.length > 0) {
//               initializeSpecStates(subSpec.subSpecifications)
//             }
//           })
//         }
//       })

//       setCustomInputStates((prev) => ({
//         ...prev,
//         ...newStates,
//       }))
//     }

//     if (rfq.rfqSpecifications.length > 0) {
//       initializeSpecStates(rfq.rfqSpecifications)
//     }
//   }, [rfq.rfqSpecifications])

//   // Parse dimensions function
//   const parseDimensions = (value: string) => {
//     if (!value || typeof value !== "string") return { isDimension: false, value: 0 }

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

//   // Convert unit function
//   const convertUnit = (value: number, fromUnit: string, toUnit: string): string => {
//     try {
//       const unitMap: Record<string, string> = {
//         MM: "mm",
//         CM: "cm",
//         INCH: "in",
//       }

//       const result = convert(value)
//         .from((unitMap[fromUnit] as convert.Unit) || "mm")
//         .to((unitMap[toUnit] as convert.Unit) || "mm")
//       return result.toFixed(2)
//     } catch (error) {
//       console.error("Error converting units:", error)
//       return "0.00"
//     }
//   }

//   // Generate conversion text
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

//   // Validate number or dimension
//   const isValidNumberOrDimension = (value: string): boolean => {
//     if (!value || value.trim() === "") return false

//     const dimensionMatch = value.match(/^\s*(\d+(?:\.\d+)?)\s*(?:x|×|\*)\s*(\d+(?:\.\d+)?)\s*$/i)
//     if (dimensionMatch) return true

//     const numValue = Number(value)
//     return !isNaN(numValue)
//   }

//   // API fetch helper
//   const fetchAPI = async (endpoint: string, options: RequestInit = {}) => {
//     try {
//       const url = `${API_BASE_URL}${endpoint}`

//       const response = await fetch(url, {
//         ...options,
//       })

//       if (!response.ok) {
//         const errorText = await response.text()
//         throw new Error(`API error (${response.status}): ${errorText}`)
//       }

//       return await response.json()
//     } catch (error) {
//       console.error("API request failed:", error)
//       throw error
//     }
//   }

//   // Fetch service types
//   useEffect(() => {
//     const fetchServiceTypes = async () => {
//       try {
//         const result = await fetchAPI("/service")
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
//         const data = await fetchAPI("/specifications/units")
//         if (Array.isArray(data.data) && data.data.length > 0) {
//           setAvailableUnits(data.data)
//         }
//       } catch (error) {
//         console.error("Error fetching units:", error)
//       }
//     }

//     fetchUnits()
//   }, [])

//   // Fetch specifications
//   useEffect(() => {
//     const fetchSpecifications = async () => {
//       try {
//         const result = await fetchAPI("/specifications")

//         if (Array.isArray(result.data)) {
//           const activeSpecifications = result.data.filter((spec: RFQSpecification) => spec.isActive)
//           const processedSpecs = processSpecifications(activeSpecifications)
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

//   // Process specifications
//   const processSpecifications = (specs: RFQSpecification[]): RFQSpecification[] => {
//     const mappedSpecs = specs.map((spec: RFQSpecification) => {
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

//       if (Array.isArray(spec.units) && spec.units.length > 0) {
//         selectedUnits = [...spec.units]
//       }

//       if (spec.allowedUnits && Array.isArray(spec.allowedUnits) && spec.allowedUnits.length > 0) {
//         selectedUnits = [...spec.allowedUnits]
//       }

//       return {
//         ...spec,
//         value: spec.type === "DROPDOWN" || spec.type === "SELECT" ? "" : spec.type === "CHECKBOX" ? false : "",
//         suggestions: Array.isArray(spec.suggestions) ? spec.suggestions : [],
//         selectedUnits,
//         priority: spec.priority || 0,
//         level: 0,
//       }
//     })

//     const specMap = new Map<string, RFQSpecification>()
//     mappedSpecs.forEach((spec) => {
//       specMap.set(spec.id, spec)
//     })

//     const processSubSpecs = (specs: RFQSpecification[], level: number) => {
//       specs.forEach((spec) => {
//         spec.level = level

//         if (spec.subSpecifications && Array.isArray(spec.subSpecifications) && spec.subSpecifications.length > 0) {
//           spec.subSpecifications = spec.subSpecifications.map((subSpec) => {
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

//           processSubSpecs(spec.subSpecifications, level + 1)
//         }
//       })
//     }

//     processSubSpecs(mappedSpecs, 0)

//     const sortedSpecs = [...mappedSpecs].sort((a, b) => {
//       const priorityA = a.priority || 0
//       const priorityB = b.priority || 0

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

//     return sortedSpecs
//   }

//   // Handle input change
//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     const { name, value, type } = e.target
//     const checked = e.target instanceof HTMLInputElement ? e.target.checked : undefined

//     setRfq((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }))
//   }

//   // Handle checkbox change
//   const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, checked, value } = event.target
//     if (name === "terms") {
//       setTerms(checked)
//     } else if (name === "services") {
//       setRfq((prev) => {
//         const updatedServices = checked
//           ? [...(prev.services || []), { id: value, name: "" }]
//           : (prev.services || []).filter((service) => service.id !== value)
//         return {
//           ...prev,
//           services: updatedServices,
//         }
//       })
//     }
//   }

//   // Handle RFQ specification change
//   const handleRFQSpecificationChange = (id: string, value: string | number | boolean) => {
//     setRfq((prev) => {
//       const updatedRfq = {
//         ...prev,
//         rfqSpecifications: updateSpecificationValue(prev.rfqSpecifications, id, value),
//       }
//       return updatedRfq
//     })
//   }

//   // Update specification value
//   const updateSpecificationValue = (
//     specs: RFQSpecification[],
//     id: string,
//     value: string | number | boolean,
//   ): RFQSpecification[] => {
//     return specs.map((spec) => {
//       if (spec.id === id) {
//         return { ...spec, value }
//       }

//       if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//         return {
//           ...spec,
//           subSpecifications: updateSpecificationValue(spec.subSpecifications, id, value),
//         }
//       }

//       return spec
//     })
//   }

//   // Update specification units
//   const updateSpecificationUnits = (specs: RFQSpecification[], id: string, unit: string): RFQSpecification[] => {
//     return specs.map((spec) => {
//       if (spec.id === id) {
//         return {
//           ...spec,
//           selectedUnits: [unit],
//         }
//       }

//       if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//         return {
//           ...spec,
//           subSpecifications: updateSpecificationUnits(spec.subSpecifications, id, unit),
//         }
//       }

//       return spec
//     })
//   }

//   // Form validation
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
//     if (!terms) {
//       newFormErrors.terms = "You must accept the Terms & Conditions to submit."
//       valid = false
//     }

//     const validateSpecifications = (specs: RFQSpecification[]) => {
//       specs.forEach((spec) => {
//         if (spec.isRequired && (spec.value === "" || spec.value === false)) {
//           newFormErrors[spec.id] = `${spec.name} is required.`
//           valid = false
//         }

//         if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//           validateSpecifications(spec.subSpecifications)
//         }
//       })
//     }

//     validateSpecifications(rfq.rfqSpecifications)

//     setFormErrors(newFormErrors)
//     return valid
//   }

//   // Handle file change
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

//   // Remove file
//   const removeFile = (index: number) => {
//     setSelectedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index))
//   }

//   // Download file
//   const downloadFile = (file: File) => {
//     const url = URL.createObjectURL(file)
//     const link = document.createElement("a")
//     link.href = url
//     link.download = file.name
//     link.click()
//     URL.revokeObjectURL(url)
//   }

//   // Upload files
//   const uploadFiles = async (files: File[]): Promise<{ id: string }[]> => {
//     if (files.length === 0) return []

//     setIsUploading(true)
//     setUploadProgress(0)

//     try {
//       // For production, use the actual upload endpoint
//       const BATCH_SIZE = 5
//       const totalBatches = Math.ceil(files.length / BATCH_SIZE)
//       let allUploadedFiles: { id: string }[] = []

//       for (let batchIndex = 0; batchIndex < totalBatches; batchIndex++) {
//         const batchFormData = new FormData()
//         const startIdx = batchIndex * BATCH_SIZE
//         const endIdx = Math.min(startIdx + BATCH_SIZE, files.length)

//         setUserFriendlyError(`Uploading files ${startIdx + 1} to ${endIdx} of ${files.length}...`)

//         for (let i = startIdx; i < endIdx; i++) {
//           batchFormData.append("files", files[i])
//         }

//         const progressPercent = Math.round((batchIndex / totalBatches) * 100)
//         setUploadProgress(progressPercent)

//         try {
//           const fileResponse = await fetch(`${API_BASE_URL}/upload`, {
//             method: "POST",
//             body: batchFormData,
//           })

//           if (!fileResponse.ok) {
//             const fileErrorText = await fileResponse.text()
//             console.error(`Batch ${batchIndex + 1} upload error:`, fileErrorText)

//             if (fileResponse.status === 413) {
//               throw new Error("Files are too large. Please reduce file size or upload fewer files at once.")
//             } else {
//               throw new Error(`Failed to upload files batch ${batchIndex + 1}: ${fileErrorText || "Unknown error"}`)
//             }
//           }

//           const fileUploadData = await fileResponse.json()

//           if (!fileUploadData.data) {
//             throw new Error("Unexpected response format from file upload: missing data field")
//           }

//           const uploadedFiles = Array.isArray(fileUploadData.data) ? fileUploadData.data : [fileUploadData.data]

//           if (uploadedFiles.length === 0) {
//             throw new Error("No files were uploaded in the response")
//           }

//           allUploadedFiles = [
//             ...allUploadedFiles,
//             ...uploadedFiles.map((file: any) => ({
//               id: file.id || `file-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
//             })),
//           ]
//         } catch (error) {
//           console.error("Batch upload error:", error)

//           if (endIdx - startIdx > 1) {
//             console.log("Batch upload failed, trying individual uploads as fallback...")

//             for (let i = startIdx; i < endIdx; i++) {
//               try {
//                 const singleFormData = new FormData()
//                 singleFormData.append("files", files[i])

//                 const singleResponse = await fetch(`${API_BASE_URL}/upload`, {
//                   method: "POST",
//                   body: singleFormData,
//                 })

//                 if (singleResponse.ok) {
//                   const singleData = await singleResponse.json()
//                   if (singleData.data) {
//                     const fileData = Array.isArray(singleData.data) ? singleData.data[0] : singleData.data
//                     if (fileData && fileData.id) {
//                       allUploadedFiles.push({ id: fileData.id })
//                     }
//                   }
//                 }
//               } catch (singleError) {
//                 console.error(`Error uploading individual file: ${files[i].name}`, singleError)
//               }
//             }
//           } else {
//             throw error
//           }
//         }
//       }

//       setUserFriendlyError(null)
//       setUploadProgress(100)

//       return allUploadedFiles
//     } catch (error) {
//       console.error("File upload error:", error)
//       throw error
//     } finally {
//       setIsUploading(false)
//     }
//   }

//   // Handle form submission
//   const handleSubmit = async () => {
//     setSubmissionError(null)
//     setUserFriendlyError(null)

//     if (!validateForm()) {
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
//         try {
//           uploadedFiles = await uploadFiles(selectedFiles)

//           if (!uploadedFiles.length) {
//             throw new Error("No files were uploaded successfully")
//           }
//         } catch (error) {
//           console.error("File upload error:", error)
//           setUserFriendlyError(error instanceof Error ? error.message : "Failed to upload files")
//           setIsSubmitting(false)
//           return
//         }
//       }

//       const collectSpecifications = (specs: RFQSpecification[]): any[] => {
//         let result: any[] = []

//         specs.forEach((spec) => {
//           if (spec.value === "" || spec.value === false) {
//             return
//           }

//           let finalValue = spec.value
//           if (spec.value === "custom" && customInputStates[spec.id]?.customValue) {
//             finalValue = customInputStates[spec.id].customValue
//           }

//           const specData: any = {
//             specId: spec.id,
//             value: finalValue,
//           }

//           if (spec.unit && customInputStates[spec.id]?.selectedUnit) {
//             specData.unit = customInputStates[spec.id].selectedUnit
//           }

//           result.push(specData)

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
//         files: uploadedFiles.length > 0 ? uploadedFiles : [],
//         newsletter: rfq.newsletter,
//       }

//       const responseData = await fetchAPI("/rfq", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(requestData),
//       })

//       if (responseData.data && typeof responseData.data === "object") {
//         const submittedRfq = responseData.data
//         setIsSubmitted(true)

//         try {
//           await fetch(`${API_BASE_URL}/rfq/notifications`, {
//             method: "POST",
//             headers: {
//               "Content-Type": "application/json",
//             },
//             body: JSON.stringify({
//               rfqId: submittedRfq.id,
//             }),
//           }).catch(() => {
//             // Silently ignore any errors
//           })
//         } catch (notificationError) {
//           // Silently ignore any errors
//         }

//         setRfq(submittedRfq)
//       } else {
//         console.error("Unexpected response data structure:", responseData)
//         setUserFriendlyError("Unexpected response from the server. Please try again.")
//         setIsSubmitting(false)
//       }
//     } catch (error) {
//       console.error("Form submission error:", error)
//       let errorMessage = "Failed to submit RFQ form. Please try again later."

//       if (error instanceof Error) {
//         if (error.message.includes("413")) {
//           errorMessage = "The request is too large. Please try submitting with fewer files or contact support."
//         } else if (error.message.includes("CORS")) {
//           errorMessage = "Cross-origin request blocked. Please try again later or contact support."
//         } else if (error.message.includes("Prisma") || error.message.includes("specification")) {
//           errorMessage = "There was an issue with one or more specifications. Please check your form and try again."
//         }
//       }

//       setUserFriendlyError(errorMessage)
//       setIsSubmitting(false)
//     }
//   }

//   // Prioritize layer options
//   const prioritizeLayerOptions = (options: string[]): string[] => {
//     const commonLayers = ["2", "4", "6", "8", "10", "12"]
//     const isLayerDropdown = commonLayers.some((layer) => options.includes(layer))

//     if (!isLayerDropdown) {
//       return options
//     }

//     return [...options].sort((a, b) => {
//       if (commonLayers.includes(a) && commonLayers.includes(b)) {
//         return Number.parseInt(a) - Number.parseInt(b)
//       } else if (commonLayers.includes(a)) {
//         return -1
//       } else if (commonLayers.includes(b)) {
//         return 1
//       } else {
//         return options.indexOf(a) - options.indexOf(b)
//       }
//     })
//   }

//   // Render specification input
//   function renderSpecificationInput(spec: RFQSpecification): React.ReactNode {
//     const specState = customInputStates[spec.id] || {
//       showCustomInput: false,
//       customValue: "",
//       selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
//     }

//     const hasDimension = spec.hasDimension || (spec.unit !== null && spec.unit !== undefined)

//     const handleCustomValueChange = (value: string) => {
//       setCustomInputStates((prev) => ({
//         ...prev,
//         [spec.id]: { ...(prev[spec.id] || specState), customValue: value },
//       }))
//       handleRFQSpecificationChange(spec.id, value)
//     }

//     const handleUnitChange = (unit: string) => {
//       setCustomInputStates((prev) => ({
//         ...prev,
//         [spec.id]: { ...(prev[spec.id] || specState), selectedUnit: unit },
//       }))

//       setRfq((prev) => {
//         const updatedSpecs = updateSpecificationUnits(prev.rfqSpecifications, spec.id, unit)
//         return {
//           ...prev,
//           rfqSpecifications: updatedSpecs,
//         }
//       })

//       if (!availableUnits.includes(unit)) {
//         setAvailableUnits((prev) => [...prev, unit])
//       }

//       syncUnitsAcrossSpecifications(unit)
//     }

//     const syncUnitsAcrossSpecifications = (selectedUnit: string) => {
//       setRfq((prev) => {
//         const updatedSpecs = prev.rfqSpecifications.map((spec) => {
//           if (spec.hasDimension || (spec.unit !== null && spec.unit !== undefined)) {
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

//     const getSpecUnits = () => {
//       return availableUnits.length > 0 ? availableUnits : ["MM", "CM", "INCH"]
//     }

//     const specUnits = getSpecUnits()

//     switch (spec.type) {
//       case "TEXT":
//         if (hasDimension) {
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

//         options = prioritizeLayerOptions(options)
//         const allowCustom = spec.allowCustom !== undefined ? spec.allowCustom : true
//         const isCustomSelected = spec.value === "custom"

//         if (hasDimension) {
//           return (
//             <div className="space-y-2">
//               <div className="flex items-center space-x-2">
//                 <div className="flex-1">
//                   <Select
//                     value={isCustomSelected ? "custom" : (spec.value as string) || "default"}
//                     onValueChange={(value) => {
//                       if (value === "custom") {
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
//                       setCustomInputStates((prev) => ({
//                         ...prev,
//                         [spec.id]: { ...(prev[spec.id] || specState), customValue: newValue },
//                       }))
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
//                 if (value === "custom") {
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
//                     setCustomInputStates((prev) => ({
//                       ...prev,
//                       [spec.id]: { ...(prev[spec.id] || specState), customValue: newValue },
//                     }))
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

//   // Render specification
//   const renderSpecification = (spec: RFQSpecification) => {
//     const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

//     if (!hasSubSpecs) {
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

//   // Render all specifications
//   const renderAllSpecifications = (specs: RFQSpecification[]) => {
//     return specs.map((spec) => {
//       const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

//       if (!hasSubSpecs) {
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

//             <div className="mt-3">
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

//   // Sort specifications by priority
//   function sortSpecifications(specs: RFQSpecification[]): RFQSpecification[] {
//     return [...specs].sort((a, b) => {
//       const priorityA = a.priority || 0
//       const priorityB = b.priority || 0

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

//   // Get all checkbox specifications
//   const getAllCheckboxSpecifications = () => {
//     const topLevelCheckboxes = rfq.rfqSpecifications.filter((spec) => !spec.parentId && spec.type === "CHECKBOX")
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
//     <div className="min-h-screen">
//       <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
//         <div>
//           <section className="w-full max-w-[1300px] mx-auto rounded-lg shadow-xl overflow-hidden mt-10 border border-gray-200">
//             <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6 text-black">
//               <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0 mt-5">Request for Quote</h1>
//               <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
//                 <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
//                   <Phone className="h-4 w-4 mr-2 mt-5" />
//                   <span className="text-sm mt-5">(408) 943-8760</span>
//                 </div>
//                 <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
//                   <Mail className="h-4 mt-5 w-4 mr-2" />
//                   <a href="mailto:sales@networkpcb.com" className="hover:underline mt-5 text-sm">
//                     sales@networkpcb.com
//                   </a>
//                 </div>
//               </div>
//             </div>

//             {!isSubmitted ? (
//               <div className="p-4 sm:p-6">
//                 <Card className="w-full p-2 sm:p-6 shadow-md border-t-green-700 border-t-2">
//                   <CardContent className="p-4 sm:p-6">
//                     <form
//                       onSubmit={(e) => {
//                         e.preventDefault()
//                         handleSubmit()
//                       }}
//                       className="space-y-6"
//                     >
//                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                         <div className="space-y-2">
//                           <Label htmlFor="name">
//                             Name <span className="text-red-600 ml-1 text-base">*</span>
//                           </Label>
//                           <Input
//                             id="name"
//                             name="name"
//                             placeholder="Enter your name"
//                             onChange={handleInputChange}
//                             required
//                             pattern="[A-Za-z ]+"
//                             title="Please enter only alphabetic characters"
//                           />
//                           {formErrors.name && <p className="text-red-500 text-xs">{formErrors.name}</p>}
//                         </div>
//                         <div className="space-y-2">
//                           <Label htmlFor="email">
//                             Email <span className="text-red-600 ml-1 text-base">*</span>
//                           </Label>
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
//                           <Label htmlFor="mobile">Contact Number</Label>
//                           <Input
//                             id="mobile"
//                             name="mobile"
//                             type="tel"
//                             placeholder="Enter your contact number"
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
//                         <Label className="font-medium">Service Type (Check all that apply)</Label>

//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                           {serviceTypes && serviceTypes.length > 0 ? (
//                             [0, 1, 2].map((columnIndex) => (
//                               <div key={columnIndex} className="space-y-2">
//                                 {serviceTypes.slice(columnIndex * 2, columnIndex * 2 + 2).map((type) => (
//                                   <div key={type.id} className="flex items-center space-x-2">
//                                     <Checkbox
//                                       id={type.id}
//                                       name="services"
//                                       value={type.id}
//                                       checked={rfq.services?.some((service) => service.id === type.id) ?? false}
//                                       onCheckedChange={(checked) => {
//                                         handleCheckboxChange({
//                                           target: { name: "services", checked: checked as boolean, value: type.id },
//                                         } as React.ChangeEvent<HTMLInputElement>)
//                                       }}
//                                     />
//                                     <Label htmlFor={type.id} className="text-sm">
//                                       {type.name}
//                                     </Label>
//                                   </div>
//                                 ))}
//                               </div>
//                             ))
//                           ) : (
//                             <p>No service types available</p>
//                           )}
//                         </div>
//                       </div>

//                       <div className="space-y-2">
//                         <Accordion type="single" collapsible className="w-full">
//                           <AccordionItem value="specifications">
//                             <AccordionTrigger className="font-medium">
//                               Add Board Specifications (optional)
//                             </AccordionTrigger>
//                             <AccordionContent>
//                               {rfq.rfqSpecifications.length > 0 ? (
//                                 <div className="space-y-6">
//                                   {/* Section 1: All Non-Checkbox Specifications */}
//                                   <div className="">
//                                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                       {renderAllSpecifications(
//                                         sortSpecifications(
//                                           rfq.rfqSpecifications.filter(
//                                             (spec) => !spec.parentId && spec.type !== "CHECKBOX",
//                                           ),
//                                         ),
//                                       )}
//                                     </div>
//                                   </div>

//                                   {/* Section 2: All Checkbox Specifications */}
//                                   <div className="">
//                                     <h3 className="text-sm font-medium mb-3">Additional Options</h3>
//                                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                       {sortSpecifications(
//                                         rfq.rfqSpecifications.filter(
//                                           (spec) => !spec.parentId && spec.type === "CHECKBOX",
//                                         ),
//                                       ).map((spec) => renderSpecification(spec))}
//                                     </div>
//                                   </div>
//                                 </div>
//                               ) : (
//                                 <p className="text-gray-500 py-2">No specifications available</p>
//                               )}
//                             </AccordionContent>
//                           </AccordionItem>
//                         </Accordion>
//                       </div>

//                       <div className="space-y-2">
//                         <Label htmlFor="description">Description</Label>
//                         <Textarea
//                           id="description"
//                           name="description"
//                           placeholder="Enter description "
//                           rows={4}
//                           onChange={handleInputChange}
//                         />
//                       </div>

//                       <div className="relative">
//                         <Label htmlFor="file-upload" className="block mb-2 text-sm font-medium text-gray-700">
//                           Upload Files
//                         </Label>
//                         <input
//                           type="file"
//                           id="file-upload"
//                           onChange={(e) => {
//                             handleFileChange(e)
//                             setFileInfoOpen(true) // Open accordion when files are selected
//                           }}
//                           multiple
//                           className="hidden"
//                         />
//                         <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
//                           <label
//                             htmlFor="file-upload"
//                             className="cursor-pointer flex items-center px-4 py-2 bg-white rounded-md border-2 text-sm font-semibold hover:bg-blue-50 transition-colors"
//                             onClick={() => setFileInfoOpen(true)} // Open accordion when button is clicked
//                           >
//                             Choose File
//                           </label>
//                           <span className="text-sm text-gray-600 sm:mt-0 mt-2 break-words">
//                             {selectedFiles.length > 0 ? `${selectedFiles.length} file(s) selected` : "No file chosen"}
//                           </span>
//                         </div>

//                         {/* Add upload progress bar */}
//                         {isUploading && (
//                           <div className="mt-4">
//                             <div className="w-full bg-gray-200 rounded-full h-2.5">
//                               <div
//                                 className="bg-green-600 h-2.5 rounded-full transition-all duration-300"
//                                 style={{ width: `${uploadProgress}%` }}
//                               ></div>
//                             </div>
//                             <p className="text-xs text-gray-500 mt-1">Uploading: {uploadProgress}% complete</p>
//                           </div>
//                         )}
//                       </div>

//                       <Accordion
//                         type="single"
//                         collapsible
//                         className="w-full mt-4"
//                         value={fileInfoOpen ? "file-info" : ""}
//                         onValueChange={(value) => setFileInfoOpen(value === "file-info")}
//                       >
//                         <AccordionItem value="file-info">
//                           <AccordionTrigger className="text-sm text-green-800 font-medium">
//                             Accepted files and upload guidelines
//                           </AccordionTrigger>
//                           <AccordionContent>
//                             <div className="border border-green-200 rounded-md p-4">
//                               <p className="text-[12px] text-green-700 mb-2">
//                                 {`zip or rar format with BOM/P&P files; XLSX, DOC, CSV, PDF, TXT, CAD/CAM files ["zip", "rar", "xls", "xlsx", "doc", "docx", "csv", "pdf", "txt",
//   "sch", "schdoc", "brd", "pcb", "pcbdoc", "dsn", "svg", "prjpcb",
//   "dxf", "dwg", "step", "stp", "iges", "igs",  "schdoc", "brd", "pcb", "pcbdoc", "dsn", "prjpcb",
//   "dxf", "dwg", "step", "stp", "iges", "igs",
//   "gbr", "ger", "gbl", "gtl", "gbs", "gts", "gbo", "gto", "gm1", "gko",
//   "drl", "xln", "ncl", "ncl",
//   "pos", "bom",
//   "fab", "asm",
//   "tgz", "tar.gz", "xmlz",
//   "sim", "net", "specctra",
//   "cam", "job",
//   "lbr", "prt",
//   "jpg", "jpeg", "png",
//   "hpgl", "asc" , "svg"]`}
//                               </p>

//                               <ul className="text-sm text-green-700 list-disc list-inside space-y-1">
//                                 <li>Zip files within Zip files are not accepted and will be rejected.</li>
//                                 <li>Nested archives are limited to one level deep.</li>
//                                 <li>BOM and P&P files must be included within zip or rar archives.</li>
//                                 <li>For development mode, file uploads are simulated.</li>
//                               </ul>
//                             </div>
//                           </AccordionContent>
//                         </AccordionItem>
//                       </Accordion>

//                       {selectedFiles.length > 0 && (
//                         <div className="mt-4">
//                           <h4 className="text-sm font-medium mb-2">Selected Files ({selectedFiles.length}):</h4>
//                           <ul className="space-y-2 max-h-60 overflow-y-auto">
//                             {selectedFiles.map((file, index) => (
//                               <li
//                                 key={index}
//                                 className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded"
//                               >
//                                 <span className="truncate flex-grow">{file.name}</span>
//                                 <span className="text-xs text-gray-500 mx-2">
//                                   {(file.size / 1024 / 1024).toFixed(2)} MB
//                                 </span>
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
//                         <Checkbox
//                           id="terms"
//                           checked={terms}
//                           onCheckedChange={(checked) => {
//                             handleCheckboxChange({
//                               target: { name: "terms", checked: checked as boolean },
//                             } as React.ChangeEvent<HTMLInputElement>)
//                           }}
//                         />
//                         <Label htmlFor="terms" className="text-sm">
//                           I accept the{" "}
//                           <a href="/terms-conditions" className="text-blue-600 underline">
//                             Terms & Conditions
//                           </a>
//                         </Label>
//                       </div>
//                       {!terms && formErrors.terms && <p className="text-red-500 text-xs">{formErrors.terms}</p>}

//                       <div className="flex items-center space-x-2">
//                         <Checkbox
//                           id="newsletter"
//                           checked={rfq.newsletter || false}
//                           onCheckedChange={(checked) => {
//                             setRfq((prev) => ({ ...prev, newsletter: checked as boolean }))
//                           }}
//                         />
//                         <Label htmlFor="newsletter" className="text-sm">
//                           Subscribe to NPCB Newsletter
//                         </Label>
//                       </div>

//                       {userFriendlyError && (
//                         <div
//                           className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
//                           role="alert"
//                         >
//                           <strong className="font-bold">Error: </strong>
//                           <span className="block sm:inline">{userFriendlyError}</span>
//                         </div>
//                       )}

//                       {submissionError && <div className="text-red-500 text-sm mb-4">{submissionError}</div>}

//                       <div className="flex justify-center sm:justify-end">
//                         <Button
//                           type="submit"
//                           className="w-full sm:w-auto px-8 bg-black text-white"
//                           disabled={isSubmitting}
//                         >
//                           {isSubmitting ? "Submitting..." : "Submit RFQ"}
//                         </Button>
//                       </div>
//                     </form>
//                   </CardContent>
//                 </Card>
//               </div>
//             ) : (
//               <div className="p-8 max-w-md mx-auto">
//                 <div className="bg-white rounded-lg shadow-xl p-6 border-t-4 border-t-green-500">
//                   <div className="flex flex-col items-center text-center">
//                     <div className="rounded-full bg-green-100 p-3 mb-4">
//                       <CheckCircle className="text-green-500 h-12 w-12" />
//                     </div>
//                     <h2 className="text-2xl font-bold text-green-700 mb-2">Request Submitted Successfully!</h2>
//                     <p className="text-gray-600 mb-6">
//                       Thank you for your RFQ submission. Our team will review your request and get back to you shortly.
//                     </p>

//                     <div className="bg-gray-50 w-full p-4 rounded-md mb-6 border border-gray-200">
//                       <div className="text-left">
//                         <p className="text-sm text-gray-500 mb-1">Reference Number:</p>
//                         <p className="font-medium">{rfq.id || "RFQ-" + new Date().getTime()}</p>

//                         <p className="text-sm text-gray-500 mt-3 mb-1">Submitted On:</p>
//                         <p className="font-medium">{new Date().toLocaleString()}</p>
//                       </div>
//                     </div>

//                     <div className="flex flex-col sm:flex-row gap-4 w-full">
//                       <Button onClick={() => resetForm()} variant="outline" className="flex-1">
//                         Submit Another Request
//                       </Button>
//                       <Button onClick={() => router.push("/")} className="flex-1 bg-blue-600 hover:bg-blue-700">
//                         Return to Home
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </section>
//         </div>
//       </div>
//     </div>
//   )
// }





























// "use client"

// import type React from "react"

// import { useState, useEffect } from "react"
// import { useRouter } from "next/navigation"
// import { Phone, Mail, CheckCircle } from "lucide-react"
// import { FaDownload } from "react-icons/fa"
// import convert from "convert-units"

// import { Card, CardContent } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Label } from "@/components/ui/label"
// import { Button } from "@/components/ui/button"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

// // Add environment configuration
// const API_BASE_URL = "https://server.networkpcb.com"

// interface ServiceType {
//   id: string
//   name: string
// }

// interface RFQSpecification {
//   allowedUnits?: string[]
//   units?: any
//   id: string
//   name: string
//   slug?: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
//   isRequired: boolean
//   isActive: boolean
//   serviceId?: string | null
//   createdAt?: string
//   updatedAt?: string
//   unit?: string[] | string | null
//   partNumber?: string | null
//   layers?: string | null
//   options?: string | null
//   suggestions?: string[]
//   value: string | number | boolean
//   allowCustom?: boolean
//   selectedUnits?: string[]
//   priority?: number
//   specificationGroupId?: string
//   specificationGroupName?: string
//   hasDimension?: boolean
//   parentId?: string
//   hasSubSpecification?: boolean
//   subSpecifications?: RFQSpecification[]
//   level?: number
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
//   const [uploadProgress, setUploadProgress] = useState<number>(0)
//   const [isUploading, setIsUploading] = useState<boolean>(false)

//   const [terms, setTerms] = useState(false)
//   const [serviceTypes, setServiceTypes] = useState<ServiceType[]>([])
//   const [selectedFiles, setSelectedFiles] = useState<File[]>([])
//   const [showSpecifications, setShowSpecifications] = useState(false)
//   const [availableUnits, setAvailableUnits] = useState<string[]>(["MM", "CM", "INCH"])

//   const [customInputStates, setCustomInputStates] = useState<
//     Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }>
//   >({})
//   const [fileInfoOpen, setFileInfoOpen] = useState(false)
//   const [initialSpecifications, setInitialSpecifications] = useState<RFQSpecification[]>([])

//   const router = useRouter()

//   // Reset form function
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
//       rfqSpecifications: initialSpecifications.length > 0 ? JSON.parse(JSON.stringify(initialSpecifications)) : [],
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
//     setIsSubmitting(false)
//     setError(null)
//     setUploadProgress(0)
//     setIsUploading(false)
//   }

//   // Initialize state for specifications
//   useEffect(() => {
//     const initializeSpecStates = (specs: RFQSpecification[]) => {
//       const newStates: Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }> = {}

//       specs.forEach((spec) => {
//         newStates[spec.id] = {
//           showCustomInput: false,
//           customValue: "",
//           selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
//         }

//         if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//           spec.subSpecifications.forEach((subSpec) => {
//             newStates[subSpec.id] = {
//               showCustomInput: false,
//               customValue: "",
//               selectedUnit: subSpec.selectedUnits && subSpec.selectedUnits.length > 0 ? subSpec.selectedUnits[0] : "MM",
//             }

//             if (subSpec.subSpecifications && subSpec.subSpecifications.length > 0) {
//               initializeSpecStates(subSpec.subSpecifications)
//             }
//           })
//         }
//       })

//       setCustomInputStates((prev) => ({
//         ...prev,
//         ...newStates,
//       }))
//     }

//     if (rfq.rfqSpecifications.length > 0) {
//       initializeSpecStates(rfq.rfqSpecifications)
//     }
//   }, [rfq.rfqSpecifications])

//   // Parse dimensions function
//   const parseDimensions = (value: string) => {
//     if (!value || typeof value !== "string") return { isDimension: false, value: 0 }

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

//   // Convert unit function
//   const convertUnit = (value: number, fromUnit: string, toUnit: string): string => {
//     try {
//       const unitMap: Record<string, string> = {
//         MM: "mm",
//         CM: "cm",
//         INCH: "in",
//       }

//       const result = convert(value)
//         .from((unitMap[fromUnit] as convert.Unit) || "mm")
//         .to((unitMap[toUnit] as convert.Unit) || "mm")
//       return result.toFixed(2)
//     } catch (error) {
//       console.error("Error converting units:", error)
//       return "0.00"
//     }
//   }

//   // Generate conversion text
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

//   // Validate number or dimension
//   const isValidNumberOrDimension = (value: string): boolean => {
//     if (!value || value.trim() === "") return false

//     const dimensionMatch = value.match(/^\s*(\d+(?:\.\d+)?)\s*(?:x|×|\*)\s*(\d+(?:\.\d+)?)\s*$/i)
//     if (dimensionMatch) return true

//     const numValue = Number(value)
//     return !isNaN(numValue)
//   }

//   // API fetch helper
//   const fetchAPI = async (endpoint: string, options: RequestInit = {}) => {
//     try {
//       const url = `${API_BASE_URL}${endpoint}`

//       const response = await fetch(url, {
//         ...options,
//       })

//       if (!response.ok) {
//         const errorText = await response.text()
//         throw new Error(`API error (${response.status}): ${errorText}`)
//       }

//       return await response.json()
//     } catch (error) {
//       console.error("API request failed:", error)
//       throw error
//     }
//   }

//   // Fetch service types
//   useEffect(() => {
//     const fetchServiceTypes = async () => {
//       try {
//         const result = await fetchAPI("/service")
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
//         const data = await fetchAPI("/specifications/units")
//         if (Array.isArray(data.data) && data.data.length > 0) {
//           setAvailableUnits(data.data)
//         }
//       } catch (error) {
//         console.error("Error fetching units:", error)
//       }
//     }

//     fetchUnits()
//   }, [])

//   // Fetch specifications
//   useEffect(() => {
//     const fetchSpecifications = async () => {
//       try {
//         const result = await fetchAPI("/specifications")

//         if (Array.isArray(result.data)) {
//           const activeSpecifications = result.data.filter((spec: RFQSpecification) => spec.isActive)
//           const processedSpecs = processSpecifications(activeSpecifications)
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

//   // Process specifications
//   const processSpecifications = (specs: RFQSpecification[]): RFQSpecification[] => {
//     const mappedSpecs = specs.map((spec: RFQSpecification) => {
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

//       if (Array.isArray(spec.units) && spec.units.length > 0) {
//         selectedUnits = [...spec.units]
//       }

//       if (spec.allowedUnits && Array.isArray(spec.allowedUnits) && spec.allowedUnits.length > 0) {
//         selectedUnits = [...spec.allowedUnits]
//       }

//       return {
//         ...spec,
//         value: spec.type === "DROPDOWN" || spec.type === "SELECT" ? "" : spec.type === "CHECKBOX" ? false : "",
//         suggestions: Array.isArray(spec.suggestions) ? spec.suggestions : [],
//         selectedUnits,
//         priority: spec.priority || 0,
//         level: 0,
//       }
//     })

//     const specMap = new Map<string, RFQSpecification>()
//     mappedSpecs.forEach((spec) => {
//       specMap.set(spec.id, spec)
//     })

//     const processSubSpecs = (specs: RFQSpecification[], level: number) => {
//       specs.forEach((spec) => {
//         spec.level = level

//         if (spec.subSpecifications && Array.isArray(spec.subSpecifications) && spec.subSpecifications.length > 0) {
//           spec.subSpecifications = spec.subSpecifications.map((subSpec) => {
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

//           processSubSpecs(spec.subSpecifications, level + 1)
//         }
//       })
//     }

//     processSubSpecs(mappedSpecs, 0)

//     const sortedSpecs = [...mappedSpecs].sort((a, b) => {
//       const priorityA = a.priority || 0
//       const priorityB = b.priority || 0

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

//     return sortedSpecs
//   }

//   // Handle input change
//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     const { name, value, type } = e.target
//     const checked = e.target instanceof HTMLInputElement ? e.target.checked : undefined

//     setRfq((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }))
//   }

//   // Handle checkbox change
//   const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, checked, value } = event.target
//     if (name === "terms") {
//       setTerms(checked)
//     } else if (name === "services") {
//       setRfq((prev) => {
//         const updatedServices = checked
//           ? [...(prev.services || []), { id: value, name: "" }]
//           : (prev.services || []).filter((service) => service.id !== value)
//         return {
//           ...prev,
//           services: updatedServices,
//         }
//       })
//     }
//   }

//   // Handle RFQ specification change
//   const handleRFQSpecificationChange = (id: string, value: string | number | boolean) => {
//     setRfq((prev) => {
//       const updatedRfq = {
//         ...prev,
//         rfqSpecifications: updateSpecificationValue(prev.rfqSpecifications, id, value),
//       }
//       return updatedRfq
//     })
//   }

//   // Update specification value
//   const updateSpecificationValue = (
//     specs: RFQSpecification[],
//     id: string,
//     value: string | number | boolean,
//   ): RFQSpecification[] => {
//     return specs.map((spec) => {
//       if (spec.id === id) {
//         return { ...spec, value }
//       }

//       if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//         return {
//           ...spec,
//           subSpecifications: updateSpecificationValue(spec.subSpecifications, id, value),
//         }
//       }

//       return spec
//     })
//   }

//   // Update specification units
//   const updateSpecificationUnits = (specs: RFQSpecification[], id: string, unit: string): RFQSpecification[] => {
//     return specs.map((spec) => {
//       if (spec.id === id) {
//         return {
//           ...spec,
//           selectedUnits: [unit],
//         }
//       }

//       if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//         return {
//           ...spec,
//           subSpecifications: updateSpecificationUnits(spec.subSpecifications, id, unit),
//         }
//       }

//       return spec
//     })
//   }

//   // Form validation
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
//     if (!terms) {
//       newFormErrors.terms = "You must accept the Terms & Conditions to submit."
//       valid = false
//     }

//     const validateSpecifications = (specs: RFQSpecification[]) => {
//       specs.forEach((spec) => {
//         if (spec.isRequired && (spec.value === "" || spec.value === false)) {
//           newFormErrors[spec.id] = `${spec.name} is required.`
//           valid = false
//         }

//         if (spec.subSpecifications && spec.subSpecifications.length > 0) {
//           validateSpecifications(spec.subSpecifications)
//         }
//       })
//     }

//     validateSpecifications(rfq.rfqSpecifications)

//     setFormErrors(newFormErrors)
//     return valid
//   }

//   // Handle file change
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

//   // Remove file
//   const removeFile = (index: number) => {
//     setSelectedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index))
//   }

//   // Download file
//   const downloadFile = (file: File) => {
//     const url = URL.createObjectURL(file)
//     const link = document.createElement("a")
//     link.href = url
//     link.download = file.name
//     link.click()
//     URL.revokeObjectURL(url)
//   }

//   // Upload files
//   const uploadFiles = async (files: File[]): Promise<{ id: string }[]> => {
//     if (files.length === 0) return []

//     setIsUploading(true)
//     setUploadProgress(0)

//     try {
//       // For production, use the actual upload endpoint
//       const BATCH_SIZE = 5
//       const totalBatches = Math.ceil(files.length / BATCH_SIZE)
//       let allUploadedFiles: { id: string }[] = []

//       for (let batchIndex = 0; batchIndex < totalBatches; batchIndex++) {
//         const batchFormData = new FormData()
//         const startIdx = batchIndex * BATCH_SIZE
//         const endIdx = Math.min(startIdx + BATCH_SIZE, files.length)

//         //setUserFriendlyError(`Uploading files ${startIdx + 1} to ${endIdx} of ${files.length}...`)

//         for (let i = startIdx; i < endIdx; i++) {
//           batchFormData.append("files", files[i])
//         }

//         const progressPercent = Math.round((batchIndex / totalBatches) * 100)
//         setUploadProgress(progressPercent)

//         try {
//           const fileResponse = await fetch(`${API_BASE_URL}/upload`, {
//             method: "POST",
//             body: batchFormData,
//           })

//           if (!fileResponse.ok) {
//             const fileErrorText = await fileResponse.text()
//             console.error(`Batch ${batchIndex + 1} upload error:`, fileErrorText)

//             if (fileResponse.status === 413) {
//               throw new Error("Files are too large. Please reduce file size or upload fewer files at once.")
//             } else {
//               throw new Error(`Failed to upload files batch ${batchIndex + 1}: ${fileErrorText || "Unknown error"}`)
//             }
//           }

//           const fileUploadData = await fileResponse.json()

//           if (!fileUploadData.data) {
//             throw new Error("Unexpected response format from file upload: missing data field")
//           }

//           const uploadedFiles = Array.isArray(fileUploadData.data) ? fileUploadData.data : [fileUploadData.data]

//           if (uploadedFiles.length === 0) {
//             throw new Error("No files were uploaded in the response")
//           }

//           allUploadedFiles = [
//             ...allUploadedFiles,
//             ...uploadedFiles.map((file: any) => ({
//               id: file.id || `file-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
//             })),
//           ]
//         } catch (error) {
//           console.error("Batch upload error:", error)

//           if (endIdx - startIdx > 1) {
//             console.log("Batch upload failed, trying individual uploads as fallback...")

//             for (let i = startIdx; i < endIdx; i++) {
//               try {
//                 const singleFormData = new FormData()
//                 singleFormData.append("files", files[i])

//                 const singleResponse = await fetch(`${API_BASE_URL}/upload`, {
//                   method: "POST",
//                   body: singleFormData,
//                 })

//                 if (singleResponse.ok) {
//                   const singleData = await singleResponse.json()
//                   if (singleData.data) {
//                     const fileData = Array.isArray(singleData.data) ? singleData.data[0] : singleData.data
//                     if (fileData && fileData.id) {
//                       allUploadedFiles.push({ id: fileData.id })
//                     }
//                   }
//                 }
//               } catch (singleError) {
//                 console.error(`Error uploading individual file: ${files[i].name}`, singleError)
//               }
//             }
//           } else {
//             throw error
//           }
//         }
//       }

//       setUserFriendlyError(null)
//       setUploadProgress(100)

//       return allUploadedFiles
//     } catch (error) {
//       console.error("File upload error:", error)
//       throw error
//     } finally {
//       setIsUploading(false)
//     }
//   }

//   // Handle form submission
//   const handleSubmit = async () => {
//     setSubmissionError(null)
//     setUserFriendlyError(null)

//     if (!validateForm()) {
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
//         try {
//           uploadedFiles = await uploadFiles(selectedFiles)

//           if (!uploadedFiles.length) {
//             throw new Error("No files were uploaded successfully")
//           }
//         } catch (error) {
//           console.error("File upload error:", error)
//           setUserFriendlyError(error instanceof Error ? error.message : "Failed to upload files")
//           setIsSubmitting(false)
//           return
//         }
//       }

//       const collectSpecifications = (specs: RFQSpecification[]): any[] => {
//         let result: any[] = []

//         specs.forEach((spec) => {
//           if (spec.value === "" || spec.value === false) {
//             return
//           }

//           let finalValue = spec.value
//           if (spec.value === "custom" && customInputStates[spec.id]?.customValue) {
//             finalValue = customInputStates[spec.id].customValue
//           }

//           const specData: any = {
//             specId: spec.id,
//             value: finalValue,
//           }

//           if (spec.unit && customInputStates[spec.id]?.selectedUnit) {
//             specData.unit = customInputStates[spec.id].selectedUnit
//           }

//           result.push(specData)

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
//         files: uploadedFiles.length > 0 ? uploadedFiles : [],
//         newsletter: rfq.newsletter,
//       }

//       const responseData = await fetchAPI("/rfq", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(requestData),
//       })

//       if (responseData.data && typeof responseData.data === "object") {
//         const submittedRfq = responseData.data
//         setIsSubmitted(true)

//         try {
//           await fetch(`${API_BASE_URL}/rfq/notifications`, {
//             method: "POST",
//             headers: {
//               "Content-Type": "application/json",
//             },
//             body: JSON.stringify({
//               rfqId: submittedRfq.id,
//             }),
//           }).catch(() => {
//             // Silently ignore any errors
//           })
//         } catch (notificationError) {
//           // Silently ignore any errors
//         }

//         setRfq(submittedRfq)
//       } else {
//         console.error("Unexpected response data structure:", responseData)
//         setUserFriendlyError("Unexpected response from the server. Please try again.")
//         setIsSubmitting(false)
//       }
//     } catch (error) {
//       console.error("Form submission error:", error)
//       let errorMessage = "Failed to submit RFQ form. Please try again later."

//       if (error instanceof Error) {
//         if (error.message.includes("413")) {
//           errorMessage = "The request is too large. Please try submitting with fewer files or contact support."
//         } else if (error.message.includes("CORS")) {
//           errorMessage = "Cross-origin request blocked. Please try again later or contact support."
//         } else if (error.message.includes("Prisma") || error.message.includes("specification")) {
//           errorMessage = "There was an issue with one or more specifications. Please check your form and try again."
//         }
//       }

//       setUserFriendlyError(errorMessage)
//       setIsSubmitting(false)
//     }
//   }

//   // Prioritize layer options
//   const prioritizeLayerOptions = (options: string[]): string[] => {
//     const commonLayers = ["2", "4", "6", "8", "10", "12"]
//     const isLayerDropdown = commonLayers.some((layer) => options.includes(layer))

//     if (!isLayerDropdown) {
//       return options
//     }

//     return [...options].sort((a, b) => {
//       if (commonLayers.includes(a) && commonLayers.includes(b)) {
//         return Number.parseInt(a) - Number.parseInt(b)
//       } else if (commonLayers.includes(a)) {
//         return -1
//       } else if (commonLayers.includes(b)) {
//         return 1
//       } else {
//         return options.indexOf(a) - options.indexOf(b)
//       }
//     })
//   }

//   // Render specification input
//   function renderSpecificationInput(spec: RFQSpecification): React.ReactNode {
//     const specState = customInputStates[spec.id] || {
//       showCustomInput: false,
//       customValue: "",
//       selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
//     }

//     const hasDimension = spec.hasDimension || (spec.unit !== null && spec.unit !== undefined)

//     const handleCustomValueChange = (value: string) => {
//       setCustomInputStates((prev) => ({
//         ...prev,
//         [spec.id]: { ...(prev[spec.id] || specState), customValue: value },
//       }))
//       handleRFQSpecificationChange(spec.id, value)
//     }

//     const handleUnitChange = (unit: string) => {
//       setCustomInputStates((prev) => ({
//         ...prev,
//         [spec.id]: { ...(prev[spec.id] || specState), selectedUnit: unit },
//       }))

//       setRfq((prev) => {
//         const updatedSpecs = updateSpecificationUnits(prev.rfqSpecifications, spec.id, unit)
//         return {
//           ...prev,
//           rfqSpecifications: updatedSpecs,
//         }
//       })

//       if (!availableUnits.includes(unit)) {
//         setAvailableUnits((prev) => [...prev, unit])
//       }

//       syncUnitsAcrossSpecifications(unit)
//     }

//     const syncUnitsAcrossSpecifications = (selectedUnit: string) => {
//       setRfq((prev) => {
//         const updatedSpecs = prev.rfqSpecifications.map((spec) => {
//           if (spec.hasDimension || (spec.unit !== null && spec.unit !== undefined)) {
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

//     const getSpecUnits = () => {
//       return availableUnits.length > 0 ? availableUnits : ["MM", "CM", "INCH"]
//     }

//     const specUnits = getSpecUnits()

//     switch (spec.type) {
//       case "TEXT":
//         if (hasDimension) {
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

//         options = prioritizeLayerOptions(options)
//         const allowCustom = spec.allowCustom !== undefined ? spec.allowCustom : true
//         const isCustomSelected = spec.value === "custom"

//         if (hasDimension) {
//           return (
//             <div className="space-y-2">
//               <div className="flex items-center space-x-2">
//                 <div className="flex-1">
//                   <Select
//                     value={isCustomSelected ? "custom" : (spec.value as string) || "default"}
//                     onValueChange={(value) => {
//                       if (value === "custom") {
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
//                       setCustomInputStates((prev) => ({
//                         ...prev,
//                         [spec.id]: { ...(prev[spec.id] || specState), customValue: newValue },
//                       }))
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
//                 if (value === "custom") {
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
//                     setCustomInputStates((prev) => ({
//                       ...prev,
//                       [spec.id]: { ...(prev[spec.id] || specState), customValue: newValue },
//                     }))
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

//   // Render specification
//   const renderSpecification = (spec: RFQSpecification) => {
//     const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

//     if (!hasSubSpecs) {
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

//   // Render all specifications
//   const renderAllSpecifications = (specs: RFQSpecification[]) => {
//     return specs.map((spec) => {
//       const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

//       if (!hasSubSpecs) {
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

//             <div className="mt-3">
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

//   // Sort specifications by priority
//   function sortSpecifications(specs: RFQSpecification[]): RFQSpecification[] {
//     return [...specs].sort((a, b) => {
//       const priorityA = a.priority || 0
//       const priorityB = b.priority || 0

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

//   // Get all checkbox specifications
//   const getAllCheckboxSpecifications = () => {
//     const topLevelCheckboxes = rfq.rfqSpecifications.filter((spec) => !spec.parentId && spec.type === "CHECKBOX")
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
//     <div className="min-h-screen">
//       <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
//         <div>
//           <section className="w-full max-w-[1300px] mx-auto rounded-lg shadow-xl overflow-hidden mt-10 border border-gray-200">
//             <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6 text-black">
//               <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0 mt-5">Request for Quote</h1>
//               <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
//                 <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
//                   <Phone className="h-4 w-4 mr-2 mt-5" />
//                   <span className="text-sm mt-5">(408) 943-8760</span>
//                 </div>
//                 <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
//                   <Mail className="h-4 mt-5 w-4 mr-2" />
//                   <a href="mailto:sales@networkpcb.com" className="hover:underline mt-5 text-sm">
//                     sales@networkpcb.com
//                   </a>
//                 </div>
//               </div>
//             </div>

//             {!isSubmitted ? (
//               <div className="p-4 sm:p-6">
//                 <Card className="w-full p-2 sm:p-6 shadow-md border-t-green-700 border-t-2">
//                   <CardContent className="p-4 sm:p-6">
//                     <form
//                       onSubmit={(e) => {
//                         e.preventDefault()
//                         handleSubmit()
//                       }}
//                       className="space-y-6"
//                     >
//                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                         <div className="space-y-2">
//                           <Label htmlFor="name">
//                             Name <span className="text-red-600 ml-1 text-base">*</span>
//                           </Label>
//                           <Input
//                             id="name"
//                             name="name"
//                             placeholder="Enter your name"
//                             onChange={handleInputChange}
//                             required
//                             pattern="[A-Za-z ]+"
//                             title="Please enter only alphabetic characters"
//                           />
//                           {formErrors.name && <p className="text-red-500 text-xs">{formErrors.name}</p>}
//                         </div>
//                         <div className="space-y-2">
//                           <Label htmlFor="email">
//                             Email <span className="text-red-600 ml-1 text-base">*</span>
//                           </Label>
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
//                           <Label htmlFor="mobile">Contact Number</Label>
//                           <Input
//                             id="mobile"
//                             name="mobile"
//                             type="tel"
//                             placeholder="Enter your contact number"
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
//                         <Label className="font-medium">Service Type (Check all that apply)</Label>

//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                           {serviceTypes && serviceTypes.length > 0 ? (
//                             [0, 1, 2].map((columnIndex) => (
//                               <div key={columnIndex} className="space-y-2">
//                                 {serviceTypes.slice(columnIndex * 2, columnIndex * 2 + 2).map((type) => (
//                                   <div key={type.id} className="flex items-center space-x-2">
//                                     <Checkbox
//                                       id={type.id}
//                                       name="services"
//                                       value={type.id}
//                                       checked={rfq.services?.some((service) => service.id === type.id) ?? false}
//                                       onCheckedChange={(checked) => {
//                                         handleCheckboxChange({
//                                           target: { name: "services", checked: checked as boolean, value: type.id },
//                                         } as React.ChangeEvent<HTMLInputElement>)
//                                       }}
//                                     />
//                                     <Label htmlFor={type.id} className="text-sm">
//                                       {type.name}
//                                     </Label>
//                                   </div>
//                                 ))}
//                               </div>
//                             ))
//                           ) : (
//                             <p>No service types available</p>
//                           )}
//                         </div>
//                       </div>

//                       <div className="space-y-2">
//                         <Accordion type="single" collapsible className="w-full">
//                           <AccordionItem value="specifications">
//                             <AccordionTrigger className="font-medium">
//                               Add Board Specifications (optional)
//                             </AccordionTrigger>
//                             <AccordionContent>
//                               {rfq.rfqSpecifications.length > 0 ? (
//                                 <div className="space-y-6">
//                                   {/* Section 1: All Non-Checkbox Specifications */}
//                                   <div className="">
//                                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                       {renderAllSpecifications(
//                                         sortSpecifications(
//                                           rfq.rfqSpecifications.filter(
//                                             (spec) => !spec.parentId && spec.type !== "CHECKBOX",
//                                           ),
//                                         ),
//                                       )}
//                                     </div>
//                                   </div>

//                                   {/* Section 2: All Checkbox Specifications */}
//                                   <div className="">
//                                     <h3 className="text-sm font-medium mb-3">Additional Options</h3>
//                                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                       {sortSpecifications(
//                                         rfq.rfqSpecifications.filter(
//                                           (spec) => !spec.parentId && spec.type === "CHECKBOX",
//                                         ),
//                                       ).map((spec) => renderSpecification(spec))}
//                                     </div>
//                                   </div>
//                                 </div>
//                               ) : (
//                                 <p className="text-gray-500 py-2">No specifications available</p>
//                               )}
//                             </AccordionContent>
//                           </AccordionItem>
//                         </Accordion>
//                       </div>

//                       <div className="space-y-2">
//                         <Label htmlFor="description">Description</Label>
//                         <Textarea
//                           id="description"
//                           name="description"
//                           placeholder="Enter description "
//                           rows={4}
//                           onChange={handleInputChange}
//                         />
//                       </div>

//                       <div className="relative">
//                         <Label htmlFor="file-upload" className="block mb-2 text-sm font-medium text-gray-700">
//                           Upload Files
//                         </Label>
//                         <input
//                           type="file"
//                           id="file-upload"
//                           onChange={(e) => {
//                             handleFileChange(e)
//                             setFileInfoOpen(true) // Open accordion when files are selected
//                           }}
//                           multiple
//                           className="hidden"
//                         />
//                         <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
//                           <label
//                             htmlFor="file-upload"
//                             className="cursor-pointer flex items-center px-4 py-2 bg-white rounded-md border-2 text-sm font-semibold hover:bg-blue-50 transition-colors"
//                             onClick={() => setFileInfoOpen(true)} // Open accordion when button is clicked
//                           >
//                             Choose File
//                           </label>
//                           <span className="text-sm text-gray-600 sm:mt-0 mt-2 break-words">
//                             {selectedFiles.length > 0 ? `${selectedFiles.length} file(s) selected` : "No file chosen"}
//                           </span>
//                         </div>

//                         {/* Add upload progress bar */}
//                         {isUploading && (
//                           <div className="mt-4">
//                             <div className="w-full bg-gray-200 rounded-full h-2.5">
//                               <div
//                                 className="bg-green-600 h-2.5 rounded-full transition-all duration-300"
//                                 style={{ width: `${uploadProgress}%` }}
//                               ></div>
//                             </div>
//                             <p className="text-xs text-gray-500 mt-1">Uploading: {uploadProgress}% complete</p>
//                           </div>
//                         )}
//                       </div>

//                       <Accordion
//                         type="single"
//                         collapsible
//                         className="w-full mt-4"
//                         value={fileInfoOpen ? "file-info" : ""}
//                         onValueChange={(value) => setFileInfoOpen(value === "file-info")}
//                       >
//                         <AccordionItem value="file-info">
//                           <AccordionTrigger className="text-sm text-green-800 font-medium">
//                             Accepted files and upload guidelines
//                           </AccordionTrigger>
//                           <AccordionContent>
//                             <div className="border border-green-200 rounded-md p-4">
//                               <p className="text-[12px] text-green-700 mb-2">
//                                 {`zip or rar format with BOM/P&P files; XLSX, DOC, CSV, PDF, TXT, CAD/CAM files ["zip", "rar", "xls", "xlsx", "doc", "docx", "csv", "pdf", "txt",
//     "sch", "schdoc", "brd", "pcb", "pcbdoc", "dsn", "svg", "prjpcb",
//     "dxf", "dwg", "step", "stp", "iges", "igs",  "schdoc", "brd", "pcb", "pcbdoc", "dsn", "prjpcb",
//     "dxf", "dwg", "step", "stp", "iges", "igs",
//     "gbr", "ger", "gbl", "gtl", "gbs", "gts", "gbo", "gto", "gm1", "gko",
//     "drl", "xln", "ncl", "ncl",
//     "pos", "bom",
//     "fab", "asm",
//     "tgz", "tar.gz", "xmlz",
//     "sim", "net", "specctra",
//     "cam", "job",
//     "lbr", "prt",
//     "jpg", "jpeg", "png",
//     "hpgl", "asc" , "svg"]`}
//                               </p>

//                               <ul className="text-sm text-green-700 list-disc list-inside space-y-1">
//                                 <li>Zip files within Zip files are not accepted and will be rejected.</li>
//                                 <li>Nested archives are limited to one level deep.</li>
//                                 <li>BOM and P&P files must be included within zip or rar archives.</li>
//                                 <li>For development mode, file uploads are simulated.</li>
//                               </ul>
//                             </div>
//                           </AccordionContent>
//                         </AccordionItem>
//                       </Accordion>

//                       {selectedFiles.length > 0 && (
//                         <div className="mt-4">
//                           <h4 className="text-sm font-medium mb-2">Selected Files ({selectedFiles.length}):</h4>
//                           <ul className="space-y-2 max-h-60 overflow-y-auto">
//                             {selectedFiles.map((file, index) => (
//                               <li
//                                 key={index}
//                                 className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded"
//                               >
//                                 <span className="truncate flex-grow">{file.name}</span>
//                                 <span className="text-xs text-gray-500 mx-2">
//                                   {(file.size / 1024 / 1024).toFixed(2)} MB
//                                 </span>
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
//                         <Checkbox
//                           id="terms"
//                           checked={terms}
//                           onCheckedChange={(checked) => {
//                             handleCheckboxChange({
//                               target: { name: "terms", checked: checked as boolean },
//                             } as React.ChangeEvent<HTMLInputElement>)
//                           }}
//                         />
//                         <Label htmlFor="terms" className="text-sm">
//                           I accept the{" "}
//                           <a href="/terms-conditions" className="text-blue-600 underline">
//                             Terms & Conditions
//                           </a>
//                         </Label>
//                       </div>
//                       {!terms && formErrors.terms && <p className="text-red-500 text-xs">{formErrors.terms}</p>}

//                       <div className="flex items-center space-x-2">
//                         <Checkbox
//                           id="newsletter"
//                           checked={rfq.newsletter || false}
//                           onCheckedChange={(checked) => {
//                             setRfq((prev) => ({ ...prev, newsletter: checked as boolean }))
//                           }}
//                         />
//                         <Label htmlFor="newsletter" className="text-sm">
//                           Subscribe to NPCB Newsletter
//                         </Label>
//                       </div>

//                       {userFriendlyError && (
//                         <div
//                           className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
//                           role="alert"
//                         >
//                           <strong className="font-bold">Error: </strong>
//                           <span className="block sm:inline">{userFriendlyError}</span>
//                         </div>
//                       )}

//                       {submissionError && <div className="text-red-500 text-sm mb-4">{submissionError}</div>}

//                       <div className="flex justify-center sm:justify-end">
//                         <Button
//                           type="submit"
//                           className="w-full sm:w-auto px-8 bg-black text-white"
//                           disabled={isSubmitting}
//                         >
//                           {isSubmitting ? "Submitting..." : "Submit RFQ"}
//                         </Button>
//                       </div>
//                     </form>
//                   </CardContent>
//                 </Card>
//               </div>
//             ) : (
//               <div className="p-8 max-w-md mx-auto">
//                 <div className="bg-white rounded-lg shadow-xl p-6 border-t-4 border-t-green-500">
//                   <div className="flex flex-col items-center text-center">
//                     <div className="rounded-full bg-green-100 p-3 mb-4">
//                       <CheckCircle className="text-green-500 h-12 w-12" />
//                     </div>
//                     <h2 className="text-2xl font-bold text-green-700 mb-2">Request Submitted Successfully!</h2>
//                     <p className="text-gray-600 mb-6">
//                       Thank you for your RFQ submission. Our team will review your request and get back to you shortly.
//                     </p>

//                     <div className="bg-gray-50 w-full p-4 rounded-md mb-6 border border-gray-200">
//                       <div className="text-left">
//                         <p className="text-sm text-gray-500 mb-1">Reference Number:</p>
//                         <p className="font-medium">{rfq.id || "RFQ-" + new Date().getTime()}</p>

//                         <p className="text-sm text-gray-500 mt-3 mb-1">Submitted On:</p>
//                         <p className="font-medium">{new Date().toLocaleString()}</p>
//                       </div>
//                     </div>

//                     <div className="flex flex-col sm:flex-row gap-4 w-full">
//                       <Button onClick={() => resetForm()} variant="outline" className="flex-1">
//                         Submit Another Request
//                       </Button>
//                       <Button onClick={() => router.push("/")} className="flex-1 bg-blue-600 hover:bg-blue-700">
//                         Return to Home
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </section>
//         </div>
//       </div>
//     </div>
//   )
// }




















"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Phone, Mail, CheckCircle } from "lucide-react"
import { FaDownload } from "react-icons/fa"
import convert from "convert-units"

import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import PublicLayout from "./layout/PublicLayout"

// Add environment configuration
const API_BASE_URL = "https://server.networkpcb.com"

interface ServiceType {
  id: string
  name: string
}

interface RFQSpecification {
  allowedUnits?: string[]
  units?: any
  id: string
  name: string
  slug?: string
  type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
  isRequired: boolean
  isActive: boolean
  serviceId?: string | null
  createdAt?: string
  updatedAt?: string
  unit?: string[] | string | null
  partNumber?: string | null
  layers?: string | null
  options?: string | null
  suggestions?: string[]
  value: string | number | boolean
  allowCustom?: boolean
  selectedUnits?: string[]
  priority?: number
  specificationGroupId?: string
  specificationGroupName?: string
  hasDimension?: boolean
  parentId?: string
  hasSubSpecification?: boolean
  subSpecifications?: RFQSpecification[]
  level?: number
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
  const [uploadProgress, setUploadProgress] = useState<number>(0)
  const [isUploading, setIsUploading] = useState<boolean>(false)

  const [terms, setTerms] = useState(false)
  const [serviceTypes, setServiceTypes] = useState<ServiceType[]>([])
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [showSpecifications, setShowSpecifications] = useState(false)
  const [availableUnits, setAvailableUnits] = useState<string[]>(["MM", "CM", "INCH"])

  const [customInputStates, setCustomInputStates] = useState<
    Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }>
  >({})
  const [fileInfoOpen, setFileInfoOpen] = useState(false)
  const [initialSpecifications, setInitialSpecifications] = useState<RFQSpecification[]>([])

  const router = useRouter()

  // Reset form function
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
      rfqSpecifications: initialSpecifications.length > 0 ? JSON.parse(JSON.stringify(initialSpecifications)) : [],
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
    setIsSubmitting(false)
    setError(null)
    setUploadProgress(0)
    setIsUploading(false)
  }

  // Initialize state for specifications
  useEffect(() => {
    const initializeSpecStates = (specs: RFQSpecification[]) => {
      const newStates: Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }> = {}

      specs.forEach((spec) => {
        newStates[spec.id] = {
          showCustomInput: false,
          customValue: "",
          selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
        }

        if (spec.subSpecifications && spec.subSpecifications.length > 0) {
          spec.subSpecifications.forEach((subSpec) => {
            newStates[subSpec.id] = {
              showCustomInput: false,
              customValue: "",
              selectedUnit: subSpec.selectedUnits && subSpec.selectedUnits.length > 0 ? subSpec.selectedUnits[0] : "MM",
            }

            if (subSpec.subSpecifications && subSpec.subSpecifications.length > 0) {
              initializeSpecStates(subSpec.subSpecifications)
            }
          })
        }
      })

      setCustomInputStates((prev) => ({
        ...prev,
        ...newStates,
      }))
    }

    if (rfq.rfqSpecifications.length > 0) {
      initializeSpecStates(rfq.rfqSpecifications)
    }
  }, [rfq.rfqSpecifications])

  // Parse dimensions function
  const parseDimensions = (value: string) => {
    if (!value || typeof value !== "string") return { isDimension: false, value: 0 }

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

  // Convert unit function
  const convertUnit = (value: number, fromUnit: string, toUnit: string): string => {
    try {
      const unitMap: Record<string, string> = {
        MM: "mm",
        CM: "cm",
        INCH: "in",
      }

      const result = convert(value)
        .from((unitMap[fromUnit] as convert.Unit) || "mm")
        .to((unitMap[toUnit] as convert.Unit) || "mm")
      return result.toFixed(2)
    } catch (error) {
      console.error("Error converting units:", error)
      return "0.00"
    }
  }

  // Generate conversion text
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

  // Validate number or dimension
  const isValidNumberOrDimension = (value: string): boolean => {
    if (!value || value.trim() === "") return false

    const dimensionMatch = value.match(/^\s*(\d+(?:\.\d+)?)\s*(?:x|×|\*)\s*(\d+(?:\.\d+)?)\s*$/i)
    if (dimensionMatch) return true

    const numValue = Number(value)
    return !isNaN(numValue)
  }

  // API fetch helper
  const fetchAPI = async (endpoint: string, options: RequestInit = {}) => {
    try {
      const url = `${API_BASE_URL}${endpoint}`

      const response = await fetch(url, {
        ...options,
      })

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`API error (${response.status}): ${errorText}`)
      }

      return await response.json()
    } catch (error) {
      console.error("API request failed:", error)
      throw error
    }
  }

  // Fetch service types
  useEffect(() => {
    const fetchServiceTypes = async () => {
      try {
        const result = await fetchAPI("/service")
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
        const data = await fetchAPI("/specifications/units")
        if (Array.isArray(data.data) && data.data.length > 0) {
          setAvailableUnits(data.data)
        }
      } catch (error) {
        console.error("Error fetching units:", error)
      }
    }

    fetchUnits()
  }, [])

  // Fetch specifications
  useEffect(() => {
    const fetchSpecifications = async () => {
      try {
        const result = await fetchAPI("/specifications")

        if (Array.isArray(result.data)) {
          const activeSpecifications = result.data.filter((spec: RFQSpecification) => spec.isActive)
          const processedSpecs = processSpecifications(activeSpecifications)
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

  // Process specifications
  const processSpecifications = (specs: RFQSpecification[]): RFQSpecification[] => {
    const mappedSpecs = specs.map((spec: RFQSpecification) => {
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

      if (Array.isArray(spec.units) && spec.units.length > 0) {
        selectedUnits = [...spec.units]
      }

      if (spec.allowedUnits && Array.isArray(spec.allowedUnits) && spec.allowedUnits.length > 0) {
        selectedUnits = [...spec.allowedUnits]
      }

      return {
        ...spec,
        value: spec.type === "DROPDOWN" || spec.type === "SELECT" ? "" : spec.type === "CHECKBOX" ? false : "",
        suggestions: Array.isArray(spec.suggestions) ? spec.suggestions : [],
        selectedUnits,
        priority: spec.priority || 0,
        level: 0,
      }
    })

    const specMap = new Map<string, RFQSpecification>()
    mappedSpecs.forEach((spec) => {
      specMap.set(spec.id, spec)
    })

    const processSubSpecs = (specs: RFQSpecification[], level: number) => {
      specs.forEach((spec) => {
        spec.level = level

        if (spec.subSpecifications && Array.isArray(spec.subSpecifications) && spec.subSpecifications.length > 0) {
          spec.subSpecifications = spec.subSpecifications.map((subSpec) => {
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

          processSubSpecs(spec.subSpecifications, level + 1)
        }
      })
    }

    processSubSpecs(mappedSpecs, 0)

    const sortedSpecs = [...mappedSpecs].sort((a, b) => {
      const priorityA = a.priority || 0
      const priorityB = b.priority || 0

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

    return sortedSpecs
  }

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const checked = e.target instanceof HTMLInputElement ? e.target.checked : undefined

    setRfq((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
  }

  // Handle checkbox change
  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked, value } = event.target
    if (name === "terms") {
      setTerms(checked)
    } else if (name === "services") {
      setRfq((prev) => {
        const updatedServices = checked
          ? [...(prev.services || []), { id: value, name: "" }]
          : (prev.services || []).filter((service) => service.id !== value)
        return {
          ...prev,
          services: updatedServices,
        }
      })
    }
  }

  // Handle RFQ specification change
  const handleRFQSpecificationChange = (id: string, value: string | number | boolean) => {
    setRfq((prev) => {
      const updatedRfq = {
        ...prev,
        rfqSpecifications: updateSpecificationValue(prev.rfqSpecifications, id, value),
      }
      return updatedRfq
    })
  }

  // Update specification value
  const updateSpecificationValue = (
    specs: RFQSpecification[],
    id: string,
    value: string | number | boolean,
  ): RFQSpecification[] => {
    return specs.map((spec) => {
      if (spec.id === id) {
        return { ...spec, value }
      }

      if (spec.subSpecifications && spec.subSpecifications.length > 0) {
        return {
          ...spec,
          subSpecifications: updateSpecificationValue(spec.subSpecifications, id, value),
        }
      }

      return spec
    })
  }

  // Update specification units
  const updateSpecificationUnits = (specs: RFQSpecification[], id: string, unit: string): RFQSpecification[] => {
    return specs.map((spec) => {
      if (spec.id === id) {
        return {
          ...spec,
          selectedUnits: [unit],
        }
      }

      if (spec.subSpecifications && spec.subSpecifications.length > 0) {
        return {
          ...spec,
          subSpecifications: updateSpecificationUnits(spec.subSpecifications, id, unit),
        }
      }

      return spec
    })
  }

  // Form validation
  const validateForm = (): boolean => {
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

    const validateSpecifications = (specs: RFQSpecification[]) => {
      specs.forEach((spec) => {
        if (spec.isRequired && (spec.value === "" || spec.value === false)) {
          newFormErrors[spec.id] = `${spec.name} is required.`
          valid = false
        }

        if (spec.subSpecifications && spec.subSpecifications.length > 0) {
          validateSpecifications(spec.subSpecifications)
        }
      })
    }

    validateSpecifications(rfq.rfqSpecifications)

    setFormErrors(newFormErrors)
    return valid
  }

  // Handle file change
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

  // Remove file
  const removeFile = (index: number) => {
    setSelectedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index))
  }

  // Download file
  const downloadFile = (file: File) => {
    const url = URL.createObjectURL(file)
    const link = document.createElement("a")
    link.href = url
    link.download = file.name
    link.click()
    URL.revokeObjectURL(url)
  }

  // Upload files
  const uploadFiles = async (files: File[]): Promise<{ id: string }[]> => {
    if (files.length === 0) return []

    setIsUploading(true)
    setUploadProgress(0)

    try {
      const formData = new FormData()

      // Add all files to the form data at once
      for (let i = 0; i < files.length; i++) {
        formData.append("files", files[i])
      }

      // Set upload progress to indicate process has started
      setUploadProgress(50)

      const fileResponse = await fetch(`${API_BASE_URL}/upload`, {
        method: "POST",
        body: formData,
      })

      if (!fileResponse.ok) {
        const fileErrorText = await fileResponse.text()
        console.error("Upload error:", fileErrorText)

        if (fileResponse.status === 413) {
          throw new Error("Files are too large. Please reduce file size or upload fewer files at once.")
        } else {
          throw new Error(`Failed to upload files: ${fileErrorText || "Unknown error"}`)
        }
      }

      const fileUploadData = await fileResponse.json()

      if (!fileUploadData.data) {
        throw new Error("Unexpected response format from file upload: missing data field")
      }

      const uploadedFiles = Array.isArray(fileUploadData.data) ? fileUploadData.data : [fileUploadData.data]

      if (uploadedFiles.length === 0) {
        throw new Error("No files were uploaded in the response")
      }

      setUploadProgress(100)

      return uploadedFiles.map((file: any) => ({
        id: file.id || `file-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      }))
    } catch (error) {
      console.error("File upload error:", error)
      throw error
    } finally {
      setIsUploading(false)
    }
  }

  // Handle form submission
  const handleSubmit = async () => {
    setSubmissionError(null)
    setUserFriendlyError(null)

    if (!validateForm()) {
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
        try {
          uploadedFiles = await uploadFiles(selectedFiles)

          if (!uploadedFiles.length) {
            throw new Error("No files were uploaded successfully")
          }
        } catch (error) {
          console.error("File upload error:", error)
          setUserFriendlyError(error instanceof Error ? error.message : "Failed to upload files")
          setIsSubmitting(false)
          return
        }
      }

      const collectSpecifications = (specs: RFQSpecification[]): any[] => {
        let result: any[] = []

        specs.forEach((spec) => {
          if (spec.value === "" || spec.value === false) {
            return
          }

          let finalValue = spec.value
          if (spec.value === "custom" && customInputStates[spec.id]?.customValue) {
            finalValue = customInputStates[spec.id].customValue
          }

          const specData: any = {
            specId: spec.id,
            value: finalValue,
          }

          if (spec.unit && customInputStates[spec.id]?.selectedUnit) {
            specData.unit = customInputStates[spec.id].selectedUnit
          }

          result.push(specData)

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
        files: uploadedFiles.length > 0 ? uploadedFiles : [],
        newsletter: rfq.newsletter,
      }

      const responseData = await fetchAPI("/rfq", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      })

      if (responseData.data && typeof responseData.data === "object") {
        const submittedRfq = responseData.data
        setIsSubmitted(true)

        try {
          await fetch(`${API_BASE_URL}/rfq/notifications`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              rfqId: submittedRfq.id,
            }),
          }).catch(() => {
            // Silently ignore any errors
          })
        } catch (notificationError) {
          // Silently ignore any errors
        }

        setRfq(submittedRfq)
      } else {
        console.error("Unexpected response data structure:", responseData)
        setUserFriendlyError("Unexpected response from the server. Please try again.")
        setIsSubmitting(false)
      }
    } catch (error) {
      console.error("Form submission error:", error)
      let errorMessage = "Failed to submit RFQ form. Please try again later."

      if (error instanceof Error) {
        if (error.message.includes("413")) {
          errorMessage = "The request is too large. Please try submitting with fewer files or contact support."
        } else if (error.message.includes("CORS")) {
          errorMessage = "Cross-origin request blocked. Please try again later or contact support."
        } else if (error.message.includes("Prisma") || error.message.includes("specification")) {
          errorMessage = "There was an issue with one or more specifications. Please check your form and try again."
        }
      }

      setUserFriendlyError(errorMessage)
      setIsSubmitting(false)
    }
  }

  // Prioritize layer options
  const prioritizeLayerOptions = (options: string[]): string[] => {
    const commonLayers = ["2", "4", "6", "8", "10", "12"]
    const isLayerDropdown = commonLayers.some((layer) => options.includes(layer))

    if (!isLayerDropdown) {
      return options
    }

    return [...options].sort((a, b) => {
      if (commonLayers.includes(a) && commonLayers.includes(b)) {
        return Number.parseInt(a) - Number.parseInt(b)
      } else if (commonLayers.includes(a)) {
        return -1
      } else if (commonLayers.includes(b)) {
        return 1
      } else {
        return options.indexOf(a) - options.indexOf(b)
      }
    })
  }

  // Render specification input
  function renderSpecificationInput(spec: RFQSpecification): React.ReactNode {
    const specState = customInputStates[spec.id] || {
      showCustomInput: false,
      customValue: "",
      selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
    }

    const hasDimension = spec.hasDimension || (spec.unit !== null && spec.unit !== undefined)

    const handleCustomValueChange = (value: string) => {
      setCustomInputStates((prev) => ({
        ...prev,
        [spec.id]: { ...(prev[spec.id] || specState), customValue: value },
      }))
      handleRFQSpecificationChange(spec.id, value)
    }

    const handleUnitChange = (unit: string) => {
      setCustomInputStates((prev) => ({
        ...prev,
        [spec.id]: { ...(prev[spec.id] || specState), selectedUnit: unit },
      }))

      setRfq((prev) => {
        const updatedSpecs = updateSpecificationUnits(prev.rfqSpecifications, spec.id, unit)
        return {
          ...prev,
          rfqSpecifications: updatedSpecs,
        }
      })

      if (!availableUnits.includes(unit)) {
        setAvailableUnits((prev) => [...prev, unit])
      }

      syncUnitsAcrossSpecifications(unit)
    }

    const syncUnitsAcrossSpecifications = (selectedUnit: string) => {
      setRfq((prev) => {
        const updatedSpecs = prev.rfqSpecifications.map((spec) => {
          if (spec.hasDimension || (spec.unit !== null && spec.unit !== undefined)) {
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

    const getSpecUnits = () => {
      return availableUnits.length > 0 ? availableUnits : ["MM", "CM", "INCH"]
    }

    const specUnits = getSpecUnits()

    switch (spec.type) {
      case "TEXT":
        if (hasDimension) {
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

        options = prioritizeLayerOptions(options)
        const allowCustom = spec.allowCustom !== undefined ? spec.allowCustom : true
        const isCustomSelected = spec.value === "custom"

        if (hasDimension) {
          return (
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="flex-1">
                  <Select
                    value={isCustomSelected ? "custom" : (spec.value as string) || "default"}
                    onValueChange={(value) => {
                      if (value === "custom") {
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
                      setCustomInputStates((prev) => ({
                        ...prev,
                        [spec.id]: { ...(prev[spec.id] || specState), customValue: newValue },
                      }))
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
                if (value === "custom") {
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
                    setCustomInputStates((prev) => ({
                      ...prev,
                      [spec.id]: { ...(prev[spec.id] || specState), customValue: newValue },
                    }))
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

  // Render specification
  const renderSpecification = (spec: RFQSpecification) => {
    const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

    if (!hasSubSpecs) {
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

  // Render all specifications
  const renderAllSpecifications = (specs: RFQSpecification[]) => {
    return specs.map((spec) => {
      const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

      if (!hasSubSpecs) {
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

            <div className="mt-3">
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

  // Sort specifications by priority
  function sortSpecifications(specs: RFQSpecification[]): RFQSpecification[] {
    return [...specs].sort((a, b) => {
      const priorityA = a.priority || 0
      const priorityB = b.priority || 0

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

  // Get all checkbox specifications
  const getAllCheckboxSpecifications = () => {
    const topLevelCheckboxes = rfq.rfqSpecifications.filter((spec) => !spec.parentId && spec.type === "CHECKBOX")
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
    <div className="min-h-screen">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
        <div>
          <section className="w-full max-w-[1300px] mx-auto rounded-lg shadow-xl overflow-hidden mt-10 border border-gray-200">
            <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6 text-black">
              <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0 mt-5">Request for Quote</h1>
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
                <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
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

            {!isSubmitted ? (
              <div className="p-4 sm:p-6">
                <Card className="w-full p-2 sm:p-6 shadow-md border-t-green-700 border-t-2">
                  <CardContent className="p-4 sm:p-6">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault()
                        handleSubmit()
                      }}
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

                      <div className="space-y-2">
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
                            {selectedFiles.length > 0 ? `${selectedFiles.length} file(s) selected` : "No file chosen"}
                          </span>
                        </div>

                        {/* Add upload progress bar */}
                        {isUploading && (
                          <div className="mt-4">
                            <div className="w-full bg-gray-200 rounded-full h-2.5">
                              <div
                                className="bg-green-600 h-2.5 rounded-full transition-all duration-300"
                                style={{ width: `${uploadProgress}%` }}
                              ></div>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">Uploading: {uploadProgress}% complete</p>
                          </div>
                        )}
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
    "sch", "schdoc", "brd", "pcb", "pcbdoc", "dsn", "svg", "prjpcb",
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
                                <li>Nested archives are limited to one level deep.</li>
                                <li>BOM and P&P files must be included within zip or rar archives.</li>
                                <li>For development mode, file uploads are simulated.</li>
                              </ul>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>

                      {selectedFiles.length > 0 && (
                        <div className="mt-4">
                          <h4 className="text-sm font-medium mb-2">Selected Files ({selectedFiles.length}):</h4>
                          <ul className="space-y-2 max-h-60 overflow-y-auto">
                            {selectedFiles.map((file, index) => (
                              <li
                                key={index}
                                className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded"
                              >
                                <span className="truncate flex-grow">{file.name}</span>
                                <span className="text-xs text-gray-500 mx-2">
                                  {(file.size / 1024 / 1024).toFixed(2)} MB
                                </span>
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
                          className="w-full sm:w-auto px-8 bg-black text-white"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? "Submitting..." : "Submit RFQ"}
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="p-8 max-w-md mx-auto">
                <div className="bg-white rounded-lg shadow-xl p-6 border-t-4 border-t-green-500">
                  <div className="flex flex-col items-center text-center">
                    <div className="rounded-full bg-green-100 p-3 mb-4">
                      <CheckCircle className="text-green-500 h-12 w-12" />
                    </div>
                    <h2 className="text-2xl font-bold text-green-700 mb-2">Request Submitted Successfully!</h2>
                    <p className="text-gray-600 mb-6">
                      Thank you for your RFQ submission. Our team will review your request and get back to you shortly.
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
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
    </PublicLayout>
  )
}
