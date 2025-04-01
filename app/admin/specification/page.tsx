

// "use client"

// import { useEffect, useState } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { toast } from "@/components/ui/toast"
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
// import { Label } from "@/components/ui/label"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Pencil, Trash2 } from "lucide-react"

// // Update the Specification interface to allow unit to be an array
// interface Specification {
//   units: any
//   id: string
//   name: string
//   slug: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
//   isRequired: boolean
//   isActive: boolean
//   serviceId: string | null
//   suggestions: string[]
//   createdAt: string
//   updatedAt: string
//   isDeleted: boolean
//   unit: string[] | string | null // This can be an array of units or a string
//   priority: number
//   allowCustom: boolean
//   hasDimension?: boolean
//   selectedUnits?: string[] // For UI purposes only
// }

// // Update the NewSpecification interface similarly
// interface NewSpecification {
//   name: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
//   isRequired: boolean
//   isActive: boolean
//   suggestions: string[]
//   allowCustom: boolean
//   unit?: string[] | null // This will be an array of units
//   priority?: number
//   hasDimension?: boolean
//   selectedUnits?: string[] // For UI purposes only
// }

// interface ApiResponse {
//   statusCode: number
//   status: string
//   timestamp: string
//   version: {
//     appVersion: string
//     apiVersion: string
//   }
//   data: Specification | Specification[]
//   error: null | string
// }


// interface NewSpecification {
//   name: string;
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT";
//   isRequired: boolean;
//   isActive: boolean;
//   suggestions: string[];
//   allowCustom: boolean;
//   unit?: string[] | null;
//   priority?: number;
//   hasDimension?: boolean;
//   selectedUnits?: string[];
//   groupId?: string; // Add this for specification group selection
// }


// const API_BASE_URL = "https://server.networkpcb.com"

// export default function PCBSpecifications() {
//   const [specifications, setSpecifications] = useState<Specification[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
//   // Update the initial state for newSpecification
//   const [newSpecification, setNewSpecification] = useState<NewSpecification>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     suggestions: [],
//     allowCustom: true,
//     unit: null,
//     priority: 0,
//     hasDimension: false,
//     selectedUnits: ["MM"], // Default to MM
//   })
//   const [newSuggestion, setNewSuggestion] = useState("")


//   const [specGroups, setSpecGroups] = useState<{ id: string; name: string }[]>([]);

//   useEffect(() => {
//     const fetchSpecificationGroups = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/groups`);
//         if (!response.ok) throw new Error("Failed to fetch specification groups");

//         const data = await response.json();
//         console.log("Fetched Specification Groups:", data); // Log response to debug
//         setSpecGroups(data.data || []);
//       } catch (error) {
//         console.error("Error fetching specification groups:", error);
//       }
//     };

//     fetchSpecificationGroups();
//   }, []);



//   useEffect(() => {
//     fetchSpecifications()
//   }, [])

//   // Fix the fetchSpecifications function to handle unit as an array
//   const fetchSpecifications = async () => {
//     try {
//       setIsLoading(true)
//       const timestamp = new Date().getTime()
//       const response = await fetch(`${API_BASE_URL}/specifications?_t=${timestamp}`)
//       if (!response.ok) {
//         throw new Error(`HTTP error! Status: ${response.status}`)
//       }

//       const data = await response.json()
//       console.log("Fetched specifications:", data)

//       if (!Array.isArray(data) && !Array.isArray(data.data)) {
//         console.error("Unexpected API response format:", data)
//         throw new Error("Unexpected API response format")
//       }

//       const specificationsArray = Array.isArray(data) ? data : data.data

//       // Add hasDimension property and parse unit into selectedUnits array
//       const specificationsWithHasDimension = specificationsArray.map((spec: Specification) => {
//         const hasDimension = spec.hasDimension || false;
//         let selectedUnits: string[] = [];

//         // Ensure unit selection is correctly parsed
//         if (Array.isArray(spec.units) && spec.units.length > 0) {
//           selectedUnits = spec.units;
//         } else if (typeof spec.unit === "string" && spec.unit.trim() !== "") {
//           selectedUnits = [spec.unit];
//         }

//         return {
//           ...spec,
//           hasDimension,
//           selectedUnits: selectedUnits.length > 0 ? selectedUnits : ["MM"], // Default to "MM" if empty
//         };
//       });

//       setSpecifications(specificationsWithHasDimension)
//       console.log("Specifications set in state:", specificationsWithHasDimension)
//     } catch (error) {
//       console.error("Error fetching specifications:", error)
//       setError(`Failed to fetch specifications: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   // Update the handleEdit function
//   const handleEdit = (spec: Specification) => {
//     console.log("Editing specification:", spec)
//     // Navigate to the edit page with the specification ID
//     window.location.href = `/admin/specification/edit/${spec.id}`
//   }

//   // Function to toggle a unit selection
//   const toggleUnitSelection = (unit: string) => {
//     setNewSpecification((prev) => {
//       const currentUnits = prev.selectedUnits || []
//       let updatedUnits: string[]

//       if (currentUnits.includes(unit)) {
//         // Remove the unit if it's already selected
//         updatedUnits = currentUnits.filter((u) => u !== unit)
//       } else {
//         // Add the unit if it's not already selected
//         updatedUnits = [...currentUnits, unit]
//       }

//       // Ensure at least one unit is selected
//       if (updatedUnits.length === 0) {
//         updatedUnits = ["MM"] // Default to MM if no units are selected
//       }

//       return {
//         ...prev,
//         selectedUnits: updatedUnits,
//         unit: updatedUnits, // Store as array directly
//       }
//     })
//   }

//   // Update the handleAddSpecification function to handle unit as an array
//   // const handleAddSpecification = async () => {
//   //   try {
//   //     const specData = {
//   //       name: newSpecification.name,
//   //       type: newSpecification.type,
//   //       isRequired: newSpecification.isRequired,
//   //       isActive: newSpecification.isActive,
//   //       suggestions: newSpecification.suggestions,
//   //       allowCustom: newSpecification.allowCustom,
//   //       priority: newSpecification.priority || 0,
//   //       unit: newSpecification.hasDimension ? newSpecification.unit : null,
//   //       specificationGroupId: newSpecification.groupId || null, // Include the selected group
//   //     };
//   //     console.log("SPEC ID:",newSpecification.groupId)
//   //     console.log("Sending specification data:", specData);


//   //     const response = await fetch(`${API_BASE_URL}/specifications`, {
//   //       method: "POST",
//   //       headers: {
//   //         "Content-Type": "application/json",
//   //       },
//   //       body: JSON.stringify(specData),
//   //     });
//   //     console.log("RESPONSE:",response)

//   //     if (!response.ok) {
//   //       const errorData = await response.json();
//   //       throw new Error(`HTTP error! Status: ${response.status}`);
//   //     }

//   //     toast.success("New specification added successfully.");
//   //     setIsAddDialogOpen(false);
//   //     setNewSpecification({
//   //       name: "",
//   //       type: "TEXT",
//   //       isRequired: false,
//   //       isActive: true,
//   //       suggestions: [],
//   //       allowCustom: true,
//   //       unit: null,
//   //       priority: 0,
//   //       hasDimension: false,
//   //       selectedUnits: ["MM"],
//   //       groupId: "",
//   //     });

//   //     fetchSpecifications(); // Refresh the list
//   //   } catch (error) {
//   //     toast.error("Failed to add new specification. Please try again.");
//   //   }
//   // };








//   const handleAddSpecification = async () => {
//     try {
//       const specData = {
//         name: newSpecification.name,
//         type: newSpecification.type,
//         isRequired: newSpecification.isRequired,
//         isActive: newSpecification.isActive,
//         suggestions: newSpecification.suggestions,
//         allowCustom: newSpecification.allowCustom,
//         priority: newSpecification.priority || 0,
//         unit: newSpecification.hasDimension ? newSpecification.unit : null,
//         specificationGroupId: newSpecification.groupId || null, // Ensure it's included
//       };
  
//       console.log("SPEC ID:", newSpecification.groupId);
//       console.log("Sending specification data:", specData);
  
//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(specData),
//       });
  
//       const responseData = await response.json();
//       console.log("API RESPONSE:", responseData); // Log full API response
  
//       if (!response.ok) {
//         throw new Error(responseData.message || `HTTP error! Status: ${response.status}`);
//       }
  
//       toast.success("New specification added successfully.");
//       setIsAddDialogOpen(false);
//       setNewSpecification({
//         name: "",
//         type: "TEXT",
//         isRequired: false,
//         isActive: true,
//         suggestions: [],
//         allowCustom: true,
//         unit: null,
//         priority: 0,
//         hasDimension: false,
//         selectedUnits: [],
//         groupId: "",
//       });
  
//       fetchSpecifications(); // Refresh the list
//     } catch (error) {
//       console.error("Error adding specification:", error);
//       toast.error("Failed to add new specification. Please try again.");
//     }
//   };
  


//   const handleDelete = async (id: string) => {
//     if (window.confirm("Are you sure you want to delete this specification?")) {
//       try {
//         console.log("Deleting specification with ID:", id)
//         const response = await fetch(`${API_BASE_URL}/specifications/${id}/delete`, {
//           method: "DELETE",
//         })

//         if (!response.ok) {
//           const errorData = await response.json()
//           console.error("Error response from server:", errorData)
//           throw new Error(`HTTP error! Status: ${response.status}`)
//         }

//         console.log("Specification deleted successfully")
//         toast.success("Specification deleted successfully.")

//         // Fetch specifications again to ensure we have the latest data
//         await fetchSpecifications()
//       } catch (error) {
//         console.error("Error deleting specification:", error)
//         toast.error(`Failed to delete specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//       }
//     }
//   }

//   const formatSpecificationType = (type: string) => {
//     return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
//   }

//   if (isLoading) {
//     return <div>Loading specifications...</div>
//   }

//   if (error) {
//     return <div className="text-red-500">{error}</div>
//   }



//   return (
//     <div className="container mx-auto py-10 overflow-hidden">
//       <div className="flex justify-between items-center mb-5">
//         <h1 className="md:text-2xl text-lg font-bold ">PCB Specifications</h1>
//         <Button
//           className="bg-primary text-white  -mr-[800px]"
//           onClick={() => (window.location.href = "/admin/specification/group")}
//         >
//           Specification Group
//         </Button>

//         <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
//           <DialogTrigger asChild>
//             <Button>New</Button>
//           </DialogTrigger>
//           <DialogContent>
//             <DialogHeader>
//               <DialogTitle>Add Board Specification</DialogTitle>
//             </DialogHeader>
//             <div className="grid gap-4 py-4">
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="name" className="text-right">
//                   Name
//                 </Label>
//                 <Input
//                   id="name"
//                   value={newSpecification.name}
//                   onChange={(e) => setNewSpecification({ ...newSpecification, name: e.target.value })}
//                   className="col-span-3"
//                 />
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="type" className="text-right">
//                   Type
//                 </Label>
//                 <Select
//                   value={newSpecification.type}
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT") =>
//                     setNewSpecification({ ...newSpecification, type: value })
//                   }
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select type" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="TEXT">Text</SelectItem>
//                     <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                     <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                     <SelectItem value="SELECT">Select</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="group" className="text-right">
//                   Specification Group
//                 </Label>
//                 <Select
//                   value={newSpecification.groupId || ""}
//                   onValueChange={(value) =>
//                     setNewSpecification({ ...newSpecification, groupId: value })
//                   }
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select a group" />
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

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="priority" className="text-right">
//                   Priority
//                 </Label>
//                 <Input
//                   id="priority"
//                   type="number"
//                   value={newSpecification.priority || 0}
//                   onChange={(e) =>
//                     setNewSpecification({ ...newSpecification, priority: Number.parseInt(e.target.value) || 0 })
//                   }
//                   className="col-span-3"
//                   min="0"
//                 />
//               </div>
//               {/* Has Dimension option */}
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="has-dimension" className="text-right">
//                   Has Dimension
//                 </Label>
//                 <Checkbox
//                   id="has-dimension"
//                   checked={newSpecification.hasDimension || false}
//                   onCheckedChange={(checked) =>
//                     setNewSpecification({
//                       ...newSpecification,
//                       hasDimension: checked as boolean,
//                       // If hasDimension is unchecked, clear the unit
//                       unit: checked ? newSpecification.unit : null,
//                     })
//                   }
//                 />
//               </div>
//               {newSpecification.hasDimension && (
//                 <div className="grid grid-cols-4 items-start gap-4">
//                   <Label className="text-right pt-2">Units</Label>
//                   <div className="col-span-3">
//                     <Select
//                       value={
//                         newSpecification.selectedUnits?.length === 1 ? newSpecification.selectedUnits[0] : "multiple"
//                       }
//                       onValueChange={(value) => {
//                         if (value !== "multiple") {
//                           // If a single unit is selected, update the selectedUnits array
//                           setNewSpecification((prev) => ({
//                             ...prev,
//                             selectedUnits: [value],
//                             unit: [value], // Store as array
//                           }))
//                         }
//                       }}
//                     >
//                       <SelectTrigger className="w-full">
//                         <SelectValue placeholder="Select units">
//                           {newSpecification.selectedUnits?.length === 0
//                             ? "Select units"
//                             : newSpecification.selectedUnits?.length === 1
//                               ? `${newSpecification.selectedUnits[0]} (${newSpecification.selectedUnits[0] === "MM" ? "millimeters" : newSpecification.selectedUnits[0] === "CM" ? "centimeters" : "inches"})`
//                               : `${newSpecification.selectedUnits?.length} units selected`}
//                         </SelectValue>
//                       </SelectTrigger>
//                       <SelectContent>
//                         <div className="p-2 space-y-2">
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-mm"
//                               checked={(newSpecification.selectedUnits || []).includes("MM")}
//                               onCheckedChange={() => toggleUnitSelection("MM")}
//                             />
//                             <Label htmlFor="unit-mm">millimeters (MM)</Label>
//                           </div>
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-cm"
//                               checked={(newSpecification.selectedUnits || []).includes("CM")}
//                               onCheckedChange={() => toggleUnitSelection("CM")}
//                             />
//                             <Label htmlFor="unit-cm">centimeters (CM)</Label>
//                           </div>
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-inch"
//                               checked={(newSpecification.selectedUnits || []).includes("INCH")}
//                               onCheckedChange={() => toggleUnitSelection("INCH")}
//                             />
//                             <Label htmlFor="unit-inch">inches (INCH)</Label>
//                           </div>
//                         </div>
//                       </SelectContent>
//                     </Select>
//                     <div className="mt-2 text-sm text-muted-foreground">
//                       Selected units: {newSpecification.selectedUnits?.join(", ") || "None"}
//                     </div>
//                   </div>
//                 </div>
//               )}
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="isRequired" className="text-right">
//                   Required
//                 </Label>
//                 <Checkbox
//                   id="isRequired"
//                   checked={newSpecification.isRequired}
//                   onCheckedChange={(checked) =>
//                     setNewSpecification({ ...newSpecification, isRequired: checked as boolean })
//                   }
//                 />
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="isActive" className="text-right">
//                   Active
//                 </Label>
//                 <Checkbox
//                   id="isActive"
//                   checked={newSpecification.isActive}
//                   onCheckedChange={(checked) =>
//                     setNewSpecification({ ...newSpecification, isActive: checked as boolean })
//                   }
//                 />
//               </div>
//               {(newSpecification.type === "DROPDOWN" || newSpecification.type === "SELECT") && (
//                 <>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="suggestions" className="text-right">
//                       Suggestions
//                     </Label>
//                     <Input
//                       id="suggestions"
//                       value={newSpecification.suggestions.join(", ")}
//                       onChange={(e) =>
//                         setNewSpecification({
//                           ...newSpecification,
//                           suggestions: e.target.value.split(",").map((s) => s.trim()),
//                         })
//                       }
//                       className="col-span-3"
//                       placeholder="Comma-separated values"
//                     />
//                   </div>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="new-allow-custom" className="text-right">
//                       Allow Custom Input
//                     </Label>
//                     <div className="col-span-3 flex items-center gap-2">
//                       <Checkbox
//                         id="new-allow-custom"
//                         checked={newSpecification.allowCustom || false}
//                         onCheckedChange={(checked) =>
//                           setNewSpecification({ ...newSpecification, allowCustom: checked as boolean })
//                         }
//                       />
//                       <span className="text-sm text-muted-foreground">
//                         Allow users to enter custom values not in the suggestions list
//                       </span>
//                     </div>
//                   </div>
//                 </>
//               )}
//             </div>
//             <Button onClick={handleAddSpecification}>Save</Button>
//           </DialogContent>
//         </Dialog>
//       </div>
//       <Table className="border border-gray-300 rounded-lg shadow-sm">
//         <TableHeader>
//           <TableRow>
//             <TableHead>Name</TableHead>
//             <TableHead>Type</TableHead>
//             <TableHead>Required</TableHead>
//             <TableHead>Active</TableHead>
//             <TableHead>Priority</TableHead>
//             <TableHead>Unit</TableHead>
//             <TableHead>Suggestions</TableHead>
//             <TableHead>Custom Input</TableHead>
//             <TableHead>Actions</TableHead>
//           </TableRow>
//         </TableHeader>
//         {Array.isArray(specifications) && specifications.length > 0 ? (
//           <TableBody>
//             {specifications.map((spec) => (
//               <TableRow key={spec.id}>
//                 <TableCell>{spec.name}</TableCell>
//                 <TableCell>{formatSpecificationType(spec.type)}</TableCell>
//                 <TableCell>{spec.isRequired ? "Yes" : "No"}</TableCell>
//                 <TableCell>{spec.isActive ? "Yes" : "No"}</TableCell>
//                 <TableCell>{spec.priority}</TableCell>
//                 <TableCell>
//                   {spec.hasDimension ? (
//                     <div>
//                       {spec.selectedUnits && spec.selectedUnits.length > 0
//                         ? spec.selectedUnits.join(", ")
//                         : Array.isArray(spec.unit)
//                           ? spec.unit.join(", ")
//                           : spec.unit || "MM"}
//                     </div>
//                   ) : (
//                     "No"
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   {(spec.type === "DROPDOWN" || spec.type === "SELECT") && (
//                     <div className={`${spec.suggestions.length > 2 ? "max-h-10 overflow-y-auto pr-2" : "max-h-none"}`}>
//                       <ul className="list-disc pl-5">
//                         {spec.suggestions.map((suggestion, index) => (
//                           <li key={index} className="text-sm text-gray-600">
//                             {suggestion}
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   {(spec.type === "DROPDOWN" || spec.type === "SELECT") && (
//                     <p className="text-sm">
//                       {spec.allowCustom ? (
//                         <span className="text-green-600 font-medium">Allowed</span>
//                       ) : (
//                         <span className="text-red-600 font-medium">Not allowed</span>
//                       )}
//                     </p>
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   <div className="flex space-x-2">
//                     <Button variant="ghost" size="icon" onClick={() => handleEdit(spec)}>
//                       <Pencil className="h-4 w-4" />
//                       <span className="sr-only">Edit</span>
//                     </Button>
//                     <Button variant="ghost" size="icon" onClick={() => handleDelete(spec.id)}>
//                       <Trash2 className="h-4 w-4" />
//                       <span className="sr-only">Delete</span>
//                     </Button>
//                   </div>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         ) : (
//           <TableBody>
//             <TableRow>
//               <TableCell colSpan={9} className="text-center">
//                 No specifications found.
//               </TableCell>
//             </TableRow>
//           </TableBody>
//         )}
//       </Table>
//     </div>
//   )
// }











// "use client"

// import { ReactNode, useEffect, useState } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { toast } from "@/components/ui/toast"
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
// import { Label } from "@/components/ui/label"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Pencil, Trash2 } from "lucide-react"

// // Update the Specification interface to allow unit to be an array
// interface Specification {
//   specificationGroupName: ReactNode
//   units: any
//   id: string
//   name: string
//   slug: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
//   isRequired: boolean
//   isActive: boolean
//   serviceId: string | null
//   suggestions: string[]
//   createdAt: string
//   updatedAt: string
//   isDeleted: boolean
//   unit: string[] | string | null // This can be an array of units or a string
//   priority: number
//   allowCustom: boolean
//   hasDimension?: boolean
//   selectedUnits?: string[] // For UI purposes only
// }

// // Update the NewSpecification interface similarly
// interface NewSpecification {
//   name: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
//   isRequired: boolean
//   isActive: boolean
//   suggestions: string[]
//   allowCustom: boolean
//   unit?: string[] | null // This will be an array of units
//   priority?: number
//   hasDimension?: boolean
//   selectedUnits?: string[] // For UI purposes only
// }

// interface ApiResponse {
//   statusCode: number
//   status: string
//   timestamp: string
//   version: {
//     appVersion: string
//     apiVersion: string
//   }
//   data: Specification | Specification[]
//   error: null | string
// }


// interface NewSpecification {
//   name: string;
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT";
//   isRequired: boolean;
//   isActive: boolean;
//   suggestions: string[];
//   allowCustom: boolean;
//   unit?: string[] | null;
//   priority?: number;
//   hasDimension?: boolean;
//   selectedUnits?: string[];
//   groupId?: string; // Add this for specification group selection
// }


// const API_BASE_URL = "https://server.networkpcb.com"

// export default function PCBSpecifications() {
//   const [specifications, setSpecifications] = useState<Specification[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
//   // Update the initial state for newSpecification
//   const [newSpecification, setNewSpecification] = useState<NewSpecification>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     suggestions: [],
//     allowCustom: true,
//     unit: null,
//     priority: 0,
//     hasDimension: false,
//     selectedUnits: ["MM"], // Default to MM
//   })
//   const [newSuggestion, setNewSuggestion] = useState("")


//   const [specGroups, setSpecGroups] = useState<{ id: string; name: string }[]>([]);

//   useEffect(() => {
//     const fetchSpecificationGroups = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/groups`);
//         if (!response.ok) throw new Error("Failed to fetch specification groups");

//         const data = await response.json();
//         console.log("Fetched Specification Groups:", data); // Log response to debug
//         setSpecGroups(data.data || []);
//       } catch (error) {
//         console.error("Error fetching specification groups:", error);
//       }
//     };

//     fetchSpecificationGroups();
//   }, []);



//   useEffect(() => {
//     fetchSpecifications()
//   }, [])

//   // Fix the fetchSpecifications function to handle unit as an array
//   const fetchSpecifications = async () => {
//     try {
//       setIsLoading(true)
//       const timestamp = new Date().getTime()
//       const response = await fetch(`${API_BASE_URL}/specifications?_t=${timestamp}`)
//       if (!response.ok) {
//         throw new Error(`HTTP error! Status: ${response.status}`)
//       }

//       const data = await response.json()
//       console.log("Fetched specifications:", data)

//       if (!Array.isArray(data) && !Array.isArray(data.data)) {
//         console.error("Unexpected API response format:", data)
//         throw new Error("Unexpected API response format")
//       }

//       const specificationsArray = Array.isArray(data) ? data : data.data

//       // Add hasDimension property and parse unit into selectedUnits array
//       const specificationsWithHasDimension = specificationsArray.map((spec: Specification) => {
//         const hasDimension = spec.hasDimension || false;
//         let selectedUnits: string[] = [];

//         // Ensure unit selection is correctly parsed
//         if (Array.isArray(spec.units) && spec.units.length > 0) {
//           selectedUnits = spec.units;
//         } else if (typeof spec.unit === "string" && spec.unit.trim() !== "") {
//           selectedUnits = [spec.unit];
//         }

//         return {
//           ...spec,
//           hasDimension,
//           selectedUnits: selectedUnits.length > 0 ? selectedUnits : ["MM"], // Default to "MM" if empty
//         };
//       });

//       setSpecifications(specificationsWithHasDimension)
//       console.log("Specifications set in state:", specificationsWithHasDimension)
//     } catch (error) {
//       console.error("Error fetching specifications:", error)
//       setError(`Failed to fetch specifications: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   // Update the handleEdit function
//   const handleEdit = (spec: Specification) => {
//     console.log("Editing specification:", spec)
//     // Navigate to the edit page with the specification ID
//     window.location.href = `/admin/specification/edit/${spec.id}`
//   }

//   // Function to toggle a unit selection
//   const toggleUnitSelection = (unit: string) => {
//     setNewSpecification((prev) => {
//       const currentUnits = prev.selectedUnits || []
//       let updatedUnits: string[]

//       if (currentUnits.includes(unit)) {
//         // Remove the unit if it's already selected
//         updatedUnits = currentUnits.filter((u) => u !== unit)
//       } else {
//         // Add the unit if it's not already selected
//         updatedUnits = [...currentUnits, unit]
//       }

//       // Ensure at least one unit is selected
//       if (updatedUnits.length === 0) {
//         updatedUnits = ["MM"] // Default to MM if no units are selected
//       }

//       return {
//         ...prev,
//         selectedUnits: updatedUnits,
//         unit: updatedUnits, // Store as array directly
//       }
//     })
//   }


//   const handleAddSpecification = async () => {
//     try {
//       const specData = {
//         name: newSpecification.name,
//         type: newSpecification.type,
//         isRequired: newSpecification.isRequired,
//         isActive: newSpecification.isActive,
//         suggestions: newSpecification.suggestions,
//         allowCustom: newSpecification.allowCustom,
//         priority: newSpecification.priority || 0,
//         unit: newSpecification.hasDimension ? newSpecification.unit : null,
//         specificationGroupId: newSpecification.groupId || null, // Ensure it's included
//       };
  
//       console.log("SPEC ID:", newSpecification.groupId);
//       console.log("Sending specification data:", specData);
  
//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(specData),
//       });
  
//       const responseData = await response.json();
//       console.log("API RESPONSE:", responseData); // Log full API response
  
//       if (!response.ok) {
//         throw new Error(responseData.message || `HTTP error! Status: ${response.status}`);
//       }
  
//       toast.success("New specification added successfully.");
//       setIsAddDialogOpen(false);
//       setNewSpecification({
//         name: "",
//         type: "TEXT",
//         isRequired: false,
//         isActive: true,
//         suggestions: [],
//         allowCustom: true,
//         unit: null,
//         priority: 0,
//         hasDimension: false,
//         selectedUnits: [],
//         groupId: "",
//       });
  
//       fetchSpecifications(); // Refresh the list
//     } catch (error) {
//       console.error("Error adding specification:", error);
//       toast.error("Failed to add new specification. Please try again.");
//     }
//   };
  


//   const handleDelete = async (id: string) => {
//     if (window.confirm("Are you sure you want to delete this specification?")) {
//       try {
//         console.log("Deleting specification with ID:", id)
//         const response = await fetch(`${API_BASE_URL}/specifications/${id}/delete`, {
//           method: "DELETE",
//         })

//         if (!response.ok) {
//           const errorData = await response.json()
//           console.error("Error response from server:", errorData)
//           throw new Error(`HTTP error! Status: ${response.status}`)
//         }

//         console.log("Specification deleted successfully")
//         toast.success("Specification deleted successfully.")

//         // Fetch specifications again to ensure we have the latest data
//         await fetchSpecifications()
//       } catch (error) {
//         console.error("Error deleting specification:", error)
//         toast.error(`Failed to delete specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//       }
//     }
//   }

//   const formatSpecificationType = (type: string) => {
//     return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
//   }

//   if (isLoading) {
//     return <div>Loading specifications...</div>
//   }

//   if (error) {
//     return <div className="text-red-500">{error}</div>
//   }



//   return (
//     <div className="container mx-auto py-10 overflow-hidden">
//       <div className="flex justify-between items-center mb-5">
//         <h1 className="md:text-2xl text-lg font-bold ">PCB Specifications</h1>
//         <Button
//           className="bg-primary text-white  -mr-[780px]"
//           onClick={() => (window.location.href = "/admin/specification/group")}
//         >
//           Specification Category
//         </Button>

//         <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
//           <DialogTrigger asChild>
//             <Button>New</Button>
//           </DialogTrigger>
//           <DialogContent>
//             <DialogHeader>
//               <DialogTitle>Add Board Specification</DialogTitle>
//             </DialogHeader>
//             <div className="grid gap-4 py-4">
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="name" className="text-right">
//                   Name
//                 </Label>
//                 <Input
//                   id="name"
//                   value={newSpecification.name}
//                   onChange={(e) => setNewSpecification({ ...newSpecification, name: e.target.value })}
//                   className="col-span-3"
//                 />
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="type" className="text-right">
//                   Type
//                 </Label>
//                 <Select
//                   value={newSpecification.type}
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT") =>
//                     setNewSpecification({ ...newSpecification, type: value })
//                   }
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select type" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="TEXT">Text</SelectItem>
//                     <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                     <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                     <SelectItem value="SELECT">Select</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="group" className="text-right">
//                   Specification Category
//                 </Label>
//                 <Select
//                   value={newSpecification.groupId || ""}
//                   onValueChange={(value) =>
//                     setNewSpecification({ ...newSpecification, groupId: value })
//                   }
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select a category" />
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

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="priority" className="text-right">
//                   Priority
//                 </Label>
//                 <Input
//                   id="priority"
//                   type="number"
//                   value={newSpecification.priority || 0}
//                   onChange={(e) =>
//                     setNewSpecification({ ...newSpecification, priority: Number.parseInt(e.target.value) || 0 })
//                   }
//                   className="col-span-3"
//                   min="0"
//                 />
//               </div>
//               {/* Has Dimension option */}
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="has-dimension" className="text-right">
//                   Has Dimension
//                 </Label>
//                 <Checkbox
//                   id="has-dimension"
//                   checked={newSpecification.hasDimension || false}
//                   onCheckedChange={(checked) =>
//                     setNewSpecification({
//                       ...newSpecification,
//                       hasDimension: checked as boolean,
//                       // If hasDimension is unchecked, clear the unit
//                       unit: checked ? newSpecification.unit : null,
//                     })
//                   }
//                 />
//               </div>
//               {newSpecification.hasDimension && (
//                 <div className="grid grid-cols-4 items-start gap-4">
//                   <Label className="text-right pt-2">Units</Label>
//                   <div className="col-span-3">
//                     <Select
//                       value={
//                         newSpecification.selectedUnits?.length === 1 ? newSpecification.selectedUnits[0] : "multiple"
//                       }
//                       onValueChange={(value) => {
//                         if (value !== "multiple") {
//                           // If a single unit is selected, update the selectedUnits array
//                           setNewSpecification((prev) => ({
//                             ...prev,
//                             selectedUnits: [value],
//                             unit: [value], // Store as array
//                           }))
//                         }
//                       }}
//                     >
//                       <SelectTrigger className="w-full">
//                         <SelectValue placeholder="Select units">
//                           {newSpecification.selectedUnits?.length === 0
//                             ? "Select units"
//                             : newSpecification.selectedUnits?.length === 1
//                               ? `${newSpecification.selectedUnits[0]} (${newSpecification.selectedUnits[0] === "MM" ? "millimeters" : newSpecification.selectedUnits[0] === "CM" ? "centimeters" : "inches"})`
//                               : `${newSpecification.selectedUnits?.length} units selected`}
//                         </SelectValue>
//                       </SelectTrigger>
//                       <SelectContent>
//                         <div className="p-2 space-y-2">
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-mm"
//                               checked={(newSpecification.selectedUnits || []).includes("MM")}
//                               onCheckedChange={() => toggleUnitSelection("MM")}
//                             />
//                             <Label htmlFor="unit-mm">millimeters (MM)</Label>
//                           </div>
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-cm"
//                               checked={(newSpecification.selectedUnits || []).includes("CM")}
//                               onCheckedChange={() => toggleUnitSelection("CM")}
//                             />
//                             <Label htmlFor="unit-cm">centimeters (CM)</Label>
//                           </div>
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-inch"
//                               checked={(newSpecification.selectedUnits || []).includes("INCH")}
//                               onCheckedChange={() => toggleUnitSelection("INCH")}
//                             />
//                             <Label htmlFor="unit-inch">inches (INCH)</Label>
//                           </div>
//                         </div>
//                       </SelectContent>
//                     </Select>
//                     <div className="mt-2 text-sm text-muted-foreground">
//                       Selected units: {newSpecification.selectedUnits?.join(", ") || "None"}
//                     </div>
//                   </div>
//                 </div>
//               )}
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="isRequired" className="text-right">
//                   Required
//                 </Label>
//                 <Checkbox
//                   id="isRequired"
//                   checked={newSpecification.isRequired}
//                   onCheckedChange={(checked) =>
//                     setNewSpecification({ ...newSpecification, isRequired: checked as boolean })
//                   }
//                 />
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="isActive" className="text-right">
//                   Active
//                 </Label>
//                 <Checkbox
//                   id="isActive"
//                   checked={newSpecification.isActive}
//                   onCheckedChange={(checked) =>
//                     setNewSpecification({ ...newSpecification, isActive: checked as boolean })
//                   }
//                 />
//               </div>
//               {(newSpecification.type === "DROPDOWN" || newSpecification.type === "SELECT") && (
//                 <>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="suggestions" className="text-right">
//                       Suggestions
//                     </Label>
//                     <Input
//                       id="suggestions"
//                       value={newSpecification.suggestions.join(", ")}
//                       onChange={(e) =>
//                         setNewSpecification({
//                           ...newSpecification,
//                           suggestions: e.target.value.split(",").map((s) => s.trim()),
//                         })
//                       }
//                       className="col-span-3"
//                       placeholder="Comma-separated values"
//                     />
//                   </div>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="new-allow-custom" className="text-right">
//                       Allow Custom Input
//                     </Label>
//                     <div className="col-span-3 flex items-center gap-2">
//                       <Checkbox
//                         id="new-allow-custom"
//                         checked={newSpecification.allowCustom || false}
//                         onCheckedChange={(checked) =>
//                           setNewSpecification({ ...newSpecification, allowCustom: checked as boolean })
//                         }
//                       />
//                       <span className="text-sm text-muted-foreground">
//                         Allow users to enter custom values not in the suggestions list
//                       </span>
//                     </div>
//                   </div>
//                 </>
//               )}
//             </div>
//             <Button onClick={handleAddSpecification}>Save</Button>
//           </DialogContent>
//         </Dialog>
//       </div>
//       <Table>
//         <TableHeader>
//           <TableRow>
//             <TableHead>Name</TableHead>
//             <TableHead>Type</TableHead>
//             <TableHead>Category</TableHead>
//             <TableHead>Required</TableHead>
//             <TableHead>Active</TableHead>
//             <TableHead>Priority</TableHead>
//             <TableHead>Unit</TableHead>
//             <TableHead>Suggestions</TableHead>
//             <TableHead>Custom Input</TableHead>
//             <TableHead>Actions</TableHead>
//           </TableRow>
//         </TableHeader>
//         {Array.isArray(specifications) && specifications.length > 0 ? (
//           <TableBody>
//             {specifications.map((spec) => (
//               <TableRow key={spec.id}>
//                 <TableCell>{spec.name}</TableCell>
//                 <TableCell>{formatSpecificationType(spec.type)}</TableCell>
//                 <TableCell>{spec.specificationGroupName}</TableCell>
//                 <TableCell>{spec.isRequired ? "Yes" : "No"}</TableCell>
//                 <TableCell>{spec.isActive ? "Yes" : "No"}</TableCell>
//                 <TableCell>{spec.priority}</TableCell>
//                 <TableCell>
//                   {spec.hasDimension ? (
//                     <div>
//                       {spec.selectedUnits && spec.selectedUnits.length > 0
//                         ? spec.selectedUnits.join(", ")
//                         : Array.isArray(spec.unit)
//                           ? spec.unit.join(", ")
//                           : spec.unit || "MM"}
//                     </div>
//                   ) : (
//                     "No"
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   {(spec.type === "DROPDOWN" || spec.type === "SELECT") && (
//                     <div className={`${spec.suggestions.length > 2 ? "max-h-10 overflow-y-auto pr-2" : "max-h-none"}`}>
//                       <ul className="list-disc pl-5">
//                         {spec.suggestions.map((suggestion, index) => (
//                           <li key={index} className="text-sm text-gray-600">
//                             {suggestion}
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   {(spec.type === "DROPDOWN" || spec.type === "SELECT") && (
//                     <p className="text-sm">
//                       {spec.allowCustom ? (
//                         <span className="text-green-600 font-medium">Allowed</span>
//                       ) : (
//                         <span className="text-red-600 font-medium">Not allowed</span>
//                       )}
//                     </p>
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   <div className="flex space-x-2">
//                     <Button variant="ghost" size="icon" onClick={() => handleEdit(spec)}>
//                       <Pencil className="h-4 w-4" />
//                       <span className="sr-only">Edit</span>
//                     </Button>
//                     <Button variant="ghost" size="icon" onClick={() => handleDelete(spec.id)}>
//                       <Trash2 className="h-4 w-4" />
//                       <span className="sr-only">Delete</span>
//                     </Button>
//                   </div>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         ) : (
//           <TableBody>
//             <TableRow>
//               <TableCell colSpan={9} className="text-center">
//                 No specifications found.
//               </TableCell>
//             </TableRow>
//           </TableBody>
//         )}
//       </Table>
//     </div>
//   )
// }









"use client"

import { type ReactNode, useEffect, useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Pencil, Trash2 } from "lucide-react"

// Update the Specification interface to allow unit to be an array
interface Specification {
  specificationGroupName: ReactNode
  units: any
  id: string
  name: string
  slug: string
  type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
  isRequired: boolean
  isActive: boolean
  serviceId: string | null
  suggestions: string[]
  createdAt: string
  updatedAt: string
  isDeleted: boolean
  unit: string[] | string | null // This can be an array of units or a string
  priority: number
  allowCustom: boolean
  hasDimension?: boolean
  selectedUnits?: string[] // For UI purposes only
}

// Update the NewSpecification interface similarly
interface NewSpecification {
  name: string
  type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
  isRequired: boolean
  isActive: boolean
  suggestions: string[]
  allowCustom: boolean
  unit?: string[] | null // This will be an array of units
  priority?: number
  hasDimension?: boolean
  selectedUnits?: string[] // For UI purposes only
}

interface ApiResponse {
  statusCode: number
  status: string
  timestamp: string
  version: {
    appVersion: string
    apiVersion: string
  }
  data: Specification | Specification[]
  error: null | string
}

interface NewSpecification {
  name: string
  type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
  isRequired: boolean
  isActive: boolean
  suggestions: string[]
  allowCustom: boolean
  unit?: string[] | null
  priority?: number
  hasDimension?: boolean
  selectedUnits?: string[]
  groupId?: string // Add this for specification group selection
}

const API_BASE_URL = "https://server.networkpcb.com";

export default function PCBSpecifications() {
  const [specifications, setSpecifications] = useState<Specification[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  // Update the initial state for newSpecification
  const [newSpecification, setNewSpecification] = useState<NewSpecification>({
    name: "",
    type: "TEXT",
    isRequired: false,
    isActive: true,
    suggestions: [],
    allowCustom: true,
    unit: null,
    priority: 0,
    hasDimension: false,
    selectedUnits: ["MM"], // Default to MM
  })
  const [newSuggestion, setNewSuggestion] = useState("")

  const [specGroups, setSpecGroups] = useState<{ id: string; name: string }[]>([])

  useEffect(() => {
    const fetchSpecificationGroups = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/specifications/groups`)
        if (!response.ok) throw new Error("Failed to fetch specification groups")

        const data = await response.json()
        console.log("Fetched Specification Groups:", data) // Log response to debug
        setSpecGroups(data.data || [])
      } catch (error) {
        console.error("Error fetching specification groups:", error)
      }
    }

    fetchSpecificationGroups()
  }, [])

  useEffect(() => {
    fetchSpecifications()
  }, [])

  // Fix the fetchSpecifications function to handle unit as an array
  const fetchSpecifications = async () => {
    try {
      setIsLoading(true)
      const timestamp = new Date().getTime()
      const response = await fetch(`${API_BASE_URL}/specifications?_t=${timestamp}`)
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`)
      }

      const data = await response.json()
      console.log("Fetched specifications:", data)

      if (!Array.isArray(data) && !Array.isArray(data.data)) {
        console.error("Unexpected API response format:", data)
        throw new Error("Unexpected API response format")
      }

      const specificationsArray = Array.isArray(data) ? data : data.data

      // Add hasDimension property and parse unit into selectedUnits array
      const specificationsWithHasDimension = specificationsArray.map((spec: Specification) => {
        const hasDimension = spec.hasDimension || false
        let selectedUnits: string[] = []

        // Ensure unit selection is correctly parsed
        if (Array.isArray(spec.units) && spec.units.length > 0) {
          selectedUnits = spec.units
        } else if (typeof spec.unit === "string" && spec.unit.trim() !== "") {
          selectedUnits = [spec.unit]
        }

        return {
          ...spec,
          hasDimension,
          selectedUnits: selectedUnits.length > 0 ? selectedUnits : ["MM"], // Default to "MM" if empty
        }
      })

      // Sort specifications: priorities 1-4 first (in ascending order), then others
      const sortedSpecifications = specificationsWithHasDimension.sort((a: { priority: number }, b: { priority: number }) => {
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
        // For all other cases (like 0 or other values), sort by priority as usual
        else {
          return priorityA - priorityB
        }
      })

      setSpecifications(sortedSpecifications)
      console.log("Specifications set in state:", sortedSpecifications)
    } catch (error) {
      console.error("Error fetching specifications:", error)
      setError(`Failed to fetch specifications: ${error instanceof Error ? error.message : "Unknown error"}`)
    } finally {
      setIsLoading(false)
    }
  }

  // Update the handleEdit function
  const handleEdit = (spec: Specification) => {
    console.log("Editing specification:", spec)
    // Navigate to the edit page with the specification ID
    window.location.href = `/admin/specification/edit/${spec.id}`
  }

  // Function to toggle a unit selection
  const toggleUnitSelection = (unit: string) => {
    setNewSpecification((prev) => {
      const currentUnits = prev.selectedUnits || []
      let updatedUnits: string[]

      if (currentUnits.includes(unit)) {
        // Remove the unit if it's already selected
        updatedUnits = currentUnits.filter((u) => u !== unit)
      } else {
        // Add the unit if it's not already selected
        updatedUnits = [...currentUnits, unit]
      }

      // Ensure at least one unit is selected
      if (updatedUnits.length === 0) {
        updatedUnits = ["MM"] // Default to MM if no units are selected
      }

      return {
        ...prev,
        selectedUnits: updatedUnits,
        unit: updatedUnits, // Store as array directly
      }
    })
  }

  const handleAddSpecification = async () => {
    try {
      const specData = {
        name: newSpecification.name,
        type: newSpecification.type,
        isRequired: newSpecification.isRequired,
        isActive: newSpecification.isActive,
        suggestions: newSpecification.suggestions,
        allowCustom: newSpecification.allowCustom,
        priority: newSpecification.priority || 0,
        unit: newSpecification.hasDimension ? newSpecification.unit : null,
        specificationGroupId: newSpecification.groupId || null, // Ensure it's included
      }

      console.log("SPEC ID:", newSpecification.groupId)
      console.log("Sending specification data:", specData)

      const response = await fetch(`${API_BASE_URL}/specifications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(specData),
      })

      const responseData = await response.json()
      console.log("API RESPONSE:", responseData) // Log full API response

      if (!response.ok) {
        throw new Error(responseData.message || `HTTP error! Status: ${response.status}`)
      }

      toast.success("New specification added successfully.")
      setIsAddDialogOpen(false)
      setNewSpecification({
        name: "",
        type: "TEXT",
        isRequired: false,
        isActive: true,
        suggestions: [],
        allowCustom: true,
        unit: null,
        priority: 0,
        hasDimension: false,
        selectedUnits: [],
        groupId: "",
      })

      fetchSpecifications() // Refresh the list
    } catch (error) {
      console.error("Error adding specification:", error)
      toast.error("Failed to add new specification. Please try again.")
    }
  }

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this specification?")) {
      try {
        console.log("Deleting specification with ID:", id)
        const response = await fetch(`${API_BASE_URL}/specifications/${id}/delete`, {
          method: "DELETE",
        })

        if (!response.ok) {
          const errorData = await response.json()
          console.error("Error response from server:", errorData)
          throw new Error(`HTTP error! Status: ${response.status}`)
        }

        console.log("Specification deleted successfully")
        toast.success("Specification deleted successfully.")

        // Fetch specifications again to ensure we have the latest data
        await fetchSpecifications()
      } catch (error) {
        console.error("Error deleting specification:", error)
        toast.error(`Failed to delete specification: ${error instanceof Error ? error.message : "Unknown error"}`)
      }
    }
  }

  const formatSpecificationType = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
  }

  if (isLoading) {
    return <div>Loading specifications...</div>
  }

  if (error) {
    return <div className="text-red-500">{error}</div>
  }

  return (
    <div className="container mx-auto py-10 overflow-hidden">
      <div className="flex justify-between items-center mb-5">
        <h1 className="md:text-2xl text-lg font-bold ">Specifications</h1>
        <Button
          className="bg-primary text-white  -mr-[850px]"
          onClick={() => (window.location.href = "/admin/specification/group")}
        >
         Categories
        </Button>

        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>New</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Board Specification</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Name
                </Label>
                <Input
                  id="name"
                  value={newSpecification.name}
                  onChange={(e) => setNewSpecification({ ...newSpecification, name: e.target.value })}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="type" className="text-right">
                  Type
                </Label>
                <Select
                  value={newSpecification.type}
                  onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT") =>
                    setNewSpecification({ ...newSpecification, type: value })
                  }
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="TEXT">Text</SelectItem>
                    <SelectItem value="CHECKBOX">Checkbox</SelectItem>
                    <SelectItem value="DROPDOWN">Dropdown</SelectItem>
                    <SelectItem value="SELECT">Select</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="group" className="text-right">
                  Specification Category
                </Label>
                <Select
                  value={newSpecification.groupId || ""}
                  onValueChange={(value) => setNewSpecification({ ...newSpecification, groupId: value })}
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {specGroups && specGroups.length > 0 ? (
                      specGroups.map((group) => (
                        <SelectItem key={group.id} value={group.id}>
                          {group.name}
                        </SelectItem>
                      ))
                    ) : (
                      <div className="p-2 text-muted-foreground">No groups available</div>
                    )}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="priority" className="text-right">
                  Priority
                </Label>
                <Input
                  id="priority"
                  type="number"
                  value={newSpecification.priority || 0}
                  onChange={(e) =>
                    setNewSpecification({ ...newSpecification, priority: Number.parseInt(e.target.value) || 0 })
                  }
                  className="col-span-3"
                  min="0"
                />
              </div>
              {/* Has Dimension option */}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="has-dimension" className="text-right">
                  Has Dimension
                </Label>
                <Checkbox
                  id="has-dimension"
                  checked={newSpecification.hasDimension || false}
                  onCheckedChange={(checked) =>
                    setNewSpecification({
                      ...newSpecification,
                      hasDimension: checked as boolean,
                      // If hasDimension is unchecked, clear the unit
                      unit: checked ? newSpecification.unit : null,
                    })
                  }
                />
              </div>
              {newSpecification.hasDimension && (
                <div className="grid grid-cols-4 items-start gap-4">
                  <Label className="text-right pt-2">Units</Label>
                  <div className="col-span-3">
                    <Select
                      value={
                        newSpecification.selectedUnits?.length === 1 ? newSpecification.selectedUnits[0] : "multiple"
                      }
                      onValueChange={(value) => {
                        if (value !== "multiple") {
                          // If a single unit is selected, update the selectedUnits array
                          setNewSpecification((prev) => ({
                            ...prev,
                            selectedUnits: [value],
                            unit: [value], // Store as array
                          }))
                        }
                      }}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select units">
                          {newSpecification.selectedUnits?.length === 0
                            ? "Select units"
                            : newSpecification.selectedUnits?.length === 1
                              ? `${newSpecification.selectedUnits[0]} (${newSpecification.selectedUnits[0] === "MM" ? "millimeters" : newSpecification.selectedUnits[0] === "CM" ? "centimeters" : "inches"})`
                              : `${newSpecification.selectedUnits?.length} units selected`}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        <div className="p-2 space-y-2">
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="unit-mm"
                              checked={(newSpecification.selectedUnits || []).includes("MM")}
                              onCheckedChange={() => toggleUnitSelection("MM")}
                            />
                            <Label htmlFor="unit-mm">millimeters (MM)</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="unit-cm"
                              checked={(newSpecification.selectedUnits || []).includes("CM")}
                              onCheckedChange={() => toggleUnitSelection("CM")}
                            />
                            <Label htmlFor="unit-cm">centimeters (CM)</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="unit-inch"
                              checked={(newSpecification.selectedUnits || []).includes("INCH")}
                              onCheckedChange={() => toggleUnitSelection("INCH")}
                            />
                            <Label htmlFor="unit-inch">inches (INCH)</Label>
                          </div>
                        </div>
                      </SelectContent>
                    </Select>
                    <div className="mt-2 text-sm text-muted-foreground">
                      Selected units: {newSpecification.selectedUnits?.join(", ") || "None"}
                    </div>
                  </div>
                </div>
              )}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="isRequired" className="text-right">
                  Required
                </Label>
                <Checkbox
                  id="isRequired"
                  checked={newSpecification.isRequired}
                  onCheckedChange={(checked) =>
                    setNewSpecification({ ...newSpecification, isRequired: checked as boolean })
                  }
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="isActive" className="text-right">
                  Active
                </Label>
                <Checkbox
                  id="isActive"
                  checked={newSpecification.isActive}
                  onCheckedChange={(checked) =>
                    setNewSpecification({ ...newSpecification, isActive: checked as boolean })
                  }
                />
              </div>
              {(newSpecification.type === "DROPDOWN" || newSpecification.type === "SELECT") && (
                <>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="suggestions" className="text-right">
                      Suggestions
                    </Label>
                    <Input
                      id="suggestions"
                      value={newSpecification.suggestions.join(", ")}
                      onChange={(e) =>
                        setNewSpecification({
                          ...newSpecification,
                          suggestions: e.target.value.split(",").map((s) => s.trim()),
                        })
                      }
                      className="col-span-3"
                      placeholder="Comma-separated values"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="new-allow-custom" className="text-right">
                      Allow Custom Input
                    </Label>
                    <div className="col-span-3 flex items-center gap-2">
                      <Checkbox
                        id="new-allow-custom"
                        checked={newSpecification.allowCustom || false}
                        onCheckedChange={(checked) =>
                          setNewSpecification({ ...newSpecification, allowCustom: checked as boolean })
                        }
                      />
                      <span className="text-sm text-muted-foreground">
                        Allow users to enter custom values not in the suggestions list
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>
            <Button onClick={handleAddSpecification}>Save</Button>
          </DialogContent>
        </Dialog>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
          <TableHead>Priority</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Services</TableHead>
            <TableHead>Required</TableHead>
            <TableHead>Active</TableHead>
            <TableHead>Unit</TableHead>
            <TableHead>Suggestions</TableHead>
            <TableHead>Custom Input</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        {Array.isArray(specifications) && specifications.length > 0 ? (
          <TableBody>
            {specifications.map((spec) => (
              <TableRow key={spec.id}>
                
                <TableCell>{spec.priority}</TableCell>
                <TableCell>{spec.name}</TableCell>
                <TableCell>{formatSpecificationType(spec.type)}</TableCell>
                <TableCell>{spec.specificationGroupName}</TableCell>
                <TableCell>{spec.isRequired ? "Yes" : "No"}</TableCell>
                <TableCell>{spec.isActive ? "Yes" : "No"}</TableCell>
                <TableCell>
                  {spec.hasDimension ? (
                    <div>
                      {spec.selectedUnits && spec.selectedUnits.length > 0
                        ? spec.selectedUnits.join(", ")
                        : Array.isArray(spec.unit)
                          ? spec.unit.join(", ")
                          : spec.unit || "MM"}
                    </div>
                  ) : (
                    "No"
                  )}
                </TableCell>
                <TableCell>
                  {(spec.type === "DROPDOWN" || spec.type === "SELECT") && (
                    <div className={`${spec.suggestions.length > 2 ? "max-h-10 overflow-y-auto pr-2" : "max-h-none"}`}>
                      <ul className="list-disc pl-5">
                        {spec.suggestions.map((suggestion, index) => (
                          <li key={index} className="text-sm text-gray-600">
                            {suggestion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </TableCell>
                <TableCell>
                  {(spec.type === "DROPDOWN" || spec.type === "SELECT") && (
                    <p className="text-sm">
                      {spec.allowCustom ? (
                        <span className="text-green-600 font-medium">Allowed</span>
                      ) : (
                        <span className="text-red-600 font-medium">Not allowed</span>
                      )}
                    </p>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Button variant="ghost" size="icon" onClick={() => handleEdit(spec)}>
                      <Pencil className="h-4 w-4" />
                      <span className="sr-only">Edit</span>
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(spec.id)}>
                      <Trash2 className="h-4 w-4" />
                      <span className="sr-only">Delete</span>
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        ) : (
          <TableBody>
            <TableRow>
              <TableCell colSpan={9} className="text-center">
                No specifications found.
              </TableCell>
            </TableRow>
          </TableBody>
        )}
      </Table>
    </div>
  )
}










