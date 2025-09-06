
// "use client"

// import { useState, useEffect } from "react"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Button } from "@/components/ui/button"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { useToast } from "@/app/hooks/use-toast"
// import { Trash2, Plus, ArrowLeft, AlertCircle, Loader2, Info } from "lucide-react"
// import { useRouter } from "next/navigation"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,
//   DialogFooter,
// } from "@/components/ui/dialog"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { ScrollArea } from "@/components/ui/scroll-area"

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function AddSpecificationPage() {
//   const router = useRouter()
//   const { toast } = useToast()
//   const [specGroups, setSpecGroups] = useState<Array<{ id: string; name: string }>>([])
//   const [availableUnits, setAvailableUnits] = useState<string[]>([])
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [formError, setFormError] = useState<string | null>(null)

//   const [showDuplicateModal, setShowDuplicateModal] = useState(false)
//   const [duplicateSpecName, setDuplicateSpecName] = useState("")

//   // Specification state
//   const [name, setName] = useState("")
//   const [type, setType] = useState<"TEXT" | "CHECKBOX" | "DROPDOWN">("TEXT")
//   const [isRequired, setIsRequired] = useState(false)
//   const [isActive, setIsActive] = useState(true)
//   const [suggestions, setSuggestions] = useState<string[]>([])
//   const [newSuggestion, setNewSuggestion] = useState("")
//   const [allowCustom, setAllowCustom] = useState(true)
//   const [hasDimension, setHasDimension] = useState(false)
//   const [selectedUnits, setSelectedUnits] = useState<string[]>([])
//   const [priority, setPriority] = useState(0)
//   const [groupId, setGroupId] = useState("")

//   // Subspecification state
//   const [specOptions, setSpecOptions] = useState<
//     Array<{
//       name: string
//       type: "TEXT" | "CHECKBOX" | "DROPDOWN"
//       required: boolean
//       isActive: boolean
//       hasDimension?: boolean
//       allowedUnits?: string[]
//       defaultUnit?: string | null
//       suggestions?: string[]
//       allowCustom?: boolean
//     }>
//   >([])
//   const [newSubSpecName, setNewSubSpecName] = useState("")
//   const [newSubSpecType, setNewSubSpecType] = useState<"TEXT" | "CHECKBOX" | "DROPDOWN">("TEXT")
//   const [newSubSpecRequired, setNewSubSpecRequired] = useState(false)
//   const [newSubSpecActive, setNewSubSpecActive] = useState(true)
//   const [newSubSpecHasDimension, setNewSubSpecHasDimension] = useState(false)
//   const [newSubSpecSelectedUnits, setNewSubSpecSelectedUnits] = useState<string[]>([])
//   const [newSubSpecSuggestions, setNewSubSpecSuggestions] = useState<string[]>([])
//   const [newSubSpecSuggestion, setNewSubSpecSuggestion] = useState("")
//   const [newSubSpecAllowCustom, setNewSubSpecAllowCustom] = useState(true)
//   const [showSubSpecForm, setShowSubSpecForm] = useState(false)
//   const [subSpecNameError, setSubSpecNameError] = useState<string | null>(null)

//   // Fetch available units and specification groups on component mount
//   useEffect(() => {
//     const fetchUnits = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/units`)
//         if (!response.ok) throw new Error("Failed to fetch units")

//         const result = await response.json()
//         console.log("Units API response:", JSON.stringify(result, null, 2))

//         if (result.status === "success" && Array.isArray(result.data)) {
//           const units = result.data || []
//           setAvailableUnits(units)
//           if (units.length > 0) {
//             setSelectedUnits([units[0]])
//             setNewSubSpecSelectedUnits([units[0]])
//           }
//         } else {
//           console.error("Unexpected units response format:", result)
//           toast({
//             title: "Error",
//             description: "Failed to load units. Unexpected response format.",
//             variant: "destructive",
//           })
//         }
//       } catch (error) {
//         console.error("Error fetching units:", error)
//         toast({
//           title: "Error",
//           description: "Failed to load units. Please try again later.",
//           variant: "destructive",
//         })
//       }
//     }

//     const fetchSpecGroups = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/groups`)
//         if (!response.ok) throw new Error("Failed to fetch specification groups")

//         const data = await response.json()
//         setSpecGroups(data.data || [])
//       } catch (error) {
//         console.error("Error fetching specification groups:", error)
//       }
//     }

//     fetchUnits()
//     fetchSpecGroups()
//   }, [])

//   // Function to toggle a unit selection for main specification
//   const toggleUnitSelection = (unit: string) => {
//     const currentUnits = [...selectedUnits]
//     let updatedUnits: string[]

//     if (currentUnits.includes(unit)) {
//       updatedUnits = currentUnits.filter((u) => u !== unit)
//     } else {
//       updatedUnits = [...currentUnits, unit]
//     }

//     if (updatedUnits.length === 0) {
//       setHasDimension(false)
//     }

//     setSelectedUnits(updatedUnits)
//   }

//   // Function to toggle a unit selection for subspecification
//   const toggleSubSpecUnitSelection = (unit: string) => {
//     const currentUnits = [...newSubSpecSelectedUnits]
//     let updatedUnits: string[]

//     if (currentUnits.includes(unit)) {
//       updatedUnits = currentUnits.filter((u) => u !== unit)
//     } else {
//       updatedUnits = [...currentUnits, unit]
//     }

//     if (updatedUnits.length === 0) {
//       setNewSubSpecHasDimension(false)
//     }

//     setNewSubSpecSelectedUnits(updatedUnits)
//   }

//   // Handle adding a suggestion
//   function handleAddSuggestion() {
//     if (!newSuggestion.trim()) return

//     const newSuggestions = [...suggestions, newSuggestion.trim()]
//     setSuggestions(newSuggestions)
//     setNewSuggestion("")
//   }

//   // Handle adding a subspecification suggestion
//   function handleAddSubSpecSuggestion() {
//     if (!newSubSpecSuggestion.trim()) return

//     const newSubSpecSuggestionsList = [...newSubSpecSuggestions, newSubSpecSuggestion.trim()]
//     setNewSubSpecSuggestions(newSubSpecSuggestionsList)
//     setNewSubSpecSuggestion("")
//   }

//   // Handle adding a subspecification
//   const handleAddSubSpecField = () => {
//     setSubSpecNameError(null)

//     if (!newSubSpecName.trim()) {
//       setSubSpecNameError("Name cannot be empty")
//       return
//     }

//     const isDuplicate = specOptions.some(
//       (option) => option.name.toLowerCase().trim() === newSubSpecName.toLowerCase().trim(),
//     )

//     if (isDuplicate) {
//       setSubSpecNameError("This name is already used in another subspecification")
//       return
//     }

//     setSpecOptions([
//       ...specOptions,
//       {
//         name: newSubSpecName.trim(),
//         type: newSubSpecType,
//         required: newSubSpecRequired,
//         isActive: newSubSpecActive,
//         hasDimension: newSubSpecHasDimension,
//         allowedUnits: newSubSpecHasDimension ? newSubSpecSelectedUnits : [],
//         defaultUnit: null,
//         suggestions: newSubSpecType === "DROPDOWN" ? newSubSpecSuggestions : [],
//         allowCustom: newSubSpecType === "DROPDOWN" ? newSubSpecAllowCustom : false,
//       },
//     ])

//     // Reset form
//     setNewSubSpecName("")
//     setNewSubSpecType("TEXT")
//     setNewSubSpecRequired(false)
//     setNewSubSpecActive(true)
//     setNewSubSpecHasDimension(false)
//     setNewSubSpecSelectedUnits(availableUnits.length > 0 ? [availableUnits[0]] : [])
//     setNewSubSpecSuggestions([])
//     setNewSubSpecSuggestion("")
//     setNewSubSpecAllowCustom(true)
//     setShowSubSpecForm(false)
//   }

//   // Function to remove a subspecification
//   const handleRemoveSubSpecField = (index: number) => {
//     setSpecOptions(specOptions.filter((_, i) => i !== index))
//   }

//   // Format specification type display
//   const formatSpecificationType = (type: string) => {
//     return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
//   }

//   const handleAddSpecification = async () => {
//     try {
//       setFormError(null)
//       setIsSubmitting(true)

//       if (!name.trim()) {
//         setFormError("Specification name cannot be empty")
//         setIsSubmitting(false)
//         return
//       }

//       if (type === "DROPDOWN" && suggestions.length === 0) {
//         setFormError("Dropdown specifications must have at least one suggestion")
//         setIsSubmitting(false)
//         return
//       }

//       const payload: any = {
//         name: name.trim(),
//         type,
//         isRequired,
//         isActive,
//         allowCustom,
//       }

//       if (type === "DROPDOWN") {
//         payload.suggestions = suggestions
//       }

//       if (priority !== 0) {
//         payload.priority = priority
//       }

//       if (groupId) {
//         payload.serviceId = groupId
//         payload.specificationGroupId = groupId
//       }

//       if (specOptions.length > 0) {
//         payload.hasSubSpecification = true
//         payload.subSpecifications = specOptions.map((option) => ({
//           name: option.name.trim(),
//           type: option.type,
//           isRequired: option.required,
//           isActive: option.isActive,
//           hasDimension: option.hasDimension,
//           allowedUnits: option.hasDimension ? option.allowedUnits : [],
//           defaultUnit:
//             option.hasDimension && option.allowedUnits && option.allowedUnits.length > 0
//               ? option.allowedUnits[0]
//               : null,
//           suggestions: option.type === "DROPDOWN" ? option.suggestions : [],
//           allowCustom: option.type === "DROPDOWN" ? option.allowCustom : false,
//         }))
//       } else {
//         payload.hasSubSpecification = false
//       }

//       console.log("Sending payload:", JSON.stringify(payload, null, 2))

//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//         cache: "no-store",
//       })

//       let responseData
//       try {
//         responseData = await response.json()
//         console.log("API Response:", JSON.stringify(responseData, null, 2))
//       } catch (e) {
//         console.error("Error parsing response:", e)
//         responseData = { message: "Could not parse response" }
//       }

//       if (!response.ok) {
//         const errorMessage = responseData.error?.message || responseData.message || `Server error: ${response.status}`

//         if (
//           errorMessage.toLowerCase().includes("unique constraint") ||
//           errorMessage.toLowerCase().includes("already exists") ||
//           errorMessage.toLowerCase().includes("duplicate") ||
//           (errorMessage.toLowerCase().includes("specification") && errorMessage.toLowerCase().includes("exists"))
//         ) {
//           setDuplicateSpecName(name.trim())
//           setShowDuplicateModal(true)
//         } else {
//           setFormError(errorMessage)
//         }

//         setIsSubmitting(false)
//         return
//       }

//       if (hasDimension && selectedUnits.length > 0 && responseData.data && responseData.data.id) {
//         try {
//           console.log("Updating specification with dimension and unit data")

//           const updatePayload = {
//             hasDimension: true,
//             allowedUnits: selectedUnits,
//             defaultUnit: selectedUnits[0],
//             hasSubSpecification: specOptions.length > 0,
//           }

//           console.log("Update payload:", JSON.stringify(updatePayload, null, 2))

//           const updateResponse = await fetch(`${API_BASE_URL}/specifications/${responseData.data.id}`, {
//             method: "PUT",
//             headers: {
//               "Content-Type": "application/json",
//             },
//             body: JSON.stringify(updatePayload),
//             cache: "no-store",
//           })

//           const updateData = await updateResponse.json()
//           console.log("Update dimension response:", JSON.stringify(updateData, null, 2))

//           if (!updateResponse.ok) {
//             console.error("Failed to update dimension data:", updateData)
//           }
//         } catch (updateError) {
//           console.error("Error updating dimension data:", updateError)
//         }
//       } else if (specOptions.length > 0 && responseData.data && responseData.data.id) {
//         try {
//           console.log("Updating specification with hasSubSpecification flag")

//           const updateResponse = await fetch(`${API_BASE_URL}/specifications/${responseData.data.id}`, {
//             method: "PUT",
//             headers: {
//               "Content-Type": "application/json",
//             },
//             body: JSON.stringify({
//               hasSubSpecification: true,
//             }),
//             cache: "no-store",
//           })

//           const updateData = await updateResponse.json()
//           console.log("Update hasSubSpecification response:", JSON.stringify(updateData, null, 2))
//         } catch (updateError) {
//           console.error("Error updating hasSubSpecification flag:", updateError)
//         }
//       }

//       if (type === "DROPDOWN" && responseData.data && responseData.data.id && suggestions.length > 0) {
//         try {
//           console.log("Ensuring suggestions are saved correctly")

//           const updateResponse = await fetch(`${API_BASE_URL}/specifications/${responseData.data.id}`, {
//             method: "PUT",
//             headers: {
//               "Content-Type": "application/json",
//             },
//             body: JSON.stringify({
//               suggestions: suggestions,
//             }),
//             cache: "no-store",
//           })

//           const updateData = await updateResponse.json()
//           console.log("Update suggestions response:", JSON.stringify(updateData, null, 2))

//           if (responseData.data.subSpecifications && responseData.data.subSpecifications.length > 0) {
//             for (const subSpec of responseData.data.subSpecifications) {
//               if (subSpec.type === "DROPDOWN") {
//                 const matchingSubSpec = specOptions.find((option) => option.name === subSpec.name)
//                 if (matchingSubSpec && matchingSubSpec.suggestions && matchingSubSpec.suggestions.length > 0) {
//                   console.log(`Updating suggestions for subspecification ${subSpec.name}`)

//                   await fetch(`${API_BASE_URL}/specifications/${subSpec.id}`, {
//                     method: "PUT",
//                     headers: {
//                       "Content-Type": "application/json",
//                     },
//                     body: JSON.stringify({
//                       suggestions: matchingSubSpec.suggestions,
//                     }),
//                     cache: "no-store",
//                   })
//                 }
//               }
//             }
//           }
//         } catch (updateError) {
//           console.error("Error updating suggestions:", updateError)
//         }
//       }

//       toast({
//         title: "Success",
//         description: "Specification created successfully!",
//       })

//       setTimeout(() => {
//         router.push("/admin/specification")
//       }, 500)
//     } catch (error) {
//       console.error("Error adding specification:", error)
//       setFormError(error instanceof Error ? error.message : "Failed to create specification")
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   useEffect(() => {
//     console.log("Suggestions state updated:", suggestions)
//   }, [suggestions])

//   useEffect(() => {
//     console.log("SubSpec suggestions state updated:", newSubSpecSuggestions)
//   }, [newSubSpecSuggestions])

//   return (
//     <div className="container mx-auto py-4 px-4 sm:py-6 sm:px-6 lg:py-10 lg:px-8">
//       <div className="flex flex-row justify-between items-center flex-wrap sm:flex-nowrap mb-4 sm:mb-6 gap-3">
//   <h1 className="text-base sm:text-2xl lg:text-3xl font-bold">Add New Specification</h1>
//   <Button
//     onClick={() => router.push("/admin/specification")}
//     className="text-xs sm:text-sm px-3 py-1 sm:px-4 sm:py-2 h-8 sm:h-10"
//   >
//     <span className="block sm:hidden">Back</span>
//     <span className="hidden sm:flex items-center">
//       <ArrowLeft className="h-4 w-4 mr-2" />
//       Back
//     </span>
//   </Button>
// </div>


//       {formError && (
//         <Alert variant="destructive" className="mb-4 sm:mb-6">
//           <AlertCircle className="h-4 w-4" />
//           <AlertTitle>Error</AlertTitle>
//           <AlertDescription>{formError}</AlertDescription>
//         </Alert>
//       )}

//       <Card>
//         <CardHeader>
//           <CardTitle className="text-lg sm:text-xl">Specification Details</CardTitle>
//         </CardHeader>
//         <CardContent className="space-y-4 sm:space-y-6">
//           {/* Specification Details */}
//           <div className="space-y-4">
//             <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
//               <Label htmlFor="name" className="sm:text-right sm:pt-2 font-medium">
//                 Name
//               </Label>
//               <div className="sm:col-span-3">
//                 <Input
//                   id="name"
//                   value={name}
//                   onChange={(e) => {
//                     setName(e.target.value)
//                     if (formError) setFormError(null)
//                   }}
//                   placeholder="Enter specification name"
//                   className="w-full"
//                 />
//               </div>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
//               <Label htmlFor="type" className="sm:text-right sm:pt-2 font-medium">
//                 Type
//               </Label>
//               <div className="sm:col-span-3">
//                 <Select value={type} onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => setType(value)}>
//                   <SelectTrigger className="w-full">
//                     <SelectValue placeholder="Select type" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="TEXT">Text</SelectItem>
//                     <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                     <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//             </div>

//             {type === "DROPDOWN" && (
//               <>
//                 <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
//                   <Label htmlFor="suggestions" className="sm:text-right sm:pt-2 font-medium">
//                     Suggestions
//                   </Label>
//                   <div className="sm:col-span-3 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
//                     <Input
//                       id="suggestions"
//                       value={newSuggestion}
//                       onChange={(e) => setNewSuggestion(e.target.value)}
//                       placeholder="Enter a suggestion"
//                       onKeyDown={(e) => {
//                         if (e.key === "Enter") {
//                           e.preventDefault()
//                           handleAddSuggestion()
//                         }
//                       }}
//                       className="flex-1"
//                     />
//                     <Button
//                       onClick={() => {
//                         handleAddSuggestion()
//                       }}
//                       type="button"
//                       className="w-full sm:w-auto"
//                     >
//                       Add
//                     </Button>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
//                   <div className="sm:text-right">
//                     <Label className="font-medium">Current Suggestions ({suggestions.length})</Label>
//                   </div>
//                   <div className="sm:col-span-3">
//                     <ScrollArea className="h-32 sm:h-48 border rounded-md">
//                       {suggestions.length === 0 ? (
//                         <div className="p-3 text-gray-500 text-sm">No suggestions added yet</div>
//                       ) : (
//                         <ul className="divide-y">
//                           {suggestions.map((suggestion, index) => (
//                             <li
//                               key={`suggestion-${index}`}
//                               className="flex justify-between items-center p-2 hover:bg-gray-50"
//                             >
//                               <span className="truncate flex-1 mr-2">{suggestion}</span>
//                               <Button
//                                 variant="ghost"
//                                 size="sm"
//                                 onClick={() => {
//                                   const newSuggestions = suggestions.filter((_, i) => i !== index)
//                                   setSuggestions(newSuggestions)
//                                 }}
//                                 className="h-8 w-8 p-0 text-gray-500 hover:text-red-600 flex-shrink-0"
//                               >
//                                 <Trash2 className="h-4 w-4" />
//                                 <span className="sr-only">Delete</span>
//                               </Button>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </ScrollArea>
//                   </div>
//                 </div>
//               </>
//             )}

//             <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
//               <Label htmlFor="group" className="sm:text-right sm:pt-2 font-medium">
//                 Specification service
//               </Label>
//               <div className="sm:col-span-3">
//                 <Select value={groupId} onValueChange={(value) => setGroupId(value)}>
//                   <SelectTrigger className="w-full">
//                     <SelectValue placeholder="Select a service" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {specGroups && specGroups.length > 0 ? (
//                       specGroups.map((group) => (
//                         <SelectItem key={group.id} value={group.id}>
//                           {group.name}
//                         </SelectItem>
//                       ))
//                     ) : (
//                       <div className="p-2 text-muted-foreground">No groups available</div>
//                     )}
//                   </SelectContent>
//                 </Select>
//               </div>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
//               <Label htmlFor="priority" className="sm:text-right sm:pt-2 font-medium">
//                 Priority
//               </Label>
//               <div className="sm:col-span-3">
//                 <Input
//                   id="priority"
//                   type="number"
//                   value={priority}
//                   onChange={(e) => setPriority(Number.parseInt(e.target.value) || 0)}
//                   className="w-full"
//                   min="0"
//                 />
//               </div>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
//               <Label htmlFor="has-dimension" className="sm:text-right sm:pt-2 font-medium">
//                 Has Dimension
//               </Label>
//               <div className="sm:col-span-3">
//                 <Checkbox
//                   id="has-dimension"
//                   checked={hasDimension}
//                   onCheckedChange={(checked) => setHasDimension(checked as boolean)}
//                 />
//               </div>
//             </div>

//             {hasDimension && (
//               <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
//                 <Label className="sm:text-right sm:pt-2 font-medium">Units</Label>
//                 <div className="sm:col-span-3">
//                   <div className="border rounded-md p-3">
//                     <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
//                       {availableUnits.map((unit) => (
//                         <div key={unit} className="flex items-center space-x-2">
//                           <Checkbox
//                             id={`unit-${unit}`}
//                             checked={selectedUnits.includes(unit)}
//                             onCheckedChange={() => toggleUnitSelection(unit)}
//                           />
//                           <Label htmlFor={`unit-${unit}`} className="text-sm">
//                             {unit}
//                           </Label>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                   <div className="mt-2 text-sm text-muted-foreground">
//                     Selected units: {selectedUnits.join(", ") || "None"}
//                   </div>
//                 </div>
//               </div>
//             )}

//             <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
//               <Label htmlFor="isRequired" className="sm:text-right sm:pt-2 font-medium">
//                 Required
//               </Label>
//               <div className="sm:col-span-3">
//                 <Checkbox
//                   id="isRequired"
//                   checked={isRequired}
//                   onCheckedChange={(checked) => setIsRequired(checked as boolean)}
//                 />
//               </div>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
//               <Label htmlFor="isActive" className="sm:text-right sm:pt-2 font-medium">
//                 Active
//               </Label>
//               <div className="sm:col-span-3">
//                 <Checkbox
//                   id="isActive"
//                   checked={isActive}
//                   onCheckedChange={(checked) => setIsActive(checked as boolean)}
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Sub Specifications Section */}
//           <div className="space-y-4 border-t pt-4">
//             <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
//               <Label className="text-base sm:text-lg font-medium">Sub Specifications</Label>

//               <Button
//                 onClick={() => setShowSubSpecForm(!showSubSpecForm)}
//                 type="button"
//                 size="sm"
//                 variant={showSubSpecForm ? "secondary" : "default"}
//                 className="flex items-center gap-1 w-full sm:w-auto"
//               >
//                 <Plus className="h-4 w-4" />
//                 {showSubSpecForm ? "Cancel" : "Add Sub Specification"}
//               </Button>
//             </div>

//             {showSubSpecForm && (
//               <Card>
//                 <CardContent className="pt-6 space-y-4">
//                   <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
//                     <Label htmlFor="subspec-name" className="sm:text-right sm:pt-2 font-medium">
//                       Name
//                     </Label>
//                     <div className="sm:col-span-3 space-y-2">
//                       <Input
//                         id="subspec-name"
//                         value={newSubSpecName}
//                         onChange={(e) => {
//                           setNewSubSpecName(e.target.value)
//                           if (subSpecNameError) setSubSpecNameError(null)
//                         }}
//                         placeholder="e.g., Tolerance"
//                         className={`w-full ${subSpecNameError ? "border-red-500 ring-1 ring-red-500" : ""}`}
//                       />
//                       {subSpecNameError && <div className="text-red-500 text-sm font-medium">{subSpecNameError}</div>}
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
//                     <Label htmlFor="subspec-type" className="sm:text-right sm:pt-2 font-medium">
//                       Type
//                     </Label>
//                     <div className="sm:col-span-3">
//                       <Select
//                         value={newSubSpecType}
//                         onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => setNewSubSpecType(value)}
//                       >
//                         <SelectTrigger className="w-full">
//                           <SelectValue placeholder="Select type" />
//                         </SelectTrigger>
//                         <SelectContent>
//                           <SelectItem value="TEXT">Text</SelectItem>
//                           <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                           <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                         </SelectContent>
//                       </Select>
//                     </div>
//                   </div>

//                   {newSubSpecType === "DROPDOWN" && (
//                     <>
//                       <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
//                         <Label htmlFor="subspec-suggestions" className="sm:text-right sm:pt-2 font-medium">
//                           Suggestions
//                         </Label>
//                         <div className="sm:col-span-3 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
//                           <Input
//                             id="subspec-suggestions"
//                             value={newSubSpecSuggestion}
//                             onChange={(e) => setNewSubSpecSuggestion(e.target.value)}
//                             placeholder="Enter a suggestion"
//                             onKeyDown={(e) => {
//                               if (e.key === "Enter") {
//                                 e.preventDefault()
//                                 handleAddSubSpecSuggestion()
//                               }
//                             }}
//                             className="flex-1"
//                           />
//                           <Button
//                             onClick={() => {
//                               handleAddSubSpecSuggestion()
//                             }}
//                             type="button"
//                             className="w-full sm:w-auto"
//                           >
//                             Add
//                           </Button>
//                         </div>
//                       </div>

//                       <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
//                         <div className="sm:text-right">
//                           <Label className="font-medium">Current Suggestions ({newSubSpecSuggestions.length})</Label>
//                         </div>
//                         <div className="sm:col-span-3">
//                           <ScrollArea className="h-32 border rounded-md">
//                             {newSubSpecSuggestions.length === 0 ? (
//                               <div className="p-3 text-gray-500 text-sm">No suggestions added yet</div>
//                             ) : (
//                               <ul className="divide-y">
//                                 {newSubSpecSuggestions.map((suggestion, index) => (
//                                   <li
//                                     key={`subspec-suggestion-${index}`}
//                                     className="flex justify-between items-center p-2 hover:bg-gray-50"
//                                   >
//                                     <span className="truncate flex-1 mr-2">{suggestion}</span>
//                                     <Button
//                                       variant="ghost"
//                                       size="sm"
//                                       onClick={() => {
//                                         const newSubSpecSuggestionsList = newSubSpecSuggestions.filter(
//                                           (_, i) => i !== index,
//                                         )
//                                         setNewSubSpecSuggestions(newSubSpecSuggestionsList)
//                                       }}
//                                       className="h-8 w-8 p-0 text-gray-500 hover:text-red-600 flex-shrink-0"
//                                     >
//                                       <Trash2 className="h-4 w-4" />
//                                       <span className="sr-only">Delete</span>
//                                     </Button>
//                                   </li>
//                                 ))}
//                               </ul>
//                             )}
//                           </ScrollArea>
//                         </div>
//                       </div>

//                       <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
//                         <Label htmlFor="subspec-allow-custom" className="sm:text-right sm:pt-2 font-medium">
//                           Allow Custom Input
//                         </Label>
//                         <div className="sm:col-span-3 flex items-start gap-2">
//                           <Checkbox
//                             id="subspec-allow-custom"
//                             checked={newSubSpecAllowCustom}
//                             onCheckedChange={(checked) => setNewSubSpecAllowCustom(checked as boolean)}
//                           />
//                           <span className="text-sm text-muted-foreground">
//                             Allow users to enter custom values not in the suggestions list
//                           </span>
//                         </div>
//                       </div>
//                     </>
//                   )}

//                   <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
//                     <Label htmlFor="subspec-has-dimension" className="sm:text-right sm:pt-2 font-medium">
//                       Has Dimension
//                     </Label>
//                     <div className="sm:col-span-3">
//                       <Checkbox
//                         id="subspec-has-dimension"
//                         checked={newSubSpecHasDimension}
//                         onCheckedChange={(checked) => setNewSubSpecHasDimension(checked as boolean)}
//                       />
//                     </div>
//                   </div>

//                   {newSubSpecHasDimension && (
//                     <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
//                       <Label className="sm:text-right sm:pt-2 font-medium">Units</Label>
//                       <div className="sm:col-span-3">
//                         <div className="border rounded-md p-3">
//                           <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
//                             {availableUnits.map((unit) => (
//                               <div key={unit} className="flex items-center space-x-2">
//                                 <Checkbox
//                                   id={`subspec-unit-${unit}`}
//                                   checked={newSubSpecSelectedUnits.includes(unit)}
//                                   onCheckedChange={() => toggleSubSpecUnitSelection(unit)}
//                                 />
//                                 <Label htmlFor={`subspec-unit-${unit}`} className="text-sm">
//                                   {unit}
//                                 </Label>
//                               </div>
//                             ))}
//                           </div>
//                         </div>
//                         <div className="mt-2 text-sm text-muted-foreground">
//                           Selected units: {newSubSpecSelectedUnits.join(", ") || "None"}
//                         </div>
//                       </div>
//                     </div>
//                   )}

//                   <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
//                     <Label htmlFor="subspec-required" className="sm:text-right sm:pt-2 font-medium">
//                       Required
//                     </Label>
//                     <div className="sm:col-span-3">
//                       <Checkbox
//                         id="subspec-required"
//                         checked={newSubSpecRequired}
//                         onCheckedChange={(checked) => setNewSubSpecRequired(checked as boolean)}
//                       />
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
//                     <Label htmlFor="subspec-active" className="sm:text-right sm:pt-2 font-medium">
//                       Active
//                     </Label>
//                     <div className="sm:col-span-3">
//                       <Checkbox
//                         id="subspec-active"
//                         checked={newSubSpecActive}
//                         onCheckedChange={(checked) => setNewSubSpecActive(checked as boolean)}
//                       />
//                     </div>
//                   </div>

//                   <div className="flex justify-end pt-4">
//                     <Button onClick={handleAddSubSpecField} type="button" className="w-full sm:w-auto">
//                       Add Sub Specification
//                     </Button>
//                   </div>
//                 </CardContent>
//               </Card>
//             )}

//             {specOptions.length > 0 && (
//               <div className="mt-4">
//                 <Label className="block mb-2 font-medium">Current Sub Specifications</Label>
//                 <div className="border rounded-md overflow-hidden">
//                   <div className="overflow-x-auto">
//                     <table className="w-full min-w-[600px]">
//                       <thead className="bg-muted">
//                         <tr>
//                           <th className="text-left p-2 text-sm font-medium">Name</th>
//                           <th className="text-left p-2 text-sm font-medium">Type</th>
//                           <th className="text-left p-2 text-sm font-medium">Required</th>
//                           <th className="text-left p-2 text-sm font-medium">Active</th>
//                           <th className="text-left p-2 text-sm font-medium">Dimension</th>
//                           <th className="text-left p-2 text-sm font-medium">Units</th>
//                           <th className="text-right p-2 text-sm font-medium">Actions</th>
//                         </tr>
//                       </thead>
//                       <tbody className="divide-y">
//                         {specOptions.map((subSpec, index) => (
//                           <tr key={index}>
//                             <td className="p-2 text-sm">{subSpec.name}</td>
//                             <td className="p-2 text-sm">{formatSpecificationType(subSpec.type)}</td>
//                             <td className="p-2 text-sm">{subSpec.required ? "Yes" : "No"}</td>
//                             <td className="p-2 text-sm">{subSpec.isActive ? "Yes" : "No"}</td>
//                             <td className="p-2 text-sm">{subSpec.hasDimension ? "Yes" : "No"}</td>
//                             <td className="p-2 text-sm">
//                               {subSpec.hasDimension ? (
//                                 <div className="text-xs">{subSpec.allowedUnits?.join(", ") || "None"}</div>
//                               ) : (
//                                 "N/A"
//                               )}
//                             </td>
//                             <td className="p-2 text-right">
//                               <Button
//                                 onClick={() => handleRemoveSubSpecField(index)}
//                                 size="sm"
//                                 variant="ghost"
//                                 className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                               >
//                                 <Trash2 className="h-4 w-4" />
//                                 <span className="sr-only">Delete</span>
//                               </Button>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>

//           <div className="flex flex-row justify-end gap-2 pt-4 border-t">
//   <Button
//     variant="outline"
//     onClick={() => router.push("/admin/specification")}
//     disabled={isSubmitting}
//     className="w-full sm:w-auto text-xs sm:text-sm px-3 py-1 sm:px-4 sm:py-2 h-8 sm:h-10"
//   >
//     Cancel
//   </Button>
//   <Button
//     onClick={handleAddSpecification}
//     disabled={isSubmitting || !name.trim() || (type === "DROPDOWN" && suggestions.length === 0)}
//     className="min-w-[120px] w-full sm:w-auto text-xs sm:text-sm px-3 py-1 sm:px-4 sm:py-2 h-8 sm:h-10"
//   >
//     {isSubmitting ? (
//       <>
//         <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//         Saving...
//       </>
//     ) : (
//       "Save Specification"
//     )}
//   </Button>
// </div>



//         </CardContent>
//       </Card>

//       {/* Duplicate Specification Dialog */}
//       <Dialog open={showDuplicateModal} onOpenChange={setShowDuplicateModal}>
//         <DialogContent className="sm:max-w-md border-gray-200 mx-4">
//           <DialogHeader>
//             <DialogTitle className="flex items-center gap-2 text-gray-700">
//               <Info className="h-5 w-5 text-blue-500" />
//               Specification Already Exists
//             </DialogTitle>
//             <DialogDescription className="text-base text-gray-600 pt-2">
//               A specification with the name <span className="font-medium">{duplicateSpecName}</span> already exists.
//             </DialogDescription>
//           </DialogHeader>
//           <DialogFooter className="sm:justify-start">
//             <Button
//               type="button"
//               variant="outline"
//               onClick={() => setShowDuplicateModal(false)}
//               className="mt-2 sm:mt-0 w-full sm:w-auto"
//             >
//               Close
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   )
// }












"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/app/hooks/use-toast"
import { Trash2, Plus, ArrowLeft, AlertCircle, Loader2, Info } from "lucide-react"
import { useRouter } from "next/navigation"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"

const API_BASE_URL = "https://server.networkpcb.com"

export default function AddSpecificationPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [specGroups, setSpecGroups] = useState<Array<{ id: string; name: string }>>([])
  const [availableUnits, setAvailableUnits] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const [showDuplicateModal, setShowDuplicateModal] = useState(false)
  const [duplicateSpecName, setDuplicateSpecName] = useState("")

  // Specification state
  const [name, setName] = useState("")
  const [type, setType] = useState<"TEXT" | "CHECKBOX" | "DROPDOWN">("TEXT")
  const [isRequired, setIsRequired] = useState(false)
  const [isActive, setIsActive] = useState(true)
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [newSuggestion, setNewSuggestion] = useState("")
  const [allowCustom, setAllowCustom] = useState(true)
  const [hasDimension, setHasDimension] = useState(false)
  const [selectedUnits, setSelectedUnits] = useState<string[]>([])
  const [priority, setPriority] = useState(0)
  const [groupId, setGroupId] = useState("")

  // Subspecification state
  const [specOptions, setSpecOptions] = useState<
    Array<{
      name: string
      type: "TEXT" | "CHECKBOX" | "DROPDOWN"
      required: boolean
      isActive: boolean
      hasDimension?: boolean
      allowedUnits?: string[]
      defaultUnit?: string | null
      suggestions?: string[]
      allowCustom?: boolean
    }>
  >([])
  const [newSubSpecName, setNewSubSpecName] = useState("")
  const [newSubSpecType, setNewSubSpecType] = useState<"TEXT" | "CHECKBOX" | "DROPDOWN">("TEXT")
  const [newSubSpecRequired, setNewSubSpecRequired] = useState(false)
  const [newSubSpecActive, setNewSubSpecActive] = useState(true)
  const [newSubSpecHasDimension, setNewSubSpecHasDimension] = useState(false)
  const [newSubSpecSelectedUnits, setNewSubSpecSelectedUnits] = useState<string[]>([])
  const [newSubSpecSuggestions, setNewSubSpecSuggestions] = useState<string[]>([])
  const [newSubSpecSuggestion, setNewSubSpecSuggestion] = useState("")
  const [newSubSpecAllowCustom, setNewSubSpecAllowCustom] = useState(true)
  const [showSubSpecForm, setShowSubSpecForm] = useState(false)
  const [subSpecNameError, setSubSpecNameError] = useState<string | null>(null)

  // Fetch available units and specification groups on component mount
  useEffect(() => {
    const fetchUnits = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/specifications/units`)
        if (!response.ok) throw new Error("Failed to fetch units")

        const result = await response.json()
        console.log("Units API response:", JSON.stringify(result, null, 2))

        if (result.status === "success" && Array.isArray(result.data)) {
          const units = result.data || []
          setAvailableUnits(units)
          if (units.length > 0) {
            setSelectedUnits([units[0]])
            setNewSubSpecSelectedUnits([units[0]])
          }
        } else {
          console.error("Unexpected units response format:", result)
          toast({
            title: "Error",
            description: "Failed to load units. Unexpected response format.",
            variant: "destructive",
          })
        }
      } catch (error) {
        console.error("Error fetching units:", error)
        toast({
          title: "Error",
          description: "Failed to load units. Please try again later.",
          variant: "destructive",
        })
      }
    }

    const fetchServices = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/service`)
        if (!response.ok) throw new Error("Failed to fetch services")

        const data = await response.json()
        setSpecGroups(data.data || [])
      } catch (error) {
        console.error("Error fetching services:", error)
      }
    }

    fetchUnits()
    fetchServices()
  }, [])

  // Function to toggle a unit selection for main specification
  const toggleUnitSelection = (unit: string) => {
    const currentUnits = [...selectedUnits]
    let updatedUnits: string[]

    if (currentUnits.includes(unit)) {
      updatedUnits = currentUnits.filter((u) => u !== unit)
    } else {
      updatedUnits = [...currentUnits, unit]
    }

    if (updatedUnits.length === 0) {
      setHasDimension(false)
    }

    setSelectedUnits(updatedUnits)
  }

  // Function to toggle a unit selection for subspecification
  const toggleSubSpecUnitSelection = (unit: string) => {
    const currentUnits = [...newSubSpecSelectedUnits]
    let updatedUnits: string[]

    if (currentUnits.includes(unit)) {
      updatedUnits = currentUnits.filter((u) => u !== unit)
    } else {
      updatedUnits = [...currentUnits, unit]
    }

    if (updatedUnits.length === 0) {
      setNewSubSpecHasDimension(false)
    }

    setNewSubSpecSelectedUnits(updatedUnits)
  }

  // Handle adding a suggestion
  function handleAddSuggestion() {
    if (!newSuggestion.trim()) return

    const newSuggestions = [...suggestions, newSuggestion.trim()]
    setSuggestions(newSuggestions)
    setNewSuggestion("")
  }

  // Handle adding a subspecification suggestion
  function handleAddSubSpecSuggestion() {
    if (!newSubSpecSuggestion.trim()) return

    const newSubSpecSuggestionsList = [...newSubSpecSuggestions, newSubSpecSuggestion.trim()]
    setNewSubSpecSuggestions(newSubSpecSuggestionsList)
    setNewSubSpecSuggestion("")
  }

  // Handle adding a subspecification
  const handleAddSubSpecField = () => {
    setSubSpecNameError(null)

    if (!newSubSpecName.trim()) {
      setSubSpecNameError("Name cannot be empty")
      return
    }

    const isDuplicate = specOptions.some(
      (option) => option.name.toLowerCase().trim() === newSubSpecName.toLowerCase().trim(),
    )

    if (isDuplicate) {
      setSubSpecNameError("This name is already used in another subspecification")
      return
    }

    setSpecOptions([
      ...specOptions,
      {
        name: newSubSpecName.trim(),
        type: newSubSpecType,
        required: newSubSpecRequired,
        isActive: newSubSpecActive,
        hasDimension: newSubSpecHasDimension,
        allowedUnits: newSubSpecHasDimension ? newSubSpecSelectedUnits : [],
        defaultUnit: null,
        suggestions: newSubSpecType === "DROPDOWN" ? newSubSpecSuggestions : [],
        allowCustom: newSubSpecType === "DROPDOWN" ? newSubSpecAllowCustom : false,
      },
    ])

    // Reset form
    setNewSubSpecName("")
    setNewSubSpecType("TEXT")
    setNewSubSpecRequired(false)
    setNewSubSpecActive(true)
    setNewSubSpecHasDimension(false)
    setNewSubSpecSelectedUnits(availableUnits.length > 0 ? [availableUnits[0]] : [])
    setNewSubSpecSuggestions([])
    setNewSubSpecSuggestion("")
    setNewSubSpecAllowCustom(true)
    setShowSubSpecForm(false)
  }

  // Function to remove a subspecification
  const handleRemoveSubSpecField = (index: number) => {
    setSpecOptions(specOptions.filter((_, i) => i !== index))
  }

  // Format specification type display
  const formatSpecificationType = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
  }

  const handleAddSpecification = async () => {
    try {
      setFormError(null)
      setIsSubmitting(true)

      if (!name.trim()) {
        setFormError("Specification name cannot be empty")
        setIsSubmitting(false)
        return
      }

      if (type === "DROPDOWN" && suggestions.length === 0) {
        setFormError("Dropdown specifications must have at least one suggestion")
        setIsSubmitting(false)
        return
      }

      const payload: any = {
        name: name.trim(),
        type,
        isRequired,
        isActive,
        allowCustom,
      }

      if (type === "DROPDOWN") {
        payload.suggestions = suggestions
      }

      if (priority !== 0) {
        payload.priority = priority
      }

      // Fix: Ensure serviceId is properly set
      if (groupId) {
        payload.serviceId = groupId
      }

      if (specOptions.length > 0) {
        payload.hasSubSpecification = true
        payload.subSpecifications = specOptions.map((option) => ({
          name: option.name.trim(),
          type: option.type,
          isRequired: option.required,
          isActive: option.isActive,
          hasDimension: option.hasDimension,
          allowedUnits: option.hasDimension ? option.allowedUnits : [],
          defaultUnit:
            option.hasDimension && option.allowedUnits && option.allowedUnits.length > 0
              ? option.allowedUnits[0]
              : null,
          suggestions: option.type === "DROPDOWN" ? option.suggestions : [],
          allowCustom: option.type === "DROPDOWN" ? option.allowCustom : false,
        }))
      } else {
        payload.hasSubSpecification = false
      }

      console.log("Sending payload:", JSON.stringify(payload, null, 2))

      const response = await fetch(`${API_BASE_URL}/specifications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        cache: "no-store",
      })

      let responseData
      try {
        responseData = await response.json()
        console.log("API Response:", JSON.stringify(responseData, null, 2))
      } catch (e) {
        console.error("Error parsing response:", e)
        responseData = { message: "Could not parse response" }
      }

      if (!response.ok) {
        const errorMessage = responseData.error?.message || responseData.message || `Server error: ${response.status}`

        if (
          errorMessage.toLowerCase().includes("unique constraint") ||
          errorMessage.toLowerCase().includes("already exists") ||
          errorMessage.toLowerCase().includes("duplicate") ||
          (errorMessage.toLowerCase().includes("specification") && errorMessage.toLowerCase().includes("exists"))
        ) {
          setDuplicateSpecName(name.trim())
          setShowDuplicateModal(true)
        } else {
          setFormError(errorMessage)
        }

        setIsSubmitting(false)
        return
      }

      if (hasDimension && selectedUnits.length > 0 && responseData.data && responseData.data.id) {
        try {
          console.log("Updating specification with dimension and unit data")

          const updatePayload = {
            hasDimension: true,
            allowedUnits: selectedUnits,
            defaultUnit: selectedUnits[0],
            hasSubSpecification: specOptions.length > 0,
          }

          console.log("Update payload:", JSON.stringify(updatePayload, null, 2))

          const updateResponse = await fetch(`${API_BASE_URL}/specifications/${responseData.data.id}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(updatePayload),
            cache: "no-store",
          })

          const updateData = await updateResponse.json()
          console.log("Update dimension response:", JSON.stringify(updateData, null, 2))

          if (!updateResponse.ok) {
            console.error("Failed to update dimension data:", updateData)
          }
        } catch (updateError) {
          console.error("Error updating dimension data:", updateError)
        }
      } else if (specOptions.length > 0 && responseData.data && responseData.data.id) {
        try {
          console.log("Updating specification with hasSubSpecification flag")

          const updateResponse = await fetch(`${API_BASE_URL}/specifications/${responseData.data.id}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              hasSubSpecification: true,
            }),
            cache: "no-store",
          })

          const updateData = await updateResponse.json()
          console.log("Update hasSubSpecification response:", JSON.stringify(updateData, null, 2))
        } catch (updateError) {
          console.error("Error updating hasSubSpecification flag:", updateError)
        }
      }

      if (type === "DROPDOWN" && responseData.data && responseData.data.id && suggestions.length > 0) {
        try {
          console.log("Ensuring suggestions are saved correctly")

          const updateResponse = await fetch(`${API_BASE_URL}/specifications/${responseData.data.id}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              suggestions: suggestions,
            }),
            cache: "no-store",
          })

          const updateData = await updateResponse.json()
          console.log("Update suggestions response:", JSON.stringify(updateData, null, 2))

          if (responseData.data.subSpecifications && responseData.data.subSpecifications.length > 0) {
            for (const subSpec of responseData.data.subSpecifications) {
              if (subSpec.type === "DROPDOWN") {
                const matchingSubSpec = specOptions.find((option) => option.name === subSpec.name)
                if (matchingSubSpec && matchingSubSpec.suggestions && matchingSubSpec.suggestions.length > 0) {
                  console.log(`Updating suggestions for subspecification ${subSpec.name}`)

                  await fetch(`${API_BASE_URL}/specifications/${subSpec.id}`, {
                    method: "PUT",
                    headers: {
                      "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                      suggestions: matchingSubSpec.suggestions,
                    }),
                    cache: "no-store",
                  })
                }
              }
            }
          }
        } catch (updateError) {
          console.error("Error updating suggestions:", updateError)
        }
      }

      toast({
        title: "Success",
        description: "Specification created successfully!",
      })

      setTimeout(() => {
        router.push("/admin/specification")
      }, 500)
    } catch (error) {
      console.error("Error adding specification:", error)
      setFormError(error instanceof Error ? error.message : "Failed to create specification")
    } finally {
      setIsSubmitting(false)
    }
  }

  useEffect(() => {
    console.log("Suggestions state updated:", suggestions)
  }, [suggestions])

  useEffect(() => {
    console.log("SubSpec suggestions state updated:", newSubSpecSuggestions)
  }, [newSubSpecSuggestions])

  return (
    <div className="container mx-auto py-4 px-4 sm:py-6 sm:px-6 lg:py-10 lg:px-8">
      <div className="flex flex-row justify-between items-center flex-wrap sm:flex-nowrap mb-4 sm:mb-6 gap-3">
        <h1 className="text-base sm:text-2xl lg:text-3xl font-bold">Add New Specification</h1>
        <Button
          onClick={() => router.push("/admin/specification")}
          className="text-xs sm:text-sm px-3 py-1 sm:px-4 sm:py-2 h-8 sm:h-10"
        >
          <span className="block sm:hidden">Back</span>
          <span className="hidden sm:flex items-center">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </span>
        </Button>
      </div>

      {formError && (
        <Alert variant="destructive" className="mb-4 sm:mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{formError}</AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-lg sm:text-xl">Specification Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 sm:space-y-6">
          {/* Specification Details */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
              <Label htmlFor="name" className="sm:text-right sm:pt-2 font-medium">
                Name
              </Label>
              <div className="sm:col-span-3">
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (formError) setFormError(null)
                  }}
                  placeholder="Enter specification name"
                  className="w-full"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
              <Label htmlFor="type" className="sm:text-right sm:pt-2 font-medium">
                Type
              </Label>
              <div className="sm:col-span-3">
                <Select value={type} onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => setType(value)}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="TEXT">Text</SelectItem>
                    <SelectItem value="CHECKBOX">Checkbox</SelectItem>
                    <SelectItem value="DROPDOWN">Dropdown</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {type === "DROPDOWN" && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
                  <Label htmlFor="suggestions" className="sm:text-right sm:pt-2 font-medium">
                    Suggestions
                  </Label>
                  <div className="sm:col-span-3 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                    <Input
                      id="suggestions"
                      value={newSuggestion}
                      onChange={(e) => setNewSuggestion(e.target.value)}
                      placeholder="Enter a suggestion"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault()
                          handleAddSuggestion()
                        }
                      }}
                      className="flex-1"
                    />
                    <Button
                      onClick={() => {
                        handleAddSuggestion()
                      }}
                      type="button"
                      className="w-full sm:w-auto"
                    >
                      Add
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
                  <div className="sm:text-right">
                    <Label className="font-medium">Current Suggestions ({suggestions.length})</Label>
                  </div>
                  <div className="sm:col-span-3">
                    <ScrollArea className="h-32 sm:h-48 border rounded-md">
                      {suggestions.length === 0 ? (
                        <div className="p-3 text-gray-500 text-sm">No suggestions added yet</div>
                      ) : (
                        <ul className="divide-y">
                          {suggestions.map((suggestion, index) => (
                            <li
                              key={`suggestion-${index}`}
                              className="flex justify-between items-center p-2 hover:bg-gray-50"
                            >
                              <span className="truncate flex-1 mr-2">{suggestion}</span>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  const newSuggestions = suggestions.filter((_, i) => i !== index)
                                  setSuggestions(newSuggestions)
                                }}
                                className="h-8 w-8 p-0 text-gray-500 hover:text-red-600 flex-shrink-0"
                              >
                                <Trash2 className="h-4 w-4" />
                                <span className="sr-only">Delete</span>
                              </Button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </ScrollArea>
                  </div>
                </div>
              </>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
              <Label htmlFor="group" className="sm:text-right sm:pt-2 font-medium">
                Service
              </Label>
              <div className="sm:col-span-3">
                <Select value={groupId} onValueChange={(value) => setGroupId(value)}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    {specGroups && specGroups.length > 0 ? (
                      specGroups.map((group) => (
                        <SelectItem key={group.id} value={group.id}>
                          {group.name}
                        </SelectItem>
                      ))
                    ) : (
                      <div className="p-2 text-muted-foreground">No services available</div>
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
              <Label htmlFor="priority" className="sm:text-right sm:pt-2 font-medium">
                Priority
              </Label>
              <div className="sm:col-span-3">
                <Input
                  id="priority"
                  type="number"
                  value={priority}
                  onChange={(e) => setPriority(Number.parseInt(e.target.value) || 0)}
                  className="w-full"
                  min="0"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
              <Label htmlFor="has-dimension" className="sm:text-right sm:pt-2 font-medium">
                Has Dimension
              </Label>
              <div className="sm:col-span-3">
                <Checkbox
                  id="has-dimension"
                  checked={hasDimension}
                  onCheckedChange={(checked) => setHasDimension(checked as boolean)}
                />
              </div>
            </div>

            {/* {hasDimension && (
              <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
                <Label className="sm:text-right sm:pt-2 font-medium">Units</Label>
                <div className="sm:col-span-3">
                  <div className="border rounded-md p-3">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {availableUnits.map((unit) => (
                        <div key={unit} className="flex items-center space-x-2">
                          <Checkbox
                            id={`unit-${unit}`}
                            checked={selectedUnits.includes(unit)}
                            onCheckedChange={() => toggleUnitSelection(unit)}
                          />
                          <Label htmlFor={`unit-${unit}`} className="text-sm">
                            {unit}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-2 text-sm text-muted-foreground">
                    Selected units: {selectedUnits.join(", ") || "None"}
                  </div>
                </div>
              </div>
            )} */}




            {hasDimension && (
  <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
    <Label className="sm:text-right sm:pt-2 font-medium">Units</Label>

    <div className="sm:col-span-3">
      <div className="border rounded-md p-3">
        {/* ▼ CHANGED: columns instead of grid */}
        <div className="columns-2 sm:columns-3 gap-2">
          {availableUnits.map((unit) => (
            <label             /* one label per unit */
              key={unit}
              htmlFor={`unit-${unit}`}
              className="flex items-center gap-2 break-inside-avoid"
            >
              <Checkbox
                id={`unit-${unit}`}
                checked={selectedUnits.includes(unit)}
                onCheckedChange={() => toggleUnitSelection(unit)}
              />
              <span className="text-sm">{unit}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mt-2 text-sm text-muted-foreground">
        Selected units:&nbsp;
        {selectedUnits.length ? selectedUnits.join(", ") : "None"}
      </div>
    </div>
  </div>
)}


            <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
              <Label htmlFor="isRequired" className="sm:text-right sm:pt-2 font-medium">
                Required
              </Label>
              <div className="sm:col-span-3">
                <Checkbox
                  id="isRequired"
                  checked={isRequired}
                  onCheckedChange={(checked) => setIsRequired(checked as boolean)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
              <Label htmlFor="isActive" className="sm:text-right sm:pt-2 font-medium">
                Active
              </Label>
              <div className="sm:col-span-3">
                <Checkbox
                  id="isActive"
                  checked={isActive}
                  onCheckedChange={(checked) => setIsActive(checked as boolean)}
                />
              </div>
            </div>
          </div>

          {/* Sub Specifications Section */}
          <div className="space-y-4 border-t pt-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <Label className="text-base sm:text-lg font-medium">Sub Specifications</Label>

              <Button
                onClick={() => setShowSubSpecForm(!showSubSpecForm)}
                type="button"
                size="sm"
                variant={showSubSpecForm ? "secondary" : "default"}
                className="flex items-center gap-1 w-full sm:w-auto"
              >
                <Plus className="h-4 w-4" />
                {showSubSpecForm ? "Cancel" : "Add Sub Specification"}
              </Button>
            </div>

            {showSubSpecForm && (
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
                    <Label htmlFor="subspec-name" className="sm:text-right sm:pt-2 font-medium">
                      Name
                    </Label>
                    <div className="sm:col-span-3 space-y-2">
                      <Input
                        id="subspec-name"
                        value={newSubSpecName}
                        onChange={(e) => {
                          setNewSubSpecName(e.target.value)
                          if (subSpecNameError) setSubSpecNameError(null)
                        }}
                        placeholder="e.g., Tolerance"
                        className={`w-full ${subSpecNameError ? "border-red-500 ring-1 ring-red-500" : ""}`}
                      />
                      {subSpecNameError && <div className="text-red-500 text-sm font-medium">{subSpecNameError}</div>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
                    <Label htmlFor="subspec-type" className="sm:text-right sm:pt-2 font-medium">
                      Type
                    </Label>
                    <div className="sm:col-span-3">
                      <Select
                        value={newSubSpecType}
                        onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => setNewSubSpecType(value)}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="TEXT">Text</SelectItem>
                          <SelectItem value="CHECKBOX">Checkbox</SelectItem>
                          <SelectItem value="DROPDOWN">Dropdown</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {newSubSpecType === "DROPDOWN" && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
                        <Label htmlFor="subspec-suggestions" className="sm:text-right sm:pt-2 font-medium">
                          Suggestions
                        </Label>
                        <div className="sm:col-span-3 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                          <Input
                            id="subspec-suggestions"
                            value={newSubSpecSuggestion}
                            onChange={(e) => setNewSubSpecSuggestion(e.target.value)}
                            placeholder="Enter a suggestion"
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault()
                                handleAddSubSpecSuggestion()
                              }
                            }}
                            className="flex-1"
                          />
                          <Button
                            onClick={() => {
                              handleAddSubSpecSuggestion()
                            }}
                            type="button"
                            className="w-full sm:w-auto"
                          >
                            Add
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
                        <div className="sm:text-right">
                          <Label className="font-medium">Current Suggestions ({newSubSpecSuggestions.length})</Label>
                        </div>
                        <div className="sm:col-span-3">
                          <ScrollArea className="h-32 border rounded-md">
                            {newSubSpecSuggestions.length === 0 ? (
                              <div className="p-3 text-gray-500 text-sm">No suggestions added yet</div>
                            ) : (
                              <ul className="divide-y">
                                {newSubSpecSuggestions.map((suggestion, index) => (
                                  <li
                                    key={`subspec-suggestion-${index}`}
                                    className="flex justify-between items-center p-2 hover:bg-gray-50"
                                  >
                                    <span className="truncate flex-1 mr-2">{suggestion}</span>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => {
                                        const newSubSpecSuggestionsList = newSubSpecSuggestions.filter(
                                          (_, i) => i !== index,
                                        )
                                        setNewSubSpecSuggestions(newSubSpecSuggestionsList)
                                      }}
                                      className="h-8 w-8 p-0 text-gray-500 hover:text-red-600 flex-shrink-0"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                      <span className="sr-only">Delete</span>
                                    </Button>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </ScrollArea>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
                        <Label htmlFor="subspec-allow-custom" className="sm:text-right sm:pt-2 font-medium">
                          Allow Custom Input
                        </Label>
                        <div className="sm:col-span-3 flex items-start gap-2">
                          <Checkbox
                            id="subspec-allow-custom"
                            checked={newSubSpecAllowCustom}
                            onCheckedChange={(checked) => setNewSubSpecAllowCustom(checked as boolean)}
                          />
                          <span className="text-sm text-muted-foreground">
                            Allow users to enter custom values not in the suggestions list
                          </span>
                        </div>
                      </div>
                    </>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
                    <Label htmlFor="subspec-has-dimension" className="sm:text-right sm:pt-2 font-medium">
                      Has Dimension
                    </Label>
                    <div className="sm:col-span-3">
                      <Checkbox
                        id="subspec-has-dimension"
                        checked={newSubSpecHasDimension}
                        onCheckedChange={(checked) => setNewSubSpecHasDimension(checked as boolean)}
                      />
                    </div>
                  </div>

                  {newSubSpecHasDimension && (
                    <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
                      <Label className="sm:text-right sm:pt-2 font-medium">Units</Label>
                      <div className="sm:col-span-3">
                        <div className="border rounded-md p-3">
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                            {availableUnits.map((unit) => (
                              <div key={unit} className="flex items-center space-x-2">
                                <Checkbox
                                  id={`subspec-unit-${unit}`}
                                  checked={newSubSpecSelectedUnits.includes(unit)}
                                  onCheckedChange={() => toggleSubSpecUnitSelection(unit)}
                                />
                                <Label htmlFor={`subspec-unit-${unit}`} className="text-sm">
                                  {unit}
                                </Label>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="mt-2 text-sm text-muted-foreground">
                          Selected units: {newSubSpecSelectedUnits.join(", ") || "None"}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
                    <Label htmlFor="subspec-required" className="sm:text-right sm:pt-2 font-medium">
                      Required
                    </Label>
                    <div className="sm:col-span-3">
                      <Checkbox
                        id="subspec-required"
                        checked={newSubSpecRequired}
                        onCheckedChange={(checked) => setNewSubSpecRequired(checked as boolean)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-2 sm:gap-4">
                    <Label htmlFor="subspec-active" className="sm:text-right sm:pt-2 font-medium">
                      Active
                    </Label>
                    <div className="sm:col-span-3">
                      <Checkbox
                        id="subspec-active"
                        checked={newSubSpecActive}
                        onCheckedChange={(checked) => setNewSubSpecActive(checked as boolean)}
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-4">
                    <Button onClick={handleAddSubSpecField} type="button" className="w-full sm:w-auto">
                      Add Sub Specification
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {specOptions.length > 0 && (
              <div className="mt-4">
                <Label className="block mb-2 font-medium">Current Sub Specifications</Label>
                <div className="border rounded-md overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px]">
                      <thead className="bg-muted">
                        <tr>
                          <th className="text-left p-2 text-sm font-medium">Name</th>
                          <th className="text-left p-2 text-sm font-medium">Type</th>
                          <th className="text-left p-2 text-sm font-medium">Required</th>
                          <th className="text-left p-2 text-sm font-medium">Active</th>
                          <th className="text-left p-2 text-sm font-medium">Dimension</th>
                          <th className="text-left p-2 text-sm font-medium">Units</th>
                          <th className="text-right p-2 text-sm font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {specOptions.map((subSpec, index) => (
                          <tr key={index}>
                            <td className="p-2 text-sm">{subSpec.name}</td>
                            <td className="p-2 text-sm">{formatSpecificationType(subSpec.type)}</td>
                            <td className="p-2 text-sm">{subSpec.required ? "Yes" : "No"}</td>
                            <td className="p-2 text-sm">{subSpec.isActive ? "Yes" : "No"}</td>
                            <td className="p-2 text-sm">{subSpec.hasDimension ? "Yes" : "No"}</td>
                            <td className="p-2 text-sm">
                              {subSpec.hasDimension ? (
                                <div className="text-xs">{subSpec.allowedUnits?.join(", ") || "None"}</div>
                              ) : (
                                "N/A"
                              )}
                            </td>
                            <td className="p-2 text-right">
                              <Button
                                onClick={() => handleRemoveSubSpecField(index)}
                                size="sm"
                                variant="ghost"
                                className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                                <span className="sr-only">Delete</span>
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-row justify-end gap-2 pt-4 border-t">
            <Button
              variant="outline"
              onClick={() => router.push("/admin/specification")}
              disabled={isSubmitting}
              className="w-full sm:w-auto text-xs sm:text-sm px-3 py-1 sm:px-4 sm:py-2 h-8 sm:h-10"
            >
              Cancel
            </Button>
            <Button
              onClick={handleAddSpecification}
              disabled={isSubmitting || !name.trim() || (type === "DROPDOWN" && suggestions.length === 0)}
              className="min-w-[120px] w-full sm:w-auto text-xs sm:text-sm px-3 py-1 sm:px-4 sm:py-2 h-8 sm:h-10"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save Specification"
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Duplicate Specification Dialog */}
      <Dialog open={showDuplicateModal} onOpenChange={setShowDuplicateModal}>
        <DialogContent className="sm:max-w-md border-gray-200 mx-4">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-gray-700">
              <Info className="h-5 w-5 text-blue-500" />
              Specification Already Exists
            </DialogTitle>
            <DialogDescription className="text-base text-gray-600 pt-2">
              A specification with the name <span className="font-medium">{duplicateSpecName}</span> already exists.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-start">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowDuplicateModal(false)}
              className="mt-2 sm:mt-0 w-full sm:w-auto"
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
