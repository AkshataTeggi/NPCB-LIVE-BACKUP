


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
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog"

// interface SpecificationGroup {
//   id: string
//   name: string
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function AddSpecificationPage() {
//   const router = useRouter()
//   const { toast } = useToast()
//   const [specGroups, setSpecGroups] = useState<SpecificationGroup[]>([])
//   const [availableUnits, setAvailableUnits] = useState<string[]>([])
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [formError, setFormError] = useState<string | null>(null)

//   // Modal state
//   const [showDuplicateModal, setShowDuplicateModal] = useState(false)
//   const [duplicateSpecName, setDuplicateSpecName] = useState("")

//   // Simplified specification state
//   const [name, setName] = useState("")
//   const [type, setType] = useState<"TEXT" | "CHECKBOX" | "DROPDOWN">("TEXT")
//   const [isRequired, setIsRequired] = useState(false)
//   const [isActive, setIsActive] = useState(true)
//   const [suggestions, setSuggestions] = useState<string[]>([])
//   const [newSuggestion, setNewSuggestion] = useState("")
//   const [allowCustom, setAllowCustom] = useState(true)
//   const [hasDimension, setHasDimension] = useState(false)
//   const [selectedUnits, setSelectedUnits] = useState<string[]>([])
//   const [defaultUnit, setDefaultUnit] = useState<string>("")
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
//     }>
//   >([])
//   const [newSubSpecName, setNewSubSpecName] = useState("")
//   const [newSubSpecType, setNewSubSpecType] = useState<"TEXT" | "CHECKBOX" | "DROPDOWN">("TEXT")
//   const [newSubSpecRequired, setNewSubSpecRequired] = useState(false)
//   const [newSubSpecActive, setNewSubSpecActive] = useState(true)
//   const [newSubSpecHasDimension, setNewSubSpecHasDimension] = useState(false)
//   const [newSubSpecSelectedUnits, setNewSubSpecSelectedUnits] = useState<string[]>([])
//   const [newSubSpecDefaultUnit, setNewSubSpecDefaultUnit] = useState<string>("")
//   const [showSubSpecForm, setShowSubSpecForm] = useState(false)
//   const [subSpecNameError, setSubSpecNameError] = useState<string | null>(null)

//   // Fetch available units and specification groups on component mount
//   useEffect(() => {
//     const fetchUnits = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/units`)
//         if (!response.ok) throw new Error("Failed to fetch units")

//         const data = await response.json()
//         const units = data.data || []
//         setAvailableUnits(units.length > 0 ? units : [])
//         if (units.length > 0) {
//           setSelectedUnits([units[0]])
//           setDefaultUnit(units[0])
//           setNewSubSpecSelectedUnits([units[0]])
//           setNewSubSpecDefaultUnit(units[0])
//         }
//       } catch (error) {
//         console.error("Error fetching units:", error)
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
//       // Remove the unit if it's already selected
//       updatedUnits = currentUnits.filter((u) => u !== unit)
//     } else {
//       // Add the unit if it's not already selected
//       updatedUnits = [...currentUnits, unit]
//     }

//     // If all units are deselected, uncheck hasDimension
//     if (updatedUnits.length === 0) {
//       setHasDimension(false)
//     }

//     setSelectedUnits(updatedUnits)

//     // If default unit is removed, update it to the first available unit
//     if (unit === defaultUnit && !updatedUnits.includes(unit)) {
//       setDefaultUnit(updatedUnits[0] || "")
//     }
//   }

//   // Function to toggle a unit selection for subspecification
//   const toggleSubSpecUnitSelection = (unit: string) => {
//     const currentUnits = [...newSubSpecSelectedUnits]
//     let updatedUnits: string[]

//     if (currentUnits.includes(unit)) {
//       // Remove the unit if it's already selected
//       updatedUnits = currentUnits.filter((u) => u !== unit)
//     } else {
//       // Add the unit if it's not already selected
//       updatedUnits = [...currentUnits, unit]
//     }

//     // If all units are deselected, uncheck hasDimension
//     if (updatedUnits.length === 0) {
//       setNewSubSpecHasDimension(false)
//     }

//     setNewSubSpecSelectedUnits(updatedUnits)

//     // If default unit is removed, update it to the first available unit
//     if (unit === newSubSpecDefaultUnit && !updatedUnits.includes(unit)) {
//       setNewSubSpecDefaultUnit(updatedUnits[0] || "")
//     }
//   }

//   // Handle adding a suggestion
//   const handleAddSuggestion = () => {
//     if (newSuggestion.trim() !== "") {
//       setSuggestions([...new Set([...suggestions, newSuggestion.trim()])])
//       setNewSuggestion("")
//     }
//   }

//   // Format specification type display
//   const formatSpecificationType = (type: string) => {
//     return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
//   }

//   // Handle adding a subspecification
//   const handleAddSubSpecField = () => {
//     // Reset error state
//     setSubSpecNameError(null)

//     // Validate name is not empty
//     if (!newSubSpecName.trim()) {
//       setSubSpecNameError("Name cannot be empty")
//       return
//     }

//     // Check if this name is already used in the current form
//     const isDuplicate = specOptions.some(
//       (option) => option.name.toLowerCase().trim() === newSubSpecName.toLowerCase().trim(),
//     )

//     if (isDuplicate) {
//       setSubSpecNameError("This name is already used in another subspecification")
//       return
//     }

//     // Add the subspecification
//     setSpecOptions([
//       ...specOptions,
//       {
//         name: newSubSpecName.trim(),
//         type: newSubSpecType,
//         required: newSubSpecRequired,
//         isActive: newSubSpecActive,
//         hasDimension: newSubSpecHasDimension,
//         allowedUnits: newSubSpecHasDimension ? newSubSpecSelectedUnits : [],
//         defaultUnit: newSubSpecHasDimension ? newSubSpecDefaultUnit : null,
//       },
//     ])

//     // Reset form
//     setNewSubSpecName("")
//     setNewSubSpecType("TEXT")
//     setNewSubSpecRequired(false)
//     setNewSubSpecActive(true)
//     setNewSubSpecHasDimension(false)
//     setNewSubSpecSelectedUnits(availableUnits.length > 0 ? [availableUnits[0]] : [])
//     setNewSubSpecDefaultUnit(availableUnits.length > 0 ? availableUnits[0] : "")

//     // Hide form
//     setShowSubSpecForm(false)
//   }

//   // Function to remove a subspecification
//   const handleRemoveSubSpecField = (index: number) => {
//     setSpecOptions(specOptions.filter((_, i) => i !== index))
//   }

//   // Function to check if an error is related to duplicate specification
//   const isDuplicateSpecError = (errorMsg: string) => {
//     if (!errorMsg) return false

//     const lowerCaseError = errorMsg.toLowerCase()
//     return (
//       lowerCaseError.includes("unique constraint") ||
//       lowerCaseError.includes("already exists") ||
//       lowerCaseError.includes("duplicate") ||
//       (lowerCaseError.includes("specification") && lowerCaseError.includes("exists"))
//     )
//   }

//   // Handle form submission
//   const handleAddSpecification = async () => {
//     try {
//       // Reset error state
//       setFormError(null)
//       setIsSubmitting(true)

//       // Basic validation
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

//       // Create a minimal payload with only required fields
//       const payload: any = {
//         name: name.trim(),
//         type,
//         isRequired,
//         isActive,
//       }

//       // Only add optional fields if they have values
//       if (type === "DROPDOWN") {
//         payload.suggestions = suggestions
//         payload.allowCustom = allowCustom
//       }

//       if (priority !== 0) {
//         payload.priority = priority
//       }

//       if (hasDimension) {
//         payload.hasDimension = true
//         payload.allowedUnits = selectedUnits
//         payload.defaultUnit = defaultUnit
//       }

//       if (groupId) {
//         payload.serviceId = groupId
//       }

//       // Only add subspecifications if there are any
//       if (specOptions.length > 0) {
//         payload.hasSubSpecification = true
//         payload.subSpecifications = specOptions.map((option) => ({
//           name: option.name.trim(),
//           type: option.type,
//           isRequired: option.required,
//           isActive: option.isActive,
//           hasDimension: option.hasDimension,
//           allowedUnits: option.hasDimension ? option.allowedUnits : [],
//           defaultUnit: option.hasDimension ? option.defaultUnit : null,
//         }))
//       } else {
//         // Explicitly set hasSubSpecification to false
//         payload.hasSubSpecification = false
//       }

//       console.log("Sending payload:", JSON.stringify(payload, null, 2))

//       // Make the API request
//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//         cache: "no-store",
//       })

//       // Get the response data
//       let responseData
//       try {
//         responseData = await response.json()
//         console.log("API Response:", JSON.stringify(responseData, null, 2))
//       } catch (e) {
//         console.error("Error parsing response:", e)
//         responseData = { message: "Could not parse response" }
//       }

//       // Check if the response contains an error message about duplicate specification
//       const errorMessage = responseData.error?.message || responseData.message || ""

//       if (!response.ok) {
//         // Check for duplicate specification error
//         if (isDuplicateSpecError(errorMessage) || errorMessage.includes(name.trim())) {
//           // Show modal instead of error message
//           setDuplicateSpecName(name.trim())
//           setShowDuplicateModal(true)
//           setIsSubmitting(false)
//           return
//         } else {
//           // For other errors, show the error message
//           setFormError(errorMessage || `Server error: ${response.status}`)
//           setIsSubmitting(false)
//           return
//         }
//       }

//       // Success!
//       toast({
//         title: "Success",
//         description: "Specification created successfully!",
//       })

//       // Redirect to specifications page after a short delay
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

//   return (
//     <div className="container mx-auto py-10">
//       <div className="flex items-center justify-between mb-6">
//         <h1 className="text-2xl font-bold">Add New Specification</h1>
//         <Button onClick={() => router.push("/admin/specification")}>
//           <ArrowLeft className="h-4 w-4 mr-2" />
//           Back
//         </Button>
//       </div>

//       {/* Duplicate Specification Modal */}
//       <Dialog open={showDuplicateModal} onOpenChange={setShowDuplicateModal}>
//         <DialogContent className="sm:max-w-md border-gray-200">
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
//               className="mt-2 sm:mt-0"
//             >
//               Close
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {formError && (
//         <Alert variant="destructive" className="mb-6">
//           <AlertCircle className="h-4 w-4" />
//           <AlertTitle>Error</AlertTitle>
//           <AlertDescription>{formError}</AlertDescription>
//         </Alert>
//       )}

//       <div className="space-y-6 bg-white p-6 rounded-lg shadow-sm border">
//         {/* Specification Details */}
//         <div className="space-y-4">
//           <div className="grid grid-cols-4 items-start gap-4">
//             <Label htmlFor="name" className="text-right pt-2">
//               Name
//             </Label>
//             <div className="col-span-3">
//               <Input
//                 id="name"
//                 value={name}
//                 onChange={(e) => {
//                   setName(e.target.value)
//                   // Clear any previous errors when the user types
//                   if (formError) setFormError(null)
//                 }}
//                 placeholder="Enter specification name"
//               />
//             </div>
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="type" className="text-right">
//               Type
//             </Label>
//             <Select value={type} onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => setType(value)}>
//               <SelectTrigger className="col-span-3">
//                 <SelectValue placeholder="Select type" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="TEXT">Text</SelectItem>
//                 <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                 <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>

//           {type === "DROPDOWN" && (
//             <>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="suggestions" className="text-right">
//                   Suggestions
//                 </Label>
//                 <div className="col-span-3 flex space-x-2">
//                   <Input
//                     id="suggestions"
//                     value={newSuggestion}
//                     onChange={(e) => setNewSuggestion(e.target.value)}
//                     placeholder="Enter a suggestion"
//                     onKeyPress={(e) => {
//                       if (e.key === "Enter") {
//                         e.preventDefault()
//                         handleAddSuggestion()
//                       }
//                     }}
//                   />
//                   <Button onClick={handleAddSuggestion} type="button">
//                     Add
//                   </Button>
//                 </div>
//               </div>

//               {suggestions.length > 0 && (
//                 <div className="grid grid-cols-4 items-start gap-4">
//                   <div className="text-right">
//                     <Label>Current Suggestions</Label>
//                   </div>
//                   <div className="col-span-3 border rounded-md overflow-y-auto">
//                     {suggestions.length === 1 ? (
//                       <div className="flex justify-between items-center px-3 h-10">
//                         <span className="truncate flex-grow">{suggestions[0]}</span>
//                         <Button
//                           variant="ghost"
//                           size="icon"
//                           onClick={() => {
//                             setSuggestions([])
//                           }}
//                           className="h-8 w-8 p-0 text-gray-500 hover:text-red-600"
//                         >
//                           <Trash2 className="h-4 w-4" />
//                           <span className="sr-only">Delete</span>
//                         </Button>
//                       </div>
//                     ) : (
//                       <div className="max-h-[150px] py-1 px-2">
//                         {suggestions.map((suggestion, index) => (
//                           <div
//                             key={index}
//                             className="flex justify-between items-center py-1 px-3 border-b last:border-b-0 hover:bg-gray-50"
//                           >
//                             <span className="truncate flex-grow">{suggestion}</span>
//                             <Button
//                               variant="ghost"
//                               size="icon"
//                               onClick={() => {
//                                 setSuggestions(suggestions.filter((_, i) => i !== index))
//                               }}
//                               className="h-8 w-8 p-0 text-gray-500 hover:text-red-600 hover:bg-gray-100"
//                             >
//                               <Trash2 className="h-4 w-4" />
//                               <span className="sr-only">Delete</span>
//                             </Button>
//                           </div>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               )}

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="new-allow-custom" className="text-right">
//                   Allow Custom Input
//                 </Label>
//                 <div className="col-span-3 flex items-center gap-2">
//                   <Checkbox
//                     id="new-allow-custom"
//                     checked={allowCustom}
//                     onCheckedChange={(checked) => setAllowCustom(checked as boolean)}
//                   />
//                   <span className="text-sm text-muted-foreground">
//                     Allow users to enter custom values not in the suggestions list
//                   </span>
//                 </div>
//               </div>
//             </>
//           )}

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="group" className="text-right">
//               Specification service
//             </Label>
//             <Select value={groupId} onValueChange={(value) => setGroupId(value)}>
//               <SelectTrigger className="col-span-3">
//                 <SelectValue placeholder="Select a service" />
//               </SelectTrigger>
//               <SelectContent>
//                 {specGroups && specGroups.length > 0 ? (
//                   specGroups.map((group) => (
//                     <SelectItem key={group.id} value={group.id}>
//                       {group.name}
//                     </SelectItem>
//                   ))
//                 ) : (
//                   <div className="p-2 text-muted-foreground">No groups available</div>
//                 )}
//               </SelectContent>
//             </Select>
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="priority" className="text-right">
//               Priority
//             </Label>
//             <Input
//               id="priority"
//               type="number"
//               value={priority}
//               onChange={(e) => setPriority(Number.parseInt(e.target.value) || 0)}
//               className="col-span-3"
//               min="0"
//             />
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="has-dimension" className="text-right">
//               Has Dimension
//             </Label>
//             <Checkbox
//               id="has-dimension"
//               checked={hasDimension}
//               onCheckedChange={(checked) => setHasDimension(checked as boolean)}
//             />
//           </div>

//           {hasDimension && (
//             <>
//               <div className="grid grid-cols-4 items-start gap-4">
//                 <Label className="text-right pt-2">Units</Label>
//                 <div className="col-span-3">
//                   <div className="border rounded-md p-3">
//                     <div className="space-y-2">
//                       {availableUnits.map((unit) => (
//                         <div key={unit} className="flex items-center space-x-2">
//                           <Checkbox
//                             id={`unit-${unit}`}
//                             checked={selectedUnits.includes(unit)}
//                             onCheckedChange={() => toggleUnitSelection(unit)}
//                           />
//                           <Label htmlFor={`unit-${unit}`}>{unit}</Label>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                   <div className="mt-2 text-sm text-muted-foreground">
//                     Selected units: {selectedUnits.join(", ") || "None"}
//                   </div>
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="default-unit" className="text-right">
//                   Default Unit
//                 </Label>
//                 <Select
//                   value={defaultUnit}
//                   onValueChange={(value) => setDefaultUnit(value)}
//                   disabled={selectedUnits.length === 0}
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select default unit" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {selectedUnits.map((unit) => (
//                       <SelectItem key={unit} value={unit}>
//                         {unit}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>
//             </>
//           )}

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="isRequired" className="text-right">
//               Required
//             </Label>
//             <Checkbox
//               id="isRequired"
//               checked={isRequired}
//               onCheckedChange={(checked) => setIsRequired(checked as boolean)}
//             />
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="isActive" className="text-right">
//               Active
//             </Label>
//             <Checkbox id="isActive" checked={isActive} onCheckedChange={(checked) => setIsActive(checked as boolean)} />
//           </div>
//         </div>

//         {/* Sub Specifications Section */}
//         <div className="space-y-4 border-t pt-4">
//           <div className="flex items-center justify-between">
//             <Label className="text-lg font-medium">Sub Specifications</Label>

//             {/* Button to show/hide subspecification form */}
//             <Button
//               onClick={() => setShowSubSpecForm(!showSubSpecForm)}
//               type="button"
//               size="sm"
//               variant={showSubSpecForm ? "secondary" : "default"}
//               className="flex items-center gap-1 bg-black text-white"
//             >
//               <Plus className="h-4 w-4" />
//               {showSubSpecForm ? "Cancel" : "Add Sub Specification"}
//             </Button>
//           </div>

//           {/* Conditionally render the subspecification form */}
//           {showSubSpecForm && (
//             <div className="border rounded-md p-4 space-y-4">
//               <div className="grid grid-cols-4 items-start gap-4">
//                 <Label htmlFor="subspec-name" className="text-right pt-2">
//                   Name
//                 </Label>
//                 <div className="col-span-3 space-y-2">
//                   <Input
//                     id="subspec-name"
//                     value={newSubSpecName}
//                     onChange={(e) => {
//                       setNewSubSpecName(e.target.value)
//                       if (subSpecNameError) setSubSpecNameError(null)
//                     }}
//                     placeholder="e.g., Tolerance"
//                     className={`${subSpecNameError ? "border-red-500 ring-1 ring-red-500" : ""}`}
//                   />
//                   {subSpecNameError && <div className="text-red-500 text-sm font-medium">{subSpecNameError}</div>}
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-type" className="text-right">
//                   Type
//                 </Label>
//                 <Select
//                   value={newSubSpecType}
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => setNewSubSpecType(value)}
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select type" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="TEXT">Text</SelectItem>
//                     <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                     <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-has-dimension" className="text-right">
//                   Has Dimension
//                 </Label>
//                 <div className="col-span-3">
//                   <Checkbox
//                     id="subspec-has-dimension"
//                     checked={newSubSpecHasDimension}
//                     onCheckedChange={(checked) => setNewSubSpecHasDimension(checked as boolean)}
//                   />
//                 </div>
//               </div>

//               {newSubSpecHasDimension && (
//                 <>
//                   <div className="grid grid-cols-4 items-start gap-4">
//                     <Label className="text-right pt-2">Units</Label>
//                     <div className="col-span-3">
//                       <div className="border rounded-md p-3">
//                         <div className="space-y-2">
//                           {availableUnits.map((unit) => (
//                             <div key={unit} className="flex items-center space-x-2">
//                               <Checkbox
//                                 id={`subspec-unit-${unit}`}
//                                 checked={newSubSpecSelectedUnits.includes(unit)}
//                                 onCheckedChange={() => toggleSubSpecUnitSelection(unit)}
//                               />
//                               <Label htmlFor={`subspec-unit-${unit}`}>{unit}</Label>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                       <div className="mt-2 text-sm text-muted-foreground">
//                         Selected units: {newSubSpecSelectedUnits.join(", ") || "None"}
//                       </div>
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="subspec-default-unit" className="text-right">
//                       Default Unit
//                     </Label>
//                     <Select
//                       value={newSubSpecDefaultUnit}
//                       onValueChange={(value) => setNewSubSpecDefaultUnit(value)}
//                       disabled={newSubSpecSelectedUnits.length === 0}
//                     >
//                       <SelectTrigger className="col-span-3">
//                         <SelectValue placeholder="Select default unit" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         {newSubSpecSelectedUnits.map((unit) => (
//                           <SelectItem key={unit} value={unit}>
//                             {unit}
//                           </SelectItem>
//                         ))}
//                       </SelectContent>
//                     </Select>
//                   </div>
//                 </>
//               )}

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-required" className="text-right">
//                   Required
//                 </Label>
//                 <div className="col-span-3">
//                   <Checkbox
//                     id="subspec-required"
//                     checked={newSubSpecRequired}
//                     onCheckedChange={(checked) => setNewSubSpecRequired(checked as boolean)}
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-active" className="text-right">
//                   Active
//                 </Label>
//                 <div className="col-span-3">
//                   <Checkbox
//                     id="subspec-active"
//                     checked={newSubSpecActive}
//                     onCheckedChange={(checked) => setNewSubSpecActive(checked as boolean)}
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-end">
//                 <Button className="bg-black  text-white" onClick={handleAddSubSpecField} type="button">
//                   Add
//                 </Button>
//               </div>
//             </div>
//           )}

//           {specOptions.length > 0 && (
//             <div className="mt-4">
//               <Label className="block mb-2">Current Sub Specifications</Label>
//               <div className="border rounded-md overflow-hidden">
//                 <table className="w-full">
//                   <thead className="bg-muted">
//                     <tr>
//                       <th className="text-left p-2">Name</th>
//                       <th className="text-left p-2">Type</th>
//                       <th className="text-left p-2">Required</th>
//                       <th className="text-left p-2">Active</th>
//                       <th className="text-left p-2">Dimension</th>
//                       <th className="text-left p-2">Units</th>
//                       <th className="text-right p-2">Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y">
//                     {specOptions.map((subSpec, index) => (
//                       <tr key={index}>
//                         <td className="p-2">{subSpec.name}</td>
//                         <td className="p-2">{formatSpecificationType(subSpec.type)}</td>
//                         <td className="p-2">{subSpec.required ? "Yes" : "No"}</td>
//                         <td className="p-2">{subSpec.isActive ? "Yes" : "No"}</td>
//                         <td className="p-2">{subSpec.hasDimension ? "Yes" : "No"}</td>
//                         <td className="p-2">
//                           {subSpec.hasDimension ? (
//                             <div className="text-xs">{subSpec.allowedUnits?.join(", ") || "None"}</div>
//                           ) : (
//                             "N/A"
//                           )}
//                         </td>
//                         <td className="p-2 text-right">
//                           <Button
//                             onClick={() => handleRemoveSubSpecField(index)}
//                             size="sm"
//                             variant="ghost"
//                             className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                           >
//                             <Trash2 className="h-4 w-4" />
//                             <span className="sr-only">Delete</span>
//                           </Button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           )}
//         </div>

//         <div className="flex justify-end space-x-2 pt-4">
//           <Button className="bg-black text-white"  onClick={() => router.push("/admin/specification")} disabled={isSubmitting}>
//             Cancel
//           </Button>
//           <Button
//             onClick={handleAddSpecification}
//             disabled={isSubmitting || !name.trim() || (type === "DROPDOWN" && suggestions.length === 0)}
//             className="min-w-[120px] bg-black text-white"
//           >
//             {isSubmitting ? (
//               <>
//                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                 Saving...
//               </>
//             ) : (
//               "Save Specification"
//             )}
//           </Button>
//         </div>
//       </div>
//     </div>
//   )
// }


















// "use client"

// import { DialogTitle } from "@/components/ui/dialog"

// import { useState, useEffect } from "react"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Button } from "@/components/ui/button"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { useToast } from "@/app/hooks/use-toast"
// import { Trash2, Plus, ArrowLeft, AlertCircle, Loader2, Info, GripVertical } from "lucide-react"
// import { useRouter } from "next/navigation"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader } from "@/components/ui/dialog"
// import {
//   DndContext,
//   closestCenter,
//   KeyboardSensor,
//   PointerSensor,
//   useSensor,
//   useSensors,
//   type DragEndEvent,
// } from "@dnd-kit/core"
// import {
//   arrayMove,
//   SortableContext,
//   sortableKeyboardCoordinates,
//   useSortable,
//   verticalListSortingStrategy,
// } from "@dnd-kit/sortable"
// import { CSS } from "@dnd-kit/utilities"

// interface SpecificationGroup {
//   id: string
//   name: string
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// // Sortable suggestion item component
// function SortableSuggestionItem({
//   suggestion,
//   index,
//   onRemove,
// }: {
//   suggestion: string
//   index: number
//   onRemove: () => void
// }) {
//   const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
//     id: `suggestion-${index}`,
//   })

//   const style = {
//     transform: CSS.Transform.toString(transform),
//     transition,
//     opacity: isDragging ? 0.5 : 1,
//     zIndex: isDragging ? 1 : 0,
//   }

//   return (
//     <div
//       ref={setNodeRef}
//       style={style}
//       {...attributes}
//       {...listeners}
//       className={`flex justify-between items-center py-1 px-3 border-b last:border-b-0 hover:bg-gray-50 ${
//         isDragging ? "bg-gray-100" : ""
//       } cursor-grab active:cursor-grabbing`}
//     >
//       <div className="flex items-center flex-grow">
//         <GripVertical className="h-4 w-4 mr-2 text-gray-400 flex-shrink-0" />
//         <span className="truncate">{suggestion}</span>
//       </div>
//       <Button
//         variant="ghost"
//         size="icon"
//         onClick={(e) => {
//           // Stop propagation to prevent triggering drag when clicking delete
//           e.stopPropagation()
//           onRemove()
//         }}
//         className="h-8 w-8 p-0 text-gray-500 hover:text-red-600 hover:bg-gray-100 cursor-pointer"
//       >
//         <Trash2 className="h-4 w-4" />
//         <span className="sr-only">Delete</span>
//       </Button>
//     </div>
//   )
// }

// export default function AddSpecificationPage() {
//   const router = useRouter()
//   const { toast } = useToast()
//   const [specGroups, setSpecGroups] = useState<SpecificationGroup[]>([])
//   const [availableUnits, setAvailableUnits] = useState<string[]>([])
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [formError, setFormError] = useState<string | null>(null)

//   // Modal state
//   const [showDuplicateModal, setShowDuplicateModal] = useState(false)
//   const [duplicateSpecName, setDuplicateSpecName] = useState("")

//   // Simplified specification state
//   const [name, setName] = useState("")
//   const [type, setType] = useState<"TEXT" | "CHECKBOX" | "DROPDOWN">("TEXT")
//   const [isRequired, setIsRequired] = useState(false)
//   const [isActive, setIsActive] = useState(true)
//   const [suggestions, setSuggestions] = useState<string[]>([])
//   const [newSuggestion, setNewSuggestion] = useState("")
//   const [allowCustom, setAllowCustom] = useState(true)
//   const [hasDimension, setHasDimension] = useState(false)
//   const [selectedUnits, setSelectedUnits] = useState<string[]>([])
//   const [defaultUnit, setDefaultUnit] = useState<string>("")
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
//     }>
//   >([])
//   const [newSubSpecName, setNewSubSpecName] = useState("")
//   const [newSubSpecType, setNewSubSpecType] = useState<"TEXT" | "CHECKBOX" | "DROPDOWN">("TEXT")
//   const [newSubSpecRequired, setNewSubSpecRequired] = useState(false)
//   const [newSubSpecActive, setNewSubSpecActive] = useState(true)
//   const [newSubSpecHasDimension, setNewSubSpecHasDimension] = useState(false)
//   const [newSubSpecSelectedUnits, setNewSubSpecSelectedUnits] = useState<string[]>([])
//   const [newSubSpecDefaultUnit, setNewSubSpecDefaultUnit] = useState<string>("")
//   const [showSubSpecForm, setShowSubSpecForm] = useState(false)
//   const [subSpecNameError, setSubSpecNameError] = useState<string | null>(null)

//   // Set up sensors for drag and drop
//   const sensors = useSensors(
//     useSensor(PointerSensor, {
//       activationConstraint: {
//         distance: 5, // 5px movement required before drag starts
//       },
//     }),
//     useSensor(KeyboardSensor, {
//       coordinateGetter: sortableKeyboardCoordinates,
//     }),
//   )

//   // Fetch available units and specification groups on component mount
//   useEffect(() => {
//     const fetchUnits = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/units`)
//         if (!response.ok) throw new Error("Failed to fetch units")

//         const data = await response.json()
//         const units = data.data || []
//         setAvailableUnits(units.length > 0 ? units : [])
//         if (units.length > 0) {
//           setSelectedUnits([units[0]])
//           setDefaultUnit(units[0])
//           setNewSubSpecSelectedUnits([units[0]])
//           setNewSubSpecDefaultUnit(units[0])
//         }
//       } catch (error) {
//         console.error("Error fetching units:", error)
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
//       // Remove the unit if it's already selected
//       updatedUnits = currentUnits.filter((u) => u !== unit)
//     } else {
//       // Add the unit if it's not already selected
//       updatedUnits = [...currentUnits, unit]
//     }

//     // If all units are deselected, uncheck hasDimension
//     if (updatedUnits.length === 0) {
//       setHasDimension(false)
//     }

//     setSelectedUnits(updatedUnits)

//     // If default unit is removed, update it to the first available unit
//     if (unit === defaultUnit && !updatedUnits.includes(unit)) {
//       setDefaultUnit(updatedUnits[0] || "")
//     }
//   }

//   // Function to toggle a unit selection for subspecification
//   const toggleSubSpecUnitSelection = (unit: string) => {
//     const currentUnits = [...newSubSpecSelectedUnits]
//     let updatedUnits: string[]

//     if (currentUnits.includes(unit)) {
//       // Remove the unit if it's already selected
//       updatedUnits = currentUnits.filter((u) => u !== unit)
//     } else {
//       // Add the unit if it's not already selected
//       updatedUnits = [...currentUnits, unit]
//     }

//     // If all units are deselected, uncheck hasDimension
//     if (updatedUnits.length === 0) {
//       setNewSubSpecHasDimension(false)
//     }

//     setNewSubSpecSelectedUnits(updatedUnits)

//     // If default unit is removed, update it to the first available unit
//     if (unit === newSubSpecDefaultUnit && !updatedUnits.includes(unit)) {
//       setNewSubSpecDefaultUnit(updatedUnits[0] || "")
//     }
//   }

//   // Handle adding a suggestion
//   const handleAddSuggestion = () => {
//     if (newSuggestion.trim() !== "") {
//       setSuggestions([...new Set([...suggestions, newSuggestion.trim()])])
//       setNewSuggestion("")
//     }
//   }

//   // Handle drag end for suggestions reordering
//   const handleDragEnd = (event: DragEndEvent) => {
//     const { active, over } = event

//     if (over && active.id !== over.id) {
//       setSuggestions((items) => {
//         const oldIndex = Number.parseInt(active.id.toString().split("-")[1])
//         const newIndex = Number.parseInt(over.id.toString().split("-")[1])
//         return arrayMove(items, oldIndex, newIndex)
//       })
//     }
//   }

//   // Format specification type display
//   const formatSpecificationType = (type: string) => {
//     return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
//   }

//   // Handle adding a subspecification
//   const handleAddSubSpecField = () => {
//     // Reset error state
//     setSubSpecNameError(null)

//     // Validate name is not empty
//     if (!newSubSpecName.trim()) {
//       setSubSpecNameError("Name cannot be empty")
//       return
//     }

//     // Check if this name is already used in the current form
//     const isDuplicate = specOptions.some(
//       (option) => option.name.toLowerCase().trim() === newSubSpecName.toLowerCase().trim(),
//     )

//     if (isDuplicate) {
//       setSubSpecNameError("This name is already used in another subspecification")
//       return
//     }

//     // Add the subspecification
//     setSpecOptions([
//       ...specOptions,
//       {
//         name: newSubSpecName.trim(),
//         type: newSubSpecType,
//         required: newSubSpecRequired,
//         isActive: newSubSpecActive,
//         hasDimension: newSubSpecHasDimension,
//         allowedUnits: newSubSpecHasDimension ? newSubSpecSelectedUnits : [],
//         defaultUnit: newSubSpecHasDimension ? newSubSpecDefaultUnit : null,
//       },
//     ])

//     // Reset form
//     setNewSubSpecName("")
//     setNewSubSpecType("TEXT")
//     setNewSubSpecRequired(false)
//     setNewSubSpecActive(true)
//     setNewSubSpecHasDimension(false)
//     setNewSubSpecSelectedUnits(availableUnits.length > 0 ? [availableUnits[0]] : [])
//     setNewSubSpecDefaultUnit(availableUnits.length > 0 ? availableUnits[0] : "")

//     // Hide form
//     setShowSubSpecForm(false)
//   }

//   // Function to remove a subspecification
//   const handleRemoveSubSpecField = (index: number) => {
//     setSpecOptions(specOptions.filter((_, i) => i !== index))
//   }

//   // Function to check if an error is related to duplicate specification
//   const isDuplicateSpecError = (errorMsg: string) => {
//     if (!errorMsg) return false

//     const lowerCaseError = errorMsg.toLowerCase()
//     return (
//       lowerCaseError.includes("unique constraint") ||
//       lowerCaseError.includes("already exists") ||
//       lowerCaseError.includes("duplicate") ||
//       (lowerCaseError.includes("specification") && lowerCaseError.includes("exists"))
//     )
//   }

//   // Handle form submission
//   const handleAddSpecification = async () => {
//     try {
//       // Reset error state
//       setFormError(null)
//       setIsSubmitting(true)

//       // Basic validation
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

//       // Create a minimal payload with only required fields
//       const payload: any = {
//         name: name.trim(),
//         type,
//         isRequired,
//         isActive,
//       }

//       // Only add optional fields if they have values
//       if (type === "DROPDOWN") {
//         payload.suggestions = suggestions
//         payload.allowCustom = allowCustom
//       }

//       if (priority !== 0) {
//         payload.priority = priority
//       }

//       if (hasDimension) {
//         payload.hasDimension = true
//         payload.allowedUnits = selectedUnits
//         payload.defaultUnit = defaultUnit
//       }

//       if (groupId) {
//         payload.serviceId = groupId
//       }

//       // Only add subspecifications if there are any
//       if (specOptions.length > 0) {
//         payload.hasSubSpecification = true
//         payload.subSpecifications = specOptions.map((option) => ({
//           name: option.name.trim(),
//           type: option.type,
//           isRequired: option.required,
//           isActive: option.isActive,
//           hasDimension: option.hasDimension,
//           allowedUnits: option.hasDimension ? option.allowedUnits : [],
//           defaultUnit: option.hasDimension ? option.defaultUnit : null,
//         }))
//       } else {
//         // Explicitly set hasSubSpecification to false
//         payload.hasSubSpecification = false
//       }

//       console.log("Sending payload:", JSON.stringify(payload, null, 2))

//       // Make the API request
//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//         cache: "no-store",
//       })

//       // Get the response data
//       let responseData
//       try {
//         responseData = await response.json()
//         console.log("API Response:", JSON.stringify(responseData, null, 2))
//       } catch (e) {
//         console.error("Error parsing response:", e)
//         responseData = { message: "Could not parse response" }
//       }

//       // Check if the response contains an error message about duplicate specification
//       const errorMessage = responseData.error?.message || responseData.message || ""

//       if (!response.ok) {
//         // Check for duplicate specification error
//         if (isDuplicateSpecError(errorMessage) || errorMessage.includes(name.trim())) {
//           // Show modal instead of error message
//           setDuplicateSpecName(name.trim())
//           setShowDuplicateModal(true)
//           setIsSubmitting(false)
//           return
//         } else {
//           // For other errors, show the error message
//           setFormError(errorMessage || `Server error: ${response.status}`)
//           setIsSubmitting(false)
//           return
//         }
//       }

//       // Success!
//       toast({
//         title: "Success",
//         description: "Specification created successfully!",
//       })

//       // Redirect to specifications page after a short delay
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

//   return (
//     <div className="container mx-auto py-10">
//       <div className="flex items-center justify-between mb-6">
//         <h1 className="text-2xl font-bold">Add New Specification</h1>
//         <Button onClick={() => router.push("/admin/specification")}>
//           <ArrowLeft className="h-4 w-4 mr-2" />
//           Back
//         </Button>
//       </div>

//       {/* Duplicate Specification Modal */}
//       <Dialog open={showDuplicateModal} onOpenChange={setShowDuplicateModal}>
//         <DialogContent className="sm:max-w-md border-gray-200">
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
//               className="mt-2 sm:mt-0"
//             >
//               Close
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {formError && (
//         <Alert variant="destructive" className="mb-6">
//           <AlertCircle className="h-4 w-4" />
//           <AlertTitle>Error</AlertTitle>
//           <AlertDescription>{formError}</AlertDescription>
//         </Alert>
//       )}

//       <div className="space-y-6 bg-white p-6 rounded-lg shadow-sm border">
//         {/* Specification Details */}
//         <div className="space-y-4">
//           <div className="grid grid-cols-4 items-start gap-4">
//             <Label htmlFor="name" className="text-right pt-2">
//               Name
//             </Label>
//             <div className="col-span-3">
//               <Input
//                 id="name"
//                 value={name}
//                 onChange={(e) => {
//                   setName(e.target.value)
//                   // Clear any previous errors when the user types
//                   if (formError) setFormError(null)
//                 }}
//                 placeholder="Enter specification name"
//               />
//             </div>
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="type" className="text-right">
//               Type
//             </Label>
//             <Select value={type} onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => setType(value)}>
//               <SelectTrigger className="col-span-3">
//                 <SelectValue placeholder="Select type" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="TEXT">Text</SelectItem>
//                 <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                 <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>

//           {type === "DROPDOWN" && (
//             <>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="suggestions" className="text-right">
//                   Suggestions
//                 </Label>
//                 <div className="col-span-3 flex space-x-2">
//                   <Input
//                     id="suggestions"
//                     value={newSuggestion}
//                     onChange={(e) => setNewSuggestion(e.target.value)}
//                     placeholder="Enter a suggestion"
//                     onKeyPress={(e) => {
//                       if (e.key === "Enter") {
//                         e.preventDefault()
//                         handleAddSuggestion()
//                       }
//                     }}
//                   />
//                   <Button onClick={handleAddSuggestion} type="button">
//                     Add
//                   </Button>
//                 </div>
//               </div>

//               {suggestions.length > 0 && (
//                 <div className="grid grid-cols-4 items-start gap-4">
//                   <div className="text-right">
//                     <Label>Current Suggestions</Label>
//                   </div>
//                   <div className="col-span-3 border rounded-md overflow-y-auto">
//                     {suggestions.length === 1 ? (
//                       <div className="flex justify-between items-center px-3 h-10">
//                         <div className="flex items-center flex-grow">
//                           <span className="truncate">{suggestions[0]}</span>
//                         </div>
//                         <Button
//                           variant="ghost"
//                           size="icon"
//                           onClick={() => {
//                             setSuggestions([])
//                           }}
//                           className="h-8 w-8 p-0 text-gray-500 hover:text-red-600"
//                         >
//                           <Trash2 className="h-4 w-4" />
//                           <span className="sr-only">Delete</span>
//                         </Button>
//                       </div>
//                     ) : (
//                       <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
//                         <SortableContext
//                           items={suggestions.map((_, index) => `suggestion-${index}`)}
//                           strategy={verticalListSortingStrategy}
//                         >
//                           <div className="max-h-[150px] py-1 px-2">
//                             {suggestions.map((suggestion, index) => (
//                               <SortableSuggestionItem
//                                 key={`suggestion-${index}`}
//                                 suggestion={suggestion}
//                                 index={index}
//                                 onRemove={() => {
//                                   setSuggestions(suggestions.filter((_, i) => i !== index))
//                                 }}
//                               />
//                             ))}
//                           </div>
//                         </SortableContext>
//                       </DndContext>
//                     )}
//                   </div>
//                 </div>
//               )}

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="new-allow-custom" className="text-right">
//                   Allow Custom Input
//                 </Label>
//                 <div className="col-span-3 flex items-center gap-2">
//                   <Checkbox
//                     id="new-allow-custom"
//                     checked={allowCustom}
//                     onCheckedChange={(checked) => setAllowCustom(checked as boolean)}
//                   />
//                   <span className="text-sm text-muted-foreground">
//                     Allow users to enter custom values not in the suggestions list
//                   </span>
//                 </div>
//               </div>
//             </>
//           )}

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="group" className="text-right">
//               Specification service
//             </Label>
//             <Select value={groupId} onValueChange={(value) => setGroupId(value)}>
//               <SelectTrigger className="col-span-3">
//                 <SelectValue placeholder="Select a service" />
//               </SelectTrigger>
//               <SelectContent>
//                 {specGroups && specGroups.length > 0 ? (
//                   specGroups.map((group) => (
//                     <SelectItem key={group.id} value={group.id}>
//                       {group.name}
//                     </SelectItem>
//                   ))
//                 ) : (
//                   <div className="p-2 text-muted-foreground">No groups available</div>
//                 )}
//               </SelectContent>
//             </Select>
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="priority" className="text-right">
//               Priority
//             </Label>
//             <Input
//               id="priority"
//               type="number"
//               value={priority}
//               onChange={(e) => setPriority(Number.parseInt(e.target.value) || 0)}
//               className="col-span-3"
//               min="0"
//             />
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="has-dimension" className="text-right">
//               Has Dimension
//             </Label>
//             <Checkbox
//               id="has-dimension"
//               checked={hasDimension}
//               onCheckedChange={(checked) => setHasDimension(checked as boolean)}
//             />
//           </div>

//           {hasDimension && (
//             <>
//               <div className="grid grid-cols-4 items-start gap-4">
//                 <Label className="text-right pt-2">Units</Label>
//                 <div className="col-span-3">
//                   <div className="border rounded-md p-3">
//                     <div className="space-y-2">
//                       {availableUnits.map((unit) => (
//                         <div key={unit} className="flex items-center space-x-2">
//                           <Checkbox
//                             id={`unit-${unit}`}
//                             checked={selectedUnits.includes(unit)}
//                             onCheckedChange={() => toggleUnitSelection(unit)}
//                           />
//                           <Label htmlFor={`unit-${unit}`}>{unit}</Label>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                   <div className="mt-2 text-sm text-muted-foreground">
//                     Selected units: {selectedUnits.join(", ") || "None"}
//                   </div>
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="default-unit" className="text-right">
//                   Default Unit
//                 </Label>
//                 <Select
//                   value={defaultUnit}
//                   onValueChange={(value) => setDefaultUnit(value)}
//                   disabled={selectedUnits.length === 0}
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select default unit" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {selectedUnits.map((unit) => (
//                       <SelectItem key={unit} value={unit}>
//                         {unit}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>
//             </>
//           )}

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="isRequired" className="text-right">
//               Required
//             </Label>
//             <Checkbox
//               id="isRequired"
//               checked={isRequired}
//               onCheckedChange={(checked) => setIsRequired(checked as boolean)}
//             />
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="isActive" className="text-right">
//               Active
//             </Label>
//             <Checkbox id="isActive" checked={isActive} onCheckedChange={(checked) => setIsActive(checked as boolean)} />
//           </div>
//         </div>

//         {/* Sub Specifications Section */}
//         <div className="space-y-4 border-t pt-4">
//           <div className="flex items-center justify-between">
//             <Label className="text-lg font-medium">Sub Specifications</Label>

//             {/* Button to show/hide subspecification form */}
//             <Button
//               onClick={() => setShowSubSpecForm(!showSubSpecForm)}
//               type="button"
//               size="sm"
//               variant={showSubSpecForm ? "secondary" : "default"}
//               className="flex items-center gap-1 bg-black text-white"
//             >
//               <Plus className="h-4 w-4" />
//               {showSubSpecForm ? "Cancel" : "Add Sub Specification"}
//             </Button>
//           </div>

//           {/* Conditionally render the subspecification form */}
//           {showSubSpecForm && (
//             <div className="border rounded-md p-4 space-y-4">
//               <div className="grid grid-cols-4 items-start gap-4">
//                 <Label htmlFor="subspec-name" className="text-right pt-2">
//                   Name
//                 </Label>
//                 <div className="col-span-3 space-y-2">
//                   <Input
//                     id="subspec-name"
//                     value={newSubSpecName}
//                     onChange={(e) => {
//                       setNewSubSpecName(e.target.value)
//                       if (subSpecNameError) setSubSpecNameError(null)
//                     }}
//                     placeholder="e.g., Tolerance"
//                     className={`${subSpecNameError ? "border-red-500 ring-1 ring-red-500" : ""}`}
//                   />
//                   {subSpecNameError && <div className="text-red-500 text-sm font-medium">{subSpecNameError}</div>}
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-type" className="text-right">
//                   Type
//                 </Label>
//                 <Select
//                   value={newSubSpecType}
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => setNewSubSpecType(value)}
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select type" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="TEXT">Text</SelectItem>
//                     <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                     <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-has-dimension" className="text-right">
//                   Has Dimension
//                 </Label>
//                 <div className="col-span-3">
//                   <Checkbox
//                     id="subspec-has-dimension"
//                     checked={newSubSpecHasDimension}
//                     onCheckedChange={(checked) => setNewSubSpecHasDimension(checked as boolean)}
//                   />
//                 </div>
//               </div>

//               {newSubSpecHasDimension && (
//                 <>
//                   <div className="grid grid-cols-4 items-start gap-4">
//                     <Label className="text-right pt-2">Units</Label>
//                     <div className="col-span-3">
//                       <div className="border rounded-md p-3">
//                         <div className="space-y-2">
//                           {availableUnits.map((unit) => (
//                             <div key={unit} className="flex items-center space-x-2">
//                               <Checkbox
//                                 id={`subspec-unit-${unit}`}
//                                 checked={newSubSpecSelectedUnits.includes(unit)}
//                                 onCheckedChange={() => toggleSubSpecUnitSelection(unit)}
//                               />
//                               <Label htmlFor={`subspec-unit-${unit}`}>{unit}</Label>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                       <div className="mt-2 text-sm text-muted-foreground">
//                         Selected units: {newSubSpecSelectedUnits.join(", ") || "None"}
//                       </div>
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="subspec-default-unit" className="text-right">
//                       Default Unit
//                     </Label>
//                     <Select
//                       value={newSubSpecDefaultUnit}
//                       onValueChange={(value) => setNewSubSpecDefaultUnit(value)}
//                       disabled={newSubSpecSelectedUnits.length === 0}
//                     >
//                       <SelectTrigger className="col-span-3">
//                         <SelectValue placeholder="Select default unit" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         {newSubSpecSelectedUnits.map((unit) => (
//                           <SelectItem key={unit} value={unit}>
//                             {unit}
//                           </SelectItem>
//                         ))}
//                       </SelectContent>
//                     </Select>
//                   </div>
//                 </>
//               )}

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-required" className="text-right">
//                   Required
//                 </Label>
//                 <div className="col-span-3">
//                   <Checkbox
//                     id="subspec-required"
//                     checked={newSubSpecRequired}
//                     onCheckedChange={(checked) => setNewSubSpecRequired(checked as boolean)}
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-active" className="text-right">
//                   Active
//                 </Label>
//                 <div className="col-span-3">
//                   <Checkbox
//                     id="subspec-active"
//                     checked={newSubSpecActive}
//                     onCheckedChange={(checked) => setNewSubSpecActive(checked as boolean)}
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-end">
//                 <Button className="bg-black text-white" onClick={handleAddSubSpecField} type="button">
//                   Add
//                 </Button>
//               </div>
//             </div>
//           )}

//           {specOptions.length > 0 && (
//             <div className="mt-4">
//               <Label className="block mb-2">Current Sub Specifications</Label>
//               <div className="border rounded-md overflow-hidden">
//                 <table className="w-full">
//                   <thead className="bg-muted">
//                     <tr>
//                       <th className="text-left p-2">Name</th>
//                       <th className="text-left p-2">Type</th>
//                       <th className="text-left p-2">Required</th>
//                       <th className="text-left p-2">Active</th>
//                       <th className="text-left p-2">Dimension</th>
//                       <th className="text-left p-2">Units</th>
//                       <th className="text-right p-2">Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y">
//                     {specOptions.map((subSpec, index) => (
//                       <tr key={index}>
//                         <td className="p-2">{subSpec.name}</td>
//                         <td className="p-2">{formatSpecificationType(subSpec.type)}</td>
//                         <td className="p-2">{subSpec.required ? "Yes" : "No"}</td>
//                         <td className="p-2">{subSpec.isActive ? "Yes" : "No"}</td>
//                         <td className="p-2">{subSpec.hasDimension ? "Yes" : "No"}</td>
//                         <td className="p-2">
//                           {subSpec.hasDimension ? (
//                             <div className="text-xs">{subSpec.allowedUnits?.join(", ") || "None"}</div>
//                           ) : (
//                             "N/A"
//                           )}
//                         </td>
//                         <td className="p-2 text-right">
//                           <Button
//                             onClick={() => handleRemoveSubSpecField(index)}
//                             size="sm"
//                             variant="ghost"
//                             className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                           >
//                             <Trash2 className="h-4 w-4" />
//                             <span className="sr-only">Delete</span>
//                           </Button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           )}
//         </div>

//         <div className="flex justify-end space-x-2 pt-4">
//           <Button
//             className="bg-black text-white"
//             onClick={() => router.push("/admin/specification")}
//             disabled={isSubmitting}
//           >
//             Cancel
//           </Button>
//           <Button
//             onClick={handleAddSpecification}
//             disabled={isSubmitting || !name.trim() || (type === "DROPDOWN" && suggestions.length === 0)}
//             className="min-w-[120px] bg-black text-white"
//           >
//             {isSubmitting ? (
//               <>
//                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                 Saving...
//               </>
//             ) : (
//               "Save Specification"
//             )}
//           </Button>
//         </div>
//       </div>
//     </div>
//   )
// }


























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

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function AddSpecificationPage() {
//   const router = useRouter()
//   const { toast } = useToast()
//   const [specGroups, setSpecGroups] = useState<Array<{ id: string; name: string }>>([])
//   const [availableUnits, setAvailableUnits] = useState<string[]>([])
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [formError, setFormError] = useState<string | null>(null)

//   // Add this state variable near the top of the component with other state variables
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

//         const data = await response.json()
//         const units = data.data || []
//         setAvailableUnits(units.length > 0 ? units : [])
//         if (units.length > 0) {
//           setSelectedUnits([units[0]])
//           setNewSubSpecSelectedUnits([units[0]])
//         }
//       } catch (error) {
//         console.error("Error fetching units:", error)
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
//       // Remove the unit if it's already selected
//       updatedUnits = currentUnits.filter((u) => u !== unit)
//     } else {
//       // Add the unit if it's not already selected
//       updatedUnits = [...currentUnits, unit]
//     }

//     // If all units are deselected, uncheck hasDimension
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
//       // Remove the unit if it's already selected
//       updatedUnits = currentUnits.filter((u) => u !== unit)
//     } else {
//       // Add the unit if it's not already selected
//       updatedUnits = [...currentUnits, unit]
//     }

//     // If all units are deselected, uncheck hasDimension
//     if (updatedUnits.length === 0) {
//       setNewSubSpecHasDimension(false)
//     }

//     setNewSubSpecSelectedUnits(updatedUnits)
//   }

//   // Handle adding a suggestion
//   function handleAddSuggestion() {
//     if (!newSuggestion.trim()) return

//     // Create a new array with the new suggestion
//     const newSuggestions = [...suggestions, newSuggestion.trim()]

//     // Update state
//     setSuggestions(newSuggestions)

//     // Clear the input
//     setNewSuggestion("")
//   }

//   // Handle adding a subspecification suggestion
//   function handleAddSubSpecSuggestion() {
//     if (!newSubSpecSuggestion.trim()) return

//     // Create a new array with the new suggestion
//     const newSubSpecSuggestionsList = [...newSubSpecSuggestions, newSubSpecSuggestion.trim()]

//     // Update state
//     setNewSubSpecSuggestions(newSubSpecSuggestionsList)

//     // Clear the input
//     setNewSubSpecSuggestion("")
//   }

//   // Handle adding a subspecification
//   const handleAddSubSpecField = () => {
//     // Reset error state
//     setSubSpecNameError(null)

//     // Validate name is not empty
//     if (!newSubSpecName.trim()) {
//       setSubSpecNameError("Name cannot be empty")
//       return
//     }

//     // Check if this name is already used in the current form
//     const isDuplicate = specOptions.some(
//       (option) => option.name.toLowerCase().trim() === newSubSpecName.toLowerCase().trim(),
//     )

//     if (isDuplicate) {
//       setSubSpecNameError("This name is already used in another subspecification")
//       return
//     }

//     // Add the subspecification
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

//     // Hide form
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

//   // Replace the handleAddSpecification function with this updated version that shows a dialog for duplicates
//   const handleAddSpecification = async () => {
//     try {
//       // Reset error state
//       setFormError(null)
//       setIsSubmitting(true)

//       // Basic validation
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

//       // Create the payload with all required fields
//       const payload: any = {
//         name: name.trim(),
//         type,
//         isRequired,
//         isActive,
//       }

//       // Only add optional fields if they have values
//       if (type === "DROPDOWN") {
//         // Just include suggestions as an array - this is what the server schema expects
//         payload.suggestions = suggestions
//       }

//       if (priority !== 0) {
//         payload.priority = priority
//       }

//       if (hasDimension) {
//         payload.hasDimension = true
//         payload.allowedUnits = selectedUnits
//       }

//       // Make sure to include the service ID (groupId) if selected
//       if (groupId) {
//         payload.serviceId = groupId
//         // Also include specificationGroupId for backward compatibility
//         payload.specificationGroupId = groupId
//       }

//       // Only add subspecifications if there are any
//       if (specOptions.length > 0) {
//         payload.hasSubSpecification = true
//         payload.subSpecifications = specOptions.map((option) => ({
//           name: option.name.trim(),
//           type: option.type,
//           isRequired: option.required,
//           isActive: option.isActive,
//           hasDimension: option.hasDimension,
//           allowedUnits: option.hasDimension ? option.allowedUnits : [],
//           defaultUnit: null,
//           suggestions: option.type === "DROPDOWN" ? option.suggestions : [],
//           allowCustom: option.type === "DROPDOWN" ? option.allowCustom : false,
//         }))
//       } else {
//         // Explicitly set hasSubSpecification to false
//         payload.hasSubSpecification = false
//       }

//       console.log("Sending payload:", JSON.stringify(payload, null, 2))

//       // Make the API request
//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//         cache: "no-store",
//       })

//       // Get the response data
//       let responseData
//       try {
//         responseData = await response.json()
//         console.log("API Response:", JSON.stringify(responseData, null, 2))
//       } catch (e) {
//         console.error("Error parsing response:", e)
//         responseData = { message: "Could not parse response" }
//       }

//       // Check for duplicate specification error
//       if (!response.ok) {
//         const errorMessage = responseData.error?.message || responseData.message || `Server error: ${response.status}`

//         // Check if the error is related to a duplicate specification
//         if (
//           errorMessage.toLowerCase().includes("unique constraint") ||
//           errorMessage.toLowerCase().includes("already exists") ||
//           errorMessage.toLowerCase().includes("duplicate") ||
//           (errorMessage.toLowerCase().includes("specification") && errorMessage.toLowerCase().includes("exists"))
//         ) {
//           // Show the duplicate specification dialog instead of an error message
//           setDuplicateSpecName(name.trim())
//           setShowDuplicateModal(true)
//         } else {
//           // For other errors, show the error message
//           setFormError(errorMessage)
//         }

//         setIsSubmitting(false)
//         return
//       }

//       // Check if suggestions were saved correctly
//       if (
//         type === "DROPDOWN" &&
//         responseData.data &&
//         Array.isArray(responseData.data.suggestions) &&
//         responseData.data.suggestions.length === 0
//       ) {
//         // If the server didn't save the suggestions, try to update them
//         try {
//           console.log("Server didn't save suggestions, attempting to update them separately")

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
//         } catch (updateError) {
//           console.error("Error updating suggestions:", updateError)
//         }
//       }

//       // Success!
//       toast({
//         title: "Success",
//         description: "Specification created successfully!",
//       })

//       // Redirect to specifications page after a short delay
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

//   // Add this near the top of the component with other useEffects
//   useEffect(() => {
//     console.log("Suggestions state updated:", suggestions)
//   }, [suggestions])

//   useEffect(() => {
//     console.log("SubSpec suggestions state updated:", newSubSpecSuggestions)
//   }, [newSubSpecSuggestions])

//   return (
//     <div className="container mx-auto py-10">
//       <div className="flex items-center justify-between mb-6">
//         <h1 className="text-2xl font-bold">Add New Specification</h1>
//         <Button onClick={() => router.push("/admin/specification")}>
//           <ArrowLeft className="h-4 w-4 mr-2" />
//           Back
//         </Button>
//       </div>

//       {formError && (
//         <Alert variant="destructive" className="mb-6">
//           <AlertCircle className="h-4 w-4" />
//           <AlertTitle>Error</AlertTitle>
//           <AlertDescription>{formError}</AlertDescription>
//         </Alert>
//       )}

//       <div className="space-y-6 bg-white p-6 rounded-lg shadow-sm border">
//         {/* Specification Details */}
//         <div className="space-y-4">
//           <div className="grid grid-cols-4 items-start gap-4">
//             <Label htmlFor="name" className="text-right pt-2">
//               Name
//             </Label>
//             <div className="col-span-3">
//               <Input
//                 id="name"
//                 value={name}
//                 onChange={(e) => {
//                   setName(e.target.value)
//                   // Clear any previous errors when the user types
//                   if (formError) setFormError(null)
//                 }}
//                 placeholder="Enter specification name"
//               />
//             </div>
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="type" className="text-right">
//               Type
//             </Label>
//             <Select value={type} onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => setType(value)}>
//               <SelectTrigger className="col-span-3">
//                 <SelectValue placeholder="Select type" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="TEXT">Text</SelectItem>
//                 <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                 <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>

//           {type === "DROPDOWN" && (
//             <>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="suggestions" className="text-right">
//                   Suggestions
//                 </Label>
//                 <div className="col-span-3 flex space-x-2">
//                   <Input
//                     id="suggestions"
//                     value={newSuggestion}
//                     onChange={(e) => setNewSuggestion(e.target.value)}
//                     placeholder="Enter a suggestion"
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter") {
//                         e.preventDefault()
//                         handleAddSuggestion()
//                       }
//                     }}
//                   />
//                   <Button
//                     onClick={() => {
//                       handleAddSuggestion()
//                     }}
//                     type="button"
//                   >
//                     Add
//                   </Button>
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-start gap-4">
//                 <div className="text-right">
//                   <Label>Current Suggestions ({suggestions.length})</Label>
//                 </div>
//                 <div className="col-span-3 border rounded-md overflow-y-auto max-h-[200px]">
//                   {suggestions.length === 0 ? (
//                     <div className="p-3 text-gray-500 text-sm">No suggestions added yet</div>
//                   ) : (
//                     <ul className="divide-y">
//                       {suggestions.map((suggestion, index) => (
//                         <li
//                           key={`suggestion-${index}`}
//                           className="flex justify-between items-center p-2 hover:bg-gray-50"
//                         >
//                           <span className="truncate">{suggestion}</span>
//                           <Button
//                             variant="ghost"
//                             size="sm"
//                             onClick={() => {
//                               const newSuggestions = suggestions.filter((_, i) => i !== index)
//                               setSuggestions(newSuggestions)
//                             }}
//                             className="h-8 w-8 p-0 text-gray-500 hover:text-red-600"
//                           >
//                             <Trash2 className="h-4 w-4" />
//                             <span className="sr-only">Delete</span>
//                           </Button>
//                         </li>
//                       ))}
//                     </ul>
//                   )}
//                 </div>
//               </div>
//             </>
//           )}

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="group" className="text-right">
//               Specification service
//             </Label>
//             <Select value={groupId} onValueChange={(value) => setGroupId(value)}>
//               <SelectTrigger className="col-span-3">
//                 <SelectValue placeholder="Select a service" />
//               </SelectTrigger>
//               <SelectContent>
//                 {specGroups && specGroups.length > 0 ? (
//                   specGroups.map((group) => (
//                     <SelectItem key={group.id} value={group.id}>
//                       {group.name}
//                     </SelectItem>
//                   ))
//                 ) : (
//                   <div className="p-2 text-muted-foreground">No groups available</div>
//                 )}
//               </SelectContent>
//             </Select>
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="priority" className="text-right">
//               Priority
//             </Label>
//             <Input
//               id="priority"
//               type="number"
//               value={priority}
//               onChange={(e) => setPriority(Number.parseInt(e.target.value) || 0)}
//               className="col-span-3"
//               min="0"
//             />
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="has-dimension" className="text-right">
//               Has Dimension
//             </Label>
//             <Checkbox
//               id="has-dimension"
//               checked={hasDimension}
//               onCheckedChange={(checked) => setHasDimension(checked as boolean)}
//             />
//           </div>

//           {hasDimension && (
//             <>
//               <div className="grid grid-cols-4 items-start gap-4">
//                 <Label className="text-right pt-2">Units</Label>
//                 <div className="col-span-3">
//                   <div className="border rounded-md p-3">
//                     <div className="space-y-2">
//                       {availableUnits.map((unit) => (
//                         <div key={unit} className="flex items-center space-x-2">
//                           <Checkbox
//                             id={`unit-${unit}`}
//                             checked={selectedUnits.includes(unit)}
//                             onCheckedChange={() => toggleUnitSelection(unit)}
//                           />
//                           <Label htmlFor={`unit-${unit}`}>{unit}</Label>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                   <div className="mt-2 text-sm text-muted-foreground">
//                     Selected units: {selectedUnits.join(", ") || "None"}
//                   </div>
//                 </div>
//               </div>
//             </>
//           )}

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="isRequired" className="text-right">
//               Required
//             </Label>
//             <Checkbox
//               id="isRequired"
//               checked={isRequired}
//               onCheckedChange={(checked) => setIsRequired(checked as boolean)}
//             />
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="isActive" className="text-right">
//               Active
//             </Label>
//             <Checkbox id="isActive" checked={isActive} onCheckedChange={(checked) => setIsActive(checked as boolean)} />
//           </div>
//         </div>

//         {/* Sub Specifications Section */}
//         <div className="space-y-4 border-t pt-4">
//           <div className="flex items-center justify-between">
//             <Label className="text-lg font-medium">Sub Specifications</Label>

//             {/* Button to show/hide subspecification form */}
//             <Button
//               onClick={() => setShowSubSpecForm(!showSubSpecForm)}
//               type="button"
//               size="sm"
//               variant={showSubSpecForm ? "secondary" : "default"}
//               className="flex items-center gap-1"
//             >
//               <Plus className="h-4 w-4" />
//               {showSubSpecForm ? "Cancel" : "Add Sub Specification"}
//             </Button>
//           </div>

//           {/* Conditionally render the subspecification form */}
//           {showSubSpecForm && (
//             <div className="border rounded-md p-4 space-y-4">
//               <div className="grid grid-cols-4 items-start gap-4">
//                 <Label htmlFor="subspec-name" className="text-right pt-2">
//                   Name
//                 </Label>
//                 <div className="col-span-3 space-y-2">
//                   <Input
//                     id="subspec-name"
//                     value={newSubSpecName}
//                     onChange={(e) => {
//                       setNewSubSpecName(e.target.value)
//                       if (subSpecNameError) setSubSpecNameError(null)
//                     }}
//                     placeholder="e.g., Tolerance"
//                     className={`${subSpecNameError ? "border-red-500 ring-1 ring-red-500" : ""}`}
//                   />
//                   {subSpecNameError && <div className="text-red-500 text-sm font-medium">{subSpecNameError}</div>}
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-type" className="text-right">
//                   Type
//                 </Label>
//                 <Select
//                   value={newSubSpecType}
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => setNewSubSpecType(value)}
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select type" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="TEXT">Text</SelectItem>
//                     <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                     <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               {newSubSpecType === "DROPDOWN" && (
//                 <>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="subspec-suggestions" className="text-right">
//                       Suggestions
//                     </Label>
//                     <div className="col-span-3 flex space-x-2">
//                       <Input
//                         id="subspec-suggestions"
//                         value={newSubSpecSuggestion}
//                         onChange={(e) => setNewSubSpecSuggestion(e.target.value)}
//                         placeholder="Enter a suggestion"
//                         onKeyDown={(e) => {
//                           if (e.key === "Enter") {
//                             e.preventDefault()
//                             handleAddSubSpecSuggestion()
//                           }
//                         }}
//                       />
//                       <Button
//                         onClick={() => {
//                           handleAddSubSpecSuggestion()
//                         }}
//                         type="button"
//                       >
//                         Add
//                       </Button>
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-4 items-start gap-4">
//                     <div className="text-right">
//                       <Label>Current Suggestions ({newSubSpecSuggestions.length})</Label>
//                     </div>
//                     <div className="col-span-3 border rounded-md overflow-y-auto max-h-[150px]">
//                       {newSubSpecSuggestions.length === 0 ? (
//                         <div className="p-3 text-gray-500 text-sm">No suggestions added yet</div>
//                       ) : (
//                         <ul className="divide-y">
//                           {newSubSpecSuggestions.map((suggestion, index) => (
//                             <li
//                               key={`subspec-suggestion-${index}`}
//                               className="flex justify-between items-center p-2 hover:bg-gray-50"
//                             >
//                               <span className="truncate">{suggestion}</span>
//                               <Button
//                                 variant="ghost"
//                                 size="sm"
//                                 onClick={() => {
//                                   const newSubSpecSuggestionsList = newSubSpecSuggestions.filter((_, i) => i !== index)
//                                   setNewSubSpecSuggestions(newSubSpecSuggestionsList)
//                                 }}
//                                 className="h-8 w-8 p-0 text-gray-500 hover:text-red-600"
//                               >
//                                 <Trash2 className="h-4 w-4" />
//                                 <span className="sr-only">Delete</span>
//                               </Button>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </div>
//                   </div>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="subspec-allow-custom" className="text-right">
//                       Allow Custom Input
//                     </Label>
//                     <div className="col-span-3 flex items-center gap-2">
//                       <Checkbox
//                         id="subspec-allow-custom"
//                         checked={newSubSpecAllowCustom}
//                         onCheckedChange={(checked) => setNewSubSpecAllowCustom(checked as boolean)}
//                       />
//                       <span className="text-sm text-muted-foreground">
//                         Allow users to enter custom values not in the suggestions list
//                       </span>
//                     </div>
//                   </div>
//                 </>
//               )}

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-has-dimension" className="text-right">
//                   Has Dimension
//                 </Label>
//                 <div className="col-span-3">
//                   <Checkbox
//                     id="subspec-has-dimension"
//                     checked={newSubSpecHasDimension}
//                     onCheckedChange={(checked) => setNewSubSpecHasDimension(checked as boolean)}
//                   />
//                 </div>
//               </div>

//               {newSubSpecHasDimension && (
//                 <>
//                   <div className="grid grid-cols-4 items-start gap-4">
//                     <Label className="text-right pt-2">Units</Label>
//                     <div className="col-span-3">
//                       <div className="border rounded-md p-3">
//                         <div className="space-y-2">
//                           {availableUnits.map((unit) => (
//                             <div key={unit} className="flex items-center space-x-2">
//                               <Checkbox
//                                 id={`subspec-unit-${unit}`}
//                                 checked={newSubSpecSelectedUnits.includes(unit)}
//                                 onCheckedChange={() => toggleSubSpecUnitSelection(unit)}
//                               />
//                               <Label htmlFor={`subspec-unit-${unit}`}>{unit}</Label>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                       <div className="mt-2 text-sm text-muted-foreground">
//                         Selected units: {newSubSpecSelectedUnits.join(", ") || "None"}
//                       </div>
//                     </div>
//                   </div>
//                 </>
//               )}

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-required" className="text-right">
//                   Required
//                 </Label>
//                 <div className="col-span-3">
//                   <Checkbox
//                     id="subspec-required"
//                     checked={newSubSpecRequired}
//                     onCheckedChange={(checked) => setNewSubSpecRequired(checked as boolean)}
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-active" className="text-right">
//                   Active
//                 </Label>
//                 <div className="col-span-3">
//                   <Checkbox
//                     id="subspec-active"
//                     checked={newSubSpecActive}
//                     onCheckedChange={(checked) => setNewSubSpecActive(checked as boolean)}
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-end">
//                 <Button onClick={handleAddSubSpecField} type="button">
//                   Add
//                 </Button>
//               </div>
//             </div>
//           )}

//           {specOptions.length > 0 && (
//             <div className="mt-4">
//               <Label className="block mb-2">Current Sub Specifications</Label>
//               <div className="border rounded-md overflow-hidden">
//                 <table className="w-full">
//                   <thead className="bg-muted">
//                     <tr>
//                       <th className="text-left p-2">Name</th>
//                       <th className="text-left p-2">Type</th>
//                       <th className="text-left p-2">Required</th>
//                       <th className="text-left p-2">Active</th>
//                       <th className="text-left p-2">Dimension</th>
//                       <th className="text-left p-2">Units</th>
//                       <th className="text-right p-2">Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y">
//                     {specOptions.map((subSpec, index) => (
//                       <tr key={index}>
//                         <td className="p-2">{subSpec.name}</td>
//                         <td className="p-2">{formatSpecificationType(subSpec.type)}</td>
//                         <td className="p-2">{subSpec.required ? "Yes" : "No"}</td>
//                         <td className="p-2">{subSpec.isActive ? "Yes" : "No"}</td>
//                         <td className="p-2">{subSpec.hasDimension ? "Yes" : "No"}</td>
//                         <td className="p-2">
//                           {subSpec.hasDimension ? (
//                             <div className="text-xs">{subSpec.allowedUnits?.join(", ") || "None"}</div>
//                           ) : (
//                             "N/A"
//                           )}
//                         </td>
//                         <td className="p-2 text-right">
//                           <Button
//                             onClick={() => handleRemoveSubSpecField(index)}
//                             size="sm"
//                             variant="ghost"
//                             className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                           >
//                             <Trash2 className="h-4 w-4" />
//                             <span className="sr-only">Delete</span>
//                           </Button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           )}
//         </div>

//         <div className="flex justify-end space-x-2 pt-4">
//           <Button variant="outline" onClick={() => router.push("/admin/specification")} disabled={isSubmitting}>
//             Cancel
//           </Button>
//           <Button
//             onClick={handleAddSpecification}
//             disabled={isSubmitting || !name.trim() || (type === "DROPDOWN" && suggestions.length === 0)}
//             className="min-w-[120px]"
//           >
//             {isSubmitting ? (
//               <>
//                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                 Saving...
//               </>
//             ) : (
//               "Save Specification"
//             )}
//           </Button>
//         </div>
//       </div>
//       {/* Add the duplicate specification dialog component to the JSX, right before the closing div of the main container */}
//       {/* Duplicate Specification Dialog */}
//       <Dialog open={showDuplicateModal} onOpenChange={setShowDuplicateModal}>
//         <DialogContent className="sm:max-w-md border-gray-200">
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
//               className="mt-2 sm:mt-0"
//             >
//               Close
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   )
// }
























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

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function AddSpecificationPage() {
//   const router = useRouter()
//   const { toast } = useToast()
//   const [specGroups, setSpecGroups] = useState<Array<{ id: string; name: string }>>([])
//   const [availableUnits, setAvailableUnits] = useState<string[]>([])
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [formError, setFormError] = useState<string | null>(null)

//   // Add this state variable near the top of the component with other state variables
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

//         const data = await response.json()
//         const units = data.data || []
//         setAvailableUnits(units.length > 0 ? units : [])
//         if (units.length > 0) {
//           setSelectedUnits([units[0]])
//           setNewSubSpecSelectedUnits([units[0]])
//         }
//       } catch (error) {
//         console.error("Error fetching units:", error)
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
//       // Remove the unit if it's already selected
//       updatedUnits = currentUnits.filter((u) => u !== unit)
//     } else {
//       // Add the unit if it's not already selected
//       updatedUnits = [...currentUnits, unit]
//     }

//     // If all units are deselected, uncheck hasDimension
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
//       // Remove the unit if it's already selected
//       updatedUnits = currentUnits.filter((u) => u !== unit)
//     } else {
//       // Add the unit if it's not already selected
//       updatedUnits = [...currentUnits, unit]
//     }

//     // If all units are deselected, uncheck hasDimension
//     if (updatedUnits.length === 0) {
//       setNewSubSpecHasDimension(false)
//     }

//     setNewSubSpecSelectedUnits(updatedUnits)
//   }

//   // Handle adding a suggestion
//   function handleAddSuggestion() {
//     if (!newSuggestion.trim()) return

//     // Create a new array with the new suggestion
//     const newSuggestions = [...suggestions, newSuggestion.trim()]

//     // Update state
//     setSuggestions(newSuggestions)

//     // Clear the input
//     setNewSuggestion("")
//   }

//   // Handle adding a subspecification suggestion
//   function handleAddSubSpecSuggestion() {
//     if (!newSubSpecSuggestion.trim()) return

//     // Create a new array with the new suggestion
//     const newSubSpecSuggestionsList = [...newSubSpecSuggestions, newSubSpecSuggestion.trim()]

//     // Update state
//     setNewSubSpecSuggestions(newSubSpecSuggestionsList)

//     // Clear the input
//     setNewSubSpecSuggestion("")
//   }

//   // Handle adding a subspecification
//   const handleAddSubSpecField = () => {
//     // Reset error state
//     setSubSpecNameError(null)

//     // Validate name is not empty
//     if (!newSubSpecName.trim()) {
//       setSubSpecNameError("Name cannot be empty")
//       return
//     }

//     // Check if this name is already used in the current form
//     const isDuplicate = specOptions.some(
//       (option) => option.name.toLowerCase().trim() === newSubSpecName.toLowerCase().trim(),
//     )

//     if (isDuplicate) {
//       setSubSpecNameError("This name is already used in another subspecification")
//       return
//     }

//     // Add the subspecification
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

//     // Hide form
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

//   // Replace the handleAddSpecification function with this updated version that shows a dialog for duplicates
//   const handleAddSpecification = async () => {
//     try {
//       // Reset error state
//       setFormError(null)
//       setIsSubmitting(true)

//       // Basic validation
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

//       // Create the payload with all required fields
//       const payload: any = {
//         name: name.trim(),
//         type,
//         isRequired,
//         isActive,
//       }

//       // Only add optional fields if they have values
//       if (type === "DROPDOWN") {
//         // Just include suggestions as an array - this is what the server schema expects
//         payload.suggestions = suggestions
//       }

//       if (priority !== 0) {
//         payload.priority = priority
//       }

//       if (hasDimension) {
//         payload.hasDimension = true
//         payload.allowedUnits = selectedUnits
//       }

//       // Make sure to include the service ID (groupId) if selected
//       if (groupId) {
//         payload.serviceId = groupId
//         // Also include specificationGroupId for backward compatibility
//         payload.specificationGroupId = groupId
//       }

//       // Only add subspecifications if there are any
//       if (specOptions.length > 0) {
//         payload.hasSubSpecification = true
//         payload.subSpecifications = specOptions.map((option) => ({
//           name: option.name.trim(),
//           type: option.type,
//           isRequired: option.required,
//           isActive: option.isActive,
//           hasDimension: option.hasDimension,
//           allowedUnits: option.hasDimension ? option.allowedUnits : [],
//           defaultUnit: null,
//           suggestions: option.type === "DROPDOWN" ? option.suggestions : [],
//           allowCustom: option.type === "DROPDOWN" ? option.allowCustom : false,
//         }))
//       } else {
//         // Explicitly set hasSubSpecification to false
//         payload.hasSubSpecification = false
//       }

//       console.log("Sending payload:", JSON.stringify(payload, null, 2))

//       // Make the API request
//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//         cache: "no-store",
//       })

//       // Get the response data
//       let responseData
//       try {
//         responseData = await response.json()
//         console.log("API Response:", JSON.stringify(responseData, null, 2))
//       } catch (e) {
//         console.error("Error parsing response:", e)
//         responseData = { message: "Could not parse response" }
//       }

//       // Check for duplicate specification error
//       if (!response.ok) {
//         const errorMessage = responseData.error?.message || responseData.message || `Server error: ${response.status}`

//         // Check if the error is related to a duplicate specification
//         if (
//           errorMessage.toLowerCase().includes("unique constraint") ||
//           errorMessage.toLowerCase().includes("already exists") ||
//           errorMessage.toLowerCase().includes("duplicate") ||
//           (errorMessage.toLowerCase().includes("specification") && errorMessage.toLowerCase().includes("exists"))
//         ) {
//           // Show the duplicate specification dialog instead of an error message
//           setDuplicateSpecName(name.trim())
//           setShowDuplicateModal(true)
//         } else {
//           // For other errors, show the error message
//           setFormError(errorMessage)
//         }

//         setIsSubmitting(false)
//         return
//       }

//       // Check if suggestions were saved correctly
//       if (
//         type === "DROPDOWN" &&
//         responseData.data &&
//         Array.isArray(responseData.data.suggestions) &&
//         responseData.data.suggestions.length === 0
//       ) {
//         // If the server didn't save the suggestions, try to update them
//         try {
//           console.log("Server didn't save suggestions, attempting to update them separately")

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
//         } catch (updateError) {
//           console.error("Error updating suggestions:", updateError)
//         }
//       }

//       // Success!
//       toast({
//         title: "Success",
//         description: "Specification created successfully!",
//       })

//       // Redirect to specifications page after a short delay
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

//   // Add this near the top of the component with other useEffects
//   useEffect(() => {
//     console.log("Suggestions state updated:", suggestions)
//   }, [suggestions])

//   useEffect(() => {
//     console.log("SubSpec suggestions state updated:", newSubSpecSuggestions)
//   }, [newSubSpecSuggestions])

//   return (
//     <div className="container mx-auto py-10">
//       <div className="flex items-center justify-between mb-6">
//         <h1 className="text-2xl font-bold">Add New Specification</h1>
//         <Button onClick={() => router.push("/admin/specification")}>
//           <ArrowLeft className="h-4 w-4 mr-2" />
//           Back
//         </Button>
//       </div>

//       {formError && (
//         <Alert variant="destructive" className="mb-6">
//           <AlertCircle className="h-4 w-4" />
//           <AlertTitle>Error</AlertTitle>
//           <AlertDescription>{formError}</AlertDescription>
//         </Alert>
//       )}

//       <div className="space-y-6 bg-white p-6 rounded-lg shadow-sm border">
//         {/* Specification Details */}
//         <div className="space-y-4">
//           <div className="grid grid-cols-4 items-start gap-4">
//             <Label htmlFor="name" className="text-right pt-2">
//               Name
//             </Label>
//             <div className="col-span-3">
//               <Input
//                 id="name"
//                 value={name}
//                 onChange={(e) => {
//                   setName(e.target.value)
//                   // Clear any previous errors when the user types
//                   if (formError) setFormError(null)
//                 }}
//                 placeholder="Enter specification name"
//               />
//             </div>
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="type" className="text-right">
//               Type
//             </Label>
//             <Select value={type} onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => setType(value)}>
//               <SelectTrigger className="col-span-3">
//                 <SelectValue placeholder="Select type" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="TEXT">Text</SelectItem>
//                 <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                 <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>

//           {type === "DROPDOWN" && (
//             <>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="suggestions" className="text-right">
//                   Suggestions
//                 </Label>
//                 <div className="col-span-3 flex space-x-2">
//                   <Input
//                     id="suggestions"
//                     value={newSuggestion}
//                     onChange={(e) => setNewSuggestion(e.target.value)}
//                     placeholder="Enter a suggestion"
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter") {
//                         e.preventDefault()
//                         handleAddSuggestion()
//                       }
//                     }}
//                   />
//                   <Button
//                     onClick={() => {
//                       handleAddSuggestion()
//                     }}
//                     type="button"
//                   >
//                     Add
//                   </Button>
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-start gap-4">
//                 <div className="text-right">
//                   <Label>Current Suggestions ({suggestions.length})</Label>
//                 </div>
//                 <div className="col-span-3 border rounded-md overflow-y-auto max-h-[200px]">
//                   {suggestions.length === 0 ? (
//                     <div className="p-3 text-gray-500 text-sm">No suggestions added yet</div>
//                   ) : (
//                     <ul className="divide-y">
//                       {suggestions.map((suggestion, index) => (
//                         <li
//                           key={`suggestion-${index}`}
//                           className="flex justify-between items-center p-2 hover:bg-gray-50"
//                         >
//                           <span className="truncate">{suggestion}</span>
//                           <Button
//                             variant="ghost"
//                             size="sm"
//                             onClick={() => {
//                               const newSuggestions = suggestions.filter((_, i) => i !== index)
//                               setSuggestions(newSuggestions)
//                             }}
//                             className="h-8 w-8 p-0 text-gray-500 hover:text-red-600"
//                           >
//                             <Trash2 className="h-4 w-4" />
//                             <span className="sr-only">Delete</span>
//                           </Button>
//                         </li>
//                       ))}
//                     </ul>
//                   )}
//                 </div>
//               </div>
//             </>
//           )}

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="group" className="text-right">
//               Specification service
//             </Label>
//             <Select value={groupId} onValueChange={(value) => setGroupId(value)}>
//               <SelectTrigger className="col-span-3">
//                 <SelectValue placeholder="Select a service" />
//               </SelectTrigger>
//               <SelectContent>
//                 {specGroups && specGroups.length > 0 ? (
//                   specGroups.map((group) => (
//                     <SelectItem key={group.id} value={group.id}>
//                       {group.name}
//                     </SelectItem>
//                   ))
//                 ) : (
//                   <div className="p-2 text-muted-foreground">No groups available</div>
//                 )}
//               </SelectContent>
//             </Select>
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="priority" className="text-right">
//               Priority
//             </Label>
//             <Input
//               id="priority"
//               type="number"
//               value={priority}
//               onChange={(e) => setPriority(Number.parseInt(e.target.value) || 0)}
//               className="col-span-3"
//               min="0"
//             />
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="has-dimension" className="text-right">
//               Has Dimension
//             </Label>
//             <Checkbox
//               id="has-dimension"
//               checked={hasDimension}
//               onCheckedChange={(checked) => setHasDimension(checked as boolean)}
//             />
//           </div>

//           {hasDimension && (
//             <>
//               <div className="grid grid-cols-4 items-start gap-4">
//                 <Label className="text-right pt-2">Units</Label>
//                 <div className="col-span-3">
//                   <div className="border rounded-md p-3">
//                     <div className="space-y-2">
//                       {availableUnits.map((unit) => (
//                         <div key={unit} className="flex items-center space-x-2">
//                           <Checkbox
//                             id={`unit-${unit}`}
//                             checked={selectedUnits.includes(unit)}
//                             onCheckedChange={() => toggleUnitSelection(unit)}
//                           />
//                           <Label htmlFor={`unit-${unit}`}>{unit}</Label>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                   <div className="mt-2 text-sm text-muted-foreground">
//                     Selected units: {selectedUnits.join(", ") || "None"}
//                   </div>
//                 </div>
//               </div>
//             </>
//           )}

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="isRequired" className="text-right">
//               Required
//             </Label>
//             <Checkbox
//               id="isRequired"
//               checked={isRequired}
//               onCheckedChange={(checked) => setIsRequired(checked as boolean)}
//             />
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="isActive" className="text-right">
//               Active
//             </Label>
//             <Checkbox id="isActive" checked={isActive} onCheckedChange={(checked) => setIsActive(checked as boolean)} />
//           </div>
//         </div>

//         {/* Sub Specifications Section */}
//         <div className="space-y-4 border-t pt-4">
//           <div className="flex items-center justify-between">
//             <Label className="text-lg font-medium">Sub Specifications</Label>

//             {/* Button to show/hide subspecification form */}
//             <Button
//               onClick={() => setShowSubSpecForm(!showSubSpecForm)}
//               type="button"
//               size="sm"
//               variant={showSubSpecForm ? "secondary" : "default"}
//               className="flex items-center gap-1"
//             >
//               <Plus className="h-4 w-4" />
//               {showSubSpecForm ? "Cancel" : "Add Sub Specification"}
//             </Button>
//           </div>

//           {/* Conditionally render the subspecification form */}
//           {showSubSpecForm && (
//             <div className="border rounded-md p-4 space-y-4">
//               <div className="grid grid-cols-4 items-start gap-4">
//                 <Label htmlFor="subspec-name" className="text-right pt-2">
//                   Name
//                 </Label>
//                 <div className="col-span-3 space-y-2">
//                   <Input
//                     id="subspec-name"
//                     value={newSubSpecName}
//                     onChange={(e) => {
//                       setNewSubSpecName(e.target.value)
//                       if (subSpecNameError) setSubSpecNameError(null)
//                     }}
//                     placeholder="e.g., Tolerance"
//                     className={`${subSpecNameError ? "border-red-500 ring-1 ring-red-500" : ""}`}
//                   />
//                   {subSpecNameError && <div className="text-red-500 text-sm font-medium">{subSpecNameError}</div>}
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-type" className="text-right">
//                   Type
//                 </Label>
//                 <Select
//                   value={newSubSpecType}
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => setNewSubSpecType(value)}
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select type" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="TEXT">Text</SelectItem>
//                     <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                     <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               {newSubSpecType === "DROPDOWN" && (
//                 <>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="subspec-suggestions" className="text-right">
//                       Suggestions
//                     </Label>
//                     <div className="col-span-3 flex space-x-2">
//                       <Input
//                         id="subspec-suggestions"
//                         value={newSubSpecSuggestion}
//                         onChange={(e) => setNewSubSpecSuggestion(e.target.value)}
//                         placeholder="Enter a suggestion"
//                         onKeyDown={(e) => {
//                           if (e.key === "Enter") {
//                             e.preventDefault()
//                             handleAddSubSpecSuggestion()
//                           }
//                         }}
//                       />
//                       <Button
//                         onClick={() => {
//                           handleAddSubSpecSuggestion()
//                         }}
//                         type="button"
//                       >
//                         Add
//                       </Button>
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-4 items-start gap-4">
//                     <div className="text-right">
//                       <Label>Current Suggestions ({newSubSpecSuggestions.length})</Label>
//                     </div>
//                     <div className="col-span-3 border rounded-md overflow-y-auto max-h-[150px]">
//                       {newSubSpecSuggestions.length === 0 ? (
//                         <div className="p-3 text-gray-500 text-sm">No suggestions added yet</div>
//                       ) : (
//                         <ul className="divide-y">
//                           {newSubSpecSuggestions.map((suggestion, index) => (
//                             <li
//                               key={`subspec-suggestion-${index}`}
//                               className="flex justify-between items-center p-2 hover:bg-gray-50"
//                             >
//                               <span className="truncate">{suggestion}</span>
//                               <Button
//                                 variant="ghost"
//                                 size="sm"
//                                 onClick={() => {
//                                   const newSubSpecSuggestionsList = newSubSpecSuggestions.filter((_, i) => i !== index)
//                                   setNewSubSpecSuggestions(newSubSpecSuggestionsList)
//                                 }}
//                                 className="h-8 w-8 p-0 text-gray-500 hover:text-red-600"
//                               >
//                                 <Trash2 className="h-4 w-4" />
//                                 <span className="sr-only">Delete</span>
//                               </Button>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </div>
//                   </div>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="subspec-allow-custom" className="text-right">
//                       Allow Custom Input
//                     </Label>
//                     <div className="col-span-3 flex items-center gap-2">
//                       <Checkbox
//                         id="subspec-allow-custom"
//                         checked={newSubSpecAllowCustom}
//                         onCheckedChange={(checked) => setNewSubSpecAllowCustom(checked as boolean)}
//                       />
//                       <span className="text-sm text-muted-foreground">
//                         Allow users to enter custom values not in the suggestions list
//                       </span>
//                     </div>
//                   </div>
//                 </>
//               )}

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-has-dimension" className="text-right">
//                   Has Dimension
//                 </Label>
//                 <div className="col-span-3">
//                   <Checkbox
//                     id="subspec-has-dimension"
//                     checked={newSubSpecHasDimension}
//                     onCheckedChange={(checked) => setNewSubSpecHasDimension(checked as boolean)}
//                   />
//                 </div>
//               </div>

//               {newSubSpecHasDimension && (
//                 <>
//                   <div className="grid grid-cols-4 items-start gap-4">
//                     <Label className="text-right pt-2">Units</Label>
//                     <div className="col-span-3">
//                       <div className="border rounded-md p-3">
//                         <div className="space-y-2">
//                           {availableUnits.map((unit) => (
//                             <div key={unit} className="flex items-center space-x-2">
//                               <Checkbox
//                                 id={`subspec-unit-${unit}`}
//                                 checked={newSubSpecSelectedUnits.includes(unit)}
//                                 onCheckedChange={() => toggleSubSpecUnitSelection(unit)}
//                               />
//                               <Label htmlFor={`subspec-unit-${unit}`}>{unit}</Label>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                       <div className="mt-2 text-sm text-muted-foreground">
//                         Selected units: {newSubSpecSelectedUnits.join(", ") || "None"}
//                       </div>
//                     </div>
//                   </div>
//                 </>
//               )}

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-required" className="text-right">
//                   Required
//                 </Label>
//                 <div className="col-span-3">
//                   <Checkbox
//                     id="subspec-required"
//                     checked={newSubSpecRequired}
//                     onCheckedChange={(checked) => setNewSubSpecRequired(checked as boolean)}
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-active" className="text-right">
//                   Active
//                 </Label>
//                 <div className="col-span-3">
//                   <Checkbox
//                     id="subspec-active"
//                     checked={newSubSpecActive}
//                     onCheckedChange={(checked) => setNewSubSpecActive(checked as boolean)}
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-end">
//                 <Button onClick={handleAddSubSpecField} type="button">
//                   Add
//                 </Button>
//               </div>
//             </div>
//           )}

//           {specOptions.length > 0 && (
//             <div className="mt-4">
//               <Label className="block mb-2">Current Sub Specifications</Label>
//               <div className="border rounded-md overflow-hidden">
//                 <table className="w-full">
//                   <thead className="bg-muted">
//                     <tr>
//                       <th className="text-left p-2">Name</th>
//                       <th className="text-left p-2">Type</th>
//                       <th className="text-left p-2">Required</th>
//                       <th className="text-left p-2">Active</th>
//                       <th className="text-left p-2">Dimension</th>
//                       <th className="text-left p-2">Units</th>
//                       <th className="text-right p-2">Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y">
//                     {specOptions.map((subSpec, index) => (
//                       <tr key={index}>
//                         <td className="p-2">{subSpec.name}</td>
//                         <td className="p-2">{formatSpecificationType(subSpec.type)}</td>
//                         <td className="p-2">{subSpec.required ? "Yes" : "No"}</td>
//                         <td className="p-2">{subSpec.isActive ? "Yes" : "No"}</td>
//                         <td className="p-2">{subSpec.hasDimension ? "Yes" : "No"}</td>
//                         <td className="p-2">
//                           {subSpec.hasDimension ? (
//                             <div className="text-xs">{subSpec.allowedUnits?.join(", ") || "None"}</div>
//                           ) : (
//                             "N/A"
//                           )}
//                         </td>
//                         <td className="p-2 text-right">
//                           <Button
//                             onClick={() => handleRemoveSubSpecField(index)}
//                             size="sm"
//                             variant="ghost"
//                             className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                           >
//                             <Trash2 className="h-4 w-4" />
//                             <span className="sr-only">Delete</span>
//                           </Button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           )}
//         </div>

//         <div className="flex justify-end space-x-2 pt-4">
//           <Button variant="outline" onClick={() => router.push("/admin/specification")} disabled={isSubmitting}>
//             Cancel
//           </Button>
//           <Button
//             onClick={handleAddSpecification}
//             disabled={isSubmitting || !name.trim() || (type === "DROPDOWN" && suggestions.length === 0)}
//             className="min-w-[120px]"
//           >
//             {isSubmitting ? (
//               <>
//                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                 Saving...
//               </>
//             ) : (
//               "Save Specification"
//             )}
//           </Button>
//         </div>
//       </div>
//       {/* Add the duplicate specification dialog component to the JSX, right before the closing div of the main container */}
//       {/* Duplicate Specification Dialog */}
//       <Dialog open={showDuplicateModal} onOpenChange={setShowDuplicateModal}>
//         <DialogContent className="sm:max-w-md border-gray-200">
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
//               className="mt-2 sm:mt-0"
//             >
//               Close
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   )
// }
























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

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function AddSpecificationPage() {
//   const router = useRouter()
//   const { toast } = useToast()
//   const [specGroups, setSpecGroups] = useState<Array<{ id: string; name: string }>>([])
//   const [availableUnits, setAvailableUnits] = useState<string[]>([])
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [formError, setFormError] = useState<string | null>(null)

//   // Add this state variable near the top of the component with other state variables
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

//         const data = await response.json()
//         const units = data.data || []
//         setAvailableUnits(units.length > 0 ? units : [])
//         if (units.length > 0) {
//           setSelectedUnits([units[0]])
//           setNewSubSpecSelectedUnits([units[0]])
//         }
//       } catch (error) {
//         console.error("Error fetching units:", error)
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
//       // Remove the unit if it's already selected
//       updatedUnits = currentUnits.filter((u) => u !== unit)
//     } else {
//       // Add the unit if it's not already selected
//       updatedUnits = [...currentUnits, unit]
//     }

//     // If all units are deselected, uncheck hasDimension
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
//       // Remove the unit if it's already selected
//       updatedUnits = currentUnits.filter((u) => u !== unit)
//     } else {
//       // Add the unit if it's not already selected
//       updatedUnits = [...currentUnits, unit]
//     }

//     // If all units are deselected, uncheck hasDimension
//     if (updatedUnits.length === 0) {
//       setNewSubSpecHasDimension(false)
//     }

//     setNewSubSpecSelectedUnits(updatedUnits)
//   }

//   // Handle adding a suggestion
//   function handleAddSuggestion() {
//     if (!newSuggestion.trim()) return

//     // Create a new array with the new suggestion
//     const newSuggestions = [...suggestions, newSuggestion.trim()]

//     // Update state
//     setSuggestions(newSuggestions)

//     // Clear the input
//     setNewSuggestion("")
//   }

//   // Handle adding a subspecification suggestion
//   function handleAddSubSpecSuggestion() {
//     if (!newSubSpecSuggestion.trim()) return

//     // Create a new array with the new suggestion
//     const newSubSpecSuggestionsList = [...newSubSpecSuggestions, newSubSpecSuggestion.trim()]

//     // Update state
//     setNewSubSpecSuggestions(newSubSpecSuggestionsList)

//     // Clear the input
//     setNewSubSpecSuggestion("")
//   }

//   // Handle adding a subspecification
//   const handleAddSubSpecField = () => {
//     // Reset error state
//     setSubSpecNameError(null)

//     // Validate name is not empty
//     if (!newSubSpecName.trim()) {
//       setSubSpecNameError("Name cannot be empty")
//       return
//     }

//     // Check if this name is already used in the current form
//     const isDuplicate = specOptions.some(
//       (option) => option.name.toLowerCase().trim() === newSubSpecName.toLowerCase().trim(),
//     )

//     if (isDuplicate) {
//       setSubSpecNameError("This name is already used in another subspecification")
//       return
//     }

//     // Add the subspecification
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

//     // Hide form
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

//   // Replace the handleAddSpecification function with this updated version that shows a dialog for duplicates
//   const handleAddSpecification = async () => {
//     try {
//       // Reset error state
//       setFormError(null)
//       setIsSubmitting(true)

//       // Basic validation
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

//       // Create the payload with all required fields
//       const payload: any = {
//         name: name.trim(),
//         type,
//         isRequired,
//         isActive,
//         allowCustom,
//       }

//       // Only add optional fields if they have values
//       if (type === "DROPDOWN") {
//         // Include suggestions as an array
//         payload.suggestions = suggestions
//       }

//       if (priority !== 0) {
//         payload.priority = priority
//       }

//       // Make sure to include the service ID (groupId) if selected
//       if (groupId) {
//         payload.serviceId = groupId
//         // Also include specificationGroupId for backward compatibility
//         payload.specificationGroupId = groupId
//       }

//       // We'll add hasDimension and allowedUnits in a follow-up update to ensure they're saved correctly

//       // Only add subspecifications if there are any
//       if (specOptions.length > 0) {
//         payload.hasSubSpecification = true
//         payload.subSpecifications = specOptions.map((option) => ({
//           name: option.name.trim(),
//           type: option.type,
//           isRequired: option.required,
//           isActive: option.isActive,
//           // For subspecs, include hasDimension and allowedUnits directly as they seem to be handled differently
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
//         // Explicitly set hasSubSpecification to false
//         payload.hasSubSpecification = false
//       }

//       console.log("Sending payload:", JSON.stringify(payload, null, 2))

//       // Make the API request
//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//         cache: "no-store",
//       })

//       // Get the response data
//       let responseData
//       try {
//         responseData = await response.json()
//         console.log("API Response:", JSON.stringify(responseData, null, 2))
//       } catch (e) {
//         console.error("Error parsing response:", e)
//         responseData = { message: "Could not parse response" }
//       }

//       // Check for duplicate specification error
//       if (!response.ok) {
//         const errorMessage = responseData.error?.message || responseData.message || `Server error: ${response.status}`

//         // Check if the error is related to a duplicate specification
//         if (
//           errorMessage.toLowerCase().includes("unique constraint") ||
//           errorMessage.toLowerCase().includes("already exists") ||
//           errorMessage.toLowerCase().includes("duplicate") ||
//           (errorMessage.toLowerCase().includes("specification") && errorMessage.toLowerCase().includes("exists"))
//         ) {
//           // Show the duplicate specification dialog instead of an error message
//           setDuplicateSpecName(name.trim())
//           setShowDuplicateModal(true)
//         } else {
//           // For other errors, show the error message
//           setFormError(errorMessage)
//         }

//         setIsSubmitting(false)
//         return
//       }

//       // Now the specification is created successfully, let's update it with dimension and unit information
//       // if hasDimension was checked and units were selected
//       if (hasDimension && selectedUnits.length > 0 && responseData.data && responseData.data.id) {
//         try {
//           console.log("Updating specification with dimension and unit data")

//           const updatePayload = {
//             hasDimension: true,
//             allowedUnits: selectedUnits,
//             defaultUnit: selectedUnits[0],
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
//       }

//       // Check if suggestions were saved correctly for DROPDOWN type
//       if (
//         type === "DROPDOWN" &&
//         responseData.data &&
//         Array.isArray(responseData.data.suggestions) &&
//         responseData.data.suggestions.length === 0 &&
//         suggestions.length > 0
//       ) {
//         // If the server didn't save the suggestions, try to update them
//         try {
//           console.log("Server didn't save suggestions, attempting to update them separately")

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
//         } catch (updateError) {
//           console.error("Error updating suggestions:", updateError)
//         }
//       }

//       // Success!
//       toast({
//         title: "Success",
//         description: "Specification created successfully!",
//       })

//       // Redirect to specifications page after a short delay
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

//   // Add this near the top of the component with other useEffects
//   useEffect(() => {
//     console.log("Suggestions state updated:", suggestions)
//   }, [suggestions])

//   useEffect(() => {
//     console.log("SubSpec suggestions state updated:", newSubSpecSuggestions)
//   }, [newSubSpecSuggestions])

//   return (
//     <div className="container mx-auto py-10">
//       <div className="flex items-center justify-between mb-6">
//         <h1 className="text-2xl font-bold">Add New Specification</h1>
//         <Button onClick={() => router.push("/admin/specification")}>
//           <ArrowLeft className="h-4 w-4 mr-2" />
//           Back
//         </Button>
//       </div>

//       {formError && (
//         <Alert variant="destructive" className="mb-6">
//           <AlertCircle className="h-4 w-4" />
//           <AlertTitle>Error</AlertTitle>
//           <AlertDescription>{formError}</AlertDescription>
//         </Alert>
//       )}

//       <div className="space-y-6 bg-white p-6 rounded-lg shadow-sm border">
//         {/* Specification Details */}
//         <div className="space-y-4">
//           <div className="grid grid-cols-4 items-start gap-4">
//             <Label htmlFor="name" className="text-right pt-2">
//               Name
//             </Label>
//             <div className="col-span-3">
//               <Input
//                 id="name"
//                 value={name}
//                 onChange={(e) => {
//                   setName(e.target.value)
//                   // Clear any previous errors when the user types
//                   if (formError) setFormError(null)
//                 }}
//                 placeholder="Enter specification name"
//               />
//             </div>
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="type" className="text-right">
//               Type
//             </Label>
//             <Select value={type} onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => setType(value)}>
//               <SelectTrigger className="col-span-3">
//                 <SelectValue placeholder="Select type" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="TEXT">Text</SelectItem>
//                 <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                 <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>

//           {type === "DROPDOWN" && (
//             <>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="suggestions" className="text-right">
//                   Suggestions
//                 </Label>
//                 <div className="col-span-3 flex space-x-2">
//                   <Input
//                     id="suggestions"
//                     value={newSuggestion}
//                     onChange={(e) => setNewSuggestion(e.target.value)}
//                     placeholder="Enter a suggestion"
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter") {
//                         e.preventDefault()
//                         handleAddSuggestion()
//                       }
//                     }}
//                   />
//                   <Button
//                     onClick={() => {
//                       handleAddSuggestion()
//                     }}
//                     type="button"
//                   >
//                     Add
//                   </Button>
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-start gap-4">
//                 <div className="text-right">
//                   <Label>Current Suggestions ({suggestions.length})</Label>
//                 </div>
//                 <div className="col-span-3 border rounded-md overflow-y-auto max-h-[200px]">
//                   {suggestions.length === 0 ? (
//                     <div className="p-3 text-gray-500 text-sm">No suggestions added yet</div>
//                   ) : (
//                     <ul className="divide-y">
//                       {suggestions.map((suggestion, index) => (
//                         <li
//                           key={`suggestion-${index}`}
//                           className="flex justify-between items-center p-2 hover:bg-gray-50"
//                         >
//                           <span className="truncate">{suggestion}</span>
//                           <Button
//                             variant="ghost"
//                             size="sm"
//                             onClick={() => {
//                               const newSuggestions = suggestions.filter((_, i) => i !== index)
//                               setSuggestions(newSuggestions)
//                             }}
//                             className="h-8 w-8 p-0 text-gray-500 hover:text-red-600"
//                           >
//                             <Trash2 className="h-4 w-4" />
//                             <span className="sr-only">Delete</span>
//                           </Button>
//                         </li>
//                       ))}
//                     </ul>
//                   )}
//                 </div>
//               </div>
//             </>
//           )}

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="group" className="text-right">
//               Specification service
//             </Label>
//             <Select value={groupId} onValueChange={(value) => setGroupId(value)}>
//               <SelectTrigger className="col-span-3">
//                 <SelectValue placeholder="Select a service" />
//               </SelectTrigger>
//               <SelectContent>
//                 {specGroups && specGroups.length > 0 ? (
//                   specGroups.map((group) => (
//                     <SelectItem key={group.id} value={group.id}>
//                       {group.name}
//                     </SelectItem>
//                   ))
//                 ) : (
//                   <div className="p-2 text-muted-foreground">No groups available</div>
//                 )}
//               </SelectContent>
//             </Select>
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="priority" className="text-right">
//               Priority
//             </Label>
//             <Input
//               id="priority"
//               type="number"
//               value={priority}
//               onChange={(e) => setPriority(Number.parseInt(e.target.value) || 0)}
//               className="col-span-3"
//               min="0"
//             />
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="has-dimension" className="text-right">
//               Has Dimension
//             </Label>
//             <Checkbox
//               id="has-dimension"
//               checked={hasDimension}
//               onCheckedChange={(checked) => setHasDimension(checked as boolean)}
//             />
//           </div>

//           {hasDimension && (
//             <>
//               <div className="grid grid-cols-4 items-start gap-4">
//                 <Label className="text-right pt-2">Units</Label>
//                 <div className="col-span-3">
//                   <div className="border rounded-md p-3">
//                     <div className="space-y-2">
//                       {availableUnits.map((unit) => (
//                         <div key={unit} className="flex items-center space-x-2">
//                           <Checkbox
//                             id={`unit-${unit}`}
//                             checked={selectedUnits.includes(unit)}
//                             onCheckedChange={() => toggleUnitSelection(unit)}
//                           />
//                           <Label htmlFor={`unit-${unit}`}>{unit}</Label>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                   <div className="mt-2 text-sm text-muted-foreground">
//                     Selected units: {selectedUnits.join(", ") || "None"}
//                   </div>
//                 </div>
//               </div>
//             </>
//           )}

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="isRequired" className="text-right">
//               Required
//             </Label>
//             <Checkbox
//               id="isRequired"
//               checked={isRequired}
//               onCheckedChange={(checked) => setIsRequired(checked as boolean)}
//             />
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="isActive" className="text-right">
//               Active
//             </Label>
//             <Checkbox id="isActive" checked={isActive} onCheckedChange={(checked) => setIsActive(checked as boolean)} />
//           </div>
//         </div>

//         {/* Sub Specifications Section */}
//         <div className="space-y-4 border-t pt-4">
//           <div className="flex items-center justify-between">
//             <Label className="text-lg font-medium">Sub Specifications</Label>

//             {/* Button to show/hide subspecification form */}
//             <Button
//               onClick={() => setShowSubSpecForm(!showSubSpecForm)}
//               type="button"
//               size="sm"
//               variant={showSubSpecForm ? "secondary" : "default"}
//               className="flex items-center gap-1"
//             >
//               <Plus className="h-4 w-4" />
//               {showSubSpecForm ? "Cancel" : "Add Sub Specification"}
//             </Button>
//           </div>

//           {/* Conditionally render the subspecification form */}
//           {showSubSpecForm && (
//             <div className="border rounded-md p-4 space-y-4">
//               <div className="grid grid-cols-4 items-start gap-4">
//                 <Label htmlFor="subspec-name" className="text-right pt-2">
//                   Name
//                 </Label>
//                 <div className="col-span-3 space-y-2">
//                   <Input
//                     id="subspec-name"
//                     value={newSubSpecName}
//                     onChange={(e) => {
//                       setNewSubSpecName(e.target.value)
//                       if (subSpecNameError) setSubSpecNameError(null)
//                     }}
//                     placeholder="e.g., Tolerance"
//                     className={`${subSpecNameError ? "border-red-500 ring-1 ring-red-500" : ""}`}
//                   />
//                   {subSpecNameError && <div className="text-red-500 text-sm font-medium">{subSpecNameError}</div>}
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-type" className="text-right">
//                   Type
//                 </Label>
//                 <Select
//                   value={newSubSpecType}
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => setNewSubSpecType(value)}
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select type" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="TEXT">Text</SelectItem>
//                     <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                     <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               {newSubSpecType === "DROPDOWN" && (
//                 <>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="subspec-suggestions" className="text-right">
//                       Suggestions
//                     </Label>
//                     <div className="col-span-3 flex space-x-2">
//                       <Input
//                         id="subspec-suggestions"
//                         value={newSubSpecSuggestion}
//                         onChange={(e) => setNewSubSpecSuggestion(e.target.value)}
//                         placeholder="Enter a suggestion"
//                         onKeyDown={(e) => {
//                           if (e.key === "Enter") {
//                             e.preventDefault()
//                             handleAddSubSpecSuggestion()
//                           }
//                         }}
//                       />
//                       <Button
//                         onClick={() => {
//                           handleAddSubSpecSuggestion()
//                         }}
//                         type="button"
//                       >
//                         Add
//                       </Button>
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-4 items-start gap-4">
//                     <div className="text-right">
//                       <Label>Current Suggestions ({newSubSpecSuggestions.length})</Label>
//                     </div>
//                     <div className="col-span-3 border rounded-md overflow-y-auto max-h-[150px]">
//                       {newSubSpecSuggestions.length === 0 ? (
//                         <div className="p-3 text-gray-500 text-sm">No suggestions added yet</div>
//                       ) : (
//                         <ul className="divide-y">
//                           {newSubSpecSuggestions.map((suggestion, index) => (
//                             <li
//                               key={`subspec-suggestion-${index}`}
//                               className="flex justify-between items-center p-2 hover:bg-gray-50"
//                             >
//                               <span className="truncate">{suggestion}</span>
//                               <Button
//                                 variant="ghost"
//                                 size="sm"
//                                 onClick={() => {
//                                   const newSubSpecSuggestionsList = newSubSpecSuggestions.filter((_, i) => i !== index)
//                                   setNewSubSpecSuggestions(newSubSpecSuggestionsList)
//                                 }}
//                                 className="h-8 w-8 p-0 text-gray-500 hover:text-red-600"
//                               >
//                                 <Trash2 className="h-4 w-4" />
//                                 <span className="sr-only">Delete</span>
//                               </Button>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </div>
//                   </div>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="subspec-allow-custom" className="text-right">
//                       Allow Custom Input
//                     </Label>
//                     <div className="col-span-3 flex items-center gap-2">
//                       <Checkbox
//                         id="subspec-allow-custom"
//                         checked={newSubSpecAllowCustom}
//                         onCheckedChange={(checked) => setNewSubSpecAllowCustom(checked as boolean)}
//                       />
//                       <span className="text-sm text-muted-foreground">
//                         Allow users to enter custom values not in the suggestions list
//                       </span>
//                     </div>
//                   </div>
//                 </>
//               )}

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-has-dimension" className="text-right">
//                   Has Dimension
//                 </Label>
//                 <div className="col-span-3">
//                   <Checkbox
//                     id="subspec-has-dimension"
//                     checked={newSubSpecHasDimension}
//                     onCheckedChange={(checked) => setNewSubSpecHasDimension(checked as boolean)}
//                   />
//                 </div>
//               </div>

//               {newSubSpecHasDimension && (
//                 <>
//                   <div className="grid grid-cols-4 items-start gap-4">
//                     <Label className="text-right pt-2">Units</Label>
//                     <div className="col-span-3">
//                       <div className="border rounded-md p-3">
//                         <div className="space-y-2">
//                           {availableUnits.map((unit) => (
//                             <div key={unit} className="flex items-center space-x-2">
//                               <Checkbox
//                                 id={`subspec-unit-${unit}`}
//                                 checked={newSubSpecSelectedUnits.includes(unit)}
//                                 onCheckedChange={() => toggleSubSpecUnitSelection(unit)}
//                               />
//                               <Label htmlFor={`subspec-unit-${unit}`}>{unit}</Label>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                       <div className="mt-2 text-sm text-muted-foreground">
//                         Selected units: {newSubSpecSelectedUnits.join(", ") || "None"}
//                       </div>
//                     </div>
//                   </div>
//                 </>
//               )}

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-required" className="text-right">
//                   Required
//                 </Label>
//                 <div className="col-span-3">
//                   <Checkbox
//                     id="subspec-required"
//                     checked={newSubSpecRequired}
//                     onCheckedChange={(checked) => setNewSubSpecRequired(checked as boolean)}
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-active" className="text-right">
//                   Active
//                 </Label>
//                 <div className="col-span-3">
//                   <Checkbox
//                     id="subspec-active"
//                     checked={newSubSpecActive}
//                     onCheckedChange={(checked) => setNewSubSpecActive(checked as boolean)}
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-end">
//                 <Button onClick={handleAddSubSpecField} type="button">
//                   Add
//                 </Button>
//               </div>
//             </div>
//           )}

//           {specOptions.length > 0 && (
//             <div className="mt-4">
//               <Label className="block mb-2">Current Sub Specifications</Label>
//               <div className="border rounded-md overflow-hidden">
//                 <table className="w-full">
//                   <thead className="bg-muted">
//                     <tr>
//                       <th className="text-left p-2">Name</th>
//                       <th className="text-left p-2">Type</th>
//                       <th className="text-left p-2">Required</th>
//                       <th className="text-left p-2">Active</th>
//                       <th className="text-left p-2">Dimension</th>
//                       <th className="text-left p-2">Units</th>
//                       <th className="text-right p-2">Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y">
//                     {specOptions.map((subSpec, index) => (
//                       <tr key={index}>
//                         <td className="p-2">{subSpec.name}</td>
//                         <td className="p-2">{formatSpecificationType(subSpec.type)}</td>
//                         <td className="p-2">{subSpec.required ? "Yes" : "No"}</td>
//                         <td className="p-2">{subSpec.isActive ? "Yes" : "No"}</td>
//                         <td className="p-2">{subSpec.hasDimension ? "Yes" : "No"}</td>
//                         <td className="p-2">
//                           {subSpec.hasDimension ? (
//                             <div className="text-xs">{subSpec.allowedUnits?.join(", ") || "None"}</div>
//                           ) : (
//                             "N/A"
//                           )}
//                         </td>
//                         <td className="p-2 text-right">
//                           <Button
//                             onClick={() => handleRemoveSubSpecField(index)}
//                             size="sm"
//                             variant="ghost"
//                             className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                           >
//                             <Trash2 className="h-4 w-4" />
//                             <span className="sr-only">Delete</span>
//                           </Button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           )}
//         </div>

//         <div className="flex justify-end space-x-2 pt-4">
//           <Button variant="outline" onClick={() => router.push("/admin/specification")} disabled={isSubmitting}>
//             Cancel
//           </Button>
//           <Button
//             onClick={handleAddSpecification}
//             disabled={isSubmitting || !name.trim() || (type === "DROPDOWN" && suggestions.length === 0)}
//             className="min-w-[120px]"
//           >
//             {isSubmitting ? (
//               <>
//                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                 Saving...
//               </>
//             ) : (
//               "Save Specification"
//             )}
//           </Button>
//         </div>
//       </div>
//       {/* Add the duplicate specification dialog component to the JSX, right before the closing div of the main container */}
//       {/* Duplicate Specification Dialog */}
//       <Dialog open={showDuplicateModal} onOpenChange={setShowDuplicateModal}>
//         <DialogContent className="sm:max-w-md border-gray-200">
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
//               className="mt-2 sm:mt-0"
//             >
//               Close
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   )
// }



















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

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function AddSpecificationPage() {
//   const router = useRouter()
//   const { toast } = useToast()
//   const [specGroups, setSpecGroups] = useState<Array<{ id: string; name: string }>>([])
//   const [availableUnits, setAvailableUnits] = useState<string[]>([])
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [formError, setFormError] = useState<string | null>(null)

//   // Add this state variable near the top of the component with other state variables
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

//         const data = await response.json()
//         const units = data.data || []
//         setAvailableUnits(units.length > 0 ? units : [])
//         if (units.length > 0) {
//           setSelectedUnits([units[0]])
//           setNewSubSpecSelectedUnits([units[0]])
//         }
//       } catch (error) {
//         console.error("Error fetching units:", error)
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
//       // Remove the unit if it's already selected
//       updatedUnits = currentUnits.filter((u) => u !== unit)
//     } else {
//       // Add the unit if it's not already selected
//       updatedUnits = [...currentUnits, unit]
//     }

//     // If all units are deselected, uncheck hasDimension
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
//       // Remove the unit if it's already selected
//       updatedUnits = currentUnits.filter((u) => u !== unit)
//     } else {
//       // Add the unit if it's not already selected
//       updatedUnits = [...currentUnits, unit]
//     }

//     // If all units are deselected, uncheck hasDimension
//     if (updatedUnits.length === 0) {
//       setNewSubSpecHasDimension(false)
//     }

//     setNewSubSpecSelectedUnits(updatedUnits)
//   }

//   // Handle adding a suggestion
//   function handleAddSuggestion() {
//     if (!newSuggestion.trim()) return

//     // Create a new array with the new suggestion
//     const newSuggestions = [...suggestions, newSuggestion.trim()]

//     // Update state
//     setSuggestions(newSuggestions)

//     // Clear the input
//     setNewSuggestion("")
//   }

//   // Handle adding a subspecification suggestion
//   function handleAddSubSpecSuggestion() {
//     if (!newSubSpecSuggestion.trim()) return

//     // Create a new array with the new suggestion
//     const newSubSpecSuggestionsList = [...newSubSpecSuggestions, newSubSpecSuggestion.trim()]

//     // Update state
//     setNewSubSpecSuggestions(newSubSpecSuggestionsList)

//     // Clear the input
//     setNewSubSpecSuggestion("")
//   }

//   // Handle adding a subspecification
//   const handleAddSubSpecField = () => {
//     // Reset error state
//     setSubSpecNameError(null)

//     // Validate name is not empty
//     if (!newSubSpecName.trim()) {
//       setSubSpecNameError("Name cannot be empty")
//       return
//     }

//     // Check if this name is already used in the current form
//     const isDuplicate = specOptions.some(
//       (option) => option.name.toLowerCase().trim() === newSubSpecName.toLowerCase().trim(),
//     )

//     if (isDuplicate) {
//       setSubSpecNameError("This name is already used in another subspecification")
//       return
//     }

//     // Add the subspecification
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

//     // Hide form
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

//   // Replace the handleAddSpecification function with this updated version that shows a dialog for duplicates
//   const handleAddSpecification = async () => {
//     try {
//       // Reset error state
//       setFormError(null)
//       setIsSubmitting(true)

//       // Basic validation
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

//       // Create the payload with all required fields
//       const payload: any = {
//         name: name.trim(),
//         type,
//         isRequired,
//         isActive,
//         allowCustom,
//       }

//       // Only add optional fields if they have values
//       if (type === "DROPDOWN") {
//         // Include suggestions as an array
//         payload.suggestions = suggestions
//       }

//       if (priority !== 0) {
//         payload.priority = priority
//       }

//       // Make sure to include the service ID (groupId) if selected
//       if (groupId) {
//         payload.serviceId = groupId
//         // Also include specificationGroupId for backward compatibility
//         payload.specificationGroupId = groupId
//       }

//       // We'll add hasDimension and allowedUnits in a follow-up update to ensure they're saved correctly

//       // Only add subspecifications if there are any
//       if (specOptions.length > 0) {
//         payload.hasSubSpecification = true
//         payload.subSpecifications = specOptions.map((option) => ({
//           name: option.name.trim(),
//           type: option.type,
//           isRequired: option.required,
//           isActive: option.isActive,
//           // For subspecs, include hasDimension and allowedUnits directly as they seem to be handled differently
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
//         // Explicitly set hasSubSpecification to false
//         payload.hasSubSpecification = false
//       }

//       console.log("Sending payload:", JSON.stringify(payload, null, 2))

//       // Make the API request
//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//         cache: "no-store",
//       })

//       // Get the response data
//       let responseData
//       try {
//         responseData = await response.json()
//         console.log("API Response:", JSON.stringify(responseData, null, 2))
//       } catch (e) {
//         console.error("Error parsing response:", e)
//         responseData = { message: "Could not parse response" }
//       }

//       // Check for duplicate specification error
//       if (!response.ok) {
//         const errorMessage = responseData.error?.message || responseData.message || `Server error: ${response.status}`

//         // Check if the error is related to a duplicate specification
//         if (
//           errorMessage.toLowerCase().includes("unique constraint") ||
//           errorMessage.toLowerCase().includes("already exists") ||
//           errorMessage.toLowerCase().includes("duplicate") ||
//           (errorMessage.toLowerCase().includes("specification") && errorMessage.toLowerCase().includes("exists"))
//         ) {
//           // Show the duplicate specification dialog instead of an error message
//           setDuplicateSpecName(name.trim())
//           setShowDuplicateModal(true)
//         } else {
//           // For other errors, show the error message
//           setFormError(errorMessage)
//         }

//         setIsSubmitting(false)
//         return
//       }

//       // Now the specification is created successfully, let's update it with dimension and unit information
//       // if hasDimension was checked and units were selected
//       if (hasDimension && selectedUnits.length > 0 && responseData.data && responseData.data.id) {
//         try {
//           console.log("Updating specification with dimension and unit data")

//           const updatePayload = {
//             hasDimension: true,
//             allowedUnits: selectedUnits,
//             defaultUnit: selectedUnits[0],
//             hasSubSpecification: specOptions.length > 0, // Ensure hasSubSpecification is set correctly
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
//         // If we don't have dimensions but do have subspecifications, ensure hasSubSpecification is set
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

//       // Check if suggestions were saved correctly for DROPDOWN type
//       // Always update suggestions for DROPDOWN type to ensure they're saved correctly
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

//           // Also update subspecifications with their suggestions
//           if (responseData.data.subSpecifications && responseData.data.subSpecifications.length > 0) {
//             for (const subSpec of responseData.data.subSpecifications) {
//               if (subSpec.type === "DROPDOWN") {
//                 // Find the matching subspecification in our form data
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

//       // Success!
//       toast({
//         title: "Success",
//         description: "Specification created successfully!",
//       })

//       // Redirect to specifications page after a short delay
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

//   // Add this near the top of the component with other useEffects
//   useEffect(() => {
//     console.log("Suggestions state updated:", suggestions)
//   }, [suggestions])

//   useEffect(() => {
//     console.log("SubSpec suggestions state updated:", newSubSpecSuggestions)
//   }, [newSubSpecSuggestions])

//   return (
//     <div className="container mx-auto py-10">
//       <div className="flex items-center justify-between mb-6">
//         <h1 className="text-2xl font-bold">Add New Specification</h1>
//         <Button onClick={() => router.push("/admin/specification")}>
//           <ArrowLeft className="h-4 w-4 mr-2" />
//           Back
//         </Button>
//       </div>

//       {formError && (
//         <Alert variant="destructive" className="mb-6">
//           <AlertCircle className="h-4 w-4" />
//           <AlertTitle>Error</AlertTitle>
//           <AlertDescription>{formError}</AlertDescription>
//         </Alert>
//       )}

//       <div className="space-y-6 bg-white p-6 rounded-lg shadow-sm border">
//         {/* Specification Details */}
//         <div className="space-y-4">
//           <div className="grid grid-cols-4 items-start gap-4">
//             <Label htmlFor="name" className="text-right pt-2">
//               Name
//             </Label>
//             <div className="col-span-3">
//               <Input
//                 id="name"
//                 value={name}
//                 onChange={(e) => {
//                   setName(e.target.value)
//                   // Clear any previous errors when the user types
//                   if (formError) setFormError(null)
//                 }}
//                 placeholder="Enter specification name"
//               />
//             </div>
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="type" className="text-right">
//               Type
//             </Label>
//             <Select value={type} onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => setType(value)}>
//               <SelectTrigger className="col-span-3">
//                 <SelectValue placeholder="Select type" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="TEXT">Text</SelectItem>
//                 <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                 <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>

//           {type === "DROPDOWN" && (
//             <>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="suggestions" className="text-right">
//                   Suggestions
//                 </Label>
//                 <div className="col-span-3 flex space-x-2">
//                   <Input
//                     id="suggestions"
//                     value={newSuggestion}
//                     onChange={(e) => setNewSuggestion(e.target.value)}
//                     placeholder="Enter a suggestion"
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter") {
//                         e.preventDefault()
//                         handleAddSuggestion()
//                       }
//                     }}
//                   />
//                   <Button
//                     onClick={() => {
//                       handleAddSuggestion()
//                     }}
//                     type="button"
//                   >
//                     Add
//                   </Button>
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-start gap-4">
//                 <div className="text-right">
//                   <Label>Current Suggestions ({suggestions.length})</Label>
//                 </div>
//                 <div className="col-span-3 border rounded-md overflow-y-auto max-h-[200px]">
//                   {suggestions.length === 0 ? (
//                     <div className="p-3 text-gray-500 text-sm">No suggestions added yet</div>
//                   ) : (
//                     <ul className="divide-y">
//                       {suggestions.map((suggestion, index) => (
//                         <li
//                           key={`suggestion-${index}`}
//                           className="flex justify-between items-center p-2 hover:bg-gray-50"
//                         >
//                           <span className="truncate">{suggestion}</span>
//                           <Button
//                             variant="ghost"
//                             size="sm"
//                             onClick={() => {
//                               const newSuggestions = suggestions.filter((_, i) => i !== index)
//                               setSuggestions(newSuggestions)
//                             }}
//                             className="h-8 w-8 p-0 text-gray-500 hover:text-red-600"
//                           >
//                             <Trash2 className="h-4 w-4" />
//                             <span className="sr-only">Delete</span>
//                           </Button>
//                         </li>
//                       ))}
//                     </ul>
//                   )}
//                 </div>
//               </div>
//             </>
//           )}

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="group" className="text-right">
//               Specification service
//             </Label>
//             <Select value={groupId} onValueChange={(value) => setGroupId(value)}>
//               <SelectTrigger className="col-span-3">
//                 <SelectValue placeholder="Select a service" />
//               </SelectTrigger>
//               <SelectContent>
//                 {specGroups && specGroups.length > 0 ? (
//                   specGroups.map((group) => (
//                     <SelectItem key={group.id} value={group.id}>
//                       {group.name}
//                     </SelectItem>
//                   ))
//                 ) : (
//                   <div className="p-2 text-muted-foreground">No groups available</div>
//                 )}
//               </SelectContent>
//             </Select>
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="priority" className="text-right">
//               Priority
//             </Label>
//             <Input
//               id="priority"
//               type="number"
//               value={priority}
//               onChange={(e) => setPriority(Number.parseInt(e.target.value) || 0)}
//               className="col-span-3"
//               min="0"
//             />
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="has-dimension" className="text-right">
//               Has Dimension
//             </Label>
//             <Checkbox
//               id="has-dimension"
//               checked={hasDimension}
//               onCheckedChange={(checked) => setHasDimension(checked as boolean)}
//             />
//           </div>

//           {hasDimension && (
//             <>
//               <div className="grid grid-cols-4 items-start gap-4">
//                 <Label className="text-right pt-2">Units</Label>
//                 <div className="col-span-3">
//                   <div className="border rounded-md p-3">
//                     <div className="space-y-2">
//                       {availableUnits.map((unit) => (
//                         <div key={unit} className="flex items-center space-x-2">
//                           <Checkbox
//                             id={`unit-${unit}`}
//                             checked={selectedUnits.includes(unit)}
//                             onCheckedChange={() => toggleUnitSelection(unit)}
//                           />
//                           <Label htmlFor={`unit-${unit}`}>{unit}</Label>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                   <div className="mt-2 text-sm text-muted-foreground">
//                     Selected units: {selectedUnits.join(", ") || "None"}
//                   </div>
//                 </div>
//               </div>
//             </>
//           )}

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="isRequired" className="text-right">
//               Required
//             </Label>
//             <Checkbox
//               id="isRequired"
//               checked={isRequired}
//               onCheckedChange={(checked) => setIsRequired(checked as boolean)}
//             />
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="isActive" className="text-right">
//               Active
//             </Label>
//             <Checkbox id="isActive" checked={isActive} onCheckedChange={(checked) => setIsActive(checked as boolean)} />
//           </div>
//         </div>

//         {/* Sub Specifications Section */}
//         <div className="space-y-4 border-t pt-4">
//           <div className="flex items-center justify-between">
//             <Label className="text-lg font-medium">Sub Specifications</Label>

//             {/* Button to show/hide subspecification form */}
//             <Button
//               onClick={() => setShowSubSpecForm(!showSubSpecForm)}
//               type="button"
//               size="sm"
//               variant={showSubSpecForm ? "secondary" : "default"}
//               className="flex items-center gap-1"
//             >
//               <Plus className="h-4 w-4" />
//               {showSubSpecForm ? "Cancel" : "Add Sub Specification"}
//             </Button>
//           </div>

//           {/* Conditionally render the subspecification form */}
//           {showSubSpecForm && (
//             <div className="border rounded-md p-4 space-y-4">
//               <div className="grid grid-cols-4 items-start gap-4">
//                 <Label htmlFor="subspec-name" className="text-right pt-2">
//                   Name
//                 </Label>
//                 <div className="col-span-3 space-y-2">
//                   <Input
//                     id="subspec-name"
//                     value={newSubSpecName}
//                     onChange={(e) => {
//                       setNewSubSpecName(e.target.value)
//                       if (subSpecNameError) setSubSpecNameError(null)
//                     }}
//                     placeholder="e.g., Tolerance"
//                     className={`${subSpecNameError ? "border-red-500 ring-1 ring-red-500" : ""}`}
//                   />
//                   {subSpecNameError && <div className="text-red-500 text-sm font-medium">{subSpecNameError}</div>}
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-type" className="text-right">
//                   Type
//                 </Label>
//                 <Select
//                   value={newSubSpecType}
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => setNewSubSpecType(value)}
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select type" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="TEXT">Text</SelectItem>
//                     <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                     <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               {newSubSpecType === "DROPDOWN" && (
//                 <>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="subspec-suggestions" className="text-right">
//                       Suggestions
//                     </Label>
//                     <div className="col-span-3 flex space-x-2">
//                       <Input
//                         id="subspec-suggestions"
//                         value={newSubSpecSuggestion}
//                         onChange={(e) => setNewSubSpecSuggestion(e.target.value)}
//                         placeholder="Enter a suggestion"
//                         onKeyDown={(e) => {
//                           if (e.key === "Enter") {
//                             e.preventDefault()
//                             handleAddSubSpecSuggestion()
//                           }
//                         }}
//                       />
//                       <Button
//                         onClick={() => {
//                           handleAddSubSpecSuggestion()
//                         }}
//                         type="button"
//                       >
//                         Add
//                       </Button>
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-4 items-start gap-4">
//                     <div className="text-right">
//                       <Label>Current Suggestions ({newSubSpecSuggestions.length})</Label>
//                     </div>
//                     <div className="col-span-3 border rounded-md overflow-y-auto max-h-[150px]">
//                       {newSubSpecSuggestions.length === 0 ? (
//                         <div className="p-3 text-gray-500 text-sm">No suggestions added yet</div>
//                       ) : (
//                         <ul className="divide-y">
//                           {newSubSpecSuggestions.map((suggestion, index) => (
//                             <li
//                               key={`subspec-suggestion-${index}`}
//                               className="flex justify-between items-center p-2 hover:bg-gray-50"
//                             >
//                               <span className="truncate">{suggestion}</span>
//                               <Button
//                                 variant="ghost"
//                                 size="sm"
//                                 onClick={() => {
//                                   const newSubSpecSuggestionsList = newSubSpecSuggestions.filter((_, i) => i !== index)
//                                   setNewSubSpecSuggestions(newSubSpecSuggestionsList)
//                                 }}
//                                 className="h-8 w-8 p-0 text-gray-500 hover:text-red-600"
//                               >
//                                 <Trash2 className="h-4 w-4" />
//                                 <span className="sr-only">Delete</span>
//                               </Button>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </div>
//                   </div>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="subspec-allow-custom" className="text-right">
//                       Allow Custom Input
//                     </Label>
//                     <div className="col-span-3 flex items-center gap-2">
//                       <Checkbox
//                         id="subspec-allow-custom"
//                         checked={newSubSpecAllowCustom}
//                         onCheckedChange={(checked) => setNewSubSpecAllowCustom(checked as boolean)}
//                       />
//                       <span className="text-sm text-muted-foreground">
//                         Allow users to enter custom values not in the suggestions list
//                       </span>
//                     </div>
//                   </div>
//                 </>
//               )}

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-has-dimension" className="text-right">
//                   Has Dimension
//                 </Label>
//                 <div className="col-span-3">
//                   <Checkbox
//                     id="subspec-has-dimension"
//                     checked={newSubSpecHasDimension}
//                     onCheckedChange={(checked) => setNewSubSpecHasDimension(checked as boolean)}
//                   />
//                 </div>
//               </div>

//               {newSubSpecHasDimension && (
//                 <>
//                   <div className="grid grid-cols-4 items-start gap-4">
//                     <Label className="text-right pt-2">Units</Label>
//                     <div className="col-span-3">
//                       <div className="border rounded-md p-3">
//                         <div className="space-y-2">
//                           {availableUnits.map((unit) => (
//                             <div key={unit} className="flex items-center space-x-2">
//                               <Checkbox
//                                 id={`subspec-unit-${unit}`}
//                                 checked={newSubSpecSelectedUnits.includes(unit)}
//                                 onCheckedChange={() => toggleSubSpecUnitSelection(unit)}
//                               />
//                               <Label htmlFor={`subspec-unit-${unit}`}>{unit}</Label>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                       <div className="mt-2 text-sm text-muted-foreground">
//                         Selected units: {newSubSpecSelectedUnits.join(", ") || "None"}
//                       </div>
//                     </div>
//                   </div>
//                 </>
//               )}

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-required" className="text-right">
//                   Required
//                 </Label>
//                 <div className="col-span-3">
//                   <Checkbox
//                     id="subspec-required"
//                     checked={newSubSpecRequired}
//                     onCheckedChange={(checked) => setNewSubSpecRequired(checked as boolean)}
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-active" className="text-right">
//                   Active
//                 </Label>
//                 <div className="col-span-3">
//                   <Checkbox
//                     id="subspec-active"
//                     checked={newSubSpecActive}
//                     onCheckedChange={(checked) => setNewSubSpecActive(checked as boolean)}
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-end">
//                 <Button onClick={handleAddSubSpecField} type="button">
//                   Add
//                 </Button>
//               </div>
//             </div>
//           )}

//           {specOptions.length > 0 && (
//             <div className="mt-4">
//               <Label className="block mb-2">Current Sub Specifications</Label>
//               <div className="border rounded-md overflow-hidden">
//                 <table className="w-full">
//                   <thead className="bg-muted">
//                     <tr>
//                       <th className="text-left p-2">Name</th>
//                       <th className="text-left p-2">Type</th>
//                       <th className="text-left p-2">Required</th>
//                       <th className="text-left p-2">Active</th>
//                       <th className="text-left p-2">Dimension</th>
//                       <th className="text-left p-2">Units</th>
//                       <th className="text-right p-2">Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y">
//                     {specOptions.map((subSpec, index) => (
//                       <tr key={index}>
//                         <td className="p-2">{subSpec.name}</td>
//                         <td className="p-2">{formatSpecificationType(subSpec.type)}</td>
//                         <td className="p-2">{subSpec.required ? "Yes" : "No"}</td>
//                         <td className="p-2">{subSpec.isActive ? "Yes" : "No"}</td>
//                         <td className="p-2">{subSpec.hasDimension ? "Yes" : "No"}</td>
//                         <td className="p-2">
//                           {subSpec.hasDimension ? (
//                             <div className="text-xs">{subSpec.allowedUnits?.join(", ") || "None"}</div>
//                           ) : (
//                             "N/A"
//                           )}
//                         </td>
//                         <td className="p-2 text-right">
//                           <Button
//                             onClick={() => handleRemoveSubSpecField(index)}
//                             size="sm"
//                             variant="ghost"
//                             className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                           >
//                             <Trash2 className="h-4 w-4" />
//                             <span className="sr-only">Delete</span>
//                           </Button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           )}
//         </div>

//         <div className="flex justify-end space-x-2 pt-4">
//           <Button variant="outline" onClick={() => router.push("/admin/specification")} disabled={isSubmitting}>
//             Cancel
//           </Button>
//           <Button
//             onClick={handleAddSpecification}
//             disabled={isSubmitting || !name.trim() || (type === "DROPDOWN" && suggestions.length === 0)}
//             className="min-w-[120px]"
//           >
//             {isSubmitting ? (
//               <>
//                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                 Saving...
//               </>
//             ) : (
//               "Save Specification"
//             )}
//           </Button>
//         </div>
//       </div>
//       {/* Add the duplicate specification dialog component to the JSX, right before the closing div of the main container */}
//       {/* Duplicate Specification Dialog */}
//       <Dialog open={showDuplicateModal} onOpenChange={setShowDuplicateModal}>
//         <DialogContent className="sm:max-w-md border-gray-200">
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
//               className="mt-2 sm:mt-0"
//             >
//               Close
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   )
// }














