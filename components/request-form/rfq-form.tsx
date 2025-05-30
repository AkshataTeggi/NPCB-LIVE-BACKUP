// // "use client"

// // import type React from "react"
// // import { useState, useEffect } from "react"
// // import { useRouter } from "next/navigation"
// // import { Phone, Mail, CheckCircle } from "lucide-react"
// // import convert from "convert-units"

// // import { Card, CardContent } from "@/components/ui/card"
// // import { Input } from "@/components/ui/input"
// // import { Textarea } from "@/components/ui/textarea"
// // import { Label } from "@/components/ui/label"
// // import { Button } from "@/components/ui/button"
// // import { Checkbox } from "@/components/ui/checkbox"
// // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// // import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
// // import PublicLayout from "@/components/layout/PublicLayout"
// // import FileUpload from "@/components/request-form/file-upload"

// // // Add environment configuration
// // const API_BASE_URL = "https://server.networkpcb.com"

// // interface ServiceType {
// //   id: string
// //   name: string
// // }

// // interface RFQSpecification {
// //   allowedUnits?: string[]
// //   units?: any
// //   id: string
// //   name: string
// //   slug?: string
// //   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
// //   isRequired: boolean
// //   isActive: boolean
// //   serviceId?: string | null
// //   createdAt?: string
// //   updatedAt?: string
// //   unit?: string[] | string | null
// //   partNumber?: string | null
// //   layers?: string | null
// //   options?: string | null
// //   suggestions?: string[]
// //   value: string | number | boolean
// //   allowCustom?: boolean
// //   selectedUnits?: string[]
// //   priority?: number
// //   specificationGroupId?: string
// //   specificationGroupName?: string
// //   hasDimension?: boolean
// //   parentId?: string
// //   hasSubSpecification?: boolean
// //   subSpecifications?: RFQSpecification[]
// //   level?: number
// // }

// // interface RFQ {
// //   id?: string
// //   title?: string
// //   name?: string
// //   company?: string
// //   mobile?: string
// //   email?: string
// //   address?: string
// //   description?: string
// //   quantity?: string
// //   leadTime?: string
// //   status?: "PENDING" | "APPROVED" | "REJECTED" | "CREATED"
// //   services?: ServiceType[]
// //   rfqSpecifications: RFQSpecification[]
// //   [key: string]: any
// //   projectName?: string
// //   newsletter?: boolean
// //   createdAt?: string
// //   files?: {
// //     id: string
// //     filename: string
// //     originalname: string
// //     mimetype: string
// //     size: number
// //   }[]
// //   customerId?: string | null
// //   updatedAt?: string
// //   deletedAt?: string | null
// //   createdBy?: string | null
// //   isArchived?: boolean
// // }

// // export default function RFQForm() {
// //   const [isSubmitting, setIsSubmitting] = useState(false)
// //   const [isSubmitted, setIsSubmitted] = useState(false)
// //   const [error, setError] = useState<string | null>(null)
// //   const [formErrors, setFormErrors] = useState<{
// //     [key: string]: string
// //   }>({})
// //   const [rfq, setRfq] = useState<RFQ>({
// //     id: "",
// //     name: "",
// //     customerId: null,
// //     createdAt: "",
// //     projectName: "",
// //     company: "",
// //     mobile: "",
// //     email: "",
// //     address: "",
// //     description: "",
// //     quantity: "",
// //     updatedAt: "",
// //     deletedAt: null,
// //     createdBy: null,
// //     status: "PENDING",
// //     isArchived: false,
// //     services: [],
// //     rfqSpecifications: [],
// //     files: [],
// //     newsletter: false,
// //   })
// //   const [submissionError, setSubmissionError] = useState<string | null>(null)
// //   const [userFriendlyError, setUserFriendlyError] = useState<string | null>(null)
// //   const [uploadProgress, setUploadProgress] = useState<number>(0)
// //   const [isUploading, setIsUploading] = useState<boolean>(false)

// //   const [terms, setTerms] = useState(false)
// //   const [serviceTypes, setServiceTypes] = useState<ServiceType[]>([])
// //   const [selectedFiles, setSelectedFiles] = useState<File[]>([])
// //   const [availableUnits, setAvailableUnits] = useState<string[]>(["MM", "CM", "INCH"])

// //   const [customInputStates, setCustomInputStates] = useState<
// //     Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }>
// //   >({})
// //   const [initialSpecifications, setInitialSpecifications] = useState<RFQSpecification[]>([])
// //   const [fileUploadError, setFileUploadError] = useState<string | null>(null)
// //   const [uploadedFileIds, setUploadedFileIds] = useState<{ id: string }[]>([])

// //   const router = useRouter()

// //   // Reset form function
// //   const resetForm = () => {
// //     setRfq({
// //       id: "",
// //       name: "",
// //       customerId: null,
// //       createdAt: "",
// //       projectName: "",
// //       company: "",
// //       mobile: "",
// //       email: "",
// //       address: "",
// //       description: "",
// //       quantity: "",
// //       updatedAt: "",
// //       deletedAt: null,
// //       createdBy: null,
// //       status: "PENDING",
// //       isArchived: false,
// //       services: [],
// //       rfqSpecifications: initialSpecifications.length > 0 ? JSON.parse(JSON.stringify(initialSpecifications)) : [],
// //       files: [],
// //       newsletter: false,
// //     })
// //     setTerms(false)
// //     setSelectedFiles([])
// //     setCustomInputStates({})
// //     setFormErrors({})
// //     setSubmissionError(null)
// //     setUserFriendlyError(null)
// //     setIsSubmitted(false)
// //     setIsSubmitting(false)
// //     setError(null)
// //     setUploadProgress(0)
// //     setIsUploading(false)
// //     setFileUploadError(null)
// //     setUploadedFileIds([])
// //   }

// //   // Initialize state for specifications
// //   useEffect(() => {
// //     const initializeSpecStates = (specs: RFQSpecification[]) => {
// //       const newStates: Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }> = {}

// //       specs.forEach((spec) => {
// //         newStates[spec.id] = {
// //           showCustomInput: false,
// //           customValue: "",
// //           selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
// //         }

// //         if (spec.subSpecifications && spec.subSpecifications.length > 0) {
// //           spec.subSpecifications.forEach((subSpec) => {
// //             newStates[subSpec.id] = {
// //               showCustomInput: false,
// //               customValue: "",
// //               selectedUnit: subSpec.selectedUnits && subSpec.selectedUnits.length > 0 ? subSpec.selectedUnits[0] : "MM",
// //             }

// //             if (subSpec.subSpecifications && subSpec.subSpecifications.length > 0) {
// //               initializeSpecStates(subSpec.subSpecifications)
// //             }
// //           })
// //         }
// //       })

// //       setCustomInputStates((prev) => ({
// //         ...prev,
// //         ...newStates,
// //       }))
// //     }

// //     if (rfq.rfqSpecifications.length > 0) {
// //       initializeSpecStates(rfq.rfqSpecifications)
// //     }
// //   }, [rfq.rfqSpecifications])

// //   // Parse dimensions function
// //   const parseDimensions = (value: string) => {
// //     if (!value || typeof value !== "string") return { isDimension: false, value: 0 }

// //     const dimensionMatch = value.match(/^\s*(\d+(?:\.\d+)?)\s*(?:x|×|\*)\s*(\d+(?:\.\d+)?)\s*$/i)

// //     if (dimensionMatch) {
// //       return {
// //         isDimension: true,
// //         width: Number.parseFloat(dimensionMatch[1]),
// //         height: Number.parseFloat(dimensionMatch[2]),
// //       }
// //     }

// //     return {
// //       isDimension: false,
// //       value: isNaN(Number(value)) ? 0 : Number(value),
// //     }
// //   }

// //   // Convert unit function
// //   const convertUnit = (value: number, fromUnit: string, toUnit: string): string => {
// //     try {
// //       const unitMap: Record<string, string> = {
// //         MM: "mm",
// //         CM: "cm",
// //         INCH: "in",
// //       }

// //       const result = convert(value)
// //         .from((unitMap[fromUnit] as convert.Unit) || "mm")
// //         .to((unitMap[toUnit] as convert.Unit) || "mm")
// //       return result.toFixed(2)
// //     } catch (error) {
// //       console.error("Error converting units:", error)
// //       return "0.00"
// //     }
// //   }

// //   // Generate conversion text
// //   const generateConversionText = (value: string, selectedUnit: string) => {
// //     const dimensions = parseDimensions(value)

// //     if (dimensions.isDimension) {
// //       const { width, height } = dimensions
// //       return (
// //         <ul className="space-y-1">
// //           {selectedUnit === "MM" && (
// //             <>
// //               <li>{`${width} × ${height} mm = ${convertUnit(width || 0, "MM", "CM")} × ${convertUnit(height || 0, "MM", "CM")} cm`}</li>
// //               <li>{`${width} × ${height} mm = ${convertUnit(width || 0, "MM", "INCH")} × ${convertUnit(height || 0, "MM", "INCH")} inches`}</li>
// //             </>
// //           )}
// //           {selectedUnit === "CM" && (
// //             <>
// //               <li>{`${width} × ${height} cm = ${convertUnit(width || 0, "CM", "MM")} × ${convertUnit(height || 0, "CM", "MM")} mm`}</li>
// //               <li>{`${width} × ${height} cm = ${convertUnit(width || 0, "CM", "INCH")} × ${convertUnit(height || 0, "CM", "INCH")} inches`}</li>
// //             </>
// //           )}
// //           {selectedUnit === "INCH" && (
// //             <>
// //               <li>{`${width} × ${height} inches = ${convertUnit(width || 0, "INCH", "MM")} × ${convertUnit(height || 0, "INCH", "MM")} mm`}</li>
// //               <li>{`${width} × ${height} inches = ${convertUnit(width || 0, "INCH", "CM")} × ${convertUnit(height || 0, "INCH", "CM")} cm`}</li>
// //             </>
// //           )}
// //         </ul>
// //       )
// //     } else {
// //       const numValue = Number(value)
// //       return (
// //         <ul className="space-y-1">
// //           {selectedUnit === "MM" && (
// //             <>
// //               <li>{`${value} mm = ${convertUnit(numValue, "MM", "CM")} cm`}</li>
// //               <li>{`${value} mm = ${convertUnit(numValue, "MM", "INCH")} inches`}</li>
// //             </>
// //           )}
// //           {selectedUnit === "CM" && (
// //             <>
// //               <li>{`${value} cm = ${convertUnit(numValue, "CM", "MM")} mm`}</li>
// //               <li>{`${value} cm = ${convertUnit(numValue, "CM", "INCH")} inches`}</li>
// //             </>
// //           )}
// //           {selectedUnit === "INCH" && (
// //             <>
// //               <li>{`${value} inches = ${convertUnit(numValue, "INCH", "MM")} mm`}</li>
// //               <li>{`${value} inches = ${convertUnit(numValue, "INCH", "CM")} cm`}</li>
// //             </>
// //           )}
// //         </ul>
// //       )
// //     }
// //   }

// //   // Validate number or dimension
// //   const isValidNumberOrDimension = (value: string): boolean => {
// //     if (!value || value.trim() === "") return false

// //     const dimensionMatch = value.match(/^\s*(\d+(?:\.\d+)?)\s*(?:x|×|\*)\s*(\d+(?:\.\d+)?)\s*$/i)
// //     if (dimensionMatch) return true

// //     const numValue = Number(value)
// //     return !isNaN(numValue)
// //   }

// //   // API fetch helper
// //   const fetchAPI = async (endpoint: string, options: RequestInit = {}) => {
// //     try {
// //       const url = `${API_BASE_URL}${endpoint}`

// //       const response = await fetch(url, {
// //         ...options,
// //       })

// //       if (!response.ok) {
// //         const errorText = await response.text()
// //         throw new Error(`API error (${response.status}): ${errorText}`)
// //       }

// //       return await response.json()
// //     } catch (error) {
// //       console.error("API request failed:", error)
// //       throw error
// //     }
// //   }

// //   // Fetch service types
// //   useEffect(() => {
// //     const fetchServiceTypes = async () => {
// //       try {
// //         const result = await fetchAPI("/service")
// //         if (Array.isArray(result.data)) {
// //           setServiceTypes(result.data)
// //         } else {
// //           console.log("Expected an array in 'data' but got:", result.data)
// //           setServiceTypes([])
// //         }
// //       } catch (error) {
// //         console.log("Error fetching service types:", error)
// //         setServiceTypes([])
// //       }
// //     }

// //     fetchServiceTypes()
// //   }, [])

// //   // Fetch available units
// //   useEffect(() => {
// //     const fetchUnits = async () => {
// //       try {
// //         const data = await fetchAPI("/specifications/units")
// //         if (Array.isArray(data.data) && data.data.length > 0) {
// //           setAvailableUnits(data.data)
// //         }
// //       } catch (error) {
// //         console.error("Error fetching units:", error)
// //       }
// //     }

// //     fetchUnits()
// //   }, [])

// //   // Fetch specifications
// //   useEffect(() => {
// //     const fetchSpecifications = async () => {
// //       try {
// //         const result = await fetchAPI("/specifications")

// //         if (Array.isArray(result.data)) {
// //           const activeSpecifications = result.data.filter((spec: RFQSpecification) => spec.isActive)
// //           const processedSpecs = processSpecifications(activeSpecifications)
// //           setInitialSpecifications(JSON.parse(JSON.stringify(processedSpecs)))
// //           setRfq((prev) => ({
// //             ...prev,
// //             rfqSpecifications: processedSpecs,
// //           }))
// //         } else {
// //           console.log("Expected an array in 'data' but got:", result.data)
// //           setRfq((prev) => ({ ...prev, rfqSpecifications: [] }))
// //         }
// //       } catch (error) {
// //         console.log("Error fetching specifications:", error)
// //         setRfq((prev) => ({ ...prev, rfqSpecifications: [] }))
// //       }
// //     }

// //     fetchSpecifications()
// //   }, [])

// //   // Process specifications
// //   const processSpecifications = (specs: RFQSpecification[]): RFQSpecification[] => {
// //     const mappedSpecs = specs.map((spec: RFQSpecification) => {
// //       let selectedUnits: string[] = []
// //       if (spec.unit) {
// //         if (Array.isArray(spec.unit)) {
// //           selectedUnits = [...spec.unit]
// //         } else if (typeof spec.unit === "string") {
// //           selectedUnits = spec.unit.split(",")
// //         } else {
// //           selectedUnits = [String(spec.unit)]
// //         }
// //       }

// //       if (Array.isArray(spec.units) && spec.units.length > 0) {
// //         selectedUnits = [...spec.units]
// //       }

// //       if (spec.allowedUnits && Array.isArray(spec.allowedUnits) && spec.allowedUnits.length > 0) {
// //         selectedUnits = [...spec.allowedUnits]
// //       }

// //       return {
// //         ...spec,
// //         value: spec.type === "DROPDOWN" || spec.type === "SELECT" ? "" : spec.type === "CHECKBOX" ? false : "",
// //         suggestions: Array.isArray(spec.suggestions) ? spec.suggestions : [],
// //         selectedUnits,
// //         priority: spec.priority || 0,
// //         level: 0,
// //       }
// //     })

// //     const specMap = new Map<string, RFQSpecification>()
// //     mappedSpecs.forEach((spec) => {
// //       specMap.set(spec.id, spec)
// //     })

// //     const processSubSpecs = (specs: RFQSpecification[], level: number) => {
// //       specs.forEach((spec) => {
// //         spec.level = level

// //         if (spec.subSpecifications && Array.isArray(spec.subSpecifications) && spec.subSpecifications.length > 0) {
// //           spec.subSpecifications = spec.subSpecifications.map((subSpec) => {
// //             if (typeof subSpec === "string") {
// //               const fullSubSpec = specMap.get(subSpec)
// //               if (fullSubSpec) {
// //                 return {
// //                   ...fullSubSpec,
// //                   level: level + 1,
// //                   value:
// //                     fullSubSpec.type === "DROPDOWN" || fullSubSpec.type === "SELECT"
// //                       ? ""
// //                       : fullSubSpec.type === "CHECKBOX"
// //                         ? false
// //                         : "",
// //                 }
// //               }
// //               return {
// //                 id: subSpec,
// //                 name: subSpec,
// //                 type: "TEXT",
// //                 isRequired: false,
// //                 isActive: true,
// //                 value: "",
// //                 level: level + 1,
// //               } as unknown as RFQSpecification
// //             }

// //             return {
// //               ...subSpec,
// //               level: level + 1,
// //               value:
// //                 subSpec.type === "DROPDOWN" || subSpec.type === "SELECT"
// //                   ? ""
// //                   : subSpec.type === "CHECKBOX"
// //                     ? false
// //                     : "",
// //               suggestions: Array.isArray(subSpec.suggestions) ? subSpec.suggestions : [],
// //               selectedUnits: subSpec.allowedUnits || subSpec.selectedUnits || [],
// //             }
// //           })

// //           processSubSpecs(spec.subSpecifications, level + 1)
// //         }
// //       })
// //     }

// //     processSubSpecs(mappedSpecs, 0)

// //     const sortedSpecs = [...mappedSpecs].sort((a, b) => {
// //       const priorityA = a.priority || 0
// //       const priorityB = b.priority || 0

// //       if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
// //         return priorityA - priorityB
// //       } else if (priorityA >= 1 && priorityA <= 4) {
// //         return -1
// //       } else if (priorityB >= 1 && priorityB <= 4) {
// //         return 1
// //       } else {
// //         return priorityA - priorityB
// //       }
// //     })

// //     return sortedSpecs
// //   }

// //   // Handle input change
// //   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
// //     const { name, value, type } = e.target
// //     const checked = e.target instanceof HTMLInputElement ? e.target.checked : undefined

// //     setRfq((prev) => ({
// //       ...prev,
// //       [name]: type === "checkbox" ? checked : value,
// //     }))
// //   }

// //   // Handle checkbox change
// //   const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
// //     const { name, checked, value } = event.target
// //     if (name === "terms") {
// //       setTerms(checked)
// //     } else if (name === "services") {
// //       setRfq((prev) => {
// //         const updatedServices = checked
// //           ? [...(prev.services || []), { id: value, name: "" }]
// //           : (prev.services || []).filter((service) => service.id !== value)
// //         return {
// //           ...prev,
// //           services: updatedServices,
// //         }
// //       })
// //     }
// //   }

// //   // Handle RFQ specification change
// //   const handleRFQSpecificationChange = (id: string, value: string | number | boolean) => {
// //     setRfq((prev) => {
// //       const updatedRfq = {
// //         ...prev,
// //         rfqSpecifications: updateSpecificationValue(prev.rfqSpecifications, id, value),
// //       }
// //       return updatedRfq
// //     })
// //   }

// //   // Update specification value
// //   const updateSpecificationValue = (
// //     specs: RFQSpecification[],
// //     id: string,
// //     value: string | number | boolean,
// //   ): RFQSpecification[] => {
// //     return specs.map((spec) => {
// //       if (spec.id === id) {
// //         return { ...spec, value }
// //       }

// //       if (spec.subSpecifications && spec.subSpecifications.length > 0) {
// //         return {
// //           ...spec,
// //           subSpecifications: updateSpecificationValue(spec.subSpecifications, id, value),
// //         }
// //       }

// //       return spec
// //     })
// //   }

// //   // Update specification units
// //   const updateSpecificationUnits = (specs: RFQSpecification[], id: string, unit: string): RFQSpecification[] => {
// //     return specs.map((spec) => {
// //       if (spec.id === id) {
// //         return {
// //           ...spec,
// //           selectedUnits: [unit],
// //         }
// //       }

// //       if (spec.subSpecifications && spec.subSpecifications.length > 0) {
// //         return {
// //           ...spec,
// //           subSpecifications: updateSpecificationUnits(spec.subSpecifications, id, unit),
// //         }
// //       }

// //       return spec
// //     })
// //   }

// //   // Form validation
// //   const validateForm = (): boolean => {
// //     let valid = true
// //     const newFormErrors: { [key: string]: string } = {}

// //     if (!rfq.name) {
// //       newFormErrors.name = "Name is required."
// //       valid = false
// //     }
// //     if (!rfq.email) {
// //       newFormErrors.email = "Email is required."
// //       valid = false
// //     } else {
// //       const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
// //       if (!emailRegex.test(rfq.email)) {
// //         newFormErrors.email = "Please enter a valid email address."
// //         valid = false
// //       }
// //     }
// //     if (!terms) {
// //       newFormErrors.terms = "You must accept the Terms & Conditions to submit."
// //       valid = false
// //     }

// //     const validateSpecifications = (specs: RFQSpecification[]) => {
// //       specs.forEach((spec) => {
// //         if (spec.isRequired && (spec.value === "" || spec.value === false)) {
// //           newFormErrors[spec.id] = `${spec.name} is required.`
// //           valid = false
// //         }

// //         if (spec.subSpecifications && spec.subSpecifications.length > 0) {
// //           validateSpecifications(spec.subSpecifications)
// //         }
// //       })
// //     }

// //     validateSpecifications(rfq.rfqSpecifications)

// //     setFormErrors(newFormErrors)
// //     return valid
// //   }

// //   // Handle files uploaded callback
// //   const handleFilesUploaded = (uploadedFiles: { id: string }[]) => {
// //     setUploadedFileIds(uploadedFiles)
// //   }

// //   // Function to upload files
// //   const uploadFiles = async (files: File[]): Promise<{ id: string }[]> => {
// //     const formData = new FormData()
// //     files.forEach((file) => {
// //       formData.append("files", file)
// //     })

// //     try {
// //       const response = await fetchAPI("/upload", {
// //         method: "POST",
// //         body: formData,
// //       })

// //       if (Array.isArray(response.data)) {
// //         return response.data.map((file: any) => ({ id: file.id }))
// //       } else {
// //         console.error("Unexpected upload response:", response)
// //         throw new Error("Failed to upload files: Unexpected server response")
// //       }
// //     } catch (error) {
// //       console.error("File upload failed:", error)
// //       throw new Error("Failed to upload files: " + (error instanceof Error ? error.message : String(error)))
// //     }
// //   }

// //   // Handle form submission
// //   const handleSubmit = async () => {
// //     setSubmissionError(null)
// //     setUserFriendlyError(null)
// //     setFileUploadError(null)

// //     if (!validateForm()) {
// //       return
// //     }

// //     if (!terms) {
// //       setUserFriendlyError("You must agree to the terms and conditions.")
// //       return
// //     }

// //     setIsSubmitting(true)
// //     setError(null)

// //     try {
// //       // First, upload files if any are selected
// //       let finalUploadedFiles: { id: string }[] = []

// //       if (selectedFiles.length > 0) {
// //         try {
// //           setUserFriendlyError("Uploading files. This may take a few moments...")
// //           finalUploadedFiles = await uploadFiles(selectedFiles)

// //           if (!finalUploadedFiles.length && selectedFiles.length > 0) {
// //             throw new Error("No files were uploaded successfully")
// //           }
// //         } catch (error) {
// //           console.error("File upload error:", error)
// //           setUserFriendlyError(error instanceof Error ? error.message : "Failed to upload files")
// //           setIsSubmitting(false)
// //           return
// //         }
// //       }

// //       // Collect specifications
// //       const collectSpecifications = (specs: RFQSpecification[]): any[] => {
// //         let result: any[] = []

// //         specs.forEach((spec) => {
// //           if (spec.value === "" || spec.value === false) {
// //             return
// //           }

// //           let finalValue = spec.value
// //           if (spec.value === "custom" && customInputStates[spec.id]?.customValue) {
// //             finalValue = customInputStates[spec.id].customValue
// //           }

// //           const specData: any = {
// //             specId: spec.id,
// //             value: finalValue,
// //           }

// //           if (spec.unit && customInputStates[spec.id]?.selectedUnit) {
// //             specData.unit = customInputStates[spec.id].selectedUnit
// //           }

// //           result.push(specData)

// //           if (spec.subSpecifications && spec.subSpecifications.length > 0) {
// //             result = [...result, ...collectSpecifications(spec.subSpecifications)]
// //           }
// //         })

// //         return result
// //       }

// //       const rfqSpecs = collectSpecifications(rfq.rfqSpecifications)

// //       // Prepare the RFQ submission data
// //       const requestData = {
// //         name: rfq.name,
// //         projectName: rfq.projectName,
// //         company: rfq.company,
// //         mobile: rfq.mobile,
// //         email: rfq.email,
// //         address: rfq.address,
// //         description: rfq.description,
// //         quantity: rfq.quantity,
// //         services: rfq.services?.filter((service) => service && service.id).map((service) => ({ id: service.id })) || [],
// //         rfqSpecs: rfqSpecs,
// //         files: finalUploadedFiles, // Use the uploaded file data
// //         newsletter: rfq.newsletter,
// //       }

// //       // Submit the RFQ
// //       const responseData = await fetchAPI("/rfq", {
// //         method: "POST",
// //         headers: {
// //           "Content-Type": "application/json",
// //         },
// //         body: JSON.stringify(requestData),
// //       })

// //       if (responseData.data && typeof responseData.data === "object") {
// //         const submittedRfq = responseData.data
// //         setIsSubmitted(true)

// //         // Send notification (optional)
// //         try {
// //           await fetch(`${API_BASE_URL}/rfq/notifications`, {
// //             method: "POST",
// //             headers: {
// //               "Content-Type": "application/json",
// //             },
// //             body: JSON.stringify({
// //               rfqId: submittedRfq.id,
// //             }),
// //           }).catch(() => {
// //             // Silently ignore notification errors
// //           })
// //         } catch (notificationError) {
// //           // Silently ignore notification errors
// //         }

// //         setRfq(submittedRfq)
// //       } else {
// //         console.error("Unexpected response data structure:", responseData)
// //         setUserFriendlyError("Unexpected response from the server. Please try again.")
// //         setIsSubmitting(false)
// //       }
// //     } catch (error) {
// //       console.error("Form submission error:", error)
// //       let errorMessage = "Failed to submit RFQ form. Please try again later."

// //       if (error instanceof Error) {
// //         if (error.message.includes("413")) {
// //           errorMessage = "The request is too large. Please try submitting with fewer files or contact support."
// //         } else if (error.message.includes("CORS")) {
// //           errorMessage = "Cross-origin request blocked. Please try again later or contact support."
// //         } else {
// //           errorMessage = error.message
// //         }
// //       }

// //       setUserFriendlyError(errorMessage)
// //       setIsSubmitting(false)
// //     }
// //   }

// //   // Prioritize layer options
// //   const prioritizeLayerOptions = (options: string[]): string[] => {
// //     const commonLayers = ["2", "4", "6", "8", "10", "12"]
// //     const isLayerDropdown = commonLayers.some((layer) => options.includes(layer))

// //     if (!isLayerDropdown) {
// //       return options
// //     }

// //     return [...options].sort((a, b) => {
// //       if (commonLayers.includes(a) && commonLayers.includes(b)) {
// //         return Number.parseInt(a) - Number.parseInt(b)
// //       } else if (commonLayers.includes(a)) {
// //         return -1
// //       } else if (commonLayers.includes(b)) {
// //         return 1
// //       } else {
// //         return options.indexOf(a) - options.indexOf(b)
// //       }
// //     })
// //   }

// //   // Render specification input
// //   function renderSpecificationInput(spec: RFQSpecification): React.ReactNode {
// //     const specState = customInputStates[spec.id] || {
// //       showCustomInput: false,
// //       customValue: "",
// //       selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
// //     }

// //     const hasDimension = spec.hasDimension || (spec.unit !== null && spec.unit !== undefined)

// //     const handleCustomValueChange = (value: string) => {
// //       setCustomInputStates((prev) => ({
// //         ...prev,
// //         [spec.id]: { ...(prev[spec.id] || specState), customValue: value },
// //       }))
// //       handleRFQSpecificationChange(spec.id, value)
// //     }

// //     const handleUnitChange = (unit: string) => {
// //       setCustomInputStates((prev) => ({
// //         ...prev,
// //         [spec.id]: { ...(prev[spec.id] || specState), selectedUnit: unit },
// //       }))

// //       setRfq((prev) => {
// //         const updatedSpecs = updateSpecificationUnits(prev.rfqSpecifications, spec.id, unit)
// //         return {
// //           ...prev,
// //           rfqSpecifications: updatedSpecs,
// //         }
// //       })

// //       if (!availableUnits.includes(unit)) {
// //         setAvailableUnits((prev) => [...prev, unit])
// //       }

// //       syncUnitsAcrossSpecifications(unit)
// //     }

// //     const syncUnitsAcrossSpecifications = (selectedUnit: string) => {
// //       setRfq((prev) => {
// //         const updatedSpecs = prev.rfqSpecifications.map((spec) => {
// //           if (spec.hasDimension || (spec.unit !== null && spec.unit !== undefined)) {
// //             const currentUnits = spec.selectedUnits || []
// //             if (!currentUnits.includes(selectedUnit)) {
// //               return {
// //                 ...spec,
// //                 selectedUnits: [...currentUnits, selectedUnit],
// //               }
// //             }
// //           }
// //           return spec
// //         })
// //         return {
// //           ...prev,
// //           rfqSpecifications: updatedSpecs,
// //         }
// //       })
// //     }

// //     const getSpecUnits = () => {
// //       return availableUnits.length > 0 ? availableUnits : ["MM", "CM", "INCH"]
// //     }

// //     const specUnits = getSpecUnits()

// //     switch (spec.type) {
// //       case "TEXT":
// //         if (hasDimension) {
// //           const isDimensionSpec =
// //             spec.name.toLowerCase().includes("size") ||
// //             spec.name.toLowerCase().includes("dimension") ||
// //             spec.name.toLowerCase().includes("board")

// //           if (isDimensionSpec) {
// //             return (
// //               <div>
// //                 <div className="flex items-center space-x-2">
// //                   <Input
// //                     id={`spec-${spec.id}`}
// //                     value={spec.value as string}
// //                     onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
// //                     placeholder={`Enter ${spec.name} (e.g., 10 x 10)`}
// //                     className="flex-1"
// //                   />
// //                   <Select
// //                     value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
// //                     onValueChange={handleUnitChange}
// //                   >
// //                     <SelectTrigger className="w-[120px]">
// //                       <SelectValue placeholder="Unit" />
// //                     </SelectTrigger>
// //                     <SelectContent>
// //                       {specUnits.map((unit) => (
// //                         <SelectItem key={unit} value={unit}>
// //                           {unit}
// //                         </SelectItem>
// //                       ))}
// //                     </SelectContent>
// //                   </Select>
// //                 </div>
// //                 {spec.value && spec.value !== "" && isValidNumberOrDimension(String(spec.value)) && (
// //                   <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
// //                     <p className="font-medium mb-1">Conversion:</p>
// //                     {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
// //                   </div>
// //                 )}
// //                 {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
// //               </div>
// //             )
// //           } else {
// //             return (
// //               <div>
// //                 <div className="flex items-center space-x-2">
// //                   <Input
// //                     id={`spec-${spec.id}`}
// //                     value={spec.value as string}
// //                     onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
// //                     placeholder={`Enter ${spec.name}`}
// //                     className="flex-1"
// //                   />
// //                   <Select
// //                     value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
// //                     onValueChange={handleUnitChange}
// //                   >
// //                     <SelectTrigger className="w-[120px]">
// //                       <SelectValue placeholder="Unit" />
// //                     </SelectTrigger>
// //                     <SelectContent>
// //                       {specUnits.map((unit) => (
// //                         <SelectItem key={unit} value={unit}>
// //                           {unit}
// //                         </SelectItem>
// //                       ))}
// //                     </SelectContent>
// //                   </Select>
// //                 </div>
// //                 {spec.value && spec.value !== "" && isValidNumberOrDimension(String(spec.value)) && (
// //                   <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
// //                     <p className="font-medium mb-1">Conversion:</p>
// //                     {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
// //                   </div>
// //                 )}
// //                 {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
// //               </div>
// //             )
// //           }
// //         }

// //         return (
// //           <div>
// //             <Input
// //               id={`spec-${spec.id}`}
// //               value={spec.value as string}
// //               onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
// //               placeholder={`Enter ${spec.name}`}
// //             />
// //             {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
// //           </div>
// //         )
// //       case "DROPDOWN":
// //       case "SELECT":
// //         let options: string[] = []
// //         try {
// //           if (spec.options) {
// //             options = JSON.parse(spec.options)
// //           } else if (spec.suggestions && Array.isArray(spec.suggestions)) {
// //             options = spec.suggestions
// //           }
// //         } catch (e) {
// //           console.error("Error parsing options for specification:", spec.id, e)
// //         }

// //         options = prioritizeLayerOptions(options)
// //         const allowCustom = spec.allowCustom !== undefined ? spec.allowCustom : true
// //         const isCustomSelected = spec.value === "custom"

// //         if (hasDimension) {
// //           return (
// //             <div className="space-y-2">
// //               <div className="flex items-center space-x-2">
// //                 <div className="flex-1">
// //                   <Select
// //                     value={isCustomSelected ? "custom" : (spec.value as string) || "default"}
// //                     onValueChange={(value) => {
// //                       if (value === "custom") {
// //                         setCustomInputStates((prev) => ({
// //                           ...prev,
// //                           [spec.id]: {
// //                             ...(prev[spec.id] || {}),
// //                             showCustomInput: true,
// //                             customValue: "",
// //                           },
// //                         }))
// //                         handleRFQSpecificationChange(spec.id, "custom")
// //                       } else {
// //                         setCustomInputStates((prev) => ({
// //                           ...prev,
// //                           [spec.id]: {
// //                             ...(prev[spec.id] || {}),
// //                             showCustomInput: false,
// //                             customValue: "",
// //                           },
// //                         }))
// //                         handleRFQSpecificationChange(spec.id, value)
// //                       }
// //                     }}
// //                   >
// //                     <SelectTrigger>
// //                       <SelectValue placeholder={`Select ${spec.name}`} />
// //                     </SelectTrigger>
// //                     <SelectContent>
// //                       <SelectItem value="default">Select an option</SelectItem>
// //                       {options.map((option, index) => (
// //                         <SelectItem key={index} value={option}>
// //                           {option}
// //                         </SelectItem>
// //                       ))}
// //                       {allowCustom && <SelectItem value="custom">Other (specify)</SelectItem>}
// //                     </SelectContent>
// //                   </Select>
// //                 </div>
// //                 <Select
// //                   value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
// //                   onValueChange={handleUnitChange}
// //                 >
// //                   <SelectTrigger className="w-[120px]">
// //                     <SelectValue placeholder="Unit" />
// //                   </SelectTrigger>
// //                   <SelectContent>
// //                     {specUnits.map((unit) => (
// //                       <SelectItem key={unit} value={unit}>
// //                         {unit}
// //                       </SelectItem>
// //                     ))}
// //                   </SelectContent>
// //                 </Select>
// //               </div>

// //               {spec.value && spec.value !== "" && spec.value !== "default" && spec.value !== "custom" && (
// //                 <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
// //                   <p className="font-medium mb-1">Conversion:</p>
// //                   {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
// //                 </div>
// //               )}

// //               {isCustomSelected && (
// //                 <div className="mt-2 flex items-center space-x-2">
// //                   <Input
// //                     placeholder="Enter custom value"
// //                     value={specState.customValue || ""}
// //                     onChange={(e) => {
// //                       const newValue = e.target.value
// //                       setCustomInputStates((prev) => ({
// //                         ...prev,
// //                         [spec.id]: { ...(prev[spec.id] || specState), customValue: newValue },
// //                       }))
// //                     }}
// //                     className="border-green-300 focus:border-green-500 flex-1"
// //                   />
// //                   <Select
// //                     value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
// //                     onValueChange={handleUnitChange}
// //                   >
// //                     <SelectTrigger className="w-[120px]">
// //                       <SelectValue placeholder="Unit" />
// //                     </SelectTrigger>
// //                     <SelectContent>
// //                       {specUnits.map((unit) => (
// //                         <SelectItem key={unit} value={unit}>
// //                           {unit}
// //                         </SelectItem>
// //                       ))}
// //                     </SelectContent>
// //                   </Select>
// //                 </div>
// //               )}

// //               {isCustomSelected && specState.customValue && isValidNumberOrDimension(specState.customValue) && (
// //                 <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
// //                   <p className="font-medium mb-1">Conversion:</p>
// //                   {generateConversionText(specState.customValue, specState.selectedUnit || "MM")}
// //                 </div>
// //               )}

// //               {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
// //             </div>
// //           )
// //         }

// //         return (
// //           <div className="space-y-2">
// //             <Select
// //               value={isCustomSelected ? "custom" : (spec.value as string) || "default"}
// //               onValueChange={(value) => {
// //                 if (value === "custom") {
// //                   setCustomInputStates((prev) => ({
// //                     ...prev,
// //                     [spec.id]: {
// //                       ...(prev[spec.id] || {}),
// //                       showCustomInput: true,
// //                       customValue: "",
// //                     },
// //                   }))
// //                   handleRFQSpecificationChange(spec.id, "custom")
// //                 } else {
// //                   setCustomInputStates((prev) => ({
// //                     ...prev,
// //                     [spec.id]: {
// //                       ...(prev[spec.id] || {}),
// //                       showCustomInput: false,
// //                       customValue: "",
// //                     },
// //                   }))
// //                   handleRFQSpecificationChange(spec.id, value)
// //                 }
// //               }}
// //             >
// //               <SelectTrigger>
// //                 <SelectValue placeholder={`Select ${spec.name}`} />
// //               </SelectTrigger>
// //               <SelectContent>
// //                 <SelectItem value="default">Select an option</SelectItem>
// //                 {options.map((option, index) => (
// //                   <SelectItem key={index} value={option}>
// //                     {option}
// //                   </SelectItem>
// //                 ))}
// //                 {allowCustom && <SelectItem value="custom">Other (specify)</SelectItem>}
// //               </SelectContent>
// //             </Select>
// //             {isCustomSelected && (
// //               <div className="mt-2">
// //                 <Input
// //                   placeholder="Enter custom value"
// //                   value={specState.customValue || ""}
// //                   onChange={(e) => {
// //                     const newValue = e.target.value
// //                     setCustomInputStates((prev) => ({
// //                       ...prev,
// //                       [spec.id]: { ...(prev[spec.id] || specState), customValue: newValue },
// //                     }))
// //                   }}
// //                   className="border-green-300 focus:border-green-500"
// //                 />
// //               </div>
// //             )}
// //             {isCustomSelected && specState.customValue && isValidNumberOrDimension(specState.customValue) && (
// //               <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
// //                 <p className="font-medium mb-1">Conversion:</p>
// //                 {generateConversionText(specState.customValue, specState.selectedUnit || "MM")}
// //               </div>
// //             )}
// //             {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
// //           </div>
// //         )
// //       case "CHECKBOX":
// //         return (
// //           <div className="flex items-center space-x-2">
// //             <Checkbox
// //               id={`spec-${spec.id}`}
// //               checked={spec.value as boolean}
// //               onCheckedChange={(checked) => handleRFQSpecificationChange(spec.id, checked)}
// //             />
// //             <Label htmlFor={`spec-${spec.id}`} className="text-sm">
// //               {spec.name}
// //             </Label>
// //             {formErrors[spec.id] && <p className="text-red-500 text-xs ml-2">{formErrors[spec.id]}</p>}
// //           </div>
// //         )
// //       default:
// //         return null
// //     }
// //   }

// //   // Render specification
// //   const renderSpecification = (spec: RFQSpecification) => {
// //     const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

// //     if (!hasSubSpecs) {
// //       return (
// //         <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
// //           <div className="flex flex-wrap gap-4">
// //             <div className="flex-1 min-w-[250px]">
// //               {spec.type === "CHECKBOX" ? (
// //                 renderSpecificationInput(spec)
// //               ) : (
// //                 <>
// //                   <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
// //                     {spec.name}
// //                     {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
// //                   </Label>
// //                   {renderSpecificationInput(spec)}
// //                 </>
// //               )}
// //             </div>
// //           </div>
// //         </div>
// //       )
// //     } else {
// //       return (
// //         <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
// //           <div className="flex flex-wrap gap-4">
// //             <div className="flex-1 min-w-[250px]">
// //               {spec.type === "CHECKBOX" ? (
// //                 renderSpecificationInput(spec)
// //               ) : (
// //                 <>
// //                   <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
// //                     {spec.name}
// //                     {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
// //                   </Label>
// //                   {renderSpecificationInput(spec)}
// //                 </>
// //               )}
// //             </div>
// //           </div>

// //           <div className="mt-3">
// //             {spec.subSpecifications?.map((subSpec) => (
// //               <div key={subSpec.id} className="bg-gray-50 p-3 rounded-md mb-2">
// //                 <Label htmlFor={`spec-${subSpec.id}`} className="font-medium text-sm mb-2 block">
// //                   {subSpec.name}
// //                   {subSpec.isRequired && <span className="text-red-500 ml-1">*</span>}
// //                 </Label>
// //                 {renderSpecificationInput(subSpec)}
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       )
// //     }
// //   }

// //   // Render all specifications
// //   const renderAllSpecifications = (specs: RFQSpecification[]) => {
// //     return specs.map((spec) => {
// //       const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

// //       if (!hasSubSpecs) {
// //         return (
// //           <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
// //             <div className="flex flex-wrap gap-4">
// //               <div className="flex-1 min-w-[250px]">
// //                 {spec.type === "CHECKBOX" ? (
// //                   renderSpecificationInput(spec)
// //                 ) : (
// //                   <>
// //                     <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
// //                       {spec.name}
// //                       {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
// //                     </Label>
// //                     {renderSpecificationInput(spec)}
// //                   </>
// //                 )}
// //               </div>
// //             </div>
// //           </div>
// //         )
// //       } else {
// //         return (
// //           <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
// //             <div className="flex flex-wrap gap-4">
// //               <div className="flex-1 min-w-[250px]">
// //                 {spec.type === "CHECKBOX" ? (
// //                   renderSpecificationInput(spec)
// //                 ) : (
// //                   <>
// //                     <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
// //                       {spec.name}
// //                       {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
// //                     </Label>
// //                     {renderSpecificationInput(spec)}
// //                   </>
// //                 )}
// //               </div>
// //             </div>

// //             <div className="mt-3">
// //               {spec.subSpecifications?.map((subSpec) => (
// //                 <div key={subSpec.id} className="bg-gray-50 p-3 rounded-md mb-2">
// //                   <Label htmlFor={`spec-${subSpec.id}`} className="font-medium text-sm mb-2 block">
// //                     {subSpec.name}
// //                     {subSpec.isRequired && <span className="text-red-500 ml-1">*</span>}
// //                   </Label>
// //                   {renderSpecificationInput(subSpec)}
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         )
// //       }
// //     })
// //   }

// //   // Sort specifications by priority
// //   function sortSpecifications(specs: RFQSpecification[]): RFQSpecification[] {
// //     return [...specs].sort((a, b) => {
// //       const priorityA = a.priority || 0
// //       const priorityB = b.priority || 0

// //       if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
// //         return priorityA - priorityB
// //       } else if (priorityA >= 1 && priorityA <= 4) {
// //         return -1
// //       } else if (priorityB >= 1 && priorityB <= 4) {
// //         return 1
// //       } else {
// //         return priorityA - priorityB
// //       }
// //     })
// //   }

// //   return (
// //     <PublicLayout>
// //       <div className="min-h-screen mt-24">
// //         <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
// //           <div>
// //             <section className="w-full max-w-[1300px] mx-auto rounded-lg shadow-xl overflow-hidden mt-10 border border-gray-200">
// //               <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6 text-black">
// //                 <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0">Request for Quote</h1>
// //                 <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
// //                   <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
// //                     <Phone className="h-4 w-4 mr-2" />
// //                     <span className="text-sm">(408) 943-8760</span>
// //                   </div>
// //                   <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
// //                     <Mail className="h-4 w-4 mr-2" />
// //                     <a href="mailto:sales@networkpcb.com" className="hover:underline text-sm">
// //                       sales@networkpcb.com
// //                     </a>
// //                   </div>
// //                 </div>
// //               </div>

// //               {!isSubmitted ? (
// //                 <div className="p-4 sm:p-6">
// //                   <Card className="w-full p-2 sm:p-6 shadow-md border-t-green-700 border-t-2">
// //                     <CardContent className="p-4 sm:p-6">
// //                       <form
// //                         onSubmit={(e) => {
// //                           e.preventDefault()
// //                           handleSubmit()
// //                         }}
// //                         className="space-y-6"
// //                       >
// //                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //                           <div className="space-y-2">
// //                             <Label htmlFor="name">
// //                               Name <span className="text-red-600 ml-1 text-base">*</span>
// //                             </Label>
// //                             <Input
// //                               id="name"
// //                               name="name"
// //                               placeholder="Enter your name"
// //                               onChange={handleInputChange}
// //                               required
// //                               pattern="[A-Za-z ]+"
// //                               title="Please enter only alphabetic characters"
// //                             />
// //                             {formErrors.name && <p className="text-red-500 text-xs">{formErrors.name}</p>}
// //                           </div>
// //                           <div className="space-y-2">
// //                             <Label htmlFor="email">
// //                               Email <span className="text-red-600 ml-1 text-base">*</span>
// //                             </Label>
// //                             <Input
// //                               id="email"
// //                               name="email"
// //                               type="email"
// //                               placeholder="Enter your email"
// //                               onChange={handleInputChange}
// //                               required
// //                             />
// //                             {formErrors.email && <p className="text-red-500 text-xs">{formErrors.email}</p>}
// //                           </div>
// //                           <div className="space-y-2">
// //                             <Label htmlFor="company">Company</Label>
// //                             <Input
// //                               id="company"
// //                               name="company"
// //                               placeholder="Enter your company name"
// //                               onChange={handleInputChange}
// //                             />
// //                           </div>
// //                           <div className="space-y-2">
// //                             <Label htmlFor="mobile">Contact Number</Label>
// //                             <Input
// //                               id="mobile"
// //                               name="mobile"
// //                               type="tel"
// //                               placeholder="Enter your contact number"
// //                               onChange={handleInputChange}
// //                             />
// //                           </div>
// //                           <div className="space-y-2">
// //                             <Label htmlFor="address">Address</Label>
// //                             <Input
// //                               id="address"
// //                               name="address"
// //                               placeholder="Enter your address"
// //                               onChange={handleInputChange}
// //                             />
// //                           </div>
// //                         </div>

// //                         <div className="space-y-2">
// //                           <Label htmlFor="projectName">Project Name</Label>
// //                           <Input
// //                             id="projectName"
// //                             name="projectName"
// //                             placeholder="Enter the project name"
// //                             onChange={handleInputChange}
// //                           />
// //                         </div>

// //                         <div className="space-y-2">
// //                           <Label htmlFor="quantity">Quantity</Label>
// //                           <Input
// //                             id="quantity"
// //                             name="quantity"
// //                             placeholder="Enter the quantity"
// //                             onChange={handleInputChange}
// //                           />
// //                         </div>

// //                         <div className="space-y-2">
// //                           <Label className="font-medium">Service Type (Check all that apply)</Label>

// //                           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// //                             {serviceTypes && serviceTypes.length > 0 ? (
// //                               [0, 1, 2].map((columnIndex) => (
// //                                 <div key={columnIndex} className="space-y-2">
// //                                   {serviceTypes.slice(columnIndex * 2, columnIndex * 2 + 2).map((type) => (
// //                                     <div key={type.id} className="flex items-center space-x-2">
// //                                       <Checkbox
// //                                         id={type.id}
// //                                         name="services"
// //                                         value={type.id}
// //                                         checked={rfq.services?.some((service) => service.id === type.id) ?? false}
// //                                         onCheckedChange={(checked) => {
// //                                           handleCheckboxChange({
// //                                             target: { name: "services", checked: checked as boolean, value: type.id },
// //                                           } as React.ChangeEvent<HTMLInputElement>)
// //                                         }}
// //                                       />
// //                                       <Label htmlFor={type.id} className="text-sm">
// //                                         {type.name}
// //                                       </Label>
// //                                     </div>
// //                                   ))}
// //                                 </div>
// //                               ))
// //                             ) : (
// //                               <p>No service types available</p>
// //                             )}
// //                           </div>
// //                         </div>

// //                         <div className="space-y-2">
// //                           <Accordion type="single" collapsible className="w-full">
// //                             <AccordionItem value="specifications">
// //                               <AccordionTrigger className="font-medium">
// //                                 Add Board Specifications (optional)
// //                               </AccordionTrigger>
// //                               <AccordionContent>
// //                                 {rfq.rfqSpecifications.length > 0 ? (
// //                                   <div className="space-y-6">
// //                                     {/* Section 1: All Non-Checkbox Specifications */}
// //                                     <div className="">
// //                                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //                                         {renderAllSpecifications(
// //                                           sortSpecifications(
// //                                             rfq.rfqSpecifications.filter(
// //                                               (spec) => !spec.parentId && spec.type !== "CHECKBOX",
// //                                             ),
// //                                           ),
// //                                         )}
// //                                       </div>
// //                                     </div>

// //                                     {/* Section 2: All Checkbox Specifications */}
// //                                     <div className="">
// //                                       <h3 className="text-sm font-medium mb-3">Additional Options</h3>
// //                                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //                                         {sortSpecifications(
// //                                           rfq.rfqSpecifications.filter(
// //                                             (spec) => !spec.parentId && spec.type === "CHECKBOX",
// //                                           ),
// //                                         ).map((spec) => renderSpecification(spec))}
// //                                       </div>
// //                                     </div>
// //                                   </div>
// //                                 ) : (
// //                                   <p className="text-gray-500 py-2">No specifications available</p>
// //                                 )}
// //                               </AccordionContent>
// //                             </AccordionItem>
// //                           </Accordion>
// //                         </div>

// //                         <div className="space-y-2">
// //                           <Label htmlFor="description">Description</Label>
// //                           <Textarea
// //                             id="description"
// //                             name="description"
// //                             placeholder="Enter description "
// //                             rows={4}
// //                             onChange={handleInputChange}
// //                           />
// //                         </div>

// //                         <FileUpload
// //                           selectedFiles={selectedFiles}
// //                           setSelectedFiles={setSelectedFiles}
// //                           onFilesUploaded={handleFilesUploaded}
// //                           isUploading={isUploading}
// //                           setIsUploading={setIsUploading}
// //                           uploadProgress={uploadProgress}
// //                           setUploadProgress={setUploadProgress}
// //                           fileUploadError={fileUploadError}
// //                           setFileUploadError={setFileUploadError}
// //                           userFriendlyError={userFriendlyError}
// //                           setUserFriendlyError={setUserFriendlyError}
// //                         />

// //                         <div className="flex items-center space-x-2">
// //                           <Checkbox
// //                             id="terms"
// //                             checked={terms}
// //                             onCheckedChange={(checked) => {
// //                               handleCheckboxChange({
// //                                 target: { name: "terms", checked: checked as boolean },
// //                               } as React.ChangeEvent<HTMLInputElement>)
// //                             }}
// //                           />
// //                           <Label htmlFor="terms" className="text-sm">
// //                             I accept the{" "}
// //                             <a href="/terms-conditions" className="text-blue-600 underline">
// //                               Terms & Conditions
// //                             </a>
// //                           </Label>
// //                         </div>
// //                         {!terms && formErrors.terms && <p className="text-red-500 text-xs">{formErrors.terms}</p>}

// //                         <div className="flex items-center space-x-2">
// //                           <Checkbox
// //                             id="newsletter"
// //                             checked={rfq.newsletter || false}
// //                             onCheckedChange={(checked) => {
// //                               setRfq((prev) => ({ ...prev, newsletter: checked as boolean }))
// //                             }}
// //                           />
// //                           <Label htmlFor="newsletter" className="text-sm">
// //                             Subscribe to NPCB Newsletter
// //                           </Label>
// //                         </div>

// //                         {userFriendlyError &&
// //                           !userFriendlyError.startsWith("Uploading") &&
// //                           !userFriendlyError.startsWith("Preparing") &&
// //                           !userFriendlyError.startsWith("Retrying") && (
// //                             <div
// //                               className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
// //                               role="alert"
// //                             >
// //                               <strong className="font-bold">Error: </strong>
// //                               <span className="block sm:inline">{userFriendlyError}</span>
// //                             </div>
// //                           )}

// //                         {submissionError && <div className="text-red-500 text-sm mb-4">{submissionError}</div>}

// //                         <div className="flex justify-center sm:justify-end">
// //                           <Button
// //                             type="submit"
// //                             className="w-full sm:w-auto px-8 bg-black text-white"
// //                             disabled={isSubmitting}
// //                           >
// //                             {isSubmitting ? "Submitting..." : "Submit RFQ"}
// //                           </Button>
// //                         </div>
// //                       </form>
// //                     </CardContent>
// //                   </Card>
// //                 </div>
// //               ) : (
// //                 <div className="p-8 max-w-md mx-auto">
// //                   <div className="bg-white rounded-lg shadow-xl p-6 border-t-4 border-t-green-500">
// //                     <div className="flex flex-col items-center text-center">
// //                       <div className="rounded-full bg-green-100 p-3 mb-4">
// //                         <CheckCircle className="text-green-500 h-12 w-12" />
// //                       </div>
// //                       <h2 className="text-2xl font-bold text-green-700 mb-2">Request Submitted Successfully!</h2>
// //                       <p className="text-gray-600 mb-6">
// //                         Thank you for your RFQ submission. Our team will review your request and get back to you
// //                         shortly.
// //                       </p>

// //                       <div className="bg-gray-50 w-full p-4 rounded-md mb-6 border border-gray-200">
// //                         <div className="text-left">
// //                           <p className="text-sm text-gray-500 mb-1">Reference Number:</p>
// //                           <p className="font-medium">{rfq.id || "RFQ-" + new Date().getTime()}</p>

// //                           <p className="text-sm text-gray-500 mt-3 mb-1">Submitted On:</p>
// //                           <p className="font-medium">{new Date().toLocaleString()}</p>
// //                         </div>
// //                       </div>

// //                       <div className="flex flex-col sm:flex-row gap-4 w-full">
// //                         <Button onClick={() => resetForm()} variant="outline" className="flex-1">
// //                           Submit Another Request
// //                         </Button>
// //                         <Button onClick={() => router.push("/")} className="flex-1 bg-green-600 hover:bg-green-700">
// //                           Return to Home
// //                         </Button>
// //                       </div>
// //                     </div>
// //                   </div>
// //                 </div>
// //               )}
// //             </section>
// //           </div>
// //         </div>
// //       </div>
// //     </PublicLayout>
// //   )
// // }





















// // "use client"

// // import type React from "react"
// // import { useState, useEffect } from "react"
// // import { useRouter } from "next/navigation"
// // import { Phone, Mail, CheckCircle } from "lucide-react"
// // import convert from "convert-units"

// // import { Card, CardContent } from "@/components/ui/card"
// // import { Input } from "@/components/ui/input"
// // import { Textarea } from "@/components/ui/textarea"
// // import { Label } from "@/components/ui/label"
// // import { Button } from "@/components/ui/button"
// // import { Checkbox } from "@/components/ui/checkbox"
// // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// // import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
// // import PublicLayout from "@/components/layout/PublicLayout"
// // import FileUpload from "@/components/request-form/file-upload"

// // // UPDATED: Use local development server
// // const API_BASE_URL = "https://server.networkpcb.com"

// // interface ServiceType {
// //   id: string
// //   name: string
// // }

// // interface RFQSpecification {
// //   allowedUnits?: string[]
// //   units?: any
// //   id: string
// //   name: string
// //   slug?: string
// //   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
// //   isRequired: boolean
// //   isActive: boolean
// //   serviceId?: string | null
// //   createdAt?: string
// //   updatedAt?: string
// //   unit?: string[] | string | null
// //   partNumber?: string | null
// //   layers?: string | null
// //   options?: string | null
// //   suggestions?: string[]
// //   value: string | number | boolean
// //   allowCustom?: boolean
// //   selectedUnits?: string[]
// //   priority?: number
// //   specificationGroupId?: string
// //   specificationGroupName?: string
// //   hasDimension?: boolean
// //   parentId?: string
// //   hasSubSpecification?: boolean
// //   subSpecifications?: RFQSpecification[]
// //   level?: number
// // }

// // interface RFQ {
// //   id?: string
// //   title?: string
// //   name?: string
// //   company?: string
// //   mobile?: string
// //   email?: string
// //   address?: string
// //   description?: string
// //   quantity?: string
// //   leadTime?: string
// //   status?: "PENDING" | "APPROVED" | "REJECTED" | "CREATED"
// //   services?: ServiceType[]
// //   rfqSpecifications: RFQSpecification[]
// //   [key: string]: any
// //   projectName?: string
// //   newsletter?: boolean
// //   createdAt?: string
// //   files?: {
// //     id: string
// //     filename: string
// //     originalname: string
// //     mimetype: string
// //     size: number
// //   }[]
// //   customerId?: string | null
// //   updatedAt?: string
// //   deletedAt?: string | null
// //   createdBy?: string | null
// //   isArchived?: boolean
// // }

// // export default function RFQForm() {
// //   const [isSubmitting, setIsSubmitting] = useState(false)
// //   const [isSubmitted, setIsSubmitted] = useState(false)
// //   const [error, setError] = useState<string | null>(null)
// //   const [formErrors, setFormErrors] = useState<{
// //     [key: string]: string
// //   }>({})
// //   const [rfq, setRfq] = useState<RFQ>({
// //     id: "",
// //     name: "",
// //     customerId: null,
// //     createdAt: "",
// //     projectName: "",
// //     company: "",
// //     mobile: "",
// //     email: "",
// //     address: "",
// //     description: "",
// //     quantity: "",
// //     updatedAt: "",
// //     deletedAt: null,
// //     createdBy: null,
// //     status: "PENDING",
// //     isArchived: false,
// //     services: [],
// //     rfqSpecifications: [],
// //     files: [],
// //     newsletter: false,
// //   })
// //   const [submissionError, setSubmissionError] = useState<string | null>(null)
// //   const [userFriendlyError, setUserFriendlyError] = useState<string | null>(null)
// //   const [uploadProgress, setUploadProgress] = useState<number>(0)
// //   const [isUploading, setIsUploading] = useState<boolean>(false)

// //   const [terms, setTerms] = useState(false)
// //   const [serviceTypes, setServiceTypes] = useState<ServiceType[]>([])
// //   const [selectedFiles, setSelectedFiles] = useState<File[]>([])
// //   const [availableUnits, setAvailableUnits] = useState<string[]>(["MM", "CM", "INCH"])

// //   const [customInputStates, setCustomInputStates] = useState<
// //     Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }>
// //   >({})
// //   const [initialSpecifications, setInitialSpecifications] = useState<RFQSpecification[]>([])
// //   const [fileUploadError, setFileUploadError] = useState<string | null>(null)
// //   const [uploadedFileIds, setUploadedFileIds] = useState<{ id: string }[]>([])

// //   const router = useRouter()

// //   // Reset form function
// //   const resetForm = () => {
// //     setRfq({
// //       id: "",
// //       name: "",
// //       customerId: null,
// //       createdAt: "",
// //       projectName: "",
// //       company: "",
// //       mobile: "",
// //       email: "",
// //       address: "",
// //       description: "",
// //       quantity: "",
// //       updatedAt: "",
// //       deletedAt: null,
// //       createdBy: null,
// //       status: "PENDING",
// //       isArchived: false,
// //       services: [],
// //       rfqSpecifications: initialSpecifications.length > 0 ? JSON.parse(JSON.stringify(initialSpecifications)) : [],
// //       files: [],
// //       newsletter: false,
// //     })
// //     setTerms(false)
// //     setSelectedFiles([])
// //     setCustomInputStates({})
// //     setFormErrors({})
// //     setSubmissionError(null)
// //     setUserFriendlyError(null)
// //     setIsSubmitted(false)
// //     setIsSubmitting(false)
// //     setError(null)
// //     setUploadProgress(0)
// //     setIsUploading(false)
// //     setFileUploadError(null)
// //     setUploadedFileIds([])
// //   }

// //   // Initialize state for specifications
// //   useEffect(() => {
// //     const initializeSpecStates = (specs: RFQSpecification[]) => {
// //       const newStates: Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }> = {}

// //       specs.forEach((spec) => {
// //         newStates[spec.id] = {
// //           showCustomInput: false,
// //           customValue: "",
// //           selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
// //         }

// //         if (spec.subSpecifications && spec.subSpecifications.length > 0) {
// //           spec.subSpecifications.forEach((subSpec) => {
// //             newStates[subSpec.id] = {
// //               showCustomInput: false,
// //               customValue: "",
// //               selectedUnit: subSpec.selectedUnits && subSpec.selectedUnits.length > 0 ? subSpec.selectedUnits[0] : "MM",
// //             }

// //             if (subSpec.subSpecifications && subSpec.subSpecifications.length > 0) {
// //               initializeSpecStates(subSpec.subSpecifications)
// //             }
// //           })
// //         }
// //       })

// //       setCustomInputStates((prev) => ({
// //         ...prev,
// //         ...newStates,
// //       }))
// //     }

// //     if (rfq.rfqSpecifications.length > 0) {
// //       initializeSpecStates(rfq.rfqSpecifications)
// //     }
// //   }, [rfq.rfqSpecifications])

// //   // Parse dimensions function
// //   const parseDimensions = (value: string) => {
// //     if (!value || typeof value !== "string") return { isDimension: false, value: 0 }

// //     const dimensionMatch = value.match(/^\s*(\d+(?:\.\d+)?)\s*(?:x|×|\*)\s*(\d+(?:\.\d+)?)\s*$/i)

// //     if (dimensionMatch) {
// //       return {
// //         isDimension: true,
// //         width: Number.parseFloat(dimensionMatch[1]),
// //         height: Number.parseFloat(dimensionMatch[2]),
// //       }
// //     }

// //     return {
// //       isDimension: false,
// //       value: isNaN(Number(value)) ? 0 : Number(value),
// //     }
// //   }

// //   // Convert unit function
// //   const convertUnit = (value: number, fromUnit: string, toUnit: string): string => {
// //     try {
// //       const unitMap: Record<string, string> = {
// //         MM: "mm",
// //         CM: "cm",
// //         INCH: "in",
// //       }

// //       const result = convert(value)
// //         .from((unitMap[fromUnit] as convert.Unit) || "mm")
// //         .to((unitMap[toUnit] as convert.Unit) || "mm")
// //       return result.toFixed(2)
// //     } catch (error) {
// //       console.error("Error converting units:", error)
// //       return "0.00"
// //     }
// //   }

// //   // Generate conversion text
// //   const generateConversionText = (value: string, selectedUnit: string) => {
// //     const dimensions = parseDimensions(value)

// //     if (dimensions.isDimension) {
// //       const { width, height } = dimensions
// //       return (
// //         <ul className="space-y-1">
// //           {selectedUnit === "MM" && (
// //             <>
// //               <li>{`${width} × ${height} mm = ${convertUnit(width || 0, "MM", "CM")} × ${convertUnit(height || 0, "MM", "CM")} cm`}</li>
// //               <li>{`${width} × ${height} mm = ${convertUnit(width || 0, "MM", "INCH")} × ${convertUnit(height || 0, "MM", "INCH")} inches`}</li>
// //             </>
// //           )}
// //           {selectedUnit === "CM" && (
// //             <>
// //               <li>{`${width} × ${height} cm = ${convertUnit(width || 0, "CM", "MM")} × ${convertUnit(height || 0, "CM", "MM")} mm`}</li>
// //               <li>{`${width} × ${height} cm = ${convertUnit(width || 0, "CM", "INCH")} × ${convertUnit(height || 0, "CM", "INCH")} inches`}</li>
// //             </>
// //           )}
// //           {selectedUnit === "INCH" && (
// //             <>
// //               <li>{`${width} × ${height} inches = ${convertUnit(width || 0, "INCH", "MM")} × ${convertUnit(height || 0, "INCH", "MM")} mm`}</li>
// //               <li>{`${width} × ${height} inches = ${convertUnit(width || 0, "INCH", "CM")} × ${convertUnit(height || 0, "INCH", "CM")} cm`}</li>
// //             </>
// //           )}
// //         </ul>
// //       )
// //     } else {
// //       const numValue = Number(value)
// //       return (
// //         <ul className="space-y-1">
// //           {selectedUnit === "MM" && (
// //             <>
// //               <li>{`${value} mm = ${convertUnit(numValue, "MM", "CM")} cm`}</li>
// //               <li>{`${value} mm = ${convertUnit(numValue, "MM", "INCH")} inches`}</li>
// //             </>
// //           )}
// //           {selectedUnit === "CM" && (
// //             <>
// //               <li>{`${value} cm = ${convertUnit(numValue, "CM", "MM")} mm`}</li>
// //               <li>{`${value} cm = ${convertUnit(numValue, "CM", "INCH")} inches`}</li>
// //             </>
// //           )}
// //           {selectedUnit === "INCH" && (
// //             <>
// //               <li>{`${value} inches = ${convertUnit(numValue, "INCH", "MM")} mm`}</li>
// //               <li>{`${value} inches = ${convertUnit(numValue, "INCH", "CM")} cm`}</li>
// //             </>
// //           )}
// //         </ul>
// //       )
// //     }
// //   }

// //   // Validate number or dimension
// //   const isValidNumberOrDimension = (value: string): boolean => {
// //     if (!value || value.trim() === "") return false

// //     const dimensionMatch = value.match(/^\s*(\d+(?:\.\d+)?)\s*(?:x|×|\*)\s*(\d+(?:\.\d+)?)\s*$/i)
// //     if (dimensionMatch) return true

// //     const numValue = Number(value)
// //     return !isNaN(numValue)
// //   }

// //   // API fetch helper with better error handling
// //   const fetchAPI = async (endpoint: string, options: RequestInit = {}) => {
// //     try {
// //       const url = `${API_BASE_URL}${endpoint}`
// //       console.log(`🌐 Making API request to: ${url}`)

// //       const response = await fetch(url, {
// //         ...options,
// //         headers: {
// //           "Content-Type": "application/json",
// //           ...options.headers,
// //         },
// //       })

// //       console.log(`📡 Response status: ${response.status}`)

// //       if (!response.ok) {
// //         const errorText = await response.text()
// //         console.error(`❌ API error: ${response.status} - ${errorText}`)
// //         throw new Error(`API error (${response.status}): ${errorText}`)
// //       }

// //       const data = await response.json()
// //       console.log(`✅ API response:`, data)
// //       return data
// //     } catch (error) {
// //       console.error("❌ API request failed:", error)

// //       if (error instanceof TypeError && error.message.includes("Failed to fetch")) {
// //         throw new Error(
// //           `Network error: Cannot connect to server at ${API_BASE_URL}. Please check if the server is running.`,
// //         )
// //       }

// //       throw error
// //     }
// //   }

// //   // Fetch service types
// //   useEffect(() => {
// //     const fetchServiceTypes = async () => {
// //       try {
// //         const result = await fetchAPI("/service")
// //         if (Array.isArray(result.data)) {
// //           setServiceTypes(result.data)
// //         } else {
// //           console.log("Expected an array in 'data' but got:", result.data)
// //           setServiceTypes([])
// //         }
// //       } catch (error) {
// //         console.log("Error fetching service types:", error)
// //         setServiceTypes([])
// //         // Don't show error to user for optional data
// //       }
// //     }

// //     fetchServiceTypes()
// //   }, [])

// //   // Fetch available units
// //   useEffect(() => {
// //     const fetchUnits = async () => {
// //       try {
// //         const data = await fetchAPI("/specifications/units")
// //         if (Array.isArray(data.data) && data.data.length > 0) {
// //           setAvailableUnits(data.data)
// //         }
// //       } catch (error) {
// //         console.error("Error fetching units:", error)
// //         // Keep default units if fetch fails
// //       }
// //     }

// //     fetchUnits()
// //   }, [])

// //   // Fetch specifications
// //   useEffect(() => {
// //     const fetchSpecifications = async () => {
// //       try {
// //         const result = await fetchAPI("/specifications")

// //         if (Array.isArray(result.data)) {
// //           const activeSpecifications = result.data.filter((spec: RFQSpecification) => spec.isActive)
// //           const processedSpecs = processSpecifications(activeSpecifications)
// //           setInitialSpecifications(JSON.parse(JSON.stringify(processedSpecs)))
// //           setRfq((prev) => ({
// //             ...prev,
// //             rfqSpecifications: processedSpecs,
// //           }))
// //         } else {
// //           console.log("Expected an array in 'data' but got:", result.data)
// //           setRfq((prev) => ({ ...prev, rfqSpecifications: [] }))
// //         }
// //       } catch (error) {
// //         console.log("Error fetching specifications:", error)
// //         setRfq((prev) => ({ ...prev, rfqSpecifications: [] }))
// //         // Don't show error to user for optional data
// //       }
// //     }

// //     fetchSpecifications()
// //   }, [])

// //   // Reset upload progress when component mounts
// //   useEffect(() => {
// //     setUploadProgress(0)
// //   }, [])

// //   // Process specifications
// //   const processSpecifications = (specs: RFQSpecification[]): RFQSpecification[] => {
// //     const mappedSpecs = specs.map((spec: RFQSpecification) => {
// //       let selectedUnits: string[] = []
// //       if (spec.unit) {
// //         if (Array.isArray(spec.unit)) {
// //           selectedUnits = [...spec.unit]
// //         } else if (typeof spec.unit === "string") {
// //           selectedUnits = spec.unit.split(",")
// //         } else {
// //           selectedUnits = [String(spec.unit)]
// //         }
// //       }

// //       if (Array.isArray(spec.units) && spec.units.length > 0) {
// //         selectedUnits = [...spec.units]
// //       }

// //       if (spec.allowedUnits && Array.isArray(spec.allowedUnits) && spec.allowedUnits.length > 0) {
// //         selectedUnits = [...spec.allowedUnits]
// //       }

// //       return {
// //         ...spec,
// //         value: spec.type === "DROPDOWN" || spec.type === "SELECT" ? "" : spec.type === "CHECKBOX" ? false : "",
// //         suggestions: Array.isArray(spec.suggestions) ? spec.suggestions : [],
// //         selectedUnits,
// //         priority: spec.priority || 0,
// //         level: 0,
// //       }
// //     })

// //     const specMap = new Map<string, RFQSpecification>()
// //     mappedSpecs.forEach((spec) => {
// //       specMap.set(spec.id, spec)
// //     })

// //     const processSubSpecs = (specs: RFQSpecification[], level: number) => {
// //       specs.forEach((spec) => {
// //         spec.level = level

// //         if (spec.subSpecifications && Array.isArray(spec.subSpecifications) && spec.subSpecifications.length > 0) {
// //           spec.subSpecifications = spec.subSpecifications.map((subSpec) => {
// //             if (typeof subSpec === "string") {
// //               const fullSubSpec = specMap.get(subSpec)
// //               if (fullSubSpec) {
// //                 return {
// //                   ...fullSubSpec,
// //                   level: level + 1,
// //                   value:
// //                     fullSubSpec.type === "DROPDOWN" || fullSubSpec.type === "SELECT"
// //                       ? ""
// //                       : fullSubSpec.type === "CHECKBOX"
// //                         ? false
// //                         : "",
// //                 }
// //               }
// //               return {
// //                 id: subSpec,
// //                 name: subSpec,
// //                 type: "TEXT",
// //                 isRequired: false,
// //                 isActive: true,
// //                 value: "",
// //                 level: level + 1,
// //               } as unknown as RFQSpecification
// //             }

// //             return {
// //               ...subSpec,
// //               level: level + 1,
// //               value:
// //                 subSpec.type === "DROPDOWN" || subSpec.type === "SELECT"
// //                   ? ""
// //                   : subSpec.type === "CHECKBOX"
// //                     ? false
// //                     : "",
// //               suggestions: Array.isArray(subSpec.suggestions) ? subSpec.suggestions : [],
// //               selectedUnits: subSpec.allowedUnits || subSpec.selectedUnits || [],
// //             }
// //           })

// //           processSubSpecs(spec.subSpecifications, level + 1)
// //         }
// //       })
// //     }

// //     processSubSpecs(mappedSpecs, 0)

// //     const sortedSpecs = [...mappedSpecs].sort((a, b) => {
// //       const priorityA = a.priority || 0
// //       const priorityB = b.priority || 0

// //       if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
// //         return priorityA - priorityB
// //       } else if (priorityA >= 1 && priorityA <= 4) {
// //         return -1
// //       } else if (priorityB >= 1 && priorityB <= 4) {
// //         return 1
// //       } else {
// //         return priorityA - priorityB
// //       }
// //     })

// //     return sortedSpecs
// //   }

// //   // Handle input change
// //   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
// //     const { name, value, type } = e.target
// //     const checked = e.target instanceof HTMLInputElement ? e.target.checked : undefined

// //     setRfq((prev) => ({
// //       ...prev,
// //       [name]: type === "checkbox" ? checked : value,
// //     }))
// //   }

// //   // Handle checkbox change
// //   const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
// //     const { name, checked, value } = event.target
// //     if (name === "terms") {
// //       setTerms(checked)
// //     } else if (name === "services") {
// //       setRfq((prev) => {
// //         const updatedServices = checked
// //           ? [...(prev.services || []), { id: value, name: "" }]
// //           : (prev.services || []).filter((service) => service.id !== value)
// //         return {
// //           ...prev,
// //           services: updatedServices,
// //         }
// //       })
// //     }
// //   }

// //   // Handle RFQ specification change
// //   const handleRFQSpecificationChange = (id: string, value: string | number | boolean) => {
// //     setRfq((prev) => {
// //       const updatedRfq = {
// //         ...prev,
// //         rfqSpecifications: updateSpecificationValue(prev.rfqSpecifications, id, value),
// //       }
// //       return updatedRfq
// //     })
// //   }

// //   // Update specification value
// //   const updateSpecificationValue = (
// //     specs: RFQSpecification[],
// //     id: string,
// //     value: string | number | boolean,
// //   ): RFQSpecification[] => {
// //     return specs.map((spec) => {
// //       if (spec.id === id) {
// //         return { ...spec, value }
// //       }

// //       if (spec.subSpecifications && spec.subSpecifications.length > 0) {
// //         return {
// //           ...spec,
// //           subSpecifications: updateSpecificationValue(spec.subSpecifications, id, value),
// //         }
// //       }

// //       return spec
// //     })
// //   }

// //   // Update specification units
// //   const updateSpecificationUnits = (specs: RFQSpecification[], id: string, unit: string): RFQSpecification[] => {
// //     return specs.map((spec) => {
// //       if (spec.id === id) {
// //         return {
// //           ...spec,
// //           selectedUnits: [unit],
// //         }
// //       }

// //       if (spec.subSpecifications && spec.subSpecifications.length > 0) {
// //         return {
// //           ...spec,
// //           subSpecifications: updateSpecificationUnits(spec.subSpecifications, id, unit),
// //         }
// //       }

// //       return spec
// //     })
// //   }

// //   // Form validation
// //   const validateForm = (): boolean => {
// //     let valid = true
// //     const newFormErrors: { [key: string]: string } = {}

// //     if (!rfq.name) {
// //       newFormErrors.name = "Name is required."
// //       valid = false
// //     }
// //     if (!rfq.email) {
// //       newFormErrors.email = "Email is required."
// //       valid = false
// //     } else {
// //       const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
// //       if (!emailRegex.test(rfq.email)) {
// //         newFormErrors.email = "Please enter a valid email address."
// //         valid = false
// //       }
// //     }
// //     if (!terms) {
// //       newFormErrors.terms = "You must accept the Terms & Conditions to submit."
// //       valid = false
// //     }

// //     const validateSpecifications = (specs: RFQSpecification[]) => {
// //       specs.forEach((spec) => {
// //         if (spec.isRequired && (spec.value === "" || spec.value === false)) {
// //           newFormErrors[spec.id] = `${spec.name} is required.`
// //           valid = false
// //         }

// //         if (spec.subSpecifications && spec.subSpecifications.length > 0) {
// //           validateSpecifications(spec.subSpecifications)
// //         }
// //       })
// //     }

// //     validateSpecifications(rfq.rfqSpecifications)

// //     setFormErrors(newFormErrors)
// //     return valid
// //   }

// //   // Handle files uploaded callback
// //   const handleFilesUploaded = (uploadedFiles: { id: string }[]) => {
// //     setUploadedFileIds(uploadedFiles)
// //   }

// //   // Function to upload files with better error handling
// //   const uploadFiles = async (files: File[]): Promise<{ id: string }[]> => {
// //     if (files.length === 0) return []

// //     // IMPORTANT: Reset progress to 0 explicitly
// //     setUploadProgress(0)
// //     console.log("🔄 Reset upload progress to 0%")

// //     return new Promise((resolve, reject) => {
// //       const formData = new FormData()
// //       files.forEach((file) => {
// //         formData.append("files", file)
// //       })

// //       console.log(`📤 Uploading ${files.length} files to ${API_BASE_URL}/upload`)

// //       // Create a new XMLHttpRequest to track progress
// //       const xhr = new XMLHttpRequest()

// //       // Track upload progress
// //       xhr.upload.addEventListener("progress", (event) => {
// //         if (event.lengthComputable) {
// //           const progress = Math.round((event.loaded / event.total) * 100)
// //           console.log(`📊 Upload progress: ${progress}% (${event.loaded}/${event.total} bytes)`)

// //           // Update progress state directly
// //           setUploadProgress(progress)
// //         }
// //       })

// //       xhr.onloadstart = () => {
// //         console.log("🚀 Upload started, setting progress to 0%")
// //         setUploadProgress(0)
// //       }

// //       xhr.onload = () => {
// //         if (xhr.status >= 200 && xhr.status < 300) {
// //           try {
// //             const response = JSON.parse(xhr.responseText)
// //             console.log(`✅ Upload successful:`, response)

// //             if (Array.isArray(response.data)) {
// //               resolve(response.data.map((file: any) => ({ id: file.id })))
// //             } else {
// //               console.error("Unexpected upload response:", response)
// //               reject(new Error("Failed to upload files: Unexpected server response"))
// //             }
// //           } catch (error) {
// //             console.error("Error parsing response:", error)
// //             reject(new Error("Invalid server response"))
// //           }
// //         } else {
// //           let errorMessage = `Upload failed: ${xhr.status} ${xhr.statusText}`

// //           if (xhr.status === 413) {
// //             errorMessage = "Files are too large for the server. Please try smaller files or contact support."
// //           } else if (xhr.status === 0) {
// //             errorMessage = "Network error: Cannot connect to upload server. Please check your connection."
// //           }

// //           reject(new Error(errorMessage))
// //         }
// //       }

// //       xhr.onerror = () => {
// //         reject(new Error("Network error: Cannot connect to upload server"))
// //       }

// //       xhr.open("POST", `${API_BASE_URL}/upload`)
// //       xhr.send(formData)
// //     })
// //   }

// //   // Handle form submission
// //   const handleSubmit = async () => {
// //     setSubmissionError(null)
// //     setUserFriendlyError(null)
// //     setFileUploadError(null)
// //     setUploadProgress(0) // Reset progress to 0 at the beginning

// //     if (!validateForm()) {
// //       return
// //     }

// //     if (!terms) {
// //       setUserFriendlyError("You must agree to the terms and conditions.")
// //       return
// //     }

// //     setIsSubmitting(true)
// //     setError(null)

// //     try {
// //       // First, upload files if any are selected
// //       let finalUploadedFiles: { id: string }[] = []

// //       if (selectedFiles.length > 0) {
// //         try {
// //           setUserFriendlyError("Uploading files. This may take a few moments...")
// //           setIsUploading(true) // Set uploading state to true
// //           setUploadProgress(0) // Ensure progress starts at 0
// //           console.log("🔄 Reset upload progress to 0% before starting upload")

// //           // Small delay to ensure the UI updates with 0% before starting
// //           await new Promise((resolve) => setTimeout(resolve, 50))

// //           finalUploadedFiles = await uploadFiles(selectedFiles)

// //           if (!finalUploadedFiles.length && selectedFiles.length > 0) {
// //             throw new Error("No files were uploaded successfully")
// //           }
// //         } catch (error) {
// //           console.error("File upload error:", error)
// //           setUserFriendlyError(error instanceof Error ? error.message : "Failed to upload files")
// //           setIsSubmitting(false)
// //           setIsUploading(false) // Reset uploading state
// //           return
// //         } finally {
// //           setIsUploading(false) // Reset uploading state
// //         }
// //       }

// //       // Collect specifications
// //       const collectSpecifications = (specs: RFQSpecification[]): any[] => {
// //         let result: any[] = []

// //         specs.forEach((spec) => {
// //           if (spec.value === "" || spec.value === false) {
// //             return
// //           }

// //           let finalValue = spec.value
// //           if (spec.value === "custom" && customInputStates[spec.id]?.customValue) {
// //             finalValue = customInputStates[spec.id].customValue
// //           }

// //           const specData: any = {
// //             specId: spec.id,
// //             value: finalValue,
// //           }

// //           if (spec.unit && customInputStates[spec.id]?.selectedUnit) {
// //             specData.unit = customInputStates[spec.id].selectedUnit
// //           }

// //           result.push(specData)

// //           if (spec.subSpecifications && spec.subSpecifications.length > 0) {
// //             result = [...result, ...collectSpecifications(spec.subSpecifications)]
// //           }
// //         })

// //         return result
// //       }

// //       const rfqSpecs = collectSpecifications(rfq.rfqSpecifications)

// //       // Prepare the RFQ submission data
// //       const requestData = {
// //         name: rfq.name,
// //         projectName: rfq.projectName,
// //         company: rfq.company,
// //         mobile: rfq.mobile,
// //         email: rfq.email,
// //         address: rfq.address,
// //         description: rfq.description,
// //         quantity: rfq.quantity,
// //         services: rfq.services?.filter((service) => service && service.id).map((service) => ({ id: service.id })) || [],
// //         rfqSpecs: rfqSpecs,
// //         files: finalUploadedFiles, // Use the uploaded file data
// //         newsletter: rfq.newsletter,
// //       }

// //       console.log(`📤 Submitting RFQ to ${API_BASE_URL}/rfq`)

// //       // Submit the RFQ
// //       const responseData = await fetchAPI("/rfq", {
// //         method: "POST",
// //         headers: {
// //           "Content-Type": "application/json",
// //         },
// //         body: JSON.stringify(requestData),
// //       })

// //       if (responseData.data && typeof responseData.data === "object") {
// //         const submittedRfq = responseData.data
// //         setIsSubmitted(true)

// //         // Send notification (optional)
// //         try {
// //           await fetch(`${API_BASE_URL}/rfq/notifications`, {
// //             method: "POST",
// //             headers: {
// //               "Content-Type": "application/json",
// //             },
// //             body: JSON.stringify({
// //               rfqId: submittedRfq.id,
// //             }),
// //           }).catch(() => {
// //             // Silently ignore notification errors
// //           })
// //         } catch (notificationError) {
// //           // Silently ignore notification errors
// //         }

// //         setRfq(submittedRfq)
// //       } else {
// //         console.error("Unexpected response data structure:", responseData)
// //         setUserFriendlyError("Unexpected response from the server. Please try again.")
// //         setIsSubmitting(false)
// //       }
// //     } catch (error) {
// //       console.error("Form submission error:", error)
// //       let errorMessage = "Failed to submit RFQ form. Please try again later."

// //       if (error instanceof Error) {
// //         if (error.message.includes("Cannot connect")) {
// //           errorMessage = `Cannot connect to server. Please check if the server is running at ${API_BASE_URL}`
// //         } else if (error.message.includes("413")) {
// //           errorMessage = "The request is too large. Please try submitting with fewer files or contact support."
// //         } else if (error.message.includes("CORS")) {
// //           errorMessage = "Cross-origin request blocked. Please try again later or contact support."
// //         } else {
// //           errorMessage = error.message
// //         }
// //       }

// //       setUserFriendlyError(errorMessage)
// //       setIsSubmitting(false)
// //     }
// //   }

// //   // Prioritize layer options
// //   const prioritizeLayerOptions = (options: string[]): string[] => {
// //     const commonLayers = ["2", "4", "6", "8", "10", "12"]
// //     const isLayerDropdown = commonLayers.some((layer) => options.includes(layer))

// //     if (!isLayerDropdown) {
// //       return options
// //     }

// //     return [...options].sort((a, b) => {
// //       if (commonLayers.includes(a) && commonLayers.includes(b)) {
// //         return Number.parseInt(a) - Number.parseInt(b)
// //       } else if (commonLayers.includes(a)) {
// //         return -1
// //       } else if (commonLayers.includes(b)) {
// //         return 1
// //       } else {
// //         return options.indexOf(a) - options.indexOf(b)
// //       }
// //     })
// //   }

// //   // Render specification input
// //   function renderSpecificationInput(spec: RFQSpecification): React.ReactNode {
// //     const specState = customInputStates[spec.id] || {
// //       showCustomInput: false,
// //       customValue: "",
// //       selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
// //     }

// //     const hasDimension = spec.hasDimension || (spec.unit !== null && spec.unit !== undefined)

// //     const handleCustomValueChange = (value: string) => {
// //       setCustomInputStates((prev) => ({
// //         ...prev,
// //         [spec.id]: { ...(prev[spec.id] || specState), customValue: value },
// //       }))
// //       handleRFQSpecificationChange(spec.id, value)
// //     }

// //     const handleUnitChange = (unit: string) => {
// //       setCustomInputStates((prev) => ({
// //         ...prev,
// //         [spec.id]: { ...(prev[spec.id] || specState), selectedUnit: unit },
// //       }))

// //       setRfq((prev) => {
// //         const updatedSpecs = updateSpecificationUnits(prev.rfqSpecifications, spec.id, unit)
// //         return {
// //           ...prev,
// //           rfqSpecifications: updatedSpecs,
// //         }
// //       })

// //       if (!availableUnits.includes(unit)) {
// //         setAvailableUnits((prev) => [...prev, unit])
// //       }

// //       syncUnitsAcrossSpecifications(unit)
// //     }

// //     const syncUnitsAcrossSpecifications = (selectedUnit: string) => {
// //       setRfq((prev) => {
// //         const updatedSpecs = prev.rfqSpecifications.map((spec) => {
// //           if (spec.hasDimension || (spec.unit !== null && spec.unit !== undefined)) {
// //             const currentUnits = spec.selectedUnits || []
// //             if (!currentUnits.includes(selectedUnit)) {
// //               return {
// //                 ...spec,
// //                 selectedUnits: [...currentUnits, selectedUnit],
// //               }
// //             }
// //           }
// //           return spec
// //         })
// //         return {
// //           ...prev,
// //           rfqSpecifications: updatedSpecs,
// //         }
// //       })
// //     }

// //     const getSpecUnits = () => {
// //       return availableUnits.length > 0 ? availableUnits : ["MM", "CM", "INCH"]
// //     }

// //     const specUnits = getSpecUnits()

// //     switch (spec.type) {
// //       case "TEXT":
// //         if (hasDimension) {
// //           const isDimensionSpec =
// //             spec.name.toLowerCase().includes("size") ||
// //             spec.name.toLowerCase().includes("dimension") ||
// //             spec.name.toLowerCase().includes("board")

// //           if (isDimensionSpec) {
// //             return (
// //               <div>
// //                 <div className="flex items-center space-x-2">
// //                   <Input
// //                     id={`spec-${spec.id}`}
// //                     value={spec.value as string}
// //                     onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
// //                     placeholder={`Enter ${spec.name} (e.g., 10 x 10)`}
// //                     className="flex-1"
// //                   />
// //                   <Select
// //                     value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
// //                     onValueChange={handleUnitChange}
// //                   >
// //                     <SelectTrigger className="w-[120px]">
// //                       <SelectValue placeholder="Unit" />
// //                     </SelectTrigger>
// //                     <SelectContent>
// //                       {specUnits.map((unit) => (
// //                         <SelectItem key={unit} value={unit}>
// //                           {unit}
// //                         </SelectItem>
// //                       ))}
// //                     </SelectContent>
// //                   </Select>
// //                 </div>
// //                 {spec.value && spec.value !== "" && isValidNumberOrDimension(String(spec.value)) && (
// //                   <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
// //                     <p className="font-medium mb-1">Conversion:</p>
// //                     {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
// //                   </div>
// //                 )}
// //                 {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
// //               </div>
// //             )
// //           } else {
// //             return (
// //               <div>
// //                 <div className="flex items-center space-x-2">
// //                   <Input
// //                     id={`spec-${spec.id}`}
// //                     value={spec.value as string}
// //                     onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
// //                     placeholder={`Enter ${spec.name}`}
// //                     className="flex-1"
// //                   />
// //                   <Select
// //                     value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
// //                     onValueChange={handleUnitChange}
// //                   >
// //                     <SelectTrigger className="w-[120px]">
// //                       <SelectValue placeholder="Unit" />
// //                     </SelectTrigger>
// //                     <SelectContent>
// //                       {specUnits.map((unit) => (
// //                         <SelectItem key={unit} value={unit}>
// //                           {unit}
// //                         </SelectItem>
// //                       ))}
// //                     </SelectContent>
// //                   </Select>
// //                 </div>
// //                 {spec.value && spec.value !== "" && isValidNumberOrDimension(String(spec.value)) && (
// //                   <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
// //                     <p className="font-medium mb-1">Conversion:</p>
// //                     {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
// //                   </div>
// //                 )}
// //                 {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
// //               </div>
// //             )
// //           }
// //         }

// //         return (
// //           <div>
// //             <Input
// //               id={`spec-${spec.id}`}
// //               value={spec.value as string}
// //               onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
// //               placeholder={`Enter ${spec.name}`}
// //             />
// //             {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
// //           </div>
// //         )
// //       case "DROPDOWN":
// //       case "SELECT":
// //         let options: string[] = []
// //         try {
// //           if (spec.options) {
// //             options = JSON.parse(spec.options)
// //           } else if (spec.suggestions && Array.isArray(spec.suggestions)) {
// //             options = spec.suggestions
// //           }
// //         } catch (e) {
// //           console.error("Error parsing options for specification:", spec.id, e)
// //         }

// //         options = prioritizeLayerOptions(options)
// //         const allowCustom = spec.allowCustom !== undefined ? spec.allowCustom : true
// //         const isCustomSelected = spec.value === "custom"

// //         if (hasDimension) {
// //           return (
// //             <div className="space-y-2">
// //               <div className="flex items-center space-x-2">
// //                 <div className="flex-1">
// //                   <Select
// //                     value={isCustomSelected ? "custom" : (spec.value as string) || "default"}
// //                     onValueChange={(value) => {
// //                       if (value === "custom") {
// //                         setCustomInputStates((prev) => ({
// //                           ...prev,
// //                           [spec.id]: {
// //                             ...(prev[spec.id] || {}),
// //                             showCustomInput: true,
// //                             customValue: "",
// //                           },
// //                         }))
// //                         handleRFQSpecificationChange(spec.id, "custom")
// //                       } else {
// //                         setCustomInputStates((prev) => ({
// //                           ...prev,
// //                           [spec.id]: {
// //                             ...(prev[spec.id] || {}),
// //                             showCustomInput: false,
// //                             customValue: "",
// //                           },
// //                         }))
// //                         handleRFQSpecificationChange(spec.id, value)
// //                       }
// //                     }}
// //                   >
// //                     <SelectTrigger>
// //                       <SelectValue placeholder={`Select ${spec.name}`} />
// //                     </SelectTrigger>
// //                     <SelectContent>
// //                       <SelectItem value="default">Select an option</SelectItem>
// //                       {options.map((option, index) => (
// //                         <SelectItem key={index} value={option}>
// //                           {option}
// //                         </SelectItem>
// //                       ))}
// //                       {allowCustom && <SelectItem value="custom">Other (specify)</SelectItem>}
// //                     </SelectContent>
// //                   </Select>
// //                 </div>
// //                 <Select
// //                   value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
// //                   onValueChange={handleUnitChange}
// //                 >
// //                   <SelectTrigger className="w-[120px]">
// //                     <SelectValue placeholder="Unit" />
// //                   </SelectTrigger>
// //                   <SelectContent>
// //                     {specUnits.map((unit) => (
// //                       <SelectItem key={unit} value={unit}>
// //                         {unit}
// //                       </SelectItem>
// //                     ))}
// //                   </SelectContent>
// //                 </Select>
// //               </div>

// //               {spec.value && spec.value !== "" && spec.value !== "default" && spec.value !== "custom" && (
// //                 <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
// //                   <p className="font-medium mb-1">Conversion:</p>
// //                   {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
// //                 </div>
// //               )}

// //               {isCustomSelected && (
// //                 <div className="mt-2 flex items-center space-x-2">
// //                   <Input
// //                     placeholder="Enter custom value"
// //                     value={specState.customValue || ""}
// //                     onChange={(e) => {
// //                       const newValue = e.target.value
// //                       setCustomInputStates((prev) => ({
// //                         ...prev,
// //                         [spec.id]: { ...(prev[spec.id] || specState), customValue: newValue },
// //                       }))
// //                     }}
// //                     className="border-green-300 focus:border-green-500 flex-1"
// //                   />
// //                   <Select
// //                     value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
// //                     onValueChange={handleUnitChange}
// //                   >
// //                     <SelectTrigger className="w-[120px]">
// //                       <SelectValue placeholder="Unit" />
// //                     </SelectTrigger>
// //                     <SelectContent>
// //                       {specUnits.map((unit) => (
// //                         <SelectItem key={unit} value={unit}>
// //                           {unit}
// //                         </SelectItem>
// //                       ))}
// //                     </SelectContent>
// //                   </Select>
// //                 </div>
// //               )}

// //               {isCustomSelected && specState.customValue && isValidNumberOrDimension(specState.customValue) && (
// //                 <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
// //                   <p className="font-medium mb-1">Conversion:</p>
// //                   {generateConversionText(specState.customValue, specState.selectedUnit || "MM")}
// //                 </div>
// //               )}

// //               {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
// //             </div>
// //           )
// //         }

// //         return (
// //           <div className="space-y-2">
// //             <Select
// //               value={isCustomSelected ? "custom" : (spec.value as string) || "default"}
// //               onValueChange={(value) => {
// //                 if (value === "custom") {
// //                   setCustomInputStates((prev) => ({
// //                     ...prev,
// //                     [spec.id]: {
// //                       ...(prev[spec.id] || {}),
// //                       showCustomInput: true,
// //                       customValue: "",
// //                     },
// //                   }))
// //                   handleRFQSpecificationChange(spec.id, "custom")
// //                 } else {
// //                   setCustomInputStates((prev) => ({
// //                     ...prev,
// //                     [spec.id]: {
// //                       ...(prev[spec.id] || {}),
// //                       showCustomInput: false,
// //                       customValue: "",
// //                     },
// //                   }))
// //                   handleRFQSpecificationChange(spec.id, value)
// //                 }
// //               }}
// //             >
// //               <SelectTrigger>
// //                 <SelectValue placeholder={`Select ${spec.name}`} />
// //               </SelectTrigger>
// //               <SelectContent>
// //                 <SelectItem value="default">Select an option</SelectItem>
// //                 {options.map((option, index) => (
// //                   <SelectItem key={index} value={option}>
// //                     {option}
// //                   </SelectItem>
// //                 ))}
// //                 {allowCustom && <SelectItem value="custom">Other (specify)</SelectItem>}
// //               </SelectContent>
// //             </Select>
// //             {isCustomSelected && (
// //               <div className="mt-2">
// //                 <Input
// //                   placeholder="Enter custom value"
// //                   value={specState.customValue || ""}
// //                   onChange={(e) => {
// //                     const newValue = e.target.value
// //                     setCustomInputStates((prev) => ({
// //                       ...prev,
// //                       [spec.id]: { ...(prev[spec.id] || specState), customValue: newValue },
// //                     }))
// //                   }}
// //                   className="border-green-300 focus:border-green-500"
// //                 />
// //               </div>
// //             )}
// //             {isCustomSelected && specState.customValue && isValidNumberOrDimension(specState.customValue) && (
// //               <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
// //                 <p className="font-medium mb-1">Conversion:</p>
// //                 {generateConversionText(specState.customValue, specState.selectedUnit || "MM")}
// //               </div>
// //             )}
// //             {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
// //           </div>
// //         )
// //       case "CHECKBOX":
// //         return (
// //           <div className="flex items-center space-x-2">
// //             <Checkbox
// //               id={`spec-${spec.id}`}
// //               checked={spec.value as boolean}
// //               onCheckedChange={(checked) => handleRFQSpecificationChange(spec.id, checked)}
// //             />
// //             <Label htmlFor={`spec-${spec.id}`} className="text-sm">
// //               {spec.name}
// //             </Label>
// //             {formErrors[spec.id] && <p className="text-red-500 text-xs ml-2">{formErrors[spec.id]}</p>}
// //           </div>
// //         )
// //       default:
// //         return null
// //     }
// //   }

// //   // Render specification
// //   const renderSpecification = (spec: RFQSpecification) => {
// //     const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

// //     if (!hasSubSpecs) {
// //       return (
// //         <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
// //           <div className="flex flex-wrap gap-4">
// //             <div className="flex-1 min-w-[250px]">
// //               {spec.type === "CHECKBOX" ? (
// //                 renderSpecificationInput(spec)
// //               ) : (
// //                 <>
// //                   <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
// //                     {spec.name}
// //                     {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
// //                   </Label>
// //                   {renderSpecificationInput(spec)}
// //                 </>
// //               )}
// //             </div>
// //           </div>
// //         </div>
// //       )
// //     } else {
// //       return (
// //         <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
// //           <div className="flex flex-wrap gap-4">
// //             <div className="flex-1 min-w-[250px]">
// //               {spec.type === "CHECKBOX" ? (
// //                 renderSpecificationInput(spec)
// //               ) : (
// //                 <>
// //                   <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
// //                     {spec.name}
// //                     {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
// //                   </Label>
// //                   {renderSpecificationInput(spec)}
// //                 </>
// //               )}
// //             </div>
// //           </div>

// //           <div className="mt-3">
// //             {spec.subSpecifications?.map((subSpec) => (
// //               <div key={subSpec.id} className="bg-gray-50 p-3 rounded-md mb-2">
// //                 <Label htmlFor={`spec-${subSpec.id}`} className="font-medium text-sm mb-2 block">
// //                   {subSpec.name}
// //                   {subSpec.isRequired && <span className="text-red-500 ml-1">*</span>}
// //                 </Label>
// //                 {renderSpecificationInput(subSpec)}
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       )
// //     }
// //   }

// //   // Render all specifications
// //   const renderAllSpecifications = (specs: RFQSpecification[]) => {
// //     return specs.map((spec) => {
// //       const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

// //       if (!hasSubSpecs) {
// //         return (
// //           <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
// //             <div className="flex flex-wrap gap-4">
// //               <div className="flex-1 min-w-[250px]">
// //                 {spec.type === "CHECKBOX" ? (
// //                   renderSpecificationInput(spec)
// //                 ) : (
// //                   <>
// //                     <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
// //                       {spec.name}
// //                       {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
// //                     </Label>
// //                     {renderSpecificationInput(spec)}
// //                   </>
// //                 )}
// //               </div>
// //             </div>
// //           </div>
// //         )
// //       } else {
// //         return (
// //           <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
// //             <div className="flex flex-wrap gap-4">
// //               <div className="flex-1 min-w-[250px]">
// //                 {spec.type === "CHECKBOX" ? (
// //                   renderSpecificationInput(spec)
// //                 ) : (
// //                   <>
// //                     <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
// //                       {spec.name}
// //                       {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
// //                     </Label>
// //                     {renderSpecificationInput(spec)}
// //                   </>
// //                 )}
// //               </div>
// //             </div>

// //             <div className="mt-3">
// //               {spec.subSpecifications?.map((subSpec) => (
// //                 <div key={subSpec.id} className="bg-gray-50 p-3 rounded-md mb-2">
// //                   <Label htmlFor={`spec-${subSpec.id}`} className="font-medium text-sm mb-2 block">
// //                     {subSpec.name}
// //                     {subSpec.isRequired && <span className="text-red-500 ml-1">*</span>}
// //                   </Label>
// //                   {renderSpecificationInput(subSpec)}
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         )
// //       }
// //     })
// //   }

// //   // Sort specifications by priority
// //   function sortSpecifications(specs: RFQSpecification[]): RFQSpecification[] {
// //     return [...specs].sort((a, b) => {
// //       const priorityA = a.priority || 0
// //       const priorityB = b.priority || 0

// //       if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
// //         return priorityA - priorityB
// //       } else if (priorityA >= 1 && priorityA <= 4) {
// //         return -1
// //       } else if (priorityB >= 1 && priorityB <= 4) {
// //         return 1
// //       } else {
// //         return priorityA - priorityB
// //       }
// //     })
// //   }

// //   return (
// //     <PublicLayout>
// //       <div className="min-h-screen mt-24">
// //         <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
// //           <div>
// //             <section className="w-full max-w-[1300px] mx-auto rounded-lg shadow-xl overflow-hidden mt-10 border border-gray-200">
// //               <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6 text-black">
// //                 <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0">Request for Quote</h1>
// //                 <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
// //                   <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
// //                     <Phone className="h-4 w-4 mr-2" />
// //                     <span className="text-sm">(408) 943-8760</span>
// //                   </div>
// //                   <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
// //                     <Mail className="h-4 w-4 mr-2" />
// //                     <a href="mailto:sales@networkpcb.com" className="hover:underline text-sm">
// //                       sales@networkpcb.com
// //                     </a>
// //                   </div>
// //                 </div>
// //               </div>

// //               {!isSubmitted ? (
// //                 <div className="p-4 sm:p-6">
// //                   <Card className="w-full p-2 sm:p-6 shadow-md border-t-green-700 border-t-2">
// //                     <CardContent className="p-4 sm:p-6">
// //                       {/* Development Mode Indicator */}
// //                       {process.env.NODE_ENV === "development" && (
// //                         <div className="mb-4 p-3 bg-blue-100 border border-blue-300 rounded-md">
// //                           <p className="text-sm text-blue-800">
// //                             🔧 <strong>Development Mode:</strong> Using local server at {API_BASE_URL}
// //                           </p>
// //                         </div>
// //                       )}

// //                       <form
// //                         onSubmit={(e) => {
// //                           e.preventDefault()
// //                           handleSubmit()
// //                         }}
// //                         className="space-y-6"
// //                       >
// //                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //                           <div className="space-y-2">
// //                             <Label htmlFor="name">
// //                               Name <span className="text-red-600 ml-1 text-base">*</span>
// //                             </Label>
// //                             <Input
// //                               id="name"
// //                               name="name"
// //                               placeholder="Enter your name"
// //                               onChange={handleInputChange}
// //                               required
// //                               pattern="[A-Za-z ]+"
// //                               title="Please enter only alphabetic characters"
// //                             />
// //                             {formErrors.name && <p className="text-red-500 text-xs">{formErrors.name}</p>}
// //                           </div>
// //                           <div className="space-y-2">
// //                             <Label htmlFor="email">
// //                               Email <span className="text-red-600 ml-1 text-base">*</span>
// //                             </Label>
// //                             <Input
// //                               id="email"
// //                               name="email"
// //                               type="email"
// //                               placeholder="Enter your email"
// //                               onChange={handleInputChange}
// //                               required
// //                             />
// //                             {formErrors.email && <p className="text-red-500 text-xs">{formErrors.email}</p>}
// //                           </div>
// //                           <div className="space-y-2">
// //                             <Label htmlFor="company">Company</Label>
// //                             <Input
// //                               id="company"
// //                               name="company"
// //                               placeholder="Enter your company name"
// //                               onChange={handleInputChange}
// //                             />
// //                           </div>
// //                           <div className="space-y-2">
// //                             <Label htmlFor="mobile">Contact Number</Label>
// //                             <Input
// //                               id="mobile"
// //                               name="mobile"
// //                               type="tel"
// //                               placeholder="Enter your contact number"
// //                               onChange={handleInputChange}
// //                             />
// //                           </div>
// //                           <div className="space-y-2">
// //                             <Label htmlFor="address">Address</Label>
// //                             <Input
// //                               id="address"
// //                               name="address"
// //                               placeholder="Enter your address"
// //                               onChange={handleInputChange}
// //                             />
// //                           </div>
// //                         </div>

// //                         <div className="space-y-2">
// //                           <Label htmlFor="projectName">Project Name</Label>
// //                           <Input
// //                             id="projectName"
// //                             name="projectName"
// //                             placeholder="Enter the project name"
// //                             onChange={handleInputChange}
// //                           />
// //                         </div>

// //                         <div className="space-y-2">
// //                           <Label htmlFor="quantity">Quantity</Label>
// //                           <Input
// //                             id="quantity"
// //                             name="quantity"
// //                             placeholder="Enter the quantity"
// //                             onChange={handleInputChange}
// //                           />
// //                         </div>

// //                         <div className="space-y-2">
// //                           <Label className="font-medium">Service Type (Check all that apply)</Label>

// //                           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// //                             {serviceTypes && serviceTypes.length > 0 ? (
// //                               [0, 1, 2].map((columnIndex) => (
// //                                 <div key={columnIndex} className="space-y-2">
// //                                   {serviceTypes.slice(columnIndex * 2, columnIndex * 2 + 2).map((type) => (
// //                                     <div key={type.id} className="flex items-center space-x-2">
// //                                       <Checkbox
// //                                         id={type.id}
// //                                         name="services"
// //                                         value={type.id}
// //                                         checked={rfq.services?.some((service) => service.id === type.id) ?? false}
// //                                         onCheckedChange={(checked) => {
// //                                           handleCheckboxChange({
// //                                             target: { name: "services", checked: checked as boolean, value: type.id },
// //                                           } as React.ChangeEvent<HTMLInputElement>)
// //                                         }}
// //                                       />
// //                                       <Label htmlFor={type.id} className="text-sm">
// //                                         {type.name}
// //                                       </Label>
// //                                     </div>
// //                                   ))}
// //                                 </div>
// //                               ))
// //                             ) : (
// //                               <p>No service types available</p>
// //                             )}
// //                           </div>
// //                         </div>

// //                         <div className="space-y-2">
// //                           <Accordion type="single" collapsible className="w-full">
// //                             <AccordionItem value="specifications">
// //                               <AccordionTrigger className="font-medium">
// //                                 Add Board Specifications (optional)
// //                               </AccordionTrigger>
// //                               <AccordionContent>
// //                                 {rfq.rfqSpecifications.length > 0 ? (
// //                                   <div className="space-y-6">
// //                                     {/* Section 1: All Non-Checkbox Specifications */}
// //                                     <div className="">
// //                                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //                                         {renderAllSpecifications(
// //                                           sortSpecifications(
// //                                             rfq.rfqSpecifications.filter(
// //                                               (spec) => !spec.parentId && spec.type !== "CHECKBOX",
// //                                             ),
// //                                           ),
// //                                         )}
// //                                       </div>
// //                                     </div>

// //                                     {/* Section 2: All Checkbox Specifications */}
// //                                     <div className="">
// //                                       <h3 className="text-sm font-medium mb-3">Additional Options</h3>
// //                                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //                                         {sortSpecifications(
// //                                           rfq.rfqSpecifications.filter(
// //                                             (spec) => !spec.parentId && spec.type === "CHECKBOX",
// //                                           ),
// //                                         ).map((spec) => renderSpecification(spec))}
// //                                       </div>
// //                                     </div>
// //                                   </div>
// //                                 ) : (
// //                                   <p className="text-gray-500 py-2">No specifications available</p>
// //                                 )}
// //                               </AccordionContent>
// //                             </AccordionItem>
// //                           </Accordion>
// //                         </div>

// //                         <div className="space-y-2">
// //                           <Label htmlFor="description">Description</Label>
// //                           <Textarea
// //                             id="description"
// //                             name="description"
// //                             placeholder="Enter description "
// //                             rows={4}
// //                             onChange={handleInputChange}
// //                           />
// //                         </div>

// //                         <FileUpload
// //                           selectedFiles={selectedFiles}
// //                           setSelectedFiles={setSelectedFiles}
// //                           onFilesUploaded={handleFilesUploaded}
// //                           isUploading={isUploading}
// //                           setIsUploading={setIsUploading}
// //                           uploadProgress={uploadProgress}
// //                           setUploadProgress={setUploadProgress}
// //                           fileUploadError={fileUploadError}
// //                           setFileUploadError={setFileUploadError}
// //                           userFriendlyError={userFriendlyError}
// //                           setUserFriendlyError={setUserFriendlyError}
// //                         />

// //                         <div className="flex items-center space-x-2">
// //                           <Checkbox
// //                             id="terms"
// //                             checked={terms}
// //                             onCheckedChange={(checked) => {
// //                               handleCheckboxChange({
// //                                 target: { name: "terms", checked: checked as boolean },
// //                               } as React.ChangeEvent<HTMLInputElement>)
// //                             }}
// //                           />
// //                           <Label htmlFor="terms" className="text-sm">
// //                             I accept the{" "}
// //                             <a href="/terms-conditions" className="text-blue-600 underline">
// //                               Terms & Conditions
// //                             </a>
// //                           </Label>
// //                         </div>
// //                         {!terms && formErrors.terms && <p className="text-red-500 text-xs">{formErrors.terms}</p>}

// //                         <div className="flex items-center space-x-2">
// //                           <Checkbox
// //                             id="newsletter"
// //                             checked={rfq.newsletter || false}
// //                             onCheckedChange={(checked) => {
// //                               setRfq((prev) => ({ ...prev, newsletter: checked as boolean }))
// //                             }}
// //                           />
// //                           <Label htmlFor="newsletter" className="text-sm">
// //                             Subscribe to NPCB Newsletter
// //                           </Label>
// //                         </div>

// //                         {userFriendlyError &&
// //                           !userFriendlyError.startsWith("Uploading") &&
// //                           !userFriendlyError.startsWith("Preparing") &&
// //                           !userFriendlyError.startsWith("Retrying") && (
// //                             <div
// //                               className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
// //                               role="alert"
// //                             >
// //                               <strong className="font-bold">Error: </strong>
// //                               <span className="block sm:inline">{userFriendlyError}</span>
// //                             </div>
// //                           )}

// //                         {submissionError && <div className="text-red-500 text-sm mb-4">{submissionError}</div>}

// //                         <div className="flex justify-center sm:justify-end">
// //                           <Button
// //                             type="submit"
// //                             className="w-full sm:w-auto px-8 bg-black text-white"
// //                             disabled={isSubmitting}
// //                           >
// //                             {isSubmitting ? "Submitting..." : "Submit RFQ"}
// //                           </Button>
// //                         </div>
// //                       </form>
// //                     </CardContent>
// //                   </Card>
// //                 </div>
// //               ) : (
// //                 <div className="p-8 max-w-md mx-auto">
// //                   <div className="bg-white rounded-lg shadow-xl p-6 border-t-4 border-t-green-500">
// //                     <div className="flex flex-col items-center text-center">
// //                       <div className="rounded-full bg-green-100 p-3 mb-4">
// //                         <CheckCircle className="text-green-500 h-12 w-12" />
// //                       </div>
// //                       <h2 className="text-2xl font-bold text-green-700 mb-2">Request Submitted Successfully!</h2>
// //                       <p className="text-gray-600 mb-6">
// //                         Thank you for your RFQ submission. Our team will review your request and get back to you
// //                         shortly.
// //                       </p>

// //                       <div className="bg-gray-50 w-full p-4 rounded-md mb-6 border border-gray-200">
// //                         <div className="text-left">
// //                           <p className="text-sm text-gray-500 mb-1">Reference Number:</p>
// //                           <p className="font-medium">{rfq.id || "RFQ-" + new Date().getTime()}</p>

// //                           <p className="text-sm text-gray-500 mt-3 mb-1">Submitted On:</p>
// //                           <p className="font-medium">{new Date().toLocaleString()}</p>
// //                         </div>
// //                       </div>

// //                       <div className="flex flex-col sm:flex-row gap-4 w-full">
// //                         <Button onClick={() => resetForm()} variant="outline" className="flex-1">
// //                           Submit Another Request
// //                         </Button>
// //                         <Button onClick={() => router.push("/")} className="flex-1 bg-green-600 hover:bg-green-700">
// //                           Return to Home
// //                         </Button>
// //                       </div>
// //                     </div>
// //                   </div>
// //                 </div>
// //               )}
// //             </section>
// //           </div>
// //         </div>
// //       </div>
// //     </PublicLayout>
// //   )
// // }
















// "use client"

// import type React from "react"
// import { useState, useEffect } from "react"
// import { useRouter } from "next/navigation"
// import { Phone, Mail, CheckCircle } from "lucide-react"
// import convert from "convert-units"

// import { Card, CardContent } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Label } from "@/components/ui/label"
// import { Button } from "@/components/ui/button"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
// import PublicLayout from "@/components/layout/PublicLayout"
// import FileUpload from "@/components/request-form/file-upload"

// // UPDATED: Use local development server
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
//   const [availableUnits, setAvailableUnits] = useState<string[]>(["MM", "CM", "INCH"])

//   const [customInputStates, setCustomInputStates] = useState<
//     Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }>
//   >({})
//   const [initialSpecifications, setInitialSpecifications] = useState<RFQSpecification[]>([])
//   const [fileUploadError, setFileUploadError] = useState<string | null>(null)
//   const [uploadedFileIds, setUploadedFileIds] = useState<{ id: string }[]>([])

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
//     setFileUploadError(null)
//     setUploadedFileIds([])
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

//   // API fetch helper with better error handling
//   const fetchAPI = async (endpoint: string, options: RequestInit = {}) => {
//     try {
//       const url = `${API_BASE_URL}${endpoint}`
//       console.log(`🌐 Making API request to: ${url}`)

//       const response = await fetch(url, {
//         ...options,
//         headers: {
//           "Content-Type": "application/json",
//           ...options.headers,
//         },
//       })

//       console.log(`📡 Response status: ${response.status}`)

//       if (!response.ok) {
//         const errorText = await response.text()
//         console.error(`❌ API error: ${response.status} - ${errorText}`)
//         throw new Error(`API error (${response.status}): ${errorText}`)
//       }

//       const data = await response.json()
//       console.log(`✅ API response:`, data)
//       return data
//     } catch (error) {
//       console.error("❌ API request failed:", error)

//       if (error instanceof TypeError && error.message.includes("Failed to fetch")) {
//         throw new Error(
//           `Network error: Cannot connect to server at ${API_BASE_URL}. Please check if the server is running.`,
//         )
//       }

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
//         // Don't show error to user for optional data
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
//         // Keep default units if fetch fails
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
//         // Don't show error to user for optional data
//       }
//     }

//     fetchSpecifications()
//   }, [])

//   // Reset upload progress when component mounts
//   useEffect(() => {
//     setUploadProgress(0)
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

//   // Handle files uploaded callback
//   const handleFilesUploaded = (uploadedFiles: { id: string }[]) => {
//     setUploadedFileIds(uploadedFiles)
//   }

//   // Function to upload files with better error handling
//   const uploadFiles = async (files: File[]): Promise<{ id: string }[]> => {
//     if (files.length === 0) return []

//     // IMPORTANT: Reset progress to 0 explicitly
//     setUploadProgress(0)
//     console.log("🔄 Reset upload progress to 0%")

//     return new Promise((resolve, reject) => {
//       const formData = new FormData()
//       files.forEach((file) => {
//         formData.append("files", file)
//       })

//       console.log(`📤 Uploading ${files.length} files to ${API_BASE_URL}/upload`)

//       // Create a new XMLHttpRequest to track progress
//       const xhr = new XMLHttpRequest()

//       // Track upload progress
//       xhr.upload.addEventListener("progress", (event) => {
//         if (event.lengthComputable) {
//           const progress = Math.round((event.loaded / event.total) * 100)
//           console.log(`📊 Upload progress: ${progress}% (${event.loaded}/${event.total} bytes)`)

//           // Update progress state directly
//           setUploadProgress(progress)
//         }
//       })

//       xhr.onloadstart = () => {
//         console.log("🚀 Upload started, setting progress to 0%")
//         setUploadProgress(0)
//       }

//       xhr.onload = () => {
//         if (xhr.status >= 200 && xhr.status < 300) {
//           try {
//             const response = JSON.parse(xhr.responseText)
//             console.log(`✅ Upload successful:`, response)

//             if (Array.isArray(response.data)) {
//               resolve(response.data.map((file: any) => ({ id: file.id })))
//             } else {
//               console.error("Unexpected upload response:", response)
//               reject(new Error("Failed to upload files: Unexpected server response"))
//             }
//           } catch (error) {
//             console.error("Error parsing response:", error)
//             reject(new Error("Invalid server response"))
//           }
//         } else {
//           let errorMessage = `Upload failed: ${xhr.status} ${xhr.statusText}`

//           if (xhr.status === 413) {
//             errorMessage = "Files are too large for the server. Please try smaller files or contact support."
//           } else if (xhr.status === 0) {
//             errorMessage = "Network error: Cannot connect to upload server. Please check your connection."
//           }

//           reject(new Error(errorMessage))
//         }
//       }

//       xhr.onerror = () => {
//         reject(new Error("Network error: Cannot connect to upload server"))
//       }

//       xhr.open("POST", `${API_BASE_URL}/upload`)
//       xhr.send(formData)
//     })
//   }

//   // Handle form submission
//   const handleSubmit = async () => {
//     setSubmissionError(null)
//     setUserFriendlyError(null)
//     setFileUploadError(null)
//     setUploadProgress(0) // Reset progress to 0 at the beginning

//     if (!validateForm()) {
//       return
//     }

//     if (!terms) {
//       setUserFriendlyError("You must agree to the terms and conditions.")
//       return
//     }

//     setIsSubmitting(true)
//     setError(null)

//     try {
//       // First, upload files if any are selected
//       let finalUploadedFiles: { id: string }[] = []

//       if (selectedFiles.length > 0) {
//         try {
//           setUserFriendlyError("Uploading files. This may take a few moments...")
//           setIsUploading(true) // Set uploading state to true
//           setUploadProgress(0) // Ensure progress starts at 0
//           console.log("🔄 Reset upload progress to 0% before starting upload")

//           // Small delay to ensure the UI updates with 0% before starting
//           await new Promise((resolve) => setTimeout(resolve, 50))

//           finalUploadedFiles = await uploadFiles(selectedFiles)

//           if (!finalUploadedFiles.length && selectedFiles.length > 0) {
//             throw new Error("No files were uploaded successfully")
//           }
//         } catch (error) {
//           console.error("File upload error:", error)
//           setUserFriendlyError(error instanceof Error ? error.message : "Failed to upload files")
//           setIsSubmitting(false)
//           setIsUploading(false) // Reset uploading state
//           return
//         } finally {
//           setIsUploading(false) // Reset uploading state
//         }
//       }

//       // Collect specifications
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

//       // Prepare the RFQ submission data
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
//         files: finalUploadedFiles, // Use the uploaded file data
//         newsletter: rfq.newsletter,
//       }

//       console.log(`📤 Submitting RFQ to ${API_BASE_URL}/rfq`)

//       // Submit the RFQ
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

//         // Send notification (optional)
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
//             // Silently ignore notification errors
//           })
//         } catch (notificationError) {
//           // Silently ignore notification errors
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
//         if (error.message.includes("Cannot connect")) {
//           errorMessage = `Cannot connect to server. Please check if the server is running at ${API_BASE_URL}`
//         } else if (error.message.includes("413")) {
//           errorMessage = "The request is too large. Please try submitting with fewer files or contact support."
//         } else if (error.message.includes("CORS")) {
//           errorMessage = "Cross-origin request blocked. Please try again later or contact support."
//         } else {
//           errorMessage = error.message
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

//           <div className="mt-3">
//             {spec.subSpecifications?.map((subSpec) => (
//               <div key={subSpec.id} className="bg-gray-50 p-3 rounded-md mb-2">
//                 <Label htmlFor={`spec-${subSpec.id}`} className="font-medium text-sm mb-2 block">
//                   {subSpec.name}
//                   {subSpec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                 </Label>
//                 {renderSpecificationInput(subSpec)}
//               </div>
//             ))}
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

//   return (
//     <PublicLayout>
//       <div className="min-h-screen mt-24">
//         <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
//           <div>
//             <section className="w-full max-w-[1300px] mx-auto rounded-lg shadow-xl overflow-hidden mt-10 border border-gray-200">
//               <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6 text-black">
//                 <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0">Request for Quote</h1>
//                 <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
//                   <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
//                     <Phone className="h-4 w-4 mr-2" />
//                     <span className="text-sm">(408) 943-8760</span>
//                   </div>
//                   <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
//                     <Mail className="h-4 w-4 mr-2" />
//                     <a href="mailto:sales@networkpcb.com" className="hover:underline text-sm">
//                       sales@networkpcb.com
//                     </a>
//                   </div>
//                 </div>
//               </div>

//               {!isSubmitted ? (
//                 <div className="p-4 sm:p-6">
//                   <Card className="w-full p-2 sm:p-6 shadow-md border-t-green-700 border-t-2">
//                     <CardContent className="p-4 sm:p-6">
//                       {/* Development Mode Indicator */}
//                       {process.env.NODE_ENV === "development" && (
//                         <div className="mb-4 p-3 bg-blue-100 border border-blue-300 rounded-md">
//                           <p className="text-sm text-blue-800">
//                             🔧 <strong>Development Mode:</strong> Using local server at {API_BASE_URL}
//                           </p>
//                         </div>
//                       )}

//                       <form
//                         onSubmit={(e) => {
//                           e.preventDefault()
//                           handleSubmit()
//                         }}
//                         className="space-y-6"
//                       >
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                           <div className="space-y-2">
//                             <Label htmlFor="name">
//                               Name <span className="text-red-600 ml-1 text-base">*</span>
//                             </Label>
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
//                             <Label htmlFor="email">
//                               Email <span className="text-red-600 ml-1 text-base">*</span>
//                             </Label>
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
//                             <Label htmlFor="mobile">Contact Number</Label>
//                             <Input
//                               id="mobile"
//                               name="mobile"
//                               type="tel"
//                               placeholder="Enter your contact number"
//                               onChange={handleInputChange}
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
//                           <Label className="font-medium">Service Type (Check all that apply)</Label>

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
//                               <AccordionTrigger className="font-medium">
//                                 Add Board Specifications (optional)
//                               </AccordionTrigger>
//                               <AccordionContent>
//                                 {rfq.rfqSpecifications.length > 0 ? (
//                                   <div className="space-y-6">
//                                     {/* Section 1: All Non-Checkbox Specifications */}
//                                     <div className="">
//                                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                         {renderAllSpecifications(
//                                           sortSpecifications(
//                                             rfq.rfqSpecifications.filter(
//                                               (spec) => !spec.parentId && spec.type !== "CHECKBOX",
//                                             ),
//                                           ),
//                                         )}
//                                       </div>
//                                     </div>

//                                     {/* Section 2: All Checkbox Specifications */}
//                                     <div className="">
//                                       <h3 className="text-sm font-medium mb-3">Additional Options</h3>
//                                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                         {sortSpecifications(
//                                           rfq.rfqSpecifications.filter(
//                                             (spec) => !spec.parentId && spec.type === "CHECKBOX",
//                                           ),
//                                         ).map((spec) => renderSpecification(spec))}
//                                       </div>
//                                     </div>
//                                   </div>
//                                 ) : (
//                                   <p className="text-gray-500 py-2">No specifications available</p>
//                                 )}
//                               </AccordionContent>
//                             </AccordionItem>
//                           </Accordion>
//                         </div>

//                         <div className="space-y-2">
//                           <Label htmlFor="description">Description</Label>
//                           <Textarea
//                             id="description"
//                             name="description"
//                             placeholder="Enter description "
//                             rows={4}
//                             onChange={handleInputChange}
//                           />
//                         </div>

//                         <FileUpload
//                           selectedFiles={selectedFiles}
//                           setSelectedFiles={setSelectedFiles}
//                           onFilesUploaded={handleFilesUploaded}
//                           isUploading={isUploading}
//                           setIsUploading={setIsUploading}
//                           uploadProgress={uploadProgress}
//                           setUploadProgress={setUploadProgress}
//                           fileUploadError={fileUploadError}
//                           setFileUploadError={setFileUploadError}
//                           userFriendlyError={userFriendlyError}
//                           setUserFriendlyError={setUserFriendlyError}
//                         />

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

//                         {userFriendlyError &&
//                           !userFriendlyError.startsWith("Uploading") &&
//                           !userFriendlyError.startsWith("Preparing") &&
//                           !userFriendlyError.startsWith("Retrying") && (
//                             <div
//                               className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
//                               role="alert"
//                             >
//                               <strong className="font-bold">Error: </strong>
//                               <span className="block sm:inline">{userFriendlyError}</span>
//                             </div>
//                           )}

//                         {submissionError && <div className="text-red-500 text-sm mb-4">{submissionError}</div>}

//                         <div className="flex justify-center sm:justify-end">
//                           <Button
//                             type="submit"
//                             className="w-full sm:w-auto px-8 bg-black text-white"
//                             disabled={isSubmitting}
//                           >
//                             {isSubmitting ? "Submitting..." : "Submit RFQ"}
//                           </Button>
//                         </div>
//                       </form>
//                     </CardContent>
//                   </Card>
//                 </div>
//               ) : (
//                 <div className="p-8 max-w-md mx-auto">
//                   <div className="bg-white rounded-lg shadow-xl p-6 border-t-4 border-t-green-500">
//                     <div className="flex flex-col items-center text-center">
//                       <div className="rounded-full bg-green-100 p-3 mb-4">
//                         <CheckCircle className="text-green-500 h-12 w-12" />
//                       </div>
//                       <h2 className="text-2xl font-bold text-green-700 mb-2">Request Submitted Successfully!</h2>
//                       <p className="text-gray-600 mb-6">
//                         Thank you for your RFQ submission. Our team will review your request and get back to you
//                         shortly.
//                       </p>

//                       <div className="bg-gray-50 w-full p-4 rounded-md mb-6 border border-gray-200">
//                         <div className="text-left">
//                           <p className="text-sm text-gray-500 mb-1">Reference Number:</p>
//                           <p className="font-medium">{rfq.id || "RFQ-" + new Date().getTime()}</p>

//                           <p className="text-sm text-gray-500 mt-3 mb-1">Submitted On:</p>
//                           <p className="font-medium">{new Date().toLocaleString()}</p>
//                         </div>
//                       </div>

//                       <div className="flex flex-col sm:flex-row gap-4 w-full">
//                         <Button onClick={() => resetForm()} variant="outline" className="flex-1">
//                           Submit Another Request
//                         </Button>
//                         <Button onClick={() => router.push("/")} className="flex-1 bg-green-600 hover:bg-green-700">
//                           Return to Home
//                         </Button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </section>
//           </div>
//         </div>
//       </div>
//     </PublicLayout>
//   )
// }














// "use client"

// import type React from "react"
// import { useState, useEffect } from "react"
// import { useRouter } from "next/navigation"
// import { Phone, Mail, CheckCircle } from "lucide-react"
// import convert from "convert-units"

// import { Card, CardContent } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Label } from "@/components/ui/label"
// import { Button } from "@/components/ui/button"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
// import PublicLayout from "@/components/layout/PublicLayout"
// import FileUpload from "@/components/request-form/file-upload"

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
//   const [availableUnits, setAvailableUnits] = useState<string[]>(["MM", "CM", "INCH"])

//   const [customInputStates, setCustomInputStates] = useState<
//     Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }>
//   >({})
//   const [initialSpecifications, setInitialSpecifications] = useState<RFQSpecification[]>([])
//   const [fileUploadError, setFileUploadError] = useState<string | null>(null)
//   const [uploadedFileIds, setUploadedFileIds] = useState<{ id: string }[]>([])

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
//     setFileUploadError(null)
//     setUploadedFileIds([])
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

//   // Handle files uploaded callback
//   const handleFilesUploaded = (uploadedFiles: { id: string }[]) => {
//     setUploadedFileIds(uploadedFiles)
//   }

//   // Function to upload files
//   const uploadFiles = async (files: File[]): Promise<{ id: string }[]> => {
//     const formData = new FormData()
//     files.forEach((file) => {
//       formData.append("files", file)
//     })

//     try {
//       const response = await fetchAPI("/upload", {
//         method: "POST",
//         body: formData,
//       })

//       if (Array.isArray(response.data)) {
//         return response.data.map((file: any) => ({ id: file.id }))
//       } else {
//         console.error("Unexpected upload response:", response)
//         throw new Error("Failed to upload files: Unexpected server response")
//       }
//     } catch (error) {
//       console.error("File upload failed:", error)
//       throw new Error("Failed to upload files: " + (error instanceof Error ? error.message : String(error)))
//     }
//   }

//   // Handle form submission
//   const handleSubmit = async () => {
//     setSubmissionError(null)
//     setUserFriendlyError(null)
//     setFileUploadError(null)

//     if (!validateForm()) {
//       return
//     }

//     if (!terms) {
//       setUserFriendlyError("You must agree to the terms and conditions.")
//       return
//     }

//     setIsSubmitting(true)
//     setError(null)

//     try {
//       // First, upload files if any are selected
//       let finalUploadedFiles: { id: string }[] = []

//       if (selectedFiles.length > 0) {
//         try {
//           setUserFriendlyError("Uploading files. This may take a few moments...")
//           finalUploadedFiles = await uploadFiles(selectedFiles)

//           if (!finalUploadedFiles.length && selectedFiles.length > 0) {
//             throw new Error("No files were uploaded successfully")
//           }
//         } catch (error) {
//           console.error("File upload error:", error)
//           setUserFriendlyError(error instanceof Error ? error.message : "Failed to upload files")
//           setIsSubmitting(false)
//           return
//         }
//       }

//       // Collect specifications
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

//       // Prepare the RFQ submission data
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
//         files: finalUploadedFiles, // Use the uploaded file data
//         newsletter: rfq.newsletter,
//       }

//       // Submit the RFQ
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

//         // Send notification (optional)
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
//             // Silently ignore notification errors
//           })
//         } catch (notificationError) {
//           // Silently ignore notification errors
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
//         } else {
//           errorMessage = error.message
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

//           <div className="mt-3">
//             {spec.subSpecifications?.map((subSpec) => (
//               <div key={subSpec.id} className="bg-gray-50 p-3 rounded-md mb-2">
//                 <Label htmlFor={`spec-${subSpec.id}`} className="font-medium text-sm mb-2 block">
//                   {subSpec.name}
//                   {subSpec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                 </Label>
//                 {renderSpecificationInput(subSpec)}
//               </div>
//             ))}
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

//   return (
//     <PublicLayout>
//       <div className="min-h-screen mt-24">
//         <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
//           <div>
//             <section className="w-full max-w-[1300px] mx-auto rounded-lg shadow-xl overflow-hidden mt-10 border border-gray-200">
//               <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6 text-black">
//                 <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0">Request for Quote</h1>
//                 <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
//                   <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
//                     <Phone className="h-4 w-4 mr-2" />
//                     <span className="text-sm">(408) 943-8760</span>
//                   </div>
//                   <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
//                     <Mail className="h-4 w-4 mr-2" />
//                     <a href="mailto:sales@networkpcb.com" className="hover:underline text-sm">
//                       sales@networkpcb.com
//                     </a>
//                   </div>
//                 </div>
//               </div>

//               {!isSubmitted ? (
//                 <div className="p-4 sm:p-6">
//                   <Card className="w-full p-2 sm:p-6 shadow-md border-t-green-700 border-t-2">
//                     <CardContent className="p-4 sm:p-6">
//                       <form
//                         onSubmit={(e) => {
//                           e.preventDefault()
//                           handleSubmit()
//                         }}
//                         className="space-y-6"
//                       >
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                           <div className="space-y-2">
//                             <Label htmlFor="name">
//                               Name <span className="text-red-600 ml-1 text-base">*</span>
//                             </Label>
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
//                             <Label htmlFor="email">
//                               Email <span className="text-red-600 ml-1 text-base">*</span>
//                             </Label>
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
//                             <Label htmlFor="mobile">Contact Number</Label>
//                             <Input
//                               id="mobile"
//                               name="mobile"
//                               type="tel"
//                               placeholder="Enter your contact number"
//                               onChange={handleInputChange}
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
//                           <Label className="font-medium">Service Type (Check all that apply)</Label>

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
//                               <AccordionTrigger className="font-medium">
//                                 Add Board Specifications (optional)
//                               </AccordionTrigger>
//                               <AccordionContent>
//                                 {rfq.rfqSpecifications.length > 0 ? (
//                                   <div className="space-y-6">
//                                     {/* Section 1: All Non-Checkbox Specifications */}
//                                     <div className="">
//                                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                         {renderAllSpecifications(
//                                           sortSpecifications(
//                                             rfq.rfqSpecifications.filter(
//                                               (spec) => !spec.parentId && spec.type !== "CHECKBOX",
//                                             ),
//                                           ),
//                                         )}
//                                       </div>
//                                     </div>

//                                     {/* Section 2: All Checkbox Specifications */}
//                                     <div className="">
//                                       <h3 className="text-sm font-medium mb-3">Additional Options</h3>
//                                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                         {sortSpecifications(
//                                           rfq.rfqSpecifications.filter(
//                                             (spec) => !spec.parentId && spec.type === "CHECKBOX",
//                                           ),
//                                         ).map((spec) => renderSpecification(spec))}
//                                       </div>
//                                     </div>
//                                   </div>
//                                 ) : (
//                                   <p className="text-gray-500 py-2">No specifications available</p>
//                                 )}
//                               </AccordionContent>
//                             </AccordionItem>
//                           </Accordion>
//                         </div>

//                         <div className="space-y-2">
//                           <Label htmlFor="description">Description</Label>
//                           <Textarea
//                             id="description"
//                             name="description"
//                             placeholder="Enter description "
//                             rows={4}
//                             onChange={handleInputChange}
//                           />
//                         </div>

//                         <FileUpload
//                           selectedFiles={selectedFiles}
//                           setSelectedFiles={setSelectedFiles}
//                           onFilesUploaded={handleFilesUploaded}
//                           isUploading={isUploading}
//                           setIsUploading={setIsUploading}
//                           uploadProgress={uploadProgress}
//                           setUploadProgress={setUploadProgress}
//                           fileUploadError={fileUploadError}
//                           setFileUploadError={setFileUploadError}
//                           userFriendlyError={userFriendlyError}
//                           setUserFriendlyError={setUserFriendlyError}
//                         />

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

//                         {userFriendlyError &&
//                           !userFriendlyError.startsWith("Uploading") &&
//                           !userFriendlyError.startsWith("Preparing") &&
//                           !userFriendlyError.startsWith("Retrying") && (
//                             <div
//                               className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
//                               role="alert"
//                             >
//                               <strong className="font-bold">Error: </strong>
//                               <span className="block sm:inline">{userFriendlyError}</span>
//                             </div>
//                           )}

//                         {submissionError && <div className="text-red-500 text-sm mb-4">{submissionError}</div>}

//                         <div className="flex justify-center sm:justify-end">
//                           <Button
//                             type="submit"
//                             className="w-full sm:w-auto px-8 bg-black text-white"
//                             disabled={isSubmitting}
//                           >
//                             {isSubmitting ? "Submitting..." : "Submit RFQ"}
//                           </Button>
//                         </div>
//                       </form>
//                     </CardContent>
//                   </Card>
//                 </div>
//               ) : (
//                 <div className="p-8 max-w-md mx-auto">
//                   <div className="bg-white rounded-lg shadow-xl p-6 border-t-4 border-t-green-500">
//                     <div className="flex flex-col items-center text-center">
//                       <div className="rounded-full bg-green-100 p-3 mb-4">
//                         <CheckCircle className="text-green-500 h-12 w-12" />
//                       </div>
//                       <h2 className="text-2xl font-bold text-green-700 mb-2">Request Submitted Successfully!</h2>
//                       <p className="text-gray-600 mb-6">
//                         Thank you for your RFQ submission. Our team will review your request and get back to you
//                         shortly.
//                       </p>

//                       <div className="bg-gray-50 w-full p-4 rounded-md mb-6 border border-gray-200">
//                         <div className="text-left">
//                           <p className="text-sm text-gray-500 mb-1">Reference Number:</p>
//                           <p className="font-medium">{rfq.id || "RFQ-" + new Date().getTime()}</p>

//                           <p className="text-sm text-gray-500 mt-3 mb-1">Submitted On:</p>
//                           <p className="font-medium">{new Date().toLocaleString()}</p>
//                         </div>
//                       </div>

//                       <div className="flex flex-col sm:flex-row gap-4 w-full">
//                         <Button onClick={() => resetForm()} variant="outline" className="flex-1">
//                           Submit Another Request
//                         </Button>
//                         <Button onClick={() => router.push("/")} className="flex-1 bg-green-600 hover:bg-green-700">
//                           Return to Home
//                         </Button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </section>
//           </div>
//         </div>
//       </div>
//     </PublicLayout>
//   )
// }





















// "use client"

// import type React from "react"
// import { useState, useEffect } from "react"
// import { useRouter } from "next/navigation"
// import { Phone, Mail, CheckCircle } from "lucide-react"
// import convert from "convert-units"

// import { Card, CardContent } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Label } from "@/components/ui/label"
// import { Button } from "@/components/ui/button"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
// import PublicLayout from "@/components/layout/PublicLayout"
// import FileUpload from "@/components/request-form/file-upload"

// // UPDATED: Use local development server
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
//   const [availableUnits, setAvailableUnits] = useState<string[]>(["MM", "CM", "INCH"])

//   const [customInputStates, setCustomInputStates] = useState<
//     Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }>
//   >({})
//   const [initialSpecifications, setInitialSpecifications] = useState<RFQSpecification[]>([])
//   const [fileUploadError, setFileUploadError] = useState<string | null>(null)
//   const [uploadedFileIds, setUploadedFileIds] = useState<{ id: string }[]>([])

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
//     setFileUploadError(null)
//     setUploadedFileIds([])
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

//   // API fetch helper with better error handling
//   const fetchAPI = async (endpoint: string, options: RequestInit = {}) => {
//     try {
//       const url = `${API_BASE_URL}${endpoint}`
//       console.log(`🌐 Making API request to: ${url}`)

//       const response = await fetch(url, {
//         ...options,
//         headers: {
//           "Content-Type": "application/json",
//           ...options.headers,
//         },
//       })

//       console.log(`📡 Response status: ${response.status}`)

//       if (!response.ok) {
//         const errorText = await response.text()
//         console.error(`❌ API error: ${response.status} - ${errorText}`)
//         throw new Error(`API error (${response.status}): ${errorText}`)
//       }

//       const data = await response.json()
//       console.log(`✅ API response:`, data)
//       return data
//     } catch (error) {
//       console.error("❌ API request failed:", error)

//       if (error instanceof TypeError && error.message.includes("Failed to fetch")) {
//         throw new Error(
//           `Network error: Cannot connect to server at ${API_BASE_URL}. Please check if the server is running.`,
//         )
//       }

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
//         // Don't show error to user for optional data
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
//         // Keep default units if fetch fails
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
//         // Don't show error to user for optional data
//       }
//     }

//     fetchSpecifications()
//   }, [])

//   // Reset upload progress when component mounts
//   useEffect(() => {
//     setUploadProgress(0)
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

//   // Handle files uploaded callback
//   const handleFilesUploaded = (uploadedFiles: { id: string }[]) => {
//     setUploadedFileIds(uploadedFiles)
//   }

//   // Function to upload files with better error handling
//   const uploadFiles = async (files: File[]): Promise<{ id: string }[]> => {
//     if (files.length === 0) return []

//     // IMPORTANT: Reset progress to 0 explicitly
//     setUploadProgress(0)
//     console.log("🔄 Reset upload progress to 0%")

//     return new Promise((resolve, reject) => {
//       const formData = new FormData()
//       files.forEach((file) => {
//         formData.append("files", file)
//       })

//       console.log(`📤 Uploading ${files.length} files to ${API_BASE_URL}/upload`)

//       // Create a new XMLHttpRequest to track progress
//       const xhr = new XMLHttpRequest()

//       // Track upload progress
//       xhr.upload.addEventListener("progress", (event) => {
//         if (event.lengthComputable) {
//           const progress = Math.round((event.loaded / event.total) * 100)
//           console.log(`📊 Upload progress: ${progress}% (${event.loaded}/${event.total} bytes)`)

//           // Update progress state directly
//           setUploadProgress(progress)
//         }
//       })

//       xhr.onloadstart = () => {
//         console.log("🚀 Upload started, setting progress to 0%")
//         setUploadProgress(0)
//       }

//       xhr.onload = () => {
//         if (xhr.status >= 200 && xhr.status < 300) {
//           try {
//             const response = JSON.parse(xhr.responseText)
//             console.log(`✅ Upload successful:`, response)

//             if (Array.isArray(response.data)) {
//               resolve(response.data.map((file: any) => ({ id: file.id })))
//             } else {
//               console.error("Unexpected upload response:", response)
//               reject(new Error("Failed to upload files: Unexpected server response"))
//             }
//           } catch (error) {
//             console.error("Error parsing response:", error)
//             reject(new Error("Invalid server response"))
//           }
//         } else {
//           let errorMessage = `Upload failed: ${xhr.status} ${xhr.statusText}`

//           if (xhr.status === 413) {
//             errorMessage = "Files are too large for the server. Please try smaller files or contact support."
//           } else if (xhr.status === 0) {
//             errorMessage = "Network error: Cannot connect to upload server. Please check your connection."
//           }

//           reject(new Error(errorMessage))
//         }
//       }

//       xhr.onerror = () => {
//         reject(new Error("Network error: Cannot connect to upload server"))
//       }

//       xhr.open("POST", `${API_BASE_URL}/upload`)
//       xhr.send(formData)
//     })
//   }

//   // Handle form submission
//   const handleSubmit = async () => {
//     setSubmissionError(null)
//     setUserFriendlyError(null)
//     setFileUploadError(null)
//     setUploadProgress(0) // Reset progress to 0 at the beginning

//     if (!validateForm()) {
//       return
//     }

//     if (!terms) {
//       setUserFriendlyError("You must agree to the terms and conditions.")
//       return
//     }

//     setIsSubmitting(true)
//     setError(null)

//     try {
//       // First, upload files if any are selected
//       let finalUploadedFiles: { id: string }[] = []

//       if (selectedFiles.length > 0) {
//         try {
//           setUserFriendlyError("Uploading files. This may take a few moments...")
//           setIsUploading(true) // Set uploading state to true
//           setUploadProgress(0) // Ensure progress starts at 0
//           console.log("🔄 Reset upload progress to 0% before starting upload")

//           // Small delay to ensure the UI updates with 0% before starting
//           await new Promise((resolve) => setTimeout(resolve, 50))

//           finalUploadedFiles = await uploadFiles(selectedFiles)

//           if (!finalUploadedFiles.length && selectedFiles.length > 0) {
//             throw new Error("No files were uploaded successfully")
//           }
//         } catch (error) {
//           console.error("File upload error:", error)
//           setUserFriendlyError(error instanceof Error ? error.message : "Failed to upload files")
//           setIsSubmitting(false)
//           setIsUploading(false) // Reset uploading state
//           return
//         } finally {
//           setIsUploading(false) // Reset uploading state
//         }
//       }

//       // Collect specifications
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

//       // Prepare the RFQ submission data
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
//         files: finalUploadedFiles, // Use the uploaded file data
//         newsletter: rfq.newsletter,
//       }

//       console.log(`📤 Submitting RFQ to ${API_BASE_URL}/rfq`)

//       // Submit the RFQ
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

//         // Send notification (optional)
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
//             // Silently ignore notification errors
//           })
//         } catch (notificationError) {
//           // Silently ignore notification errors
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
//         if (error.message.includes("Cannot connect")) {
//           errorMessage = `Cannot connect to server. Please check if the server is running at ${API_BASE_URL}`
//         } else if (error.message.includes("413")) {
//           errorMessage = "The request is too large. Please try submitting with fewer files or contact support."
//         } else if (error.message.includes("CORS")) {
//           errorMessage = "Cross-origin request blocked. Please try again later or contact support."
//         } else {
//           errorMessage = error.message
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

//           <div className="mt-3">
//             {spec.subSpecifications?.map((subSpec) => (
//               <div key={subSpec.id} className="bg-gray-50 p-3 rounded-md mb-2">
//                 <Label htmlFor={`spec-${subSpec.id}`} className="font-medium text-sm mb-2 block">
//                   {subSpec.name}
//                   {subSpec.isRequired && <span className="text-red-500 ml-1">*</span>}
//                 </Label>
//                 {renderSpecificationInput(subSpec)}
//               </div>
//             ))}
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

//   return (
//     <PublicLayout>
//       <div className="min-h-screen mt-24">
//         <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
//           <div>
//             <section className="w-full max-w-[1300px] mx-auto rounded-lg shadow-xl overflow-hidden mt-10 border border-gray-200">
//               <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6 text-black">
//                 <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0">Request for Quote</h1>
//                 <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
//                   <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
//                     <Phone className="h-4 w-4 mr-2" />
//                     <span className="text-sm">(408) 943-8760</span>
//                   </div>
//                   <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
//                     <Mail className="h-4 w-4 mr-2" />
//                     <a href="mailto:sales@networkpcb.com" className="hover:underline text-sm">
//                       sales@networkpcb.com
//                     </a>
//                   </div>
//                 </div>
//               </div>

//               {!isSubmitted ? (
//                 <div className="p-4 sm:p-6">
//                   <Card className="w-full p-2 sm:p-6 shadow-md border-t-green-700 border-t-2">
//                     <CardContent className="p-4 sm:p-6">
//                       {/* Development Mode Indicator */}
//                       {process.env.NODE_ENV === "development" && (
//                         <div className="mb-4 p-3 bg-blue-100 border border-blue-300 rounded-md">
//                           <p className="text-sm text-blue-800">
//                             🔧 <strong>Development Mode:</strong> Using local server at {API_BASE_URL}
//                           </p>
//                         </div>
//                       )}

//                       <form
//                         onSubmit={(e) => {
//                           e.preventDefault()
//                           handleSubmit()
//                         }}
//                         className="space-y-6"
//                       >
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                           <div className="space-y-2">
//                             <Label htmlFor="name">
//                               Name <span className="text-red-600 ml-1 text-base">*</span>
//                             </Label>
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
//                             <Label htmlFor="email">
//                               Email <span className="text-red-600 ml-1 text-base">*</span>
//                             </Label>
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
//                             <Label htmlFor="mobile">Contact Number</Label>
//                             <Input
//                               id="mobile"
//                               name="mobile"
//                               type="tel"
//                               placeholder="Enter your contact number"
//                               onChange={handleInputChange}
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
//                           <Label className="font-medium">Service Type (Check all that apply)</Label>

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
//                               <AccordionTrigger className="font-medium">
//                                 Add Board Specifications (optional)
//                               </AccordionTrigger>
//                               <AccordionContent>
//                                 {rfq.rfqSpecifications.length > 0 ? (
//                                   <div className="space-y-6">
//                                     {/* Section 1: All Non-Checkbox Specifications */}
//                                     <div className="">
//                                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                         {renderAllSpecifications(
//                                           sortSpecifications(
//                                             rfq.rfqSpecifications.filter(
//                                               (spec) => !spec.parentId && spec.type !== "CHECKBOX",
//                                             ),
//                                           ),
//                                         )}
//                                       </div>
//                                     </div>

//                                     {/* Section 2: All Checkbox Specifications */}
//                                     <div className="">
//                                       <h3 className="text-sm font-medium mb-3">Additional Options</h3>
//                                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                         {sortSpecifications(
//                                           rfq.rfqSpecifications.filter(
//                                             (spec) => !spec.parentId && spec.type === "CHECKBOX",
//                                           ),
//                                         ).map((spec) => renderSpecification(spec))}
//                                       </div>
//                                     </div>
//                                   </div>
//                                 ) : (
//                                   <p className="text-gray-500 py-2">No specifications available</p>
//                                 )}
//                               </AccordionContent>
//                             </AccordionItem>
//                           </Accordion>
//                         </div>

//                         <div className="space-y-2">
//                           <Label htmlFor="description">Description</Label>
//                           <Textarea
//                             id="description"
//                             name="description"
//                             placeholder="Enter description "
//                             rows={4}
//                             onChange={handleInputChange}
//                           />
//                         </div>

//                         <FileUpload
//                           selectedFiles={selectedFiles}
//                           setSelectedFiles={setSelectedFiles}
//                           onFilesUploaded={handleFilesUploaded}
//                           isUploading={isUploading}
//                           setIsUploading={setIsUploading}
//                           uploadProgress={uploadProgress}
//                           setUploadProgress={setUploadProgress}
//                           fileUploadError={fileUploadError}
//                           setFileUploadError={setFileUploadError}
//                           userFriendlyError={userFriendlyError}
//                           setUserFriendlyError={setUserFriendlyError}
//                         />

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

//                         {userFriendlyError &&
//                           !userFriendlyError.startsWith("Uploading") &&
//                           !userFriendlyError.startsWith("Preparing") &&
//                           !userFriendlyError.startsWith("Retrying") && (
//                             <div
//                               className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
//                               role="alert"
//                             >
//                               <strong className="font-bold">Error: </strong>
//                               <span className="block sm:inline">{userFriendlyError}</span>
//                             </div>
//                           )}

//                         {submissionError && <div className="text-red-500 text-sm mb-4">{submissionError}</div>}

//                         <div className="flex justify-center sm:justify-end">
//                           <Button
//                             type="submit"
//                             className="w-full sm:w-auto px-8 bg-black text-white"
//                             disabled={isSubmitting}
//                           >
//                             {isSubmitting ? "Submitting..." : "Submit RFQ"}
//                           </Button>
//                         </div>
//                       </form>
//                     </CardContent>
//                   </Card>
//                 </div>
//               ) : (
//                 <div className="p-8 max-w-md mx-auto">
//                   <div className="bg-white rounded-lg shadow-xl p-6 border-t-4 border-t-green-500">
//                     <div className="flex flex-col items-center text-center">
//                       <div className="rounded-full bg-green-100 p-3 mb-4">
//                         <CheckCircle className="text-green-500 h-12 w-12" />
//                       </div>
//                       <h2 className="text-2xl font-bold text-green-700 mb-2">Request Submitted Successfully!</h2>
//                       <p className="text-gray-600 mb-6">
//                         Thank you for your RFQ submission. Our team will review your request and get back to you
//                         shortly.
//                       </p>

//                       <div className="bg-gray-50 w-full p-4 rounded-md mb-6 border border-gray-200">
//                         <div className="text-left">
//                           <p className="text-sm text-gray-500 mb-1">Reference Number:</p>
//                           <p className="font-medium">{rfq.id || "RFQ-" + new Date().getTime()}</p>

//                           <p className="text-sm text-gray-500 mt-3 mb-1">Submitted On:</p>
//                           <p className="font-medium">{new Date().toLocaleString()}</p>
//                         </div>
//                       </div>

//                       <div className="flex flex-col sm:flex-row gap-4 w-full">
//                         <Button onClick={() => resetForm()} variant="outline" className="flex-1">
//                           Submit Another Request
//                         </Button>
//                         <Button onClick={() => router.push("/")} className="flex-1 bg-green-600 hover:bg-green-700">
//                           Return to Home
//                         </Button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </section>
//           </div>
//         </div>
//       </div>
//     </PublicLayout>
//   )
// }
















"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Phone, Mail, CheckCircle } from "lucide-react"
import convert from "convert-units"

import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import PublicLayout from "@/components/layout/PublicLayout"
import FileUpload from "@/components/request-form/file-upload"

// UPDATED: Use local development server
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
  const [availableUnits, setAvailableUnits] = useState<string[]>(["MM", "CM", "INCH"])

  const [customInputStates, setCustomInputStates] = useState<
    Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }>
  >({})
  const [initialSpecifications, setInitialSpecifications] = useState<RFQSpecification[]>([])
  const [fileUploadError, setFileUploadError] = useState<string | null>(null)
  const [uploadedFileIds, setUploadedFileIds] = useState<{ id: string }[]>([])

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
    setFileUploadError(null)
    setUploadedFileIds([])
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

  // API fetch helper with better error handling
  const fetchAPI = async (endpoint: string, options: RequestInit = {}) => {
    try {
      const url = `${API_BASE_URL}${endpoint}`
      console.log(`🌐 Making API request to: ${url}`)

      const response = await fetch(url, {
        ...options,
        headers: {
          "Content-Type": "application/json",
          ...options.headers,
        },
      })

      console.log(`📡 Response status: ${response.status}`)

      if (!response.ok) {
        const errorText = await response.text()
        console.error(`❌ API error: ${response.status} - ${errorText}`)
        throw new Error(`API error (${response.status}): ${errorText}`)
      }

      const data = await response.json()
      console.log(`✅ API response:`, data)
      return data
    } catch (error) {
      console.error("❌ API request failed:", error)

      if (error instanceof TypeError && error.message.includes("Failed to fetch")) {
        throw new Error(
          `Network error: Cannot connect to server at ${API_BASE_URL}. Please check if the server is running.`,
        )
      }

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
        // Don't show error to user for optional data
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
        // Keep default units if fetch fails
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
        // Don't show error to user for optional data
      }
    }

    fetchSpecifications()
  }, [])

  // Reset upload progress when component mounts
  useEffect(() => {
    setUploadProgress(0)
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

  // Handle files uploaded callback
  const handleFilesUploaded = (uploadedFiles: { id: string }[]) => {
    setUploadedFileIds(uploadedFiles)
  }

  // Function to upload files with better error handling
  const uploadFiles = async (files: File[]): Promise<{ id: string }[]> => {
    if (files.length === 0) return []

    // IMPORTANT: Reset progress to 0 explicitly
    setUploadProgress(0)
    console.log("🔄 Reset upload progress to 0%")

    return new Promise((resolve, reject) => {
      const formData = new FormData()
      files.forEach((file) => {
        formData.append("files", file)
      })

      console.log(`📤 Uploading ${files.length} files to ${API_BASE_URL}/upload`)

      // Create a new XMLHttpRequest to track progress
      const xhr = new XMLHttpRequest()

      // Track upload progress
      xhr.upload.addEventListener("progress", (event) => {
        if (event.lengthComputable) {
          const progress = Math.round((event.loaded / event.total) * 100)
          console.log(`📊 Upload progress: ${progress}% (${event.loaded}/${event.total} bytes)`)

          // Update progress state directly
          setUploadProgress(progress)
        }
      })

      xhr.onloadstart = () => {
        console.log("🚀 Upload started, setting progress to 0%")
        setUploadProgress(0)
      }

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            const response = JSON.parse(xhr.responseText)
            console.log(`✅ Upload successful:`, response)

            if (Array.isArray(response.data)) {
              resolve(response.data.map((file: any) => ({ id: file.id })))
            } else {
              console.error("Unexpected upload response:", response)
              reject(new Error("Failed to upload files: Unexpected server response"))
            }
          } catch (error) {
            console.error("Error parsing response:", error)
            reject(new Error("Invalid server response"))
          }
        } else {
          let errorMessage = `Upload failed: ${xhr.status} ${xhr.statusText}`

          if (xhr.status === 413) {
            errorMessage = "Files are too large for the server. Please try smaller files or contact support."
          } else if (xhr.status === 0) {
            errorMessage = "Network error: Cannot connect to upload server. Please check your connection."
          }

          reject(new Error(errorMessage))
        }
      }

      xhr.onerror = () => {
        reject(new Error("Network error: Cannot connect to upload server"))
      }

      xhr.open("POST", `${API_BASE_URL}/upload`)
      xhr.send(formData)
    })
  }

  // Handle form submission
  const handleSubmit = async () => {
    setSubmissionError(null)
    setUserFriendlyError(null)
    setFileUploadError(null)
    setUploadProgress(0) // Reset progress to 0 at the beginning

    if (!validateForm()) {
      return
    }

    if (!terms) {
      setUserFriendlyError("You must agree to the terms and conditions.")
      return
    }

    setIsSubmitting(true)
    setError(null)

    try {
      // First, upload files if any are selected
      let finalUploadedFiles: { id: string }[] = []

      if (selectedFiles.length > 0) {
        try {
          setUserFriendlyError("Uploading files. This may take a few moments...")
          setIsUploading(true) // Set uploading state to true
          setUploadProgress(0) // Ensure progress starts at 0
          console.log("🔄 Reset upload progress to 0% before starting upload")

          // Small delay to ensure the UI updates with 0% before starting
          await new Promise((resolve) => setTimeout(resolve, 50))

          finalUploadedFiles = await uploadFiles(selectedFiles)

          if (!finalUploadedFiles.length && selectedFiles.length > 0) {
            throw new Error("No files were uploaded successfully")
          }
        } catch (error) {
          console.error("File upload error:", error)
          setUserFriendlyError(error instanceof Error ? error.message : "Failed to upload files")
          setIsSubmitting(false)
          setIsUploading(false) // Reset uploading state
          return
        } finally {
          setIsUploading(false) // Reset uploading state
        }
      }

      // Collect specifications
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

      // Prepare the RFQ submission data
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
        files: finalUploadedFiles, // Use the uploaded file data
        newsletter: rfq.newsletter,
      }

      console.log(`📤 Submitting RFQ to ${API_BASE_URL}/rfq`)

      // Submit the RFQ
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

        // Send notification (optional)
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
            // Silently ignore notification errors
          })
        } catch (notificationError) {
          // Silently ignore notification errors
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
        if (error.message.includes("Cannot connect")) {
          errorMessage = `Cannot connect to server. Please check if the server is running at ${API_BASE_URL}`
        } else if (error.message.includes("413")) {
          errorMessage = "The request is too large. Please try submitting with fewer files or contact support."
        } else if (error.message.includes("CORS")) {
          errorMessage = "Cross-origin request blocked. Please try again later or contact support."
        } else {
          errorMessage = error.message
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

  return (
    // <PublicLayout>
    <>
      <div className="min-h-screen mt-24">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
          <div>
            <section className="w-full max-w-[1300px] mx-auto rounded-lg shadow-xl overflow-hidden mt-10 border border-gray-200">
              <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6 text-black">
                <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0">Request for Quote</h1>
                <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
                  <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
                    <Phone className="h-4 w-4 mr-2" />
                    <span className="text-sm">(408) 943-8760</span>
                  </div>
                  <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
                    <Mail className="h-4 w-4 mr-2" />
                    <a href="mailto:sales@networkpcb.com" className="hover:underline text-sm">
                      sales@networkpcb.com
                    </a>
                  </div>
                </div>
              </div>

              {!isSubmitted ? (
                <div className="p-4 sm:p-6">
                  <Card className="w-full p-2 sm:p-6 shadow-md border-t-green-700 border-t-2">
                    <CardContent className="p-4 sm:p-6">
                      {/* Development Mode Indicator */}
                      {process.env.NODE_ENV === "development" && (
                        <div className="mb-4 p-3 bg-blue-100 border border-blue-300 rounded-md">
                          <p className="text-sm text-blue-800">
                            🔧 <strong>Development Mode:</strong> Using local server at {API_BASE_URL}
                          </p>
                        </div>
                      )}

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

                        <FileUpload
                          selectedFiles={selectedFiles}
                          setSelectedFiles={setSelectedFiles}
                          onFilesUploaded={handleFilesUploaded}
                          isUploading={isUploading}
                          setIsUploading={setIsUploading}
                          uploadProgress={uploadProgress}
                          setUploadProgress={setUploadProgress}
                          fileUploadError={fileUploadError}
                          setFileUploadError={setFileUploadError}
                          userFriendlyError={userFriendlyError}
                          setUserFriendlyError={setUserFriendlyError}
                        />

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

                        {userFriendlyError &&
                          !userFriendlyError.startsWith("Uploading") &&
                          !userFriendlyError.startsWith("Preparing") &&
                          !userFriendlyError.startsWith("Retrying") && (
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
                        <Button onClick={() => router.push("/")} className="flex-1 bg-green-600 hover:bg-green-700">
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
    {/* </PublicLayout> */}
    </>
  )
}

